# Task 02: Brand tokens, Tailwind theme, Cabin, logo

**Status**: done (2026-12-08) · **Phase**: 0 · **Size**: S · **Design trigger**: none (token vocabulary already approved via brand rule)

## Context
- **Spec**: `.waypoint/specs/colink-mvp.md`
- **Plan**: `.waypoint/plans/colink-mvp.md` (approved 2026-12-08)

## Briefing
- **artifacts**: `design/tokens/colink.tokens.json`, `design/brand/copoint-logo.png`, ADR-008
- **rules**: `.claude/rules/code-structure.md` (≤ 465 lines/file, centralised API, reuse), `.claude/rules/brand.md`, `.claude/rules/constitution.md`

## Objective
Project the CoPoint tokens into one CSS variables file and bind the Tailwind theme to those
variables only. Load Cabin 400/600 and Cabin Condensed 600. Put the logo in `public/`.

## Acceptance Criteria
- [ ] `src/shared/styles/tokens.css` — every colour, radius, elevation, size and space token from `colink.tokens.json` as CSS variables, each annotated with its hex
- [ ] `tailwind.config.ts` colours/radii/shadows/font sizes/spacing reference only `var(--…)`; default palette disabled
- [ ] Cabin via `@fontsource/cabin` (400, 600) and Cabin Condensed (600); `font-variant-numeric: tabular-nums` utility
- [ ] `public/brand/copoint-logo.png`
- [ ] A unit test asserts tokens.css covers every token key in `colink.tokens.json`

## Dependencies
- [ ] Task 01

## Testing Requirements
- [ ] Token-coverage test
