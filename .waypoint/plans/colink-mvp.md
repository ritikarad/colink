# Technical Plan: CoLink MVP

> Architecture plan for `.waypoint/specs/colink-mvp.md`. Status: **approved** by Ritika Radhakrishnan, 2026-12-08 — decisions
> ADR-001…ADR-010 below approved.
> **Revision 2 — approved by Ritika, 2026-12-08** for spec clarifications C1–C9: ADR-011…014, People and
> Orbit Map in notebook, Colleague renamed Person, up/down votes, monthly goal replaces vision,
> profile picture/birthday/recent finds. Phases 0–1 code is unaffected.
> **Amendment 2026-12-08 (QOC-growth-001, directed by Ritika):** the monthly item is called **vision**, not
> goal — `MonthlyGoal` → `MonthlyVision`, `/api/growth/goals` → `/api/growth/visions`, `useCurrentVision` →
> `useCurrentVision`. Structure and rules unchanged; no code exists yet for growth.

## Architecture Alignment

- **Pattern**: Domain-Driven Design, six bounded contexts, layered per context
  (domain → application → infrastructure; presentation on top). Modular monolith: one deployable,
  boundaries enforced by lint, not by network.
- **Stack**: Next.js (App Router) + TypeScript · Postgres (Neon via Vercel) · Drizzle ORM ·
  Better Auth (email + password) · TanStack Query · Zod · Tailwind + Radix primitives
  (shadcn-style) · Vitest + PGlite · Playwright · Biome · dependency-cruiser.
- **Binding rules**: `.claude/rules/constitution.md`, `design-constitution.md`, `brand.md`,
  `code-structure.md` (≤ 465 lines/file, centralised API, reuse).

## Step 1 — Requirements through an architect's eyes

| Driver | Source | Architectural consequence |
|---|---|---|
| Private items never visible to others; not-found on foreign access | NB-FR-8, PG-FR-7, NFR-SEC-1/2, S11 | Ownership is a **domain invariant** and every private repository method takes `ownerId` — there is no API to load a private item without one |
| Public zone must not depend on private zone | brainstorm §3 | Import rules (dependency-cruiser) + separate Postgres schemas per context |
| Only private → public flow is "publish learning" | PG-FR-6 | A port in `growth` (`QuestionPublisher`) implemented by an adapter that calls `qa`'s application layer |
| Email + password, CoPoint domains only | ID-FR-1..5, NFR-SEC-3/4 | Proven auth library behind an identity port; domain allowlist as a domain policy |
| Centralised API, hooks, reuse, ≤ 465 lines | code-structure.md | One `apiClient`, one `defineRoute` wrapper, one hook per file, CI line-count check |
| Exact CoPoint brand | brand.md | Tokens → one `tokens.css`; Tailwind theme reads only CSS variables |
| Vercel hosting | config.yaml | Serverless-friendly Postgres driver (Neon), no long-running workers; reminders computed on read |
| Phases ship per context | brainstorm D9 | Each context is a self-contained folder; Phase 0 builds the shared foundation once |

## File Structure

