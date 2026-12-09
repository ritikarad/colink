# Discovery: CoLink

> Analyst discovery, 2026-12-08. Greenfield — no code yet. **Part 2 (§6–§10) is the 2026-12-09 code snapshot.**
> Source of truth for intent: Notion page "CoLink" (WayPoint AI), last edited 2026-12-02.
> Status of the idea: **waiting for lead approval** — everything below is provisional.

## 1. Context

### Problem
New hires at CoPoint meet many people in 1:1s. As the team grows they lose track of
**who works on what**, **their own open questions**, and **what they have learned**.
Keka covers the official HR record; nothing covers the personal "notebook" side.

### Vision
"Everyone in your orbit, in one place. Instead of storing it in your head, store it in the app."
A private second brain — CoPoint's **Digital Buddy** — for new hires.

### Stakeholders
| Role | Who | Interest |
|---|---|---|
| Owner / builder | Ritika Radhakrishnan | WayPoint capstone |
| Mentors | Samid Zafar, Shruti Bharadwha | Guidance, review |
| Approver (assumed) | Neeraj | Go/no-go; exact expectations not yet captured |
| Primary user | CoPoint new hire | Remember people, questions, learnings |

### Known constraints
- Stack: JavaScript, deployed on Vercel (`.waypoint/config.yaml`). Agent examples assume Next.js (App Router, server actions).
- Architecture: Domain-Driven Design, layered (domain → application → infrastructure → presentation).
- Design governance: seam ledger, object map and mockup approval before any screen is built (`design-constitution.md`). Design substrate (component library, token build) is **not configured**.
- Org runs on Microsoft 365 and Keka.

## 2. Landscape

### Candidate domain model (hypothesis — not ratified)
```
            New hire (owner of everything below)
                       │
     ┌─────────────────┼──────────────────┬──────────────┐
     ▼                 ▼                  ▼              ▼
  Person ◄──── 1:1 / Meeting ────► Question        Learning
 (who, role,   (date, notes,      (open → answered,  (note, topic,
  team, works   people met)        asked of Person)   source Person?)
  on what)                │
                          └──► Follow-up? (unconfirmed)
```
- **Person** — likely the core aggregate: identity, role, team, "works on", how/when met.
- **1:1 (Meeting)** — interaction with one or more Persons; carries notes.
- **Question** — has a lifecycle (open → answered); may be linked to the Person who can/did answer.
- **Learning** — captured knowledge; possibly tagged by topic and linked to a Person or Meeting.
- Single bounded context `bc:colink` is enough to start.

### Similar solutions (general knowledge, not researched in depth)
| Solution | Relevance | Difference from CoLink |
|---|---|---|
| Personal CRMs (Monica, Clay, Dex) | Same "remember people" core | Sales/personal-life focus, not onboarding |
| Obsidian/Notion "people notes" templates | What new hires do today | Manual, no structure for questions/learnings |
| Microsoft people cards / org chart | "Who works on what" | Official, not personal; no notes |
| Onboarding buddy tools (e.g. Donut) | Onboarding pairing | Schedules intros; doesn't keep the notebook |

CoLink's angle: **private + onboarding-specific + question/learning tracking**.

## 3. Grey areas (need answers before `/waypoint.specify`)

| # | Question | Why it matters | Default assumption if unanswered |
|---|---|---|---|
| G1 | What exactly does the lead (Neeraj) want? | Approval pending; scope could shift | MVP = people + 1:1 notes + questions + learnings |
| G2 | Strictly private, or shareable with a buddy/mentor? | Changes auth model, data model, and privacy risk | Strictly private to one user |
| G3 | Where do People come from — manual, M365 directory, Keka? | Integration effort, data freshness, permissions | Manual entry first; M365 lookup later |
| G4 | Sign-in: Microsoft (Entra ID) SSO or something else? | Security, org restriction to CoPoint | Microsoft SSO, CoPoint tenant only |
| G5 | Meetings: manual, or pulled from Outlook calendar? | Big UX/effort difference | Manual |
| G6 | What word for a colleague in the app — Person, Contact, Colleague, Connection? | Ubiquitous language / seam ledger; "Connection" appears in your notes | Decide at `/waypoint.design-model` (noun adjudication) |
| G7 | Are Follow-ups / reminders in scope? | New object + notifications | Out of MVP |
| G8 | Does a new hire "graduate" (e.g. after 90 days), or is it for everyone? | Lifecycle, audience size | Usable by anyone; framed for new hires |
| G9 | Database / hosting for data? | Vercel needs external persistence (Postgres, etc.) | Managed Postgres (decide in `/waypoint.architect`) |
| G10 | Is there an existing prototype (repo, Figma, slides) to align with? | Avoid re-designing what exists | Treat this repo as the start |
| G11 | AI features (summarise 1:1 notes, suggest questions)? | Cost, privacy, scope | Out of MVP |

