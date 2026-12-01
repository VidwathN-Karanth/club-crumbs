# Software Requirements Specification — Club Crumbs (As Built)

| | |
|---|---|
| **Product** | Club Crumbs — CSE Clubs Dashboard, MITE |
| **Version** | 1.0 (current production) |
| **Live URL** | https://club-crumbs.vercel.app |
| **Date** | 2026-12-01 |
| **Status** | Implemented and deployed |

Companion document: [SRS-planned.md](SRS-planned.md) — requirements for future work.

---

## 1. Introduction

### 1.1 Purpose
This document specifies the requirements that the current, deployed version of Club Crumbs satisfies. It records the work done to date, for review by faculty, club leaders and industry partners.

### 1.2 Scope
Club Crumbs is a web platform that runs the three CSE branch clubs at Mangalore Institute of Technology & Engineering (MITE) — **Coders Club, Crypton Club and DevStudio** — from one dashboard. It:

- tracks each student's coding activity automatically (LeetCode, CodeChef, GitHub);
- ranks students on per-club leaderboards;
- gives leaders and admins tools for events, attendance, certificates, reports and member management;
- gives students a personal workspace (planner, tasks, courses, reminders, chat) and a browser extension.

Target scale: **~800 students**, 3 clubs, a small number of leaders and admins.

### 1.3 Definitions

| Term | Meaning |
|---|---|
| Student / Member | A student on the club roster, belonging to exactly one club |
| Leader | A student or faculty member who runs one or more clubs |
| Admin | Department-level operator with access to all clubs |
| Cohort | Internal name for a club (historical naming) |
| Grant | A role assignment: admin, leader-of-club, or member-of-club |
| Daily sync | Scheduled job that refreshes every student's coding stats |
| RLS | Row-Level Security in PostgreSQL |

### 1.4 References
- `README.md`, `structure.md` — architecture notes
- `supabase/*.sql` — database schema
- `extension/README.md` — browser extension

---

## 2. Overall Description

### 2.1 Product perspective
A serverless Next.js web application on Vercel, with Clerk for identity, Supabase (PostgreSQL) for data, and Google Drive / Calendar for user-owned files and schedules. Student files never sit on Club Crumbs storage; they live in each student's Google Drive and only links are stored.

```
Browser (web app / extension)
        │  HTTPS + Clerk session
        ▼
Next.js on Vercel ── /api/* route handlers ── Cron (daily sync, weekly purge)
        │                    │
        ▼                    ▼
   Clerk (auth)      Supabase PostgreSQL (RLS)
                             │
        ┌────────────────────┼─────────────────────┐
        ▼                    ▼                     ▼
 LeetCode GraphQL     CodeChef (scrape)      GitHub API
 Google Drive API     Google Calendar API
```

### 2.2 User classes

| Role | Main capabilities |
|---|---|
| Student | Own dashboard, planner, tasks, courses, certificates, resume, leaderboard, events, chat, reminders, extension |
| Leader | Everything a student has, plus: members, attendance, events/tournaments, leaderboard admin, certificates generator, reports, roadmap maps, quick-launch |
| Admin | All clubs: students, access grants, attendance, events, leaderboard, certificate overview, resumes, reports, logs, settings, force sync, data export |

### 2.3 Operating environment
- Any modern browser (Chrome, Edge, Brave, Firefox, Safari), desktop and mobile.
- Browser extension: Chromium browsers (Manifest V3) and Firefox.
- Server: Vercel serverless functions (Node.js runtime).

### 2.4 Constraints
- Sign-in only through a Google account on the college domain; access limited to the roster.
- Vercel request body limit of 4.5 MB for uploads through the server.
- Third-party coding sites have no official public API for some data (CodeChef is scraped; LeetCode via its GraphQL endpoint).
- Runs on free / low-cost tiers; storage-heavy data is kept in users' own Google Drive.

### 2.5 Assumptions
- Students link their own LeetCode, CodeChef and GitHub handles.
- Students grant Google Drive / Calendar access for file and calendar features.

---

## 3. Functional Requirements (Implemented)

Priority: **H** = core, **M** = important, **L** = convenience. Status for all items in this document: **Done**.

### 3.1 Authentication & Access

