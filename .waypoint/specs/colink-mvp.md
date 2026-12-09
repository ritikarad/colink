# Specification: CoLink MVP

> Everyone in your orbit, in one place — a private second brain plus a public
> intro and Q&A board for CoPoint people.

| | |
|---|---|
| Status | Draft — clarified 2026-12-08 (navigation direction, QOC-frame-001); pending lead validation (G1) |
| Owner | Ritika Radhakrishnan |
| Inputs | `discovery.md`, `brainstorm-app-scope.md` (D1–D10) |
| Date | 2026-12-08 |

## Overview

### Problem Statement
New hires at CoPoint meet many colleagues in 1:1s and quickly lose track of who
works on what, the questions they meant to ask, and what they have learned.
Keka holds the official HR record; nothing holds the personal notebook, and
there is no low-stakes place for a new hire to ask "how do we do X here?".

### Solution in one paragraph
CoLink has two zones. The **public zone** gives every CoPoint member an introduction
(snippet, profile picture, quirky-question answers, birthday, recent finds) listed on
**People**, and **CoAsk** — Reddit for CoPoint: tagged questions, anyone answers, everyone
votes up or down, the most helpful answers rise. The **private zone** is a personal notebook:
questions, notes and 1:1s for each person, to-dos, reminders, a vision for the month and
learnings — visible only to the owner, labelled "Only you" wherever it appears. The **Orbit
Map** shows who to reach out to, based on the 1:1s the owner has logged.

**Navigation (QOC-frame-001):** CoLink (home) · My Introduction · People · CoAsk · Orbit Map;
account menu in the rail footer.

### Success Metrics
| Metric | Target (first cohort) |
|---|---|
| New hires who log a 1:1 or question with ≥ 5 people in their first 2 weeks | ≥ 70% |
| Q&A questions with a first answer within 24 h | ≥ 60% |
| Q&A questions with an accepted answer within 7 days | ≥ 40% |
| New hires active (any write) in ≥ 3 of their first 4 weeks | ≥ 50% |
| Private-data leaks (private item visible to non-owner) | 0 |

### Bounded contexts & phases
| Phase | Context | Zone | Prefix |
|---|---|---|---|
| 1 | Identity & Access | — | `ID` |
| 2 | Profile & Intro (*My Introduction*, *People*) | Public | `PR` |
| 3 | Notebook (private side of *People*, *Orbit Map*) | Private | `NB` |
| 4 | Q&A board (*CoAsk*) | Public | `QA` |
| 5 | Personal growth (*CoLink* home, learnings) | Private | `PG` |
| 6 | Insights | Viewer-scoped | `IN` |

## User Scenarios

### Personas

**Nisha — new hire (primary).** Week 1–12 at CoPoint, consultant. Has 3–6 1:1s
a week, lots of names to remember, hesitant to ask "basic" questions in Teams.
Needs: fast capture after a 1:1, a place to park questions, a way to find who
knows what. Success: walks into every 1:1 prepared.

**Arjun — experienced member (secondary).** 2+ years at CoPoint. Gets the same
questions from every new hire. Needs: an intro that says what he works on and
what to ask him about; a place where answering once helps every future hire.
Success: fewer repeated DMs, visible credit for helping.

**Shruti — mentor / buddy (secondary).** Experienced member assigned to guide
new hires. Uses the Q&A board and intros like Arjun; has no access to a
mentee's private notebook. Success: sees mentees' public questions get answered.

### Scenarios

**S1 — Sign up** *(ID)*
Given Nisha has a CoPoint email address
When she signs up with that email and a password
Then she has an account and is asked to create her intro.

**S2 — Create intro** *(PR)*
Given Nisha is signed in and has no intro
When she writes her snippet, uploads a profile picture and answers at least one quirky question
Then her introduction is visible to every member on People.

**S3 — Capture a 1:1** *(NB)*
Given Nisha just finished a 1:1 with Arjun
When she views Arjun on People and logs a 1:1 with notes
Then Arjun's page shows his public introduction followed by her "Only you" section with the 1:1
And no other member can see the 1:1 or the notes.

