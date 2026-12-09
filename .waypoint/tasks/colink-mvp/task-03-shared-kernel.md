# Task 03: Shared kernel — domain primitives and error types

**Status**: done (2026-12-08) · **Phase**: 0 · **Size**: S · **Design trigger**: none

## Context
- **Spec**: `.waypoint/specs/colink-mvp.md`
- **Plan**: `.waypoint/plans/colink-mvp.md` (approved 2026-12-08)

## Briefing
- **sids**: layer:colink.shared
- **artifacts**: plan § Data Model (IDs, timestamps), § API Contracts (error codes)
- **rules**: `.claude/rules/code-structure.md` (≤ 465 lines/file, centralised API, reuse), `.claude/rules/brand.md`, `.claude/rules/constitution.md`
- **risks/read-first**: R1 (owner scoping — `OwnerId` type lives here)

## Objective
Framework-free building blocks every context uses.

## Acceptance Criteria
- [ ] `shared/domain/result.ts` — `Result<T,E>` with `ok`, `err`
- [ ] `shared/domain/errors.ts` — structured `DomainError` subclasses: `NotFound`, `ValidationFailed(field)`, `Forbidden`, `Conflict`, `Unauthenticated`
- [ ] `shared/domain/id.ts` — UUID v7 generator + branded id types (`AccountId`, `OwnerId`)
- [ ] `shared/domain/clock.ts` — `Clock` interface + system and fixed clocks
- [ ] `shared/domain/text.ts` — `ShortText` (≤80), `LongText` (configurable max) VOs, trimmed, immutable
- [ ] `shared/application/actor.ts` — `Actor { accountId, isAdmin }`
- [ ] No imports from React, Next, Drizzle in `shared/domain` or `shared/application`

## Dependencies
- [ ] Task 01

## Testing Requirements
- [ ] Unit tests for every VO and id ordering
