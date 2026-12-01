# Software Requirements Specification — Club Crumbs (Planned)

| | |
|---|---|
| **Product** | Club Crumbs — CSE Clubs Dashboard, MITE |
| **Version** | 2.0 (planned) |
| **Date** | 2026-12-01 |
| **Status** | Proposed, not yet implemented |

Companion document: [SRS-built.md](SRS-built.md) — requirements already implemented in v1.0. Everything in v1.0 stays; this document lists only additions and changes.

---

## 1. Introduction

### 1.1 Purpose
This document specifies the requirements for the next version of Club Crumbs. It turns students' activity data into a readable record of skills and projects, for students, faculty and recruiting companies.

### 1.2 Scope of v2.0
1. **Skill-mapping journey tool** — a personal skill roadmap for every student.
2. **Student projects showcase** — every student's projects in one searchable place.
3. **Public student profile** — one shareable portfolio page per student.
4. **Email reminders and digests.**
5. **More coding platforms** — Codeforces, HackerRank, GeeksforGeeks.
6. **Faculty analytics** — batch-level trends.
7. **Recruiter / partner access** — consented, read-only talent view.
8. **Chrome Web Store listing** for the extension.
9. **Infrastructure upgrade** to paid tiers for reliability at 800 students.

### 1.3 New user class

| Role | Capabilities |
|---|---|
| Partner (recruiter) | Read-only view of consenting students' profiles, skills and projects; search and shortlist. No access to chat, attendance or private data. |

---

## 2. Functional Requirements (Planned)

Priority: **H** = must have, **M** = should have, **L** = nice to have. Phase: **P1** next 3 months, **P2** after.

### 2.1 Skill-Mapping Journey Tool

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-SKL-01 | A student shall choose one or more target roles (e.g. Backend, Frontend, Full-stack, Data, ML, Security, DevOps). | H | P1 |
| FR-SKL-02 | Each role shall have a skill map: skills grouped by level (foundation → intermediate → advanced) with linked learning resources. | H | P1 |
| FR-SKL-03 | Admins and leaders shall create and edit role skill maps (reusing the v1 roadmap editor). | H | P1 |
| FR-SKL-04 | The system shall mark a skill as evidenced when backed by proof: solves in a topic, a tagged project, a certificate, or leader verification. | H | P1 |
| FR-SKL-05 | Students shall self-mark skills as learning / done; self-marked skills are shown separately from evidenced ones. | M | P1 |
| FR-SKL-06 | The system shall show each student their progress per role (% of skills evidenced) and the next suggested skills. | H | P1 |
| FR-SKL-07 | Leaders shall verify a student's skill (e.g. after a demo or test). | M | P2 |
| FR-SKL-08 | Faculty shall see a skill-coverage heatmap per club and batch. | M | P2 |
| FR-SKL-09 | Partner companies shall be able to suggest skill lists for roles. | L | P2 |

### 2.2 Student Projects Showcase

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-PRJ-01 | Students shall add projects with title, description, tech stack tags, GitHub link, live demo link, screenshots, team members and dates. | H | P1 |
| FR-PRJ-02 | Team members shall be linked to each other's profiles; a project appears on every member's profile. | M | P1 |
| FR-PRJ-03 | The system shall pull repo metadata from GitHub (stars, languages, last commit) for linked repos. | M | P1 |
| FR-PRJ-04 | All users shall browse a projects gallery, filtered by club, tech stack, skill and year. | H | P1 |
| FR-PRJ-05 | Project tech tags shall feed skill evidence (FR-SKL-04). | H | P1 |
| FR-PRJ-06 | Leaders shall feature projects and mark club / hackathon projects. | L | P2 |
| FR-PRJ-07 | Students shall choose per project whether it is visible to partners. | H | P1 |

### 2.3 Student Profile / Portfolio

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-PRF-01 | Each student shall have a profile page: coding stats, streaks, skills, projects, certificates, resume. | H | P1 |
| FR-PRF-02 | Students shall control profile visibility: private, college only, partners, public link. | H | P1 |
| FR-PRF-03 | Students shall add placement details: graduation year, preferred roles, locations, internship availability. | M | P1 |
| FR-PRF-04 | The profile shall be exportable as a one-page PDF. | L | P2 |

### 2.4 Email Reminders & Digests

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-EML-01 | The system shall send a weekly digest: solves, rank change, upcoming events. | M | P1 |
| FR-EML-02 | The system shall email event reminders the day before an event. | M | P1 |
| FR-EML-03 | The system shall nudge students inactive for 7+ days. | L | P2 |
| FR-EML-04 | Students shall unsubscribe from each email type. | H | P1 |

### 2.5 More Coding Platforms

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-PLT-01 | Track Codeforces solves and contest rating. | M | P1 |
| FR-PLT-02 | Track HackerRank badges / solves. | L | P2 |
| FR-PLT-03 | Track GeeksforGeeks solves. | L | P2 |
| FR-PLT-04 | Track LeetCode contest rating and topic tags (needed for FR-SKL-04). | M | P1 |
| FR-PLT-05 | Points per platform shall be configurable by admins. | M | P2 |

### 2.6 Faculty Analytics

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-ANL-01 | Dashboard of active students per week, solves per week, per club. | M | P1 |
| FR-ANL-02 | Certificate counts by category and batch over time. | M | P1 |
| FR-ANL-03 | Event attendance trends. | M | P2 |
| FR-ANL-04 | Export any analytics view to Excel / PDF for department reviews and accreditation. | M | P2 |

