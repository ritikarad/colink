# Task 06: Quality gates — 465-line check and dependency boundaries

**Status**: done (2026-12-08) · **Phase**: 0 · **Size**: S · **Design trigger**: none

## Context
- **Spec**: `.waypoint/specs/colink-mvp.md`
- **Plan**: `.waypoint/plans/colink-mvp.md` (approved 2026-12-08)

## Briefing
- **sids**: rule:colink.file-size, rule:colink.public-not-private, rule:colink.no-foreign-internals, rule:colink.presentation-thin, rule:{ctx}.domain-pure, rule:{ctx}.app-no-infra
- **artifacts**: ADR-006, ADR-007
- **rules**: `.claude/rules/code-structure.md` (≤ 465 lines/file, centralised API, reuse), `.claude/rules/brand.md`, `.claude/rules/constitution.md`

## Objective
Make the code-structure and architecture rules fail the build.

## Acceptance Criteria
- [ ] `scripts/check-size.mjs` — fails listing every file in `src/`, `tests/`, `scripts/` over 465 lines (lockfiles, generated migrations excluded)
- [ ] `.dependency-cruiser.cjs` encoding: profile/qa ↛ notebook/growth; domain ↛ application/infrastructure/ui/react/next/drizzle; application ↛ infrastructure/ui; `src/app` ↛ `contexts/*/domain|infrastructure` except `container.ts`; no context imports another's internals
- [ ] `npm run verify` = lint + typecheck + test + check:size + depcruise + build
- [ ] Each rule proven by a fixture or test that violates it and fails

## Dependencies
- [ ] Task 01

## Testing Requirements
- [ ] check-size unit test with a 466-line fixture