**S4 — Park a question for a person** *(NB)*
Given Nisha is on her CoLink home page
When she creates "How do we estimate CRs?" as a question for Arjun
Then it appears as open on her home page and in the "Only you" section of Arjun's page
And when she marks it answered with the answer text, it moves to answered.

**S5 — Prepare for a 1:1** *(NB)*
Given Nisha has a 1:1 with Arjun tomorrow
When she views Arjun on People
Then she sees, under "Only you", her last 1:1 notes with him and all open questions for him.

**S6 — Ask on CoAsk** *(QA)*
Given Nisha is signed in
When she asks "Where do I log time for internal projects?" with tag `timesheets`
Then every member can view it on CoAsk.

**S7 — Answer and accept** *(QA)*
Given Nisha's question is on the board
When Arjun answers it and Shruti votes the answer up (another answer is voted down)
And Nisha accepts Arjun's answer
Then the question shows as answered with Arjun's answer pinned first, the rest by score.

**S8 — Follow-up reminder** *(PG)*
Given Nisha wants to catch up with Shruti in two weeks
When she creates a reminder linked to Shruti for a date
Then on that date the reminder appears as due on her CoLink home page.

**S9 — Publish a learning** *(PG → QA)*
Given Nisha has a private learning "How to request a laptop"
When she publishes it
Then a new CoAsk question with her own accepted answer is created from it
And the original learning stays private and records that it was published.

**S10 — Who to ask** *(IN)*
Given members have intros listing what they work on
When Nisha searches "RevOps"
Then she sees members whose intro matches, Q&A posts that match,
and her own private items that match — and never anyone else's private items.

**S11 — Privacy boundary** *(all)*
Given Arjun is signed in
When he attempts to open any of Nisha's private items by URL or API
Then he receives a not-found response that does not reveal the item exists.

**S12 — Orbit Map** *(NB)*
Given Nisha logged a 1:1 with Arjun 4 weeks ago and has never logged one with Priya
When she opens the Orbit Map
Then Priya is listed under "Never met", Arjun under "Not talked in 3+ weeks",
and people she logged a 1:1 with in the last 3 weeks under "Recently talked".

**S13 — Monthly vision** *(PG)*
Given it is December and Nisha has no vision for December
When she writes "It's the end of my first month. I know who owns what on the WayPoint team, my
capstone has gone through every phase, and I'm contributing to a client project."
Then it shows at the bottom of her CoLink home page as "Vision for December"
And November's vision stays viewable in her past visions.

## Functional Requirements

Priority: **M** must · **S** should · **C** could. MVP = all M and S in phases 1–5.

### Phase 1 — Identity & Access (`ID`)
| ID | Requirement | P |
|---|---|---|
| ID-FR-1 | Sign up with email + password; email domain restricted to CoPoint domains (configurable allowlist) | M |
| ID-FR-2 | Log in / log out; session persists across browser restarts until logout or expiry | M |
| ID-FR-3 | Password policy: ≥ 12 chars, checked against a breached-password list | M |
| ID-FR-4 | Email verification before first use | S |
| ID-FR-5 | Password reset by emailed link | S |
| ID-FR-6 | Account deletion by the owner (see QA-FR-12 for public content) | S |
| ID-FR-7 | Admin role flag (for moderation, QA-FR-11) | S |