```
src/
├─ app/                                  # PRESENTATION (Next.js routes only — thin)
│  ├─ (auth)/sign-up/page.tsx, log-in/page.tsx, reset-password/page.tsx
│  ├─ (app)/layout.tsx                   # frame: left rail (logo, nav), auth guard
│  ├─ (app)/page.tsx                     # CoLink home: composes growth + notebook hooks
│  ├─ (app)/introduction/…               # My Introduction: profile UI + growth learnings ("Only you")
│  ├─ (app)/people/…                     # People list + person page (notebook composes profile)
│  ├─ (app)/coask/…                      # CoAsk screens (qa)
│  ├─ (app)/orbit/page.tsx               # Orbit Map (notebook read model)
│  ├─ (app)/account/page.tsx             # account page (identity)
│  └─ api/
│     ├─ auth/[...all]/route.ts          # Better Auth handler
│     └─ {context}/…/route.ts            # each = defineRoute({...}) → use case
├─ contexts/
│  ├─ identity/   { domain, application, infrastructure }
│  ├─ profile/    { domain, application, infrastructure, ui/{components,hooks} }
│  ├─ notebook/   { domain, application, infrastructure, ui/{components,hooks} }
│  ├─ qa/         { domain, application, infrastructure, ui/{components,hooks} }
│  ├─ growth/     { domain, application, infrastructure, ui/{components,hooks} }
│  └─ insights/   { application, infrastructure, ui }        # Phase 6, read models only
└─ shared/
   ├─ domain/          Result, DomainError types, Id (uuid v7), OwnerId, Clock, Text VOs
   ├─ application/     Actor (accountId, isAdmin), UseCase type, pagination
   ├─ infrastructure/  db/client.ts, db/schema.ts (re-exports context schemas),
   │                   env.ts (zod-validated), logger.ts (redacts note content), clock.ts
   ├─ http/            define-route.ts (session → Actor, zod parse, error → status map),
   │                   api-error.ts (wire error shape)
   ├─ ui/
   │  ├─ components/ui/   Button, Input, Textarea, Select, Dialog, Drawer, Card, Badge,
   │  │                   Avatar, EmptyState, Toast, PageHeader, ListToolbar, Markdown, Tabs
   │  ├─ components/      AppFrame, MenuRail, FormField, ConfirmDialog, TagInput
   │  ├─ hooks/           useApiQuery, useApiMutation, useToast, useDebounce, useDisclosure
   │  └─ lib/             api-client.ts, query-keys.ts, routes.ts, format.ts, cn.ts
   ├─ validation/      zod schemas shared by forms and route handlers (per context subfolder)
   └─ styles/          tokens.css (from design/tokens/colink.tokens.json), globals.css
drizzle/               generated migrations
tests/e2e/             Playwright, one spec per scenario S1–S11
scripts/check-size.mjs # fails if any source file > 465 lines
.dependency-cruiser.cjs
```

## Component Design

### Layer responsibilities (every context)
| Layer | Contains | May import |
|---|---|---|
| `domain/` | aggregates, entities, VOs, domain services, events, repository **interfaces** | `shared/domain` only |
| `application/` | one use case per file (`create-colleague.ts`), ports, DTOs | own `domain`, `shared/domain`, `shared/application` |
| `infrastructure/` | Drizzle schema + repositories + mappers, adapters for ports | own `application`/`domain`, `shared/infrastructure` |
| `ui/` | context components and hooks | `shared/ui`, `shared/validation`, own DTO types |
| `src/app/api` | `defineRoute` handlers | a context's `application` + composition root |

**Composition root:** `contexts/{ctx}/infrastructure/container.ts` wires repositories and adapters
into use cases; route handlers import use cases only from there.

### Cross-context relationships (context map)
```
identity ──(AccountId)──► profile, notebook, qa, growth        [upstream, published id only]
profile  ──(MemberDirectory port, read public intro)──► notebook   [notebook is downstream; People +
                                                                     Orbit Map are composed HERE]
notebook ──(PersonLookup port, same owner)──► growth               [reminders/learnings link people]
growth   ──(QuestionPublisher port → qa application)──► qa         [the only private→public flow]
insights ──(read-only query ports)──► profile, qa, notebook*, growth*  (*viewer's own only)
FORBIDDEN: profile → notebook|growth · qa → notebook|growth · any context → another's domain/infrastructure
```
**Screen composition (rev 2).** Pages that mix contexts compose them in `src/app` from each
context's `ui/` hooks — CoLink home (growth due items + notebook open questions + growth vision),
My Introduction (profile intro + growth learnings). No context imports another context's `ui/`.
Lists that must be merged and sorted server-side (People, Orbit Map) are composed in **notebook**,
the private side, which is allowed to read profile; the public side never learns who you met.

### Centralised request path (code-structure §2)
```
Component ─► useXxx hook ─► useApiQuery/useApiMutation ─► apiClient (shared/ui/lib)
   ─► /api/{ctx}/… route.ts ─► defineRoute (session→Actor, zod, errors)
   ─► use case (application) ─► domain aggregate ─► repository (infrastructure, Drizzle)
```
- `apiClient`: `get/post/patch/put/delete<T>(path, body?)`, same-origin cookies, parses the wire
  error into `ApiError` with `code`, `message`, `field`.
- `query-keys.ts`: one factory per context (`qk.notebook.colleague(id)`); `routes.ts`: every API
  path built in one place.
- `defineRoute({ method, auth: 'member'|'admin'|'public', body?, query?, handler })`.

## Data Model

Postgres schema per context (`identity`, `profile`, `notebook`, `qa`, `growth`) so ownership of
tables is visible in SQL. IDs are UUID v7. All timestamps `timestamptz`. Cross-context references
are plain ids (no foreign keys across schemas except to `identity.user`).

