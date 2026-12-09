# Task 05: Database — env, Drizzle, Neon client, PGlite test harness

**Status**: done (2026-12-08) · **Phase**: 0 · **Size**: S · **Design trigger**: none

## Context
- **Spec**: `.waypoint/specs/colink-mvp.md`
- **Plan**: `.waypoint/plans/colink-mvp.md` (approved 2026-12-08)

## Briefing
- **artifacts**: plan § Data Model (pg schema per context), ADR-003, ADR-010
- **rules**: `.claude/rules/code-structure.md` (≤ 465 lines/file, centralised API, reuse), `.claude/rules/brand.md`, `.claude/rules/constitution.md`
- **risks/read-first**: R6 (cold starts), R7 (region)

## Objective
One database client, one env loader, and a real-Postgres test harness.

## Acceptance Criteria
- [ ] `shared/infrastructure/env.ts` — zod-validated env (`DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `ALLOWED_EMAIL_DOMAINS`); fails fast with a clear message
- [ ] `shared/infrastructure/db/client.ts` — Drizzle over Neon serverless driver; single export
- [ ] `shared/infrastructure/db/schema.ts` re-exports each context's schema
- [ ] `drizzle.config.ts`; scripts `db:generate`, `db:migrate`
- [ ] `tests/support/test-db.ts` — PGlite instance with migrations applied, fresh per test file
- [ ] No secrets committed; `.env.example` updated

## Dependencies
- [ ] Task 03

## Testing Requirements
- [ ] Harness test: migrate + simple query on PGlite