### Phase 2 — Profile & Intro (`PR`) — public
| ID | Requirement | P |
|---|---|---|
| PR-FR-1 | Each account has one introduction: display name, role, team, start date, snippet (short free text, ≤ 500 chars) | M |
| PR-FR-2 | Quirky-question answers from a fixed prompt set (e.g. *Ask me about*, *What I work on*, *Fun fact*, *Best way to reach me*); each optional, at least one to finish the introduction | M |
| PR-FR-3 | People: list of all introductions plus the owner's private person entries (marked "Only you"); search by name, filter by team, sort by name / start date | M |
| PR-FR-4 | View any member's introduction (on People) | M |
| PR-FR-5 | Edit own introduction on My Introduction; only the owner can edit | M |
| PR-FR-6 | "New here" badge for members whose start date is within the last 90 days | S |
| PR-FR-7 | Profile picture: required to finish the introduction (not to log in); JPEG/PNG/WebP ≤ 5 MB, cropped square, metadata stripped; replace any time | M |
| PR-FR-8 | Birthday: day and month only (no year), optional, public on the introduction; People shows "Birthday today / this week" | S |
| PR-FR-9 | Recent finds: short public posts on the owner's introduction (text ≤ 280 chars + optional link), newest first; owner creates, edits, deletes | S |
| PR-FR-10 | An introduction is "finished" once it has snippet, picture and ≥ 1 quirky answer; until then it is not listed on People and My Introduction shows what is missing | M |