## 4. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **Privacy / sensitivity of notes about colleagues** — personal opinions about named people stored in a company system | High | High | Private-by-default, per-user data isolation enforced in the domain + repository layer; clear data policy; delete/export own data; check with lead/HR |
| Scope shifts after lead approval | Medium | Medium | Keep discovery/spec provisional; confirm G1 before specifying |
| Adoption: manual entry is tedious | Medium | High | Fast capture (one-field quick add), optional M365 people lookup |
| Integration access (Graph API / Keka API permissions) | Medium | Medium | Keep integrations behind ports; MVP works without them |
| Process overhead of design gates vs capstone timeline | Medium | Medium | Keep MVP to few screens; run `design-model` once for `colink` context |
| Design substrate / stack not configured | High | Low | Set stack binding (Next.js) before UI work |

## 5. Recommended next steps
1. Confirm G1–G5 with Neeraj / mentors (update the Notion Features section).
2. `/waypoint.specify` — CoLink MVP spec using the answers (or the defaults above).
3. `/waypoint.design-model` for context `colink` — adjudicate nouns (G6) and ratify the object map.
4. `/waypoint.architect` — persistence, auth, layering.

---

# Part 2 — Code snapshot (brownfield refresh, 2026-12-09)

> Analyst discovery, 2026-12-09. Scope chosen by the developer: map what `src/` contains against
> plan rev 2 (`.waypoint/plans/colink-mvp.md`), record drift, list risks. Part 1 above is the
> greenfield problem-space record and is kept as history. Most of its grey areas (G1–G11) were
> settled by `brainstorm-app-scope.md` and the spec's clarifications C1–C9.

## 6. Current state at a glance

| Area | State |
|---|---|
| Git | Branch `feature/phase-0-1-foundation-identity`, **no commits yet**. All ~30 top-level paths untracked |
| Source | 81 files, ~2 780 lines in `src/` (largest file 155 lines). Contexts present: `identity` only |
| Gates (run 2026-12-09) | `lint` ✅ (Biome warns the config needs `biome migrate`) · `typecheck` ✅ · `test` ✅ 13 files / 62 tests · `check:size` ✅ · `check:deps` ✅ 0 violations (85 modules) · `build` not run |
| Tasks | 01–08 done. 09 (UI kit + frame) and 10 (identity screens) are marked `blocked-design-gate` in the manifest, but see §8 |
| Design | identity: glossary, objects and flows ratified (Ritika, 2026-12-08). 5 auth screen mockups approved. `identity.account` and `frame.colink-home` mockups **proposed**. frame: glossary/objects provisional, flows draft |
| Design debt | 2 open entries: auth verb extension needs org-tier QOC (QOC-identity-001); home welcome state has no primary action (clears in Phase 2). 1 entry resolved (build-before-mockup-approval) |

## 7. What is built, mapped to the plan

```
src/
├─ app/
│  ├─ (auth)/ sign-up · log-in · verify-email · reset-password · new-password   ✅ built
│  ├─ page.tsx                      placeholder "CoLink" heading only
│  ├─ (app)/…                       ❌ missing — no frame, no auth guard, no account page
│  └─ api/ auth/[...all] · me (GET, DELETE account) · _lib/route.ts
├─ contexts/identity/
│  ├─ domain/        EmailDomainPolicy, PasswordPolicy (+ tests)
│  ├─ application/   validate-sign-up, get-me, delete-account, ports
│  │                 (AccountDirectory, BreachedPasswordChecker, EmailSender)
│  ├─ infrastructure/ Better Auth (role field, rate limit on), Drizzle schema `identity`,
│  │                 HIBP checker, console email sender, session resolver, container
│  └─ ui/            5 forms + verify panel, auth layout, solar-system hero, 6 hooks,
│                    auth-error-copy
└─ shared/
   ├─ domain/        Result, errors, Id, Clock, Text VOs (+ tests)
   ├─ application/   Actor
   ├─ http/          defineRoute (public|member|admin), api-error (+ tests)
   ├─ infrastructure/ db client (Neon) + PGlite test db, env (zod), logger
   ├─ ui/            Button, Notice, TextField, TextLink, QueryProvider;
   │                 useApiQuery/useApiMutation; api-client, query-keys, routes
   └─ styles/        tokens.css (generated from colink.tokens.json), globals.css (Tailwind v4 theme)
tests/  brand/tokens · integration/identity-auth (PGlite) · support/test-db
```

The request path in plan §"Centralised request path" holds end to end. Hooks go through
`useApiMutation`, then `apiClient`, then a `defineRoute` handler, then the use case. No component
calls `fetch`, no raw hex appears outside `tokens.css`, and font weights only come from tokens.

## 8. Drift from plan rev 2