### 2.7 Partner / Recruiter Access

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-PTN-01 | Admins shall invite partner accounts by email. | H | P2 |
| FR-PTN-02 | Partners shall search consenting students by skill, project stack, coding stats and graduation year. | H | P2 |
| FR-PTN-03 | Partners shall shortlist students and export the shortlist. | M | P2 |
| FR-PTN-04 | Partners shall post problem sets or challenges as club events. | L | P2 |
| FR-PTN-05 | Every partner view of a student profile shall be logged. | H | P2 |

### 2.8 Extension & Misc

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-EXT-05 | Publish the extension on the Chrome Web Store. | M | P1 |
| FR-EXT-06 | Show today's reminders and rank in the extension popup. | L | P2 |

---

## 3. Non-Functional Requirements (Planned)

### 3.1 Privacy & Consent

| ID | Requirement |
|---|---|
| NFR-PRV-01 | No student data shall be visible to partners without the student's explicit opt-in, revocable at any time. |
| NFR-PRV-02 | Partner access shall be read-only and limited to profile, skills, projects and resume. |
| NFR-PRV-03 | All partner access shall be audit-logged and reviewable by admins. |
| NFR-PRV-04 | Data handling shall follow India's Digital Personal Data Protection Act, 2023 (consent, purpose limitation, deletion on request). |

### 3.2 Reliability & Availability

| ID | Requirement |
|---|---|
| NFR-AVL-01 | Target 99.5% monthly uptime. |
| NFR-AVL-02 | Daily automated database backups with 7-day retention (Supabase Pro). |
| NFR-AVL-03 | The database shall never pause for inactivity (paid tier). |
| NFR-AVL-04 | Failed syncs for a platform shall retry and not block other platforms or students. |
| NFR-AVL-05 | Error monitoring and alerting for API and cron failures. |

### 3.3 Performance

| ID | Requirement |
|---|---|
| NFR-PRF-06 | Pages shall load in under 2.5 s (LCP) on a 4G phone. |
| NFR-PRF-07 | Project gallery and partner search shall return results in under 1 s for 800 students. |
| NFR-PRF-08 | The daily sync for 800 students across all platforms shall finish within 30 minutes. |

### 3.4 Scalability

| ID | Requirement |
|---|---|
| NFR-SCL-01 | Support up to 2,000 students (other departments) without re-architecture. |
| NFR-SCL-02 | Support adding new clubs through configuration, not code changes. |

### 3.5 Usability & Accessibility

| ID | Requirement |
|---|---|
| NFR-USE-05 | Meet WCAG 2.1 AA for contrast, keyboard navigation and screen-reader labels. |
| NFR-USE-06 | Optional light theme. |

### 3.6 Maintainability

| ID | Requirement |
|---|---|
| NFR-MNT-05 | Automated tests for points calculation, access control and sync logic, run in CI before deploy. |
| NFR-MNT-06 | Staging environment separate from production. |

---

## 4. Tech Stack — Planned Changes

The v1 stack stays (see [SRS-built.md §5](SRS-built.md#5-tech-stack)). Additions:

| Need | Planned choice |
|---|---|
| Hosting tier | Vercel Pro (longer function limits, commercial use) |
| Database tier | Supabase Pro (8 GB, daily backups, no pausing) |
| Email | Resend (transactional email) |
| Search | PostgreSQL full-text search + tags (no extra service at this scale) |
| Analytics charts | Recharts or similar React chart library |
| Monitoring | Vercel logs + error tracking (e.g. Sentry free tier) |
| Testing | Vitest for unit tests, Playwright for key flows |
| New data sources | Codeforces API, GitHub repo API, LeetCode topic tags |

### 4.1 New data entities

| Entity | Fields (main) |
|---|---|
| `roles` | id, name, description |
| `skills` | id, role_id, name, level, resources |
| `student_skills` | student, skill, status (self / evidenced / verified), evidence links |
| `projects` | id, title, description, tags, repo_url, demo_url, images, visibility |
| `project_members` | project, student, role |
| `profiles` | student, visibility, grad year, preferred roles, availability |
| `partners` | id, company, email, invited_by |
| `partner_access_log` | partner, student, viewed_at |
| `consents` | student, scope, granted_at, revoked_at |

---

## 5. Cost Estimate for 800 Students

| Service | Plan | Monthly |
|---|---|---|
| Vercel | Pro | $20 (~₹1,760) |
| Supabase | Pro | $25 (~₹2,200) |
| Clerk | Free (well above 800 users) | ₹0 |
| Google Drive / Calendar APIs | Free | ₹0 |
| Domain | .in / .com yearly | ~₹70 |
| **Core total** | | **~₹4,030 / month (~₹48,000 / year)** |
| Resend (optional, weekly digests) | Pro | $20 (~₹1,760) |
| Clerk Pro (optional, branding) | Pro | $25 (~₹2,200) |
| Chrome Web Store | One-time | $5 (~₹440) |

Prices are approximate list prices at ~₹88 per US dollar; check vendor pricing pages before budgeting.

---

## 6. Roadmap

| Phase | Timeline | Deliverables |
|---|---|---|
| P1 | Months 1–3 | Infra upgrade, projects showcase, student profile, skill-mapping v1, email digests, Codeforces, Chrome Web Store |
| P2 | Months 4–6 | Skill verification, faculty analytics, partner access with consent, more platforms, automated tests + staging |

---

## 7. Open Questions for Partners

1. Which roles and skill lists matter most for your hiring?
2. Which student data helps you shortlist (skills, projects, coding stats, CGPA, availability)?
3. Would your team review the platform, mentor, or post challenges?
4. Can you support hosting costs through credits or a sponsored subscription?