### identity (generic — Better Auth owns the tables)
- Tables: `user` (+ `role`: member|admin), `session`, `account`, `verification`.
- Domain: `EmailDomainPolicy` (VO list from env `ALLOWED_EMAIL_DOMAINS`) — `allows(email)`;
  `PasswordPolicy` — length ≥ 12, breached check through `BreachedPasswordChecker` port
  (adapter: HIBP k-anonymity range API).
- Published to others: `AccountId`, `Actor { accountId, isAdmin }`.

### profile — aggregate **Member** (id = AccountId) — the member's introduction
| Field | Type | Rule |
|---|---|---|
| displayName | `DisplayName` VO | 1–80 chars, trimmed |
| role, team | `ShortText` VO | ≤ 80 |
| startDate | date | not in the future (Clock) |
| snippet | `LongText` VO | ≤ 500 |
| quirkyAnswers | `QuirkyAnswer[]` VO (`promptKey`, `text` ≤ 280) | one per prompt, prompt from fixed `QuirkyPrompt` set ("What I work on" is a prompt) |
| birthday | `Birthday` VO (`day`, `month`) ? | valid day for month (29 Feb allowed), no year |
| picture | `PictureRef` VO (`version`, `updatedAt`) ? | set only by `SetProfilePicture` after processing |
Behaviour: `createIntro`, `editIntro(actor, changes)` (owner only), `answerQuirky`, `clearQuirky`,
`setBirthday`/`clearBirthday`, `setPicture(ref)`, `isFinished()` (snippet + picture + ≥ 1 answer),
`missingForFinish()` (for My Introduction), `isNewHere(clock)` (≤ 90 days),
`birthdayWithin(days, clock)`. Events: `IntroCreated`, `IntroEdited`, `IntroFinished`.
- **ProfilePicture** (table `profile.picture`, PK memberId, FK → `identity.user` ON DELETE CASCADE):
  `bytes` (WebP 256×256), `version`. Written through the `PictureStore` port; the upload use case
  runs the `ImageProcessor` port first (decode, square-crop, resize, re-encode — which drops EXIF/GPS;
  JPEG/PNG/WebP only, ≤ 5 MB). See ADR-011.
- **RecentFind** aggregate: authorId, text ≤ 280, `url?` (`SafeUrl` VO: http/https only), createdAt.
  `edit`, `delete` (author only). Listed newest first on the introduction.
- **MemberDirectory** (published read port) lists **finished** introductions only.

### notebook — private; every aggregate has immutable `ownerId`
Renamed in rev 2: **Colleague → Person** so code and screens share one word (ADR-013).
- **Person**: `linkedMemberId?` **or** manual fields — name (required when unlinked), role, team,
  worksOn, metAt (`MetAt` VO); notes (`LongText` ≤ 10 000). Behaviour: `edit`, `linkToMember`,
  `unlink`. Invariants: owner never changes; **at most one Person per (owner, member)** (unique index).
  `Person.forMember(owner, memberId)` is used by `EnsurePersonForMember`, which every use case that
  targets a member calls first — the entry is created on the first question, note or 1:1 (NB-FR-1).
- **OneOnOne**: date, `personIds` (≥ 1, same owner), notes. `addPerson`, `removePerson` (not the
  last), `editNotes`.
- **PersonQuestion**: personId, text, status `open|answered`, answer?, answeredAt?.
  `markAnswered(answer, clock)`, `reopen()`.
- **PersonRef** VO used by the API: `m_{memberId}` (a member, entry may not exist yet) or
  `p_{personId}` (a manual entry). Resolved by notebook; a foreign `p_` id → NotFound.
- **People** (read model): finished introductions from `MemberDirectory` ⨝ the owner's Person
  entries (left join on linkedMemberId) ∪ the owner's manual entries, with `lastMetOn` and
  `openQuestionCount`. Search/filter/sort applied after the merge; ≤ a few hundred members, so the
  directory is read whole per request and cached for 60 s.
- **PersonPage** (read model, replaces PrepCard): public introduction (if linked) + "Only you"
  section: last 1:1 notes, all 1:1s, notes, open and answered questions.
- **OrbitMap** (read model): People rows grouped by the `OrbitPolicy` domain service —
  `never-met` (no 1:1), `drifting` (last 1:1 ≥ 21 days ago), `recent` (< 21 days); inside a group,
  oldest last-met first. Computed on read from 1:1 dates, so it is always current (NB-FR-11).