| # | Plan says | Code / record says | Severity | Suggested resolution |
|---|---|---|---|---|
| D1 | Task 10 blocked until mockups are approved | Auth screens are built and their mockups are approved. The manifest still says `blocked-design-gate` and "mockups proposed" | Record drift | Mark task 10 partly done in the manifest. What remains: the `(app)` guard, log-out wiring in the frame, Playwright S1 |
| D2 | Task 09: AppFrame + MenuRail, `(app)` layout with auth guard | Not started. `frame.colink-home` mockup is still proposed, and frame glossary/objects are provisional | Blocking | Approve (or reject) `frame.colink-home` and `identity.account` mockups. Ratify frame objects |
| D3 | ADR-008: Tailwind theme + **Radix** primitives | Tailwind is set up, but the auth screens use **CSS modules**, and Radix is not installed | Medium | Decide whether CSS modules are allowed for decorative/hero-only styling. If yes, record it as an ADR-008 amendment; if not, port to Tailwind. Add Radix when Dialog/Drawer arrive (task 09) |
| D4 | Code-structure §6: spacing only from token scale | CSS modules hold literal sizes (`440px`, `460px`, `132px`, `46px`, glow radii) taken from the solar handoff | Low–medium | These are mostly dimensions, not spacing. Either add hero dimension tokens, or document the exemption for decorative art. Review will otherwise flag them |
| D5 | ADR-010: Playwright e2e per scenario, `tests/e2e/` | No Playwright dependency and no `tests/e2e` | Medium | Add with task 09/10 so S1 is the first e2e |
| D6 | Phase 0 exit: "CI gates pass", Vercel preview deployed | No CI workflow file (`.github/` absent) and no Vercel config. Gates only run locally via `npm run verify` | Medium | Add a CI workflow that runs `verify`, and link the Vercel project, before the first PR |
| D7 | `shared/validation/` holds zod schemas shared by form + route | Folder absent; sign-up validation lives in `identity/application/validate-sign-up.ts` | Low | Confirm the client form and the server use the same schema (code-structure §4). Create `shared/validation/identity` when Phase 2 forms arrive |
| D8 | Plan file tree: identity has no `ui/` | `contexts/identity/ui/` exists | None (better than plan) | Update the plan's file tree to match |
| D9 | ADR-001: TypeScript (config to update) | `.waypoint/config.yaml` still says `language: javascript`, and the design substrate is "unconfigured" | Low | Set stack to Next.js/TypeScript so design lint/tooling bindings load |
| D10 | Handoff `COLINK-SIGNIN-HANDOFF.md` | It specifies older RevOps values (`#112a4b`, Segoe UI, 10 px radius). Code correctly uses the brand tokens (`#132948`, Cabin, 6/8 px) | Low | Mark the handoff as superseded by `brand.md` (or move it under `design/`), so nobody copies its values |
| D11 | Hero: `copoint-logo-white.svg`, `copoint-mark.svg` | Only PNGs exist (`design/brand`, `public/brand`) | Low | Still waiting on design for the transparent SVGs |

## 9. Risks (current)

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| **No commits.** All of phases 0–1 exists only in the working tree | High | High | Commit phases 0–1 now (`/waypoint.commit-and-push`), then open the PR for review |
| Privacy enforcement is unproven where it matters most. Identity has no private data, so the owner-scoped repository pattern (ADR-005, R1) has not been built or tested yet | Medium | High | Build the owner-scoped repository base and the table-driven "foreign id → 404" test as the first notebook task in Phase 3, before any notebook UI |
| Design gate throughput. 2 proposed mockups and provisional frame nouns block task 09, and every later phase needs its own design-model run | High | Medium | Approve frame and account screens next. Batch the Phase 2 profile design-model with the frame ratification |
| Real initials on the public log-in hero (`solar-config.ts`: NS, SB, RR …) are visible before sign-in | Low | Low | Fine if those people have agreed. Otherwise use neutral initials |
| Email is console-only (`console-email-sender.ts`). Verification and reset cannot work in a deployed preview | High (at deploy) | Medium | Choose an email adapter (e.g. M365/SMTP or Resend) before the first Vercel preview |
| Styling split (Tailwind + CSS modules) grows as more screens copy the auth pattern | Medium | Low | Settle D3 before task 09 |
| Biome config schema is out of date (lint warning) | Low | Low | Run `npx biome migrate` |
| OQ-5 data residency / Neon region still open (plan R7) | Medium | Medium | Confirm with CoPoint before production |

## 10. Recommended next steps (in order)

1. **Commit** phases 0–1 on the feature branch (`/waypoint.commit-and-push`).
2. **Update the manifest record:** task 10's auth screens are built and their mockups approved (D1).
3. **Design gate for task 09:** review `design/mockups/frame.colink-home.html` and
   `identity.account.html`, approve or reject them, and ratify frame objects (`/waypoint.design-model frame`).
4. **Decide D3/D4** (CSS modules and hero dimensions) and record the outcome as an ADR-008 amendment.
5. `/waypoint.implement task-09`, then finish task 10 (`(app)` guard, account page, Playwright S1, CI workflow D5/D6).
6. Before the first Vercel preview, add a real email adapter and confirm the Neon region.
7. Phase 2: `/waypoint.design-model profile`. Build the owner-scoped repository and privacy test harness early in Phase 3.
