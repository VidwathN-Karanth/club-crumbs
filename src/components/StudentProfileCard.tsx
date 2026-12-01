'use client';

import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award, BookOpen, CalendarClock, Code2, Crown, ExternalLink, FileText, Flame,
  GraduationCap, Hash, Link2, Lock, Mail, Medal, Timer, Trophy, X,
} from 'lucide-react';

import { apiFetch, errorMessage, readJson } from '@/lib/apiClient';
import { formatDate, formatDateTime } from '@/lib/dateFormat';
import { getPlatformDisplay } from '@/lib/courseUtils';
import CertificateGroups, { type InspectedCertificate } from '@/components/CertificateGroups';
import CertificatePreview from '@/app/admin/_components/CertificatePreview';

/* ────────────────────────────────────────────────────────────────
   The staff view of one student: who they are, where they stand on the board,
   what they have proved (certificates, CV) and what they are learning.
   Tasks, timetable and free blocks are the student's own planner and are never
   fetched — see /api/club/[cohort]/members/profile.
   ──────────────────────────────────────────────────────────────── */

interface Rank { rank: number; of: number; points: number }

export interface StudentProfile {
  email: string;
  cohort: string;
  name: string | null;
  rollNumber: string | null;
  photoUrl: string | null;
  isLeader: boolean;
  hasAccount: boolean;
  onboarded: boolean;
  lastSync: string | null;
  joinedOn: string | null;
  streak: number;
  studyHours: number;
  handles: { leetcode: string | null; github: string | null; codechef: string | null; linkedin: string | null };
  leetcode: { easy: number; medium: number; hard: number };
  codechefTotal: number;
  leaderboard: {
    allTime: Rank | null;
    week: Rank | null;
    scoredLeetcode: number;
    scoredCodechef: number;
    githubContributions: number;
  };
  resume: { url: string; name: string | null; uploadedAt: string | null } | null;
  certificates: InspectedCertificate[];
  courses: { id: string; name: string; platform: string; progress: number; deadline: string }[];
  subjects: { id: string; name: string; code: string; credits: number }[];
}

interface Props {
  cohort: string;
  /** The student to show; null closes the card. */
  email: string | null;
  onClose: () => void;
  /** Extra staff-only controls rendered at the bottom (e.g. the admin override). */
  children?: (profile: StudentProfile) => ReactNode;
}

const noop = () => () => {};

function Section({ icon: Icon, title, aside, children }: { icon: typeof Award; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section className="bg-white/2 border border-white/5 rounded-xl p-4 space-y-3">
      <header className="flex items-center justify-between gap-2">
        <h4 className="text-[10px] text-white/50 font-bold uppercase tracking-wider flex items-center gap-1.5">
          <Icon className="w-3.5 h-3.5 text-cyber-blue" /> {title}
        </h4>
        {aside}
      </header>
      {children}
    </section>
  );
}

function Stat({ icon: Icon, label, value, sub, tone }: { icon: typeof Award; label: string; value: string; sub?: string; tone: string }) {
  return (
    <div className="bg-black/30 border border-white/5 rounded-xl p-3">
      <div className="text-[9px] text-white/40 font-bold uppercase tracking-wider flex items-center gap-1">
        <Icon className={`w-3 h-3 ${tone}`} /> {label}
      </div>
      <div className="mt-1.5 text-lg font-black text-white tabular-nums leading-none">{value}</div>
      {sub && <div className="mt-1 text-[10px] text-white/40 tabular-nums">{sub}</div>}
    </div>
  );
}

function HandleLink({ label, href, handle }: { label: string; href: string; handle: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-black/30 border border-white/5 hover:border-cyber-blue/40 text-xs transition"
    >
      <span className="text-white/40">{label}</span>
      <span className="font-semibold text-white truncate flex items-center gap-1">
        {handle} <ExternalLink className="w-3 h-3 text-cyber-blue shrink-0" />
      </span>
    </a>
  );
}