- Repositories: `findById(ownerId, id)`, `list(ownerId, query)`, `save(entity)`, `delete(ownerId, id)`
  — **no method without `ownerId`**; a foreign id returns `null` → `NotFound`.

### qa — public
- **Question** aggregate: authorId, title (10–150), body (markdown ≤ 20 000), `tags` (1–5 `Tag`
  VO: lowercase, `[a-z0-9-]`, ≤ 30), acceptedAnswerId?, hiddenAt?, score, answerCount.
  Behaviour: `edit(actor)` (author), `accept(actor, answer)` (author; answer belongs to question),
  `canDelete()` (only when answerCount = 0), `hide(actor)`/`unhide` (admin).
- **Answer** aggregate: questionId, authorId, body, hiddenAt?, score. `edit`, `delete` (author),
  `hide` (admin).
- **Vote** (table `qa.vote`, PK `(memberId, targetType, targetId)`, `value` ∈ {+1, −1});
  `VotingPolicy` domain service: no self-vote, one vote per member per post, casting the other
  value switches it, removing deletes it. `score` (= Σ value) on the post is updated in the same
  transaction by the delta. Ordering: accepted answer first, then score desc, then newest.
- **Comment** (S): targetType, targetId, authorId, body ≤ 600.
- Account deletion (QA-FR-12): posts kept; author rendered as "Former member" via profile lookup.

### growth — private; every aggregate has immutable `ownerId`
- **Todo**: text, dueOn?, status `open|done`. `complete`, `reopen`.
- **Reminder**: text, dueAt, personId?, status `pending|dismissed`, snoozedUntil?.
  `dismiss`, `snooze(until)`, `isDue(clock)` — due items are computed on read (no cron).
- **MonthlyVision**: `month` (`YearMonth` VO), text ≤ 500, achievedAt?.
  Unique per (owner, month). `edit(text, clock)` only while `month` is the current month or later;
  `markAchieved(clock)`; past visions are read-only history. Home shows the current month's vision.
- **Learning**: title, body, tags, personIds[], publishedQuestionId?.
  `markPublished(questionId)` (once only).
- Same owner-scoped repository contract as notebook.

### Domain events (in-process, MVP)
`IntroCreated`, `IntroEdited`, `IntroFinished`, `QuestionAsked`, `AnswerPosted`, `AnswerAccepted`,
`LearningPublished`. Dispatched after commit by a tiny in-process bus in `shared/application`;
Phase 6 search indexing subscribes. No external broker.

## API Contracts

Wire error: `{ "error": { "code": "not_found|validation|forbidden|conflict|unauthenticated",
"message": "…", "field"?: "…" } }`. Foreign private ids → **404 `not_found`** (never 403).
All bodies validated by the shared zod schema. Lists: `?cursor=&limit=` (default 25, max 100).

| Context | Method & path | Use case |
|---|---|---|
| identity | `* /api/auth/[...all]` | Better Auth (sign-up, log-in, log-out, verify, reset) |
| identity | `GET /api/me` · `DELETE /api/me` | current actor · delete account |
| profile | `GET /api/members/:id` | view one introduction (used by the person page) |
| profile | `GET /api/members/:id/picture?v=` | picture bytes, member-only, `Cache-Control: private, max-age=31536000, immutable` (version in URL) |
| profile | `GET /api/me/intro` · `PUT /api/me/intro` | own introduction (+ `missing[]`) · create/edit |
| profile | `PUT /api/me/intro/picture` (multipart) | set profile picture (processed, ≤ 5 MB) |
| profile | `GET/POST /api/me/finds` · `PATCH/DELETE /api/me/finds/:id` · `GET /api/members/:id/finds` | recent finds |
| notebook | `GET /api/people?q=&team=&sort=name\|start\|lastMet` | People (public intros ⨝ own entries) |
| notebook | `POST /api/people` | create manual person entry |
| notebook | `GET/PATCH/DELETE /api/people/:ref` | person page · edit/link · delete (`ref` = `m_…`/`p_…`) |
| notebook | `GET /api/orbit` | Orbit Map groups |
| notebook | `GET/POST /api/notebook/one-on-ones` · `PATCH/DELETE …/:id` | 1:1s (`personRefs[]`; ensures entries) |
| notebook | `GET/POST /api/notebook/questions` · `PATCH/DELETE …/:id` | questions for a person (`?status=open` for home); PATCH `{action:'answer',answer}` or `{action:'reopen'}` |
| qa | `GET/POST /api/qa/questions` | CoAsk list (tag, unanswered, sort=top\|new) · ask |
| qa | `GET/PATCH/DELETE /api/qa/questions/:id` | detail · edit · delete (409 if answered) |
| qa | `POST /api/qa/questions/:id/answers` · `PATCH/DELETE /api/qa/answers/:id` | answer · edit · delete |
| qa | `POST /api/qa/questions/:id/accept` `{answerId}` | accept answer |
| qa | `PUT/DELETE /api/qa/votes/:targetType/:targetId` `{value: 1\|-1}` | vote up/down · remove vote |
| qa | `GET /api/qa/tags` · `POST /api/qa/:targetType/:id/hide\|unhide` (admin) | tags · moderation |
| growth | `GET/POST /api/growth/todos` · `PATCH/DELETE …/:id` | to-dos |
| growth | `GET/POST /api/growth/reminders` · `PATCH/DELETE …/:id` | reminders (dismiss/snooze via PATCH action) |
| growth | `GET /api/growth/visions` · `GET/PUT /api/growth/visions/:yyyy-mm` · `POST …/:yyyy-mm/achieve` | monthly visions (history · current) |
| growth | `GET/POST /api/growth/learnings` · `PATCH/DELETE …/:id` · `POST …/:id/publish` | learnings · publish to Q&A |
| growth | `GET /api/growth/due` | CoLink home: due reminders + open to-dos |

