import { NextResponse } from 'next/server';
import { clerkClient } from '@clerk/nextjs/server';

import { supabaseAdmin } from '@/lib/supabaseAdmin';
import { requireClubManager } from '@/lib/authz';
import { leaderEmailsForCohort, memberEmailsForCohort } from '@/lib/accessGrants';
import { isCohort, normalizeEmail } from '@/lib/cohorts';
import { User } from '@/lib/models/User';
import { DailyActivity, type LeaderboardUser } from '@/lib/models/DailyActivity';

/**
 * One student's profile card, for the staff who run their club.
 *
 * Gated like the rest of /members: an admin, or a leader of THIS club. The
 * student must belong to the club in the path, so a leader cannot read another
 * club's student by editing the URL.
 *
 * Deliberately left out: tasks, timetable and free blocks. Those are the
 * student's personal planner, not something staff need to see.
 */

/** MITE addresses are the USN (e.g. 4mt24cs001); anything else has no roll number. */
function rollNumberFrom(email: string): string | null {
  const local = email.split('@')[0];
  return /^\d[a-z]{2}\d{2}[a-z]{2,3}\d{3}$/i.test(local) ? local.toUpperCase() : null;
}

function rankOf(board: LeaderboardUser[], userId: string | null) {
  if (!userId) return null;
  const i = board.findIndex((u) => u.userId === userId);
  return i === -1 ? null : { rank: i + 1, of: board.length, entry: board[i] };
}

export async function GET(request: Request, { params }: { params: Promise<{ cohort: string }> }) {
  const cohort = decodeURIComponent((await params).cohort);
  if (!isCohort(cohort)) return NextResponse.json({ error: 'Unknown club.' }, { status: 400 });

  const guard = await requireClubManager(cohort);
  if (!guard.ok) return guard.response;

  const email = normalizeEmail(new URL(request.url).searchParams.get('email'));
  if (!email) return NextResponse.json({ error: 'Missing email.' }, { status: 400 });

  try {
    const [members, leaders] = await Promise.all([memberEmailsForCohort(cohort), leaderEmailsForCohort(cohort)]);
    const leaderSet = new Set(leaders.map(normalizeEmail));
    if (!members.includes(email) && !leaderSet.has(email)) {
      return NextResponse.json({ error: `That student is not in ${cohort}.` }, { status: 404 });
    }

    // ilike for a case-insensitive match; `_` and `%` escaped so they match literally.
    const pattern = email.replace(/[\\%_]/g, '\\$&');
    const [{ data: stateRow }, { data: userIdRow }] = await Promise.all([
      supabaseAdmin.from('user_states').select('id, state, updated_at').ilike('state->user->>email', pattern).limit(1).maybeSingle(),
      supabaseAdmin.from('users').select('id').ilike('email', pattern).limit(1).maybeSingle(),
    ]);

    const userId: string | null = userIdRow?.id ?? stateRow?.id ?? null;
    const state = (stateRow?.state ?? {}) as {
      user?: { name?: string; streakCount?: number; totalStudyHours?: number; isOnboarded?: boolean };
      courses?: { id: string; name: string; platform: string; progress: number; deadline: string }[];
      subjects?: { id: string; name: string; code: string; credits: number }[];
    };

    const [user, allTime, week, certs, photoUrl] = await Promise.all([
      userId ? User.findById(userId) : null,
      DailyActivity.getLeaderboard('all', { restrictToEmails: members }),
      DailyActivity.getLeaderboard('week', { restrictToEmails: members }),
      userId
        ? supabaseAdmin
            .from('certificates')
            .select('id, name, category, file_url, created_at')
            .eq('user_id', userId)
            .order('created_at', { ascending: false })
            .then((r) => r.data ?? [])
        : [],
      userId
        ? clerkClient()
            .then((c) => c.users.getUser(userId))
            .then((u) => u.imageUrl || null)
            .catch(() => null)
        : null,
    ]);

    const overall = rankOf(allTime, userId);
    const weekly = rankOf(week, userId);

    return NextResponse.json({
      email,
      cohort,
      name: user?.name || state.user?.name || null,
      rollNumber: rollNumberFrom(email),
      photoUrl,
      isLeader: leaderSet.has(email),
      hasAccount: Boolean(userId),
      onboarded: Boolean(state.user?.isOnboarded),
      lastSync: stateRow?.updated_at ?? null,
      joinedOn: user?.createdAt ?? null,
      streak: state.user?.streakCount ?? 0,
      studyHours: state.user?.totalStudyHours ?? 0,
      handles: {
        leetcode: user?.leetcodeUsername ?? null,
        github: user?.githubUsername ?? null,
        codechef: user?.codechefUsername ?? null,
        linkedin: user?.linkedinUrl ?? null,
      },
      leetcode: {
        easy: user?.leetcodeEasyTotal ?? 0,
        medium: user?.leetcodeMediumTotal ?? 0,
        hard: user?.leetcodeHardTotal ?? 0,
      },
      codechefTotal: user?.codechefSolvedTotal ?? 0,
      leaderboard: {
        allTime: overall && { rank: overall.rank, of: overall.of, points: overall.entry.totalPoints },
        week: weekly && { rank: weekly.rank, of: weekly.of, points: weekly.entry.totalPoints },
        // Counted since the handles were linked — the same numbers the board scores.
        scoredLeetcode: overall?.entry.totalLeetcodeSolved ?? 0,
        scoredCodechef: overall?.entry.totalCodechefSolved ?? 0,
        githubContributions: overall?.entry.totalGithubContributions ?? 0,
      },
      resume: user?.resumeUrl
        ? { url: user.resumeUrl, name: user.resumeName, uploadedAt: user.resumeUploadedAt }
        : null,
      certificates: certs,
      courses: (state.courses ?? []).map(({ id, name, platform, progress, deadline }) => ({ id, name, platform, progress, deadline })),
      subjects: (state.subjects ?? []).map(({ id, name, code, credits }) => ({ id, name, code, credits })),
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`[member profile] ${cohort} / ${email}:`, message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export const dynamic = 'force-dynamic';