export default function StudentProfileCard({ cohort, email, onClose, children }: Props) {
  // Keyed by email so a stale result never shows under the next student, and
  // switching students needs no reset inside the effect.
  const [loaded, setLoaded] = useState<{ email: string; profile?: StudentProfile; error?: string } | null>(null);
  const [preview, setPreview] = useState<InspectedCertificate | null>(null);
  const [failedPhoto, setFailedPhoto] = useState<string | null>(null);

  useEffect(() => {
    if (!email) return;
    let cancelled = false;
    (async () => {
      try {
        const profile = await readJson<StudentProfile>(
          await apiFetch(`/api/club/${encodeURIComponent(cohort)}/members/profile?email=${encodeURIComponent(email)}`)
        );
        if (!cancelled) setLoaded({ email, profile });
      } catch (err) {
        if (!cancelled) setLoaded({ email, error: errorMessage(err, 'Could not load this profile.') });
      }
    })();
    return () => { cancelled = true; };
  }, [cohort, email]);

  useEffect(() => {
    if (!email) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !preview) onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [email, onClose, preview]);

  const current = loaded && loaded.email === email ? loaded : null;
  const p = current?.profile ?? null;
  const error = current?.error ?? '';
  const displayName = p?.name || email?.split('@')[0] || 'Student';
  const lcTotal = p ? p.leetcode.easy + p.leetcode.medium + p.leetcode.hard : 0;

  // Portalled to <body>: the console's content pane is its own stacking
  // context, which would otherwise trap the card under the sidebar and header.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  if (!mounted) return null;

  return createPortal(
    <>
      <AnimatePresence>
        {email && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={onClose}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              role="dialog"
              aria-modal="true"
              aria-label={`${displayName} — student profile`}
              className="relative z-10 w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#1A1D22] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Identity band */}
              <div className="relative p-5 sm:p-6 border-b border-white/10 bg-gradient-to-br from-cyber-blue/10 via-transparent to-cyber-purple/10">
                <button
                  onClick={onClose}
                  aria-label="Close profile"
                  className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/10 hover:border-white/30 text-white/50 hover:text-white transition cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-4 pr-10">
                  {p?.photoUrl && failedPhoto !== p.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element -- Clerk avatar, any https host
                    <img
                      src={p.photoUrl}
                      alt=""
                      referrerPolicy="no-referrer"
                      onError={() => setFailedPhoto(p.photoUrl)}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border border-white/15 shrink-0"
                    />
                  ) : (
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-cyber-blue/10 border border-cyber-blue/30 flex items-center justify-center text-cyber-blue font-black text-2xl shrink-0">
                      {displayName.charAt(0).toUpperCase()}
                    </span>
                  )}
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="text-lg sm:text-xl font-black text-white truncate flex items-center gap-2">
                      <span className="truncate">{displayName}</span>
                      {p?.isLeader && (
                        <span className="shrink-0 inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/40 text-[9px] font-semibold uppercase tracking-wider">
                          <Crown className="w-2.5 h-2.5" /> Leader
                        </span>
                      )}
                    </h3>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-white/60">
                      <span className="flex items-center gap-1 font-mono">
                        <Hash className="w-3 h-3 text-cyber-purple" />
                        {p ? (p.rollNumber || 'No roll number') : '…'}
                      </span>
                      <a href={`mailto:${email}`} className="flex items-center gap-1 hover:text-cyber-blue truncate">
                        <Mail className="w-3 h-3 text-cyber-blue" /> {email}
                      </a>
                      <span className="flex items-center gap-1">
                        <GraduationCap className="w-3 h-3 text-emerald-400" /> {cohort}
                      </span>
                    </div>
                    {p && (
                      <div className="flex flex-wrap gap-1.5 text-[9px] font-semibold uppercase tracking-wider">
                        {!p.hasAccount ? (
                          <span className="px-2 py-0.5 rounded-full bg-white/5 text-white/50 border border-white/10">Invited, not signed in</span>
                        ) : p.onboarded ? (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">Active</span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20">Onboarding</span>
                        )}
                        <span className="px-2 py-0.5 rounded-full bg-white/5 text-white/50 border border-white/10 normal-case tracking-normal">
                          Last sync {p.lastSync ? formatDateTime(p.lastSync) : 'never'}
                        </span>
                        {p.joinedOn && (
                          <span className="px-2 py-0.5 rounded-full bg-white/5 text-white/50 border border-white/10 normal-case tracking-normal">
                            Joined {formatDate(p.joinedOn)}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
                {error ? (
                  <p className="text-center text-xs text-rose-300 py-10">{error}</p>
                ) : !p ? (
                  <div className="space-y-3 animate-pulse" aria-label="Loading profile">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[0, 1, 2, 3].map((i) => <div key={i} className="h-20 rounded-xl bg-white/5" />)}
                    </div>
                    <div className="h-40 rounded-xl bg-white/5" />
                    <div className="h-32 rounded-xl bg-white/5" />
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <Stat
                        icon={Trophy} tone="text-amber-400" label="All-time rank"
                        value={p.leaderboard.allTime ? `#${p.leaderboard.allTime.rank}` : '—'}
                        sub={p.leaderboard.allTime ? `of ${p.leaderboard.allTime.of} · ${p.leaderboard.allTime.points} pts` : 'Not on the board yet'}
                      />
                      <Stat
                        icon={Medal} tone="text-cyber-blue" label="This week"
                        value={p.leaderboard.week ? `#${p.leaderboard.week.rank}` : '—'}
                        sub={p.leaderboard.week ? `of ${p.leaderboard.week.of} · ${p.leaderboard.week.points} pts` : 'No points this week'}
                      />
                      <Stat icon={Flame} tone="text-orange-400" label="Streak" value={`${p.streak}d`} />
                      <Stat icon={Timer} tone="text-cyber-purple" label="Study time" value={`${p.studyHours.toFixed(1)}h`} />
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <Section icon={Code2} title="Coding stats">
                        <div className="space-y-2.5">
                          <div className="flex items-baseline justify-between text-xs">
                            <span className="text-white/60">LeetCode solved</span>
                            <span className="font-black text-white tabular-nums">{lcTotal}</span>
                          </div>
                          {lcTotal > 0 && (
                            <div className="flex h-2 rounded-full overflow-hidden bg-white/5" aria-hidden>
                              <div className="bg-emerald-400" style={{ width: `${(p.leetcode.easy / lcTotal) * 100}%` }} />
                              <div className="bg-amber-400" style={{ width: `${(p.leetcode.medium / lcTotal) * 100}%` }} />
                              <div className="bg-rose-400" style={{ width: `${(p.leetcode.hard / lcTotal) * 100}%` }} />
                            </div>
                          )}
                          <div className="flex gap-3 text-[10px] tabular-nums">
                            <span className="text-emerald-400">Easy {p.leetcode.easy}</span>
                            <span className="text-amber-400">Medium {p.leetcode.medium}</span>
                            <span className="text-rose-400">Hard {p.leetcode.hard}</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                            {[
                              ['CodeChef', p.codechefTotal],
                              ['GitHub contribs', p.leaderboard.githubContributions],
                              ['Scored solves', p.leaderboard.scoredLeetcode + p.leaderboard.scoredCodechef],
                            ].map(([label, value]) => (
                              <div key={label} className="bg-black/30 border border-white/5 rounded-lg py-2">
                                <div className="text-sm font-black text-white tabular-nums">{value}</div>
                                <div className="text-[9px] text-white/40 uppercase tracking-wider">{label}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </Section>

                      <Section icon={Link2} title="Linked profiles">
                        {p.handles.leetcode || p.handles.github || p.handles.codechef || p.handles.linkedin ? (
                          <div className="space-y-1.5">
                            {p.handles.leetcode && <HandleLink label="LeetCode" handle={p.handles.leetcode} href={`https://leetcode.com/u/${encodeURIComponent(p.handles.leetcode)}/`} />}
                            {p.handles.github && <HandleLink label="GitHub" handle={p.handles.github} href={`https://github.com/${encodeURIComponent(p.handles.github)}`} />}
                            {p.handles.codechef && <HandleLink label="CodeChef" handle={p.handles.codechef} href={`https://www.codechef.com/users/${encodeURIComponent(p.handles.codechef)}`} />}
                            {p.handles.linkedin?.startsWith('https://') && <HandleLink label="LinkedIn" handle="Profile" href={p.handles.linkedin} />}
                          </div>
                        ) : (
                          <p className="text-[11px] text-white/30">No coding handles linked yet.</p>
                        )}
                      </Section>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <Section icon={FileText} title="Resume">
                        {p.resume ? (
                          <a
                            href={p.resume.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between gap-3 p-3 rounded-lg bg-cyber-blue/10 border border-cyber-blue/30 hover:border-cyber-blue transition"
                          >
                            <span className="min-w-0">
                              <span className="block text-xs font-bold text-white truncate">{p.resume.name || 'Resume'}</span>
                              <span className="block text-[10px] text-white/40">Uploaded {formatDate(p.resume.uploadedAt)}</span>
                            </span>
                            <span className="text-[10px] font-bold text-cyber-blue flex items-center gap-1 shrink-0">
                              OPEN <ExternalLink className="w-3 h-3" />
                            </span>
                          </a>
                        ) : (
                          <p className="text-[11px] text-white/30">No resume uploaded.</p>
                        )}
                      </Section>

                      <Section icon={BookOpen} title="Subjects" aside={<span className="text-[9px] text-white/30">{p.subjects.length}</span>}>
                        {p.subjects.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5">
                            {p.subjects.map((s) => (
                              <span key={s.id} className="px-2 py-1 rounded-md bg-black/30 border border-white/5 text-[10px] text-white/70">
                                <span className="font-mono text-cyber-blue">{s.code}</span> {s.name}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <p className="text-[11px] text-white/30">No subjects added.</p>
                        )}
                      </Section>
                    </div>

                    <Section icon={CalendarClock} title="Active courses" aside={<span className="text-[9px] text-white/30">{p.courses.length}</span>}>
                      {p.courses.length > 0 ? (
                        <div className="grid sm:grid-cols-2 gap-2">
                          {p.courses.map((c) => (
                            <div key={c.id} className="p-3 rounded-lg bg-black/30 border border-white/5 space-y-2">
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-white truncate">{c.name}</span>
                                <span className="text-xs font-bold font-mono text-cyber-blue shrink-0">{c.progress}%</span>
                              </div>
                              <div className="progress-track">
                                <div className="progress-fill bg-cyber-blue" style={{ width: `${Math.min(100, Math.max(0, c.progress))}%` }} />
                              </div>
                              <div className="text-[10px] text-white/40 truncate">
                                {getPlatformDisplay(c.platform)} · due {formatDate(c.deadline)}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-[11px] text-white/30">No courses in progress.</p>
                      )}
                    </Section>

                    <Section icon={Award} title="Certificates" aside={<span className="text-[9px] text-white/30">{p.certificates.length}</span>}>
                      <CertificateGroups certificates={p.certificates} onPreview={setPreview} accent="blue" />
                    </Section>

                    {children?.(p)}

                    <p className="text-[10px] text-white/25 text-center flex items-center justify-center gap-1">
                      <Lock className="w-3 h-3" /> Tasks and the weekly planner are private to the student and not shown here.
                    </p>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <CertificatePreview certificate={preview} onClose={() => setPreview(null)} />
    </>,
    document.body
  );
}