| ID | Requirement | Priority |
|---|---|---|
| FR-AUTH-01 | The system shall authenticate users via Clerk with Google sign-in. | H |
| FR-AUTH-02 | The system shall deny access to accounts outside the college email domain (`wrong_domain`). | H |
| FR-AUTH-03 | The system shall deny access to accounts not on the club roster (`not_on_roster`) and show an access-denied page. | H |
| FR-AUTH-04 | The system shall assign each account one or more grants: admin, leader-of-club, member-of-club. | H |
| FR-AUTH-05 | A user holding several grants shall choose which role to act as (choose-access page). | M |
| FR-AUTH-06 | Admins shall add, change and remove access grants. | H |
| FR-AUTH-07 | Each student shall belong to exactly one club. | H |
| FR-AUTH-08 | First-time users shall complete an onboarding wizard (routine, courses, handles). | M |

### 3.2 Coding Activity Tracking

| ID | Requirement | Priority |
|---|---|---|
| FR-TRK-01 | Students shall link their LeetCode, CodeChef and GitHub handles in settings. | H |
| FR-TRK-02 | The system shall fetch LeetCode solve counts split by Easy / Medium / Hard. | H |
| FR-TRK-03 | The system shall fetch CodeChef solved-problem counts. | H |
| FR-TRK-04 | The system shall fetch GitHub daily contributions / activity. | H |
| FR-TRK-05 | The system shall store per-day accumulated counts and compute new solves per day against a baseline. | H |
| FR-TRK-06 | Solves made before a handle was linked shall score no points. | H |
| FR-TRK-07 | A scheduled job shall sync all students daily (Vercel cron, 16:30 UTC). | H |
| FR-TRK-08 | Admins shall trigger a sync on demand ("sync now"). | M |
| FR-TRK-09 | Students shall see their own coding stats and streak on the Coding page. | H |

### 3.3 Leaderboard & Points

| ID | Requirement | Priority |
|---|---|---|
| FR-LB-01 | The system shall award points: LeetCode Easy 30, Medium 45, Hard 60; CodeChef 5 per solve. | H |
| FR-LB-02 | The system shall award club competition podium points: 1st 500, 2nd 400, 3rd 300. | M |
| FR-LB-03 | The system shall show a ranked leaderboard per club. | H |
| FR-LB-04 | Leaders and admins shall view and manage leaderboard entries for their clubs. | M |

### 3.4 Events & Tournaments

| ID | Requirement | Priority |
|---|---|---|
| FR-EVT-01 | Leaders and admins shall create, edit and delete club events. | H |
| FR-EVT-02 | Students shall see upcoming events for their club. | H |
| FR-EVT-03 | Leaders shall post tournament cards linking to external platforms (Unstop for Coders Club "Coding", CTFd for Crypton Club "Gym"). | M |
| FR-EVT-04 | Leaders shall record competition results, feeding podium points into the leaderboard. | M |
| FR-EVT-05 | Events shall support recurrence rules. | L |

### 3.5 Attendance

| ID | Requirement | Priority |
|---|---|---|
| FR-ATT-01 | Leaders and admins shall mark attendance per member per day/event. | H |
| FR-ATT-02 | The system shall export attendance as XLSX (present rows green, absent rows red) or CSV. | H |
| FR-ATT-03 | Admins shall view attendance across all clubs. | M |

### 3.6 Certificates

| ID | Requirement | Priority |
|---|---|---|
| FR-CERT-01 | Students shall upload certificates to their own Google Drive through the app; only the link is stored. | H |
| FR-CERT-02 | Each certificate shall be filed under exactly one category: NPTEL, Course, Competitions (enforced by a DB check constraint). | H |
| FR-CERT-03 | Students shall remove a certificate record (the Drive file remains theirs). | M |
| FR-CERT-04 | Admins shall view a certificate overview with counts per student and per category. | H |
| FR-CERT-05 | Leaders and admins shall mass-generate certificates from a template and a recipient list (CSV/Excel). | H |
| FR-CERT-06 | The generator shall render in the browser and output PDF or PNG files packed into one ZIP. | H |
| FR-CERT-07 | The generator shall report progress (succeeded / failed / pending) and list failed items. | M |

### 3.7 Event Reports

| ID | Requirement | Priority |
|---|---|---|
| FR-RPT-01 | Leaders and admins shall create event reports in a drag-and-drop editor (GrapesJS). | H |
| FR-RPT-02 | Reports shall be previewed and exported to Word (.docx) and PDF. | H |
| FR-RPT-03 | Reports shall support image uploads. | M |
| FR-RPT-04 | Reports shall be listed, edited and deleted per club. | M |

### 3.8 Student Workspace

