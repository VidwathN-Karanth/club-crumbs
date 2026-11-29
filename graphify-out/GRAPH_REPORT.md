# Graph Report - club-crumbs  (2026-11-29)

## Corpus Check
- 269 files · ~202,879 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 14 file(s) not represented in the graph (top: (none) 5, .css 3, .ico 2)

## Summary
- 1752 nodes · 4865 edges · 75 communities (68 shown, 7 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 62 edges (avg confidence: 0.88)
- Token cost: 417,698 input · 0 output

## Graph Freshness
- Built from commit: `2db277ae`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- supabaseAdmin.ts
- app/page.tsx
- requireAdmin
- attendance-selfcheck.mjs
- Club Chat — Implementation Plan (Club Crumbs)
- readJson
- popup.js
- delete-button.tsx
- compilerOptions
- formatDate
- manifest.json
- LayoraMark
- types.ts
- Zen Focus Mode Fullscreen Timer
- cohorts.ts
- admin/attendance/page.tsx
- dependencies
- package.json
- api.js
- apiFetch
- useStore.ts
- requireAdminCohort
- Bearer Token Pairing (extension auth)
- syncLogic.ts
- syncLogic.ts (activity aggregator & points calculator)
- web-only/package.json
- Server-Side Database Proxy (/api/user/state)
- ReportEditor.tsx
- Layora: Autonomous AI Student Productivity Suite
- package.json
- extensionData.ts
- Resource Vault
- Generative Timetable Compiler
- Report.ts
- build-zip.py
- attendance.ts
- extensionAuth.ts
- Main Workspace Dashboard
- nightly-activity-sync.yml
- notifications.ts
- eslint.config.mjs
- next.config.ts
- ref_react
- tasks/page.tsx
- download/route.ts
- postcss.config.mjs
- dateFormat.ts
- Event.ts
- @clerk/nextjs
- useStore
- dashboard/settings/page.tsx
- vercel.json
- extension.ts
- verify_flow.cjs
- docx
- club-crumbs-test
- Development & Usage
- animated-counter.tsx
- coders-club/page.tsx
- react@19.2.4
- useClubChat.ts
- grants/route.ts
- next
- task-list.tsx
- leader/layout.tsx
- testAuth.ts
- components.json
- authz.ts
- lucide-react
- notification-bell.tsx
- app/layout.tsx
- cn@^0.3.0
- utils.ts

## God Nodes (most connected - your core abstractions)
1. `next` - 95 edges
2. `apiFetch()` - 91 edges
3. `lucide-react` - 81 edges
4. `errorMessage()` - 60 edges
5. `isCohort()` - 55 edges
6. `readJson()` - 52 edges
7. `useStore` - 50 edges
8. `requireClubManager()` - 43 edges
9. `Cohort` - 42 edges
10. `getRequester()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `5.1 State — Zustand slice, not the synced blob` --references--> `ledCohorts()`  [INFERRED]
  docs/chat-feature-plan.md → src/lib/accessGrants.ts
- `9. Implementation phases (revised, realistic)` --references--> `requireClubManager()`  [INFERRED]
  docs/chat-feature-plan.md → src/lib/authz.ts
- `6. Real-time strategy` --references--> `useClubChat()`  [INFERRED]
  docs/chat-feature-plan.md → src/components/chat/useClubChat.ts
- `0. Reality check — what the original plan got wrong` --references--> `getRequester()`  [INFERRED]
  docs/chat-feature-plan.md → src/lib/authz.ts
- `0. Reality check — what the original plan got wrong` --references--> `requireStudent()`  [INFERRED]
  docs/chat-feature-plan.md → src/lib/authz.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Developer-activity ingestion and points ledger** — structure_cron_daily_sync, structure_sync_logic, structure_leetcode_graphql, structure_codechef_scraper, structure_github_events_api, structure_table_daily_activities, structure_gamification_points_ledger [EXTRACTED 1.00]
- **Extension pairing and authenticated-request flow** — extension_popup_connect_gate, extension_readme_connect_js, extension_readme_background_js, extension_readme_lib_js, extension_readme_bearer_token_pairing, extension_readme_token_hashing [EXTRACTED 1.00]
- **Zustand-to-Supabase state write path with race protection** — readme_sync_provider, readme_client_write_timestamp_queue, structure_api_user_state, structure_table_user_states, structure_supabase_admin_service_role, extension_readme_launcher_overwrite_limit [INFERRED 0.85]

## Communities (75 total, 7 thin omitted)

### Community 0 - "supabaseAdmin.ts"
Cohesion: 0.18
Nodes (20): dynamic, GET(), dynamic, GET(), conflict(), DELETE(), dynamic, emailList() (+12 more)

### Community 1 - "app/page.tsx"
Cohesion: 0.21
Nodes (16): Access(), CalendarPanel(), Cinema(), CLUB_ICON, CLUB_LINK, Clubs(), Eyebrow(), Footer() (+8 more)

### Community 2 - "requireAdmin"
Cohesion: 0.08
Nodes (26): GET(), dynamic, GET(), dynamic, GET(), POST(), maxDuration, POST() (+18 more)

### Community 3 - "attendance-selfcheck.mjs"
Cohesion: 0.08
Nodes (14): att, csv, d1, d2, dayXml, files, keep(), lines (+6 more)

### Community 4 - "Club Chat — Implementation Plan (Club Crumbs)"
Cohesion: 0.13
Nodes (14): 10. Testing, 11. Future work, 12. Concrete file checklist, 1. Scope (v1), 2. Data model (Supabase / Postgres), 3. Image storage, 5.1 State — Zustand slice, not the synced blob, 5.2 Components (`src/components/chat/`) (+6 more)

### Community 5 - "readJson"
Cohesion: 0.11
Nodes (27): AddEmails(), AddResult, AdminAccessPage(), Role, AdminSettingsPage(), Connection, shortLabel(), Connection (+19 more)

### Community 6 - "popup.js"
Cohesion: 0.11
Nodes (50): handleMessage(), refresh(), respond(), api(), ApiError, cacheKey(), clearToken(), connectedServices() (+42 more)

### Community 7 - "delete-button.tsx"
Cohesion: 0.09
Nodes (22): motion@^13.4.0, motion, Circle(), circleMotion, DeleteButton(), DeleteButtonProps, EASE, EASE_LID (+14 more)

### Community 8 - "compilerOptions"
Cohesion: 0.11
Nodes (18): compilerOptions, allowJs, esModuleInterop, incremental, isolatedModules, jsx, lib, module (+10 more)

### Community 9 - "formatDate"
Cohesion: 0.22
Nodes (22): AdminAttendancePage(), ClubDay, CodingEvent, MemberCodingPage(), TournamentConfig, LeaderAttendancePage(), Mark, ConfirmDialog() (+14 more)

### Community 10 - "manifest.json"
Cohesion: 0.10
Nodes (19): action, default_popup, default_title, background, service_worker, type, content_scripts, description (+11 more)

### Community 11 - "LayoraMark"
Cohesion: 0.13
Nodes (14): cardFor(), ChooseAccessPage(), contextString(), Identity, DesktopAuthPage(), TermsAndConditionsPage(), LayoraMark(), LayoraMarkProps (+6 more)

### Community 12 - "types.ts"
Cohesion: 0.07
Nodes (57): getTodayDateString(), LeaderCertificatesPage(), CustomTemplateModal(), CustomTemplateModalProps, FONT_OPTIONS, DetailsForm(), DetailsFormProps, FORMAT_OPTIONS (+49 more)

### Community 13 - "Zen Focus Mode Fullscreen Timer"
Cohesion: 0.40
Nodes (5): Space to Pause / Esc to Leave Hints, Pomodoro Session Cycle Indicator, Daily and 7-Day Focus Session Stats, Pause / Reset / Skip Timer Controls, Zen Focus Mode Fullscreen Timer

### Community 14 - "cohorts.ts"
Cohesion: 0.07
Nodes (51): 0. Reality check — what the original plan got wrong, 4. API routes (Next.js route handlers), DELETE(), dynamic, loadModifiable(), PATCH(), dynamic, GET() (+43 more)

### Community 15 - "admin/attendance/page.tsx"
Cohesion: 0.18
Nodes (27): AdminContext, useAdmin(), AdminCertificatesPage(), PanelEmpty(), PanelError(), PanelLoading(), SectionHeader(), useSectionData() (+19 more)

### Community 16 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @clerk/nextjs@^7.4.2, framer-motion@^12.40.0, grapesjs@0.23.6, jszip@^3.10.2, lucide-react@^1.16.0, next@16.2.6, papaparse@^5.7.0 (+15 more)

### Community 17 - "package.json"
Cohesion: 0.15
Nodes (18): devDependencies, clerk@^1.4.0, tailwindcss@^4, @tailwindcss/postcss@^4, @types/node@^20, @types/react@^19, @types/react-dom@^19, typescript@^5 (+10 more)

### Community 18 - "api.js"
Cohesion: 0.08
Nodes (45): createJob(), downloadJobZip(), fetchDraftPreview(), fetchFailedCertificates(), fetchJobProgress(), fetchTemplates(), fileToDataUrl(), getJobZipDownloadUrl() (+37 more)

### Community 19 - "apiFetch"
Cohesion: 0.16
Nodes (19): 6. Real-time strategy, AccessDeniedPage(), Reason, AdminEventsPage(), buildGrid(), WEEKDAYS, AdminOverviewPage(), Counts (+11 more)

### Community 20 - "useStore.ts"
Cohesion: 0.10
Nodes (36): PHASE_ACCENT, ZenMode(), ZenModeProps, dayKey(), DEFAULT_POMODORO_SETTINGS, formatFocusDuration(), LOG_RETENTION_DAYS, nextPhase() (+28 more)

### Community 21 - "requireAdminCohort"
Cohesion: 0.08
Nodes (34): dynamic, emptyCounts(), GET(), dynamic, GET(), dynamic, GET(), Range (+26 more)

### Community 22 - "Bearer Token Pairing (extension auth)"
Cohesion: 0.21
Nodes (9): Connect gate state, Quicklaunch panel + add-link form, Quick Access popup UI (360x480, two tabs), background.js (service worker / event page), build-zip.py (dual-manifest packager), connect.js content script (token relay), Cross-browser parity (Chromium vs Gecko, three divergences), Layora Quick Access browser extension (+1 more)

### Community 23 - "syncLogic.ts"
Cohesion: 0.07
Nodes (37): axios@^1.7.9, axios, fetchProfileHtml(), fetchTotalSolves(), validateUsername(), AxiosErrorLike, ContributionDay, fetchActivityForDate() (+29 more)

### Community 24 - "syncLogic.ts (activity aggregator & points calculator)"
Cohesion: 0.20
Nodes (11): /api/user/purge (data purge), CodeChef solve-count scraper, /api/cron/daily-sync (scheduled activity sync), Gamification & Points Ledger Pipeline, GitHub Events API source, LeetCode GraphQL stats source, syncLogic.ts (activity aggregator & points calculator), certificates table & Supabase Storage bucket (+3 more)

### Community 25 - "web-only/package.json"
Cohesion: 0.09
Nodes (28): file-saver, vite, @vitejs/plugin-react, dependencies, file-saver@^2.0.5, jspdf@^2.5.2, jszip@^3.10.1, papaparse@^5.4.1 (+20 more)

### Community 26 - "Server-Side Database Proxy (/api/user/state)"
Cohesion: 0.27
Nodes (8): Clerk Authentication, Supabase Row-Level Security Isolation, /api/calendar/sync (Google Calendar push), /api/user/state (secure Supabase state proxy), Clerk Middleware (route protection & token check), isAdminEmail admin allowlist, Security & Protection Model, supabaseAdmin service-role client (RLS bypass)

### Community 27 - "ReportEditor.tsx"
Cohesion: 0.12
Nodes (35): grapesjs, CollegeHeaderConfig, DEFAULT_COLLEGE_HEADER, getCollegeHeaderHtml(), MITE_LOGO_BASE64, addNewReportPage(), CANVAS_CSS, createReportPageDefinition() (+27 more)

### Community 28 - "Layora: Autonomous AI Student Productivity Suite"
Cohesion: 0.28
Nodes (6): CLAUDE.md AGENTS.md include, Admin Root Console, Layora: Autonomous AI Student Productivity Suite, SyncProvider (Zustand synchronizer & realtime listener), Layora Architecture & System Structure, State Synchronization Pipeline (cloud-wins)

### Community 29 - "package.json"
Cohesion: 0.40
Nodes (5): scripts, build, dev, lint, start

### Community 30 - "extensionData.ts"
Cohesion: 0.05
Nodes (72): @xyflow/react, dynamic, GET(), OPTIONS(), dynamic, GET(), OPTIONS(), DELETE() (+64 more)

### Community 31 - "Resource Vault"
Cohesion: 0.29
Nodes (4): Courses panel, Online Course Tracker, Resource Vault, /api/resources/upload-drive (Google Drive proxy upload)

### Community 32 - "Generative Timetable Compiler"
Cohesion: 0.29
Nodes (7): Google site-verification token file, Generative Timetable Compiler, Google Calendar Sync, Groq API (LLM inference), Study Copilot (LLM assistant), /api/ai/planner (weekly timetable generator), /api/ai/proactive (AI academic mentor)

### Community 33 - "Report.ts"
Cohesion: 0.14
Nodes (16): Grant, PendingRemove, AdminContextValue, DELETE(), dynamic, GET(), PATCH(), LeaderContextValue (+8 more)

### Community 34 - "build-zip.py"
Cohesion: 0.23
Nodes (4): build(), firefox_manifest(), main(), main()

### Community 35 - "attendance.ts"
Cohesion: 0.13
Nodes (25): byMark(), byName(), DAY_WIDTHS, downloadClubsDay(), emit(), ExportFormat, LONG_HEADER, longRows() (+17 more)

### Community 36 - "extensionAuth.ts"
Cohesion: 0.15
Nodes (13): DELETE(), dynamic, GET(), POST(), CORS_HEADERS, deny(), ExtensionRequester, Guard (+5 more)

### Community 37 - "Main Workspace Dashboard"
Cohesion: 0.67
Nodes (3): Milestone Tracker & Global Stopwatch, Onboarding Portal (7-step routine wizard), Main Workspace Dashboard

### Community 38 - "nightly-activity-sync.yml"
Cohesion: 0.11
Nodes (18): concurrency, cancel-in-progress, group, BASE_URL, CRON_SECRET, jobs, sync, name (+10 more)

### Community 39 - "notifications.ts"
Cohesion: 0.11
Nodes (33): 7. Notifications, NotificationAgent(), ICONS, NotificationCenter(), agendaAnnouncement(), AgendaEntry, alreadyNotified(), Announcement (+25 more)

### Community 40 - "eslint.config.mjs"
Cohesion: 0.33
Nodes (5): eslintConfig, eslint@^9, eslint-config-next@16.2.6, eslint, eslint-config-next

### Community 41 - "next.config.ts"
Cohesion: 0.40
Nodes (3): clerk, csp, nextConfig

### Community 42 - "ref_react"
Cohesion: 0.13
Nodes (18): CodingEvent, EMPTY, LeaderCodingPage(), Member, memberLabel(), PLACE_LABEL, PLACES, Platform (+10 more)

### Community 43 - "tasks/page.tsx"
Cohesion: 0.16
Nodes (15): chatImageKey(), dynamic, GET(), isOld(), purgeChat(), StoredTask, TasksPage(), LeaderQuickLaunchPage() (+7 more)

### Community 44 - "download/route.ts"
Cohesion: 0.18
Nodes (11): downloadUrl(), dynamic, EXTENSION_BY_TYPE, extensionFor(), GET(), entries(), CRC_TABLE, DirectoryRecord (+3 more)

### Community 47 - "dateFormat.ts"
Cohesion: 0.23
Nodes (11): CoursesPage(), rearmReminder(), DateField(), Props, toDisplay(), DateInput, MONTHS, parseTypedDate() (+3 more)

### Community 48 - "Event.ts"
Cohesion: 0.07
Nodes (48): StaffEvent, StaffEvent, DELETE(), dynamic, GET(), POST(), at(), CoursePayload (+40 more)

### Community 49 - "@clerk/nextjs"
Cohesion: 0.18
Nodes (6): @clerk/nextjs, POST(), POST(), DriveError, DriveFile, uploadToUserDrive()

### Community 50 - "useStore"
Cohesion: 0.38
Nodes (9): DashboardHome(), PlannerPage(), OnboardingPage(), OnboardingModal(), formatCourseLink(), getPlatformDisplay(), isBlockForCourse(), formatTimeStr() (+1 more)

### Community 51 - "dashboard/settings/page.tsx"
Cohesion: 0.35
Nodes (12): SettingsPage(), LeaderSettingsPage(), DesktopAppPanel(), InterfacePanel(), RemindersControl(), ResumePanel(), clearTodaysNotificationMarks(), diagnoseCourseReminders() (+4 more)

### Community 54 - "extension.ts"
Cohesion: 0.22
Nodes (12): Build, BUILDS, ExtensionPrompt(), snoozed(), BrowserFamily, CHROME_STORE_URL, detectBrowser(), EXTENSION_ID (+4 more)

### Community 55 - "verify_flow.cjs"
Cohesion: 0.17
Nodes (9): captureDual(), CSV_PATH, CUSTOM_BG_PATH, fs, path, run(), SCREENSHOT_DIR, TXT_PATH (+1 more)

### Community 56 - "docx"
Cohesion: 0.20
Nodes (6): docx@^9.7.1, jspdf@^2.5.2, @types/papaparse@^5.5.2, jspdf, docx, @types/papaparse

### Community 57 - "club-crumbs-test"
Cohesion: 0.20
Nodes (9): context, dockerfile, build, container_name, environment, ports, restart, services (+1 more)

### Community 58 - "Development & Usage"
Cohesion: 0.22
Nodes (8): 1. Install Dependencies, 2. Start Local Development Server, 3. Production Build, 4. Run Automated End-to-End Verification, Bulk Certificate Generator (Client-Only Edition), Development & Usage, Key Features, Project Structure

### Community 59 - "animated-counter.tsx"
Cohesion: 0.10
Nodes (31): LeaderboardPage(), RangeStats, UserStats, AnimatedCounter(), AnimatedCounterProps, Cell, clamp(), Digit (+23 more)

### Community 60 - "coders-club/page.tsx"
Cohesion: 0.25
Nodes (5): Challenge, CHALLENGES, FACILITATOR_NOTES, MASTHEAD, metadata

### Community 62 - "useClubChat.ts"
Cohesion: 0.26
Nodes (12): ChatComposer(), ChatMessage(), ChatMessageActions, fullLabel(), ImageLightbox(), initialOf(), linkify(), RoleBadge() (+4 more)

### Community 63 - "grants/route.ts"
Cohesion: 0.18
Nodes (24): DELETE(), dynamic, GrantView, parseRole(), PATCH(), POST(), DELETE(), dynamic (+16 more)

### Community 64 - "next"
Cohesion: 0.06
Nodes (40): next, dynamic, GET(), dynamic, POST(), dynamic, GET(), dynamic (+32 more)

### Community 65 - "task-list.tsx"
Cohesion: 0.10
Nodes (28): EASE_IN_OUT, EASE_OUT, FILL, FILLED, FLICK, FLICK_TIMES, INSTANT, NUDGE (+20 more)

### Community 66 - "leader/layout.tsx"
Cohesion: 0.16
Nodes (24): AdminProvider(), AdminLayout(), MENU, normalise(), YEARLESS, YearSelector(), DashboardLayout(), leaderCohortFromContext() (+16 more)

### Community 70 - "testAuth.ts"
Cohesion: 0.10
Nodes (30): dynamic, POST(), dynamic, GET(), dynamic, GET(), POST(), dynamic (+22 more)

### Community 72 - "components.json"
Cohesion: 0.11
Nodes (17): aliases, components, hooks, lib, ui, utils, iconLibrary, rsc (+9 more)

### Community 74 - "authz.ts"
Cohesion: 0.16
Nodes (20): ActiveContext, cache, coerceCohort(), getGrantsForEmail(), Grant, GrantError, GrantResult, identitiesFor() (+12 more)

### Community 75 - "lucide-react"
Cohesion: 0.10
Nodes (34): framer-motion, lucide-react, Uploader, CertificatePreview(), DAYS, formatLastSync(), Tab, TABS (+26 more)

### Community 77 - "notification-bell.tsx"
Cohesion: 0.18
Nodes (15): badgeMetrics(), BellIcon(), clamp(), CLAPPER_SPRING, COLORS, COLUMN_SPRING, CountBadge(), DigitColumn() (+7 more)

### Community 79 - "app/layout.tsx"
Cohesion: 0.15
Nodes (12): @clerk/themes@^2.4.57, @clerk/ui@1.46.0, @vercel/speed-insights@^2.0.0, @clerk/themes, @clerk/ui, @vercel/speed-insights, metadata, mulish (+4 more)

## Ambiguous Edges - Review These
- `Layora Architecture & System Structure` → `Next.js Agent Rules (breaking-change warning)`  [AMBIGUOUS]
  AGENTS.md · relation: conceptually_related_to

## Knowledge Gaps
- **17 isolated node(s):** `Pomodoro Session Cycle Indicator`, `Daily and 7-Day Focus Session Stats`, `build-zip.py (dual-manifest packager)`, `/api/cron/daily-sync (scheduled activity sync)`, `CodeChef solve-count scraper` (+12 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 543 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `supabaseAdmin.ts`, `app/page.tsx`, `requireAdmin`, `readJson`, `LayoraMark`, `cohorts.ts`, `admin/attendance/page.tsx`, `dependencies`, `package.json`, `apiFetch`, `requireAdminCohort`, `ReportEditor.tsx`, `extensionData.ts`, `Report.ts`, `extensionAuth.ts`, `notifications.ts`, `next.config.ts`, `ref_react`, `tasks/page.tsx`, `download/route.ts`, `Event.ts`, `@clerk/nextjs`, `useStore`, `extension.ts`, `coders-club/page.tsx`, `grants/route.ts`, `leader/layout.tsx`, `testAuth.ts`, `authz.ts`, `lucide-react`, `app/layout.tsx`?**
  _High betweenness centrality (0.214) - this node is a cross-community bridge._
- **What connects `Pomodoro Session Cycle Indicator`, `Daily and 7-Day Focus Session Stats`, `build-zip.py (dual-manifest packager)` to the rest of the system?**
  _17 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `requireAdmin` be split into smaller, more focused modules?**
  _Cohesion score 0.08232118758434548 - nodes in this community are weakly interconnected._
- **Why does `lucide-react` connect `lucide-react` to `app/page.tsx`, `readJson`, `formatDate`, `LayoraMark`, `types.ts`, `admin/attendance/page.tsx`, `dependencies`, `package.json`, `apiFetch`, `useStore.ts`, `ReportEditor.tsx`, `extensionData.ts`, `notifications.ts`, `ref_react`, `tasks/page.tsx`, `dateFormat.ts`, `Event.ts`, `useStore`, `dashboard/settings/page.tsx`, `extension.ts`, `animated-counter.tsx`, `useClubChat.ts`, `leader/layout.tsx`, `testAuth.ts`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `attendance-selfcheck.mjs` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._
- **Why does `@clerk/nextjs` connect `@clerk/nextjs` to `next`, `app/page.tsx`, `leader/layout.tsx`, `requireAdmin`, `extensionAuth.ts`, `readJson`, `testAuth.ts`, `authz.ts`, `LayoraMark`, `lucide-react`, `app/layout.tsx`, `dependencies`, `package.json`, `Event.ts`, `apiFetch`, `dashboard/settings/page.tsx`, `useStore`, `animated-counter.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Layora Architecture & System Structure` and `Next.js Agent Rules (breaking-change warning)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._