### Phase 3 — Notebook (`NB`) — private
| ID | Requirement | P |
|---|---|---|
| NB-FR-1 | Person entry for a member is created automatically the first time the owner adds a question, note or 1:1 about them; for someone not on CoLink the owner creates one manually: name (required), role, team, works on, where/when met | M |
| NB-FR-2 | A manual person entry can be linked to a member's introduction later (when they join); the person page then shows the public introduction above the "Only you" section | M |
| NB-FR-3 | Edit / delete own person entries (deleting removes its questions, notes and 1:1 links) | M |
| NB-FR-4 | Log a 1:1: date, one or more people, notes | M |
| NB-FR-5 | Create a question for a person (from CoLink home or the person page); lifecycle open → answered (answer text, answered date); reopen allowed | M |
| NB-FR-6 | Person page "Only you" section: last 1:1 notes, all 1:1s, notes, open and answered questions for that person | M |
| NB-FR-7 | People can be sorted by last met (owner's 1:1s) | M |
| NB-FR-8 | All notebook items are visible only to their owner | M |
| NB-FR-9 | Turn a question for a person into a CoAsk question (owner action, copies text only, no person name) | C |
| NB-FR-10 | Orbit Map: owner-only ranked list in three groups — *Never met* (members and person entries with no logged 1:1), *Not talked in 3+ weeks*, *Recently talked*; within a group sorted by days since last 1:1, oldest first; each row shows open-question count and links to the person page | M |
| NB-FR-11 | Orbit Map groups update immediately when a 1:1 is logged, edited or deleted (derived from 1:1 dates, no manual status) | M |

### Phase 4 — CoAsk (`QA`) — public
| ID | Requirement | P |
|---|---|---|
| QA-FR-1 | Ask a question: title, body (markdown), 1–5 tags | M |
| QA-FR-2 | Answer a question (markdown); any member can answer | M |
| QA-FR-3 | Asker accepts one answer; may change the accepted answer | M |
| QA-FR-4 | Vote up or down on questions and answers; one vote per member per post; change or remove own vote; no voting on own posts; score = ups − downs, shown on every post | M |
| QA-FR-5 | CoAsk list: filter by tag and by unanswered; sort by top score (default) / newest | M |
| QA-FR-6 | Question detail: accepted answer first, then by score, ties newest first | M |
| QA-FR-7 | Author edits / deletes own question or answer; a question with answers can be edited but not deleted | M |
| QA-FR-8 | Comment on a question or answer | S |
| QA-FR-9 | "My questions" and "My answers" views | S |
| QA-FR-10 | Tag list with question counts | S |
| QA-FR-11 | Admin can hide a post (soft, reversible) | S |
| QA-FR-12 | On account deletion, the member's public posts remain, attributed to "Former member" | S |
| QA-FR-13 | Ask anonymously | C (open question OQ-1) |

### Phase 5 — Personal growth (`PG`) — private
| ID | Requirement | P |
|---|---|---|
| PG-FR-1 | To-dos: create, complete, reopen, delete; optional due date | M |
| PG-FR-2 | Reminders: text + due date, optionally linked to a person; dismiss / snooze | M |
| PG-FR-3 | CoLink home page shows, in order: due and overdue reminders, open to-dos, open questions for people, and at the bottom "Vision for {month}" (in-app only) | M |
| PG-FR-4 | Monthly vision: one vision per calendar month, free text ≤ 500 chars; edit during the month; mark achieved; past visions kept and viewable (label renamed from "goal", QOC-growth-001) | M |
| PG-FR-5 | Learnings: title, body, tags, optional links to people; listed in an "Only you" section on My Introduction | M |
| PG-FR-6 | Publish a learning to CoAsk as a self-answered question; learning stays private and records the published link | S |
| PG-FR-7 | All personal-growth items are visible only to their owner | M |

### Phase 6 — Insights (`IN`) — viewer-scoped, post-MVP
| ID | Requirement | P |
|---|---|---|
| IN-FR-1 | Global search over public intros, public Q&A, and the viewer's own private items | S |
| IN-FR-2 | "Who to ask": rank members by match against intro "works on" / "ask me about" and accepted answers by tag | S |
| IN-FR-3 | Weekly recap on the CoLink home page: people met, questions opened/answered, learnings added | C |
| IN-FR-4 | AI summary of a 1:1's notes (opt-in per note; see NFR-SEC-7) | C |
| IN-FR-5 | Microsoft 365 directory lookup to prefill a person entry (needs admin consent) | C (v1.1) |

## Non-Functional Requirements

### Security & privacy
- **NFR-SEC-1** Every private item carries an owner id; every read and write of a private item checks ownership in the domain/application layer, not only in the UI.
- **NFR-SEC-2** Requests for another member's private item return not-found (no existence leak).
- **NFR-SEC-3** Passwords hashed with a memory-hard algorithm (argon2id or scrypt); sessions in httpOnly, Secure, SameSite cookies; CSRF protection on state-changing requests.
- **NFR-SEC-4** Login and sign-up rate-limited per IP and per account.
- **NFR-SEC-5** Markdown in Q&A and notes rendered with sanitisation (no raw HTML/script).
- **NFR-SEC-6** All inputs validated at the presentation boundary; parameterised queries only.
- **NFR-SEC-7** AI features (Phase 6) send private notes to a model provider only on explicit per-use opt-in; no notes used for training.
- **NFR-SEC-8** No secrets in source control; configuration via environment variables.

### Performance
- **NFR-PERF-1** p95 page response ≤ 500 ms for lists up to 500 items per user.
- **NFR-PERF-2** Capture a question or 1:1 for a person in ≤ 3 interactions from the CoLink home page.
- **NFR-PERF-3** Profile pictures served resized (≤ 256 px) from storage with caching; uploads limited to 5 MB.

### Accessibility & UX
- **NFR-A11Y-1** WCAG 2.2 AA.
- **NFR-UX-1** Responsive down to 360 px width (capture on a phone after a 1:1).
- **NFR-UX-2** UI follows `design-constitution.md` (canonical verbs, budgets, tokens, empty states).
- **NFR-UX-3** CoPoint brand exactly as in `.claude/rules/brand.md` / `design/tokens/colink.tokens.json` (navy single accent, Cabin 400/600, CoPoint AI logo).

### Code quality
- **NFR-CODE-1** Every source file ≤ 465 lines; centralised API client and data access; shared components, hooks and helpers reused — see `.claude/rules/code-structure.md`.

### Quality & operations
- **NFR-OPS-1** Deployed on Vercel; separate development and production environments.
- **NFR-OPS-2** Domain logic covered by unit tests; each use case has at least one test for the privacy rule.
- **NFR-OPS-3** Errors logged with context but never with private note content.

## Compliance Review

| Area | Finding | Requirement |
|---|---|---|
| Personal data about third parties | Colleague cards and 1:1 notes hold opinions about named employees who did not consent | Private-only (NB-FR-8); deletion of own data (ID-FR-6); inform users in-app that notes are personal and should stay professional; confirm policy with lead/HR (OQ-4) |
| Data protection law | Employee personal data; applicable regime depends on where members are (e.g. India DPDP Act 2023, GDPR for EU staff) | Purpose limitation, deletion on request, data stored in a region approved by CoPoint (OQ-5) |
| Data export | Users may want their notebook back | Export own data — C, post-MVP |
| Public content | Q&A could expose client-confidential details | Guidance text on the ask form ("no client-confidential info"); admin hide (QA-FR-11) |
| AI processing | Sending notes to a third-party model | NFR-SEC-7; disabled by default |
| Profile pictures | Personal data, public to all members | Image metadata (EXIF/GPS) stripped on upload; owner replaces it; removed with the account (ID-FR-6) |
| Birthdays | Personal data, public | Day + month only, optional, owner can clear it any time |
| Authentication | Email/password rather than corporate SSO | Domain allowlist (ID-FR-1), breached-password check, rate limiting; revisit SSO when M365 lookup lands |

## Out of Scope (MVP)
- Microsoft SSO and Microsoft 365 / Keka / Outlook integration (M365 lookup is v1.1)
- Email or push notifications (reminders are in-app only)
- Sharing private notebook items with anyone, including mentors
- Org chart, a graphical orbit view (the Orbit Map is a ranked list in the MVP), "starter pack" for the next hire
- Mobile native apps
- Real-time chat or DMs

## Open Questions
- [ ] **OQ-1** Anonymous questions on the Q&A board? (psychological safety vs. accountability)
- [ ] **OQ-2** Who are admins/moderators, and what can they do beyond hiding posts?
- [ ] **OQ-3** Can a member hide their intro, or is it always public?
- [ ] **OQ-4** Does HR/lead accept storing personal notes about colleagues? (G1)
- [ ] **OQ-5** Data residency requirement for hosting/database?
- [x] **OQ-6** Resolved 2026-12-08: screens say **person** / **People**; "teammate" and "colleague" are banned in UI copy. The domain renames Colleague → Person too (plan ADR-013), so code and screens share one word. "Member" stays the role of a logged-in employee.
- [ ] **OQ-7** Which CoPoint email domains are allowed?

## Clarifications — 2026-12-08 (developer direction, QOC-frame-001)

| # | Question | Answer (Ritika, defaults accepted) | Requirements touched |
|---|---|---|---|
| C1 | What is the Orbit Map? | Owner-only ranked list from logged 1:1s: never met / not talked in 3+ weeks / recently talked. Visual orbit later. | NB-FR-10, NB-FR-11, S12 |
| C2 | Where do private person items live without a Notebook menu entry? | On the person's page in People, under an "Only you" section; questions also on CoLink home. Manual entries for people not on CoLink stay. | PR-FR-3, NB-FR-1…7, S3–S5 |
| C3 | Birthday visibility? | Day + month only, optional, public on the introduction. | PR-FR-8 |
| C4 | Mandatory profile picture? | Required to finish the introduction, not to log in. Needs file storage → architecture update (ADR). | PR-FR-7, PR-FR-10, NFR-PERF-3 |
| C5 | "Recent Notes" on My Introduction? | Renamed **Recent finds** (public) — "notes" stays private. | PR-FR-9 |
| C6 | CoAsk downvotes? | Up and down votes, score = ups − downs, shown; ranked by score; no voting on own posts. | QA-FR-4…6 |
| C7 | Visions vs monthly goal; where do learnings go? | One vision per month on CoLink home, past visions kept (2026-12-08: labelled "vision", not "goal" — QOC-growth-001); learnings in an "Only you" section on My Introduction. | PG-FR-3…5, S13 |
| C8 | Teammate / colleague / person? | **person** in copy, **People** in the menu; teammate and colleague banned. | OQ-6 |
| C9 | Menu? | CoLink · My Introduction · People · CoAsk · Orbit Map; account menu in the footer. | Overview |

**Downstream impact:** the approved plan needs an update — picture storage (new port + adapter,
ADR-011), recent finds and birthday in profile, down-votes in qa, monthly goal replacing vision in
growth, orbit read model and implicit person entries in notebook. Run `/waypoint.architect`.

---

_Generated by WayPoint — Product Manager · Domain-Driven Design_
