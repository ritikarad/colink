# Stubs: Phases 2–6 (detailed by /waypoint.plan when each phase starts)

Each UI phase begins with its design gate: `/waypoint.design-model {context}` →
`/waypoint.design-flow` → mockup approval. Every task follows `.claude/rules/code-structure.md`.

## Phase 2 — Profile & Intro (`bc:profile`) · scenario S2
- T2.1 Member aggregate, VOs, icebreaker prompt set, repository (pg schema `profile`)
- T2.2 Use cases + `/api/members`, `/api/me/intro`; `MemberDirectory` published port
- T2.3 Screens: intro form, directory list, intro detail, "New here" badge — design gate

## Phase 3 — Notebook (`bc:notebook`) · S3, S4, S5, S11
- T3.1 Colleague, OneOnOne, ColleagueQuestion aggregates; owner-scoped repositories
- T3.2 Use cases + API routes; foreign-id → 404 table-driven test for every route
- T3.3 Prep card read model; MemberDirectory adapter; ColleagueLookup published port
- T3.4 Screens: colleague list/detail (prep card), 1:1 form, question inline — design gate

## Phase 4 — Q&A board (`bc:qa`) · S6, S7
- T4.1 Question, Answer, Vote, VotingPolicy, Tag VO; repositories
- T4.2 Use cases + API (ask, answer, accept, vote, edit/delete rules, admin hide, comments)
- T4.3 Screens: board list, question detail, ask form, my questions/answers — design gate

## Phase 5 — Personal growth (`bc:growth`) · S8, S9
- T5.1 Todo, Reminder, Vision, Learning aggregates; repositories
- T5.2 Use cases + API; `/api/growth/due`; QuestionPublisher adapter → qa
- T5.3 Screens: home due list, to-dos, reminders, visions, learnings + publish — design gate

## Phase 6 — Insights (`bc:insights`, post-MVP) · S10
- T6.1 Postgres full-text search, viewer-scoped
- T6.2 Who-to-ask ranking; weekly recap; AI summary (opt-in); M365 lookup (v1.1)