Hooks mirror the table one-to-one (`usePeople`, `usePersonPage`, `useOrbitMap`, `useOpenQuestions`,
`useSetProfilePicture`, `useAskQuestion`, `useVote`, `useDueItems`, `useCurrentVision`, …), one file
each, in the context's `ui/hooks/`. Route paths go in `routes.ts`, keys in `query-keys.ts`.

## Technology Decisions (proposed ADRs)

| ADR | Decision | Choice | Rationale |
|---|---|---|---|
| 001 | Framework | **Next.js App Router, TypeScript** | Vercel-native; agent examples in this repo already assume it; TS catches cross-context contract drift (config says `javascript` — to update) |
| 002 | Data flow | **Route handlers + central `apiClient` + TanStack Query hooks** for all data; pages are thin | Satisfies code-structure §2 (one API path, hooks); one way to fetch instead of mixing RSC and server actions |
| 003 | Database | **Postgres on Neon** (Vercel integration), **Drizzle**, one pg schema per context | Same family as revops2; serverless driver; schemas make boundaries visible |
| 004 | Auth | **Better Auth**, email + password, behind identity port | Mature sessions, verification, reset, rate limiting, Drizzle adapter; avoids hand-rolled crypto; swap to Microsoft SSO later without touching other contexts |
| 005 | Privacy enforcement | Owner-scoped repositories + domain ownership checks + 404 on foreign ids | NFR-SEC-1/2 enforced structurally; Postgres RLS deferred (risk R1) |
| 006 | Boundaries | **dependency-cruiser** rules in CI | Makes "public never depends on private" and layer rules a failing build |
| 007 | File size | `scripts/check-size.mjs` in CI, max 465 lines | code-structure §1 as a gate |
| 008 | UI kit | Tailwind theme bound only to CSS variables from `colink.tokens.json`; Radix primitives in `shared/ui/components/ui` | Exact CoPoint brand; no raw hex; one primitive set |
| 009 | Markdown | `react-markdown` + `rehype-sanitize`, no raw HTML | NFR-SEC-5 |
| 010 | Testing | Vitest (domain + use cases on **PGlite**), Playwright e2e per scenario | Real Postgres semantics in tests without a server (as in revops2) |
| 011 | Picture storage (rev 2) | **Postgres `bytea`, 256 px WebP, behind `PictureStore` port**; processing with `sharp` behind `ImageProcessor` | ~20 KB per member; same database, region (OQ-5) and backups; deleted by FK cascade with the account; member-only route, no public URL. Alternatives: Vercel Blob (public unguessable URLs, second vendor, separate deletion), Cloudinary (third-party processing of personal photos). Swap later by replacing the adapter |
| 012 | People / Orbit Map composition (rev 2) | **Composed in notebook** via `MemberDirectory`; home and My Introduction composed in `src/app` from context hooks | Keeps "public never depends on private"; merge + sort by last met must be server-side. Alternative: a new `people` context (more wiring, no new rule enforced) |
| 013 | Ubiquitous language (rev 2) | Rename notebook `Colleague` → **`Person`** before any code exists | Ledger bans "colleague" on screens; one word in code and copy avoids a permanent translation (FP-1) |
| 014 | Votes (rev 2) | Signed `value` column + denormalised `score` updated by delta in the vote transaction | Cheap ranking by score; consistent under concurrent votes via `UPDATE … SET score = score + $delta` |