| ID | Requirement | Priority |
|---|---|---|
| FR-WS-01 | Students shall have a dashboard with daily agenda, focus stopwatch and streak. | H |
| FR-WS-02 | Students shall build a weekly timetable and sync it to Google Calendar in one click. | M |
| FR-WS-03 | Students shall create, start, time and complete tasks; max 40 tasks per day with a warning at 35. | M |
| FR-WS-04 | Tasks older than 7 days shall be archived and purged by a weekly cron. | M |
| FR-WS-05 | Students shall track courses and their progress. | M |
| FR-WS-06 | Students shall save quick-launch links; launchers + courses capped at 20 combined. | L |
| FR-WS-07 | Workspace state shall sync across devices in real time without stale overwrites. | H |
| FR-WS-08 | Students shall upload and replace their resume. | M |
| FR-WS-09 | Students shall delete (purge) their own data. | M |

### 3.9 Reminders & Notifications

| ID | Requirement | Priority |
|---|---|---|
| FR-NTF-01 | Students shall enable browser/device notifications, with a test notification. | M |
| FR-NTF-02 | The system shall remind students of their tasks and courses and of department-scheduled items. | M |
| FR-NTF-03 | Notifications shall work on mobile via a service worker. | M |
| FR-NTF-04 | A device without notification support, or a denied permission, shall fail silently. | M |

### 3.10 Club Chat

| ID | Requirement | Priority |
|---|---|---|
| FR-CHAT-01 | Each club shall have a real-time group chat. | M |
| FR-CHAT-02 | Members shall share images; images go to the uploader's Google Drive, with a storage fallback. | M |
| FR-CHAT-03 | The system shall track unread counts and read state. | L |
| FR-CHAT-04 | Leaders shall pin, edit and remove messages. | M |
| FR-CHAT-05 | Messages older than 90 days shall be purged, except pinned ones. | M |
| FR-CHAT-06 | The system shall show online presence. | L |

### 3.11 Leader Tools

| ID | Requirement | Priority |
|---|---|---|
| FR-LDR-01 | Leaders shall view and manage members of the clubs they lead. | H |
| FR-LDR-02 | Leaders shall build roadmap "mind maps" (node graphs of topics with links) and mark nodes learning / done. | M |
| FR-LDR-03 | Leaders shall have a quick-launch page of shared links. | L |

### 3.12 Admin Console

| ID | Requirement | Priority |
|---|---|---|
| FR-ADM-01 | Admins shall view and edit all students. | H |
| FR-ADM-02 | Admins shall export user data. | M |
| FR-ADM-03 | Admins shall view and download all students' resumes in one place. | H |
| FR-ADM-04 | Admins shall view audit logs of sensitive actions (e.g. student updates), with time-based retention. | M |
| FR-ADM-05 | Admins shall manage platform settings. | M |

### 3.13 Browser Extension

| ID | Requirement | Priority |
|---|---|---|
| FR-EXT-01 | The extension shall show the student's quick-launch links and courses from any tab. | M |
| FR-EXT-02 | Students shall add a quick-launch link from the extension; it appears on the web dashboard. | L |
| FR-EXT-03 | The extension shall pair with the account through a connect page and a per-user token. | H |
| FR-EXT-04 | The extension shall run on Chromium browsers and Firefox (published on Firefox Add-ons). | M |

---

## 4. Non-Functional Requirements (Implemented)

### 4.1 Security & Privacy

| ID | Requirement |
|---|---|
| NFR-SEC-01 | All pages and APIs except public pages require an authenticated Clerk session. |
| NFR-SEC-02 | Every API checks the caller's grants server-side; role is never taken from client input. |
| NFR-SEC-03 | Database tables use Row-Level Security; server code uses the service role only behind authorization checks. |
| NFR-SEC-04 | HTTP security headers: Content-Security-Policy, Cross-Origin-Opener-Policy, scoped CORS. |
| NFR-SEC-05 | A `security.txt` is published for responsible disclosure. |
| NFR-SEC-06 | Student email addresses are never shipped in the client bundle and are obfuscated on pages. |
| NFR-SEC-07 | Cron endpoints fail closed without a valid `CRON_SECRET`. |
| NFR-SEC-08 | Resume links are exposed only to admins. |
| NFR-SEC-09 | Third-party telemetry blocked by CSP is disabled (e.g. GrapesJS). |

### 4.2 Performance & Scalability

| ID | Requirement |
|---|---|
| NFR-PRF-01 | Supports ~800 students and 3 clubs on serverless infrastructure. |
| NFR-PRF-02 | The daily sync runs in slices to stay within serverless time limits. |
| NFR-PRF-03 | Mass certificate generation runs in the browser, putting no load on the server. |
| NFR-PRF-04 | Database reads go through a same-origin server proxy so ad-blockers cannot break them. |
| NFR-PRF-05 | Speed is monitored with Vercel Speed Insights. |