## Implementation Phases

Each phase ends with its e2e scenarios green and a deploy to the Vercel preview.
**Design gate per UI phase** (design constitution): `/waypoint.design-model {context}` ratifies the
seam ledger + object map, `/waypoint.design-flow` records CTAs and surfaces, and each new screen's
static mockup is approved before its code task starts.

| Phase | Scope | Exit criteria |
|---|---|---|
| 0 Foundation | Scaffold Next.js/TS, Biome, tokens.css + Tailwind theme, Cabin, logo, shared/ui primitives, AppFrame + MenuRail, apiClient, query keys, defineRoute, env, db client, Drizzle setup, PGlite test harness, check-size + dependency-cruiser in CI, Vercel project | Empty branded frame deployed; CI gates pass |
| 1 Identity | Better Auth, domain allowlist, password policy + breached check, rate limit, sign-up/log-in/log-out/reset screens, `/api/me`, admin role | S1 green |
| 2 Profile & Intro | Member aggregate, My Introduction (snippet, quirky answers, picture upload, birthday, recent finds, missing-items checklist), introduction view, "New here" + birthday badges | S2 green |
| 3 Notebook | Person (+ ensure-for-member), 1:1, person question, People list, person page, Orbit Map, MemberDirectory adapter | S3, S4, S5, S11, S12 green |
| 4 CoAsk | Question, answer, up/down vote + score, accept, tags, comments, admin hide, my questions/answers | S6, S7 green |
| 5 Personal growth | To-dos, reminders, monthly vision, learnings (on My Introduction), publish → CoAsk, CoLink home | S8, S9, S13 green |
| 6 Insights (post-MVP) | Postgres full-text search, who-to-ask, recap, AI summary, M365 lookup | S10 green |

## Testing Strategy

- **Unit (Vitest)**: every aggregate's behaviour and invariants; VOs (Birthday, YearMonth, SafeUrl,
  PersonRef); VotingPolicy (up/down/switch/remove); OrbitPolicy (21-day boundary); EmailDomainPolicy.
- **Integration (Vitest + PGlite)**: every use case, including one **privacy test per private use
  case** (other owner → NotFound); repositories; publish-learning across growth → qa.
- **API**: `defineRoute` error mapping; foreign id → 404 for every private route (table-driven).
- **E2E (Playwright)**: S1–S11, desktop 1280 px and phone 360 px for capture flows.
- **Gates in CI**: `biome check`, `tsc`, `vitest`, `check-size`, `depcruise`, `next build`.

## Risks & Mitigations

| # | Risk | Impact | Mitigation |
|---|---|---|---|
| R1 | A missed owner filter leaks private notes | High | Owner-scoped repo interface (no un-scoped method), privacy test per use case, e2e S11; Postgres RLS as hardening in v1.1 |
| R2 | Better Auth tables/conventions leak into domain | Med | Confined to `identity/infrastructure`; other contexts see only `AccountId`/`Actor` |
| R3 | Design gates slow the capstone | Med | One design-model run per context, mockups only for new screens, Phase 0 primitives reused |
| R4 | Thin-route discipline erodes (logic in handlers) | Med | `defineRoute` takes only a use case; review checklist; dependency-cruiser forbids `app/` → `domain`/`infrastructure` |
| R5 | Q&A cold start (no answers) | Med | Seed with mentors; "unanswered" filter on home |
| R6 | Neon cold starts on Vercel | Low | Neon serverless driver + pooled connection string |
| R7 | Data residency unknown (OQ-5) | Med | Pick Neon region with CoPoint before production |
| R8 | File-length rule forces awkward splits | Low | Split by responsibility per layer; rule applies to source, not docs |
| R9 | Malicious or huge image uploads | Med | Size check before reading, decode with `sharp` limits (pixel cap), re-encode always; reject anything not JPEG/PNG/WebP |
| R10 | People/Orbit Map slow as membership grows | Low | Directory cached 60 s per instance; one owner-scoped query for entries + last-met; revisit past ~2 000 members |
| R11 | Required picture blocks finishing intros | Low | Not required to log in; My Introduction lists what is missing; unfinished intros simply stay off People |

---

_Generated by WayPoint — Architect · Domain-Driven Design · Next.js/TypeScript_