### 4.3 Reliability & Data Integrity

| ID | Requirement |
|---|---|
| NFR-REL-01 | Client writes carry timestamps; stale real-time echoes are ignored to prevent lost updates. |
| NFR-REL-02 | Purged tasks are copied to an archive table and each purge run is logged. |
| NFR-REL-03 | Database CHECK constraints guard closed vocabularies (e.g. certificate category). |
| NFR-REL-04 | Upload links fall back to a constructed Drive URL if Google omits one. |

### 4.4 Cost Efficiency

| ID | Requirement |
|---|---|
| NFR-CST-01 | Certificates, chat images and study files are stored in users' own Google Drive, keeping database storage under the free tier. |
| NFR-CST-02 | Product limits (tasks/day, items, retention days) are centralised in one file for tuning. |
| NFR-CST-03 | Data with no long-term value is purged on a schedule (tasks 7 days, chat 90 days). |

### 4.5 Usability & Portability

| ID | Requirement |
|---|---|
| NFR-USE-01 | Responsive layout for phones, tablets and desktops. |
| NFR-USE-02 | Dark theme with consistent design tokens. |
| NFR-USE-03 | Upload size limits (4.5 MB) are checked in the UI before upload, with a Web Link alternative. |
| NFR-USE-04 | Workspace state is available on every device the student signs in on. |

### 4.6 Maintainability

| ID | Requirement |
|---|---|
| NFR-MNT-01 | TypeScript throughout, linted with ESLint. |
| NFR-MNT-02 | Automatic CI/CD: every push to `main` deploys to Vercel. |
| NFR-MNT-03 | Dockerfile and docker-compose available for self-hosting. |
| NFR-MNT-04 | Shared vocabularies (clubs, categories, limits) defined once and imported by browser and server. |

---

## 5. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript 5 |
| Styling | Tailwind CSS v4, Framer Motion / Motion, Lucide icons |
| State | Zustand 5 |
| Auth | Clerk (`@clerk/nextjs`, Google OAuth) |
| Database | Supabase PostgreSQL with RLS, Supabase Realtime (chat, sync) |
| File storage | Google Drive API (user-owned), Supabase Storage (fallback) |
| Calendar | Google Calendar API |
| Coding data | LeetCode GraphQL, CodeChef scraping, GitHub API |
| Documents | GrapesJS (report editor), `docx`, jsPDF, JSZip, PapaParse, read-excel-file, custom XLSX writer |
| Diagrams | React Flow (`@xyflow/react`) for roadmap maps |
| Hosting | Vercel (functions, cron, Speed Insights) |
| Extension | Manifest V3, plain JavaScript, Chromium + Firefox builds |
| DevOps | GitHub, Vercel CI/CD, Docker |

---

## 6. Data Model (Summary)

| Table / store | Holds |
|---|---|
| `user_states` | Per-user workspace blob: tasks, courses, launchers, planner, settings |
| Daily activity | Per-user, per-day accumulated LeetCode / CodeChef / GitHub counts |
| Solve baselines | Counts at link time, so earlier solves score nothing |
| Access grants | Admin / leader / member grants per email |
| Events, attendance | Club events and attendance marks |
| `certificates` | Name, category, Drive link per student |
| Reports | Report content and assets |
| Chat | Messages, read state, pins |
| Maps | Leader roadmap graphs (nodes, edges) |
| `tasks_archive`, `purge_runs` | Retention archive and purge audit |
| Admin logs | Audit trail of sensitive actions |

---

## 7. Work Done — Summary

| Area | Delivered |
|---|---|
| Access | Google sign-in, college-domain and roster gate, multi-role grants |
| Tracking | LeetCode, CodeChef, GitHub daily auto-sync with baselines |
| Engagement | Points system, per-club leaderboards, podium points, streaks |
| Club ops | Events, tournaments (Unstop / CTFd), attendance with coloured Excel export |
| Certificates | Student collection by category, admin overview, mass generator (PDF/PNG ZIP) |
| Reports | Drag-and-drop report builder with Word/PDF export |
| Student tools | Planner + Google Calendar, tasks + stopwatch, courses, resume, reminders |
| Community | Real-time club chat with images, pins, presence |
| Leaders | Member management, roadmap mind maps, quick-launch |
| Admin | Students, grants, resumes, logs, exports, force sync |
| Extension | Quick-launch + courses, Chromium and Firefox (published) |
| Security | CSP, COOP, scoped CORS, RLS, security.txt, email obfuscation |
