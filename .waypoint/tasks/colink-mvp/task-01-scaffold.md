# Task 01: Scaffold the Next.js + TypeScript workspace

**Status**: done (2026-12-08) · **Phase**: 0 Foundation · **Size**: S · **Design trigger**: none

## Context
- **Spec**: `.waypoint/specs/colink-mvp.md`
- **Plan**: `.waypoint/plans/colink-mvp.md` (approved 2026-12-08)
- **Epic**: Phase 0 Foundation

## Briefing
- **sids**: layer:colink.presentation, layer:colink.shared
- **ledger**: none (no UI strings)
- **artifacts**: plan § File Structure, ADR-001, ADR-010
- **rules**: `.claude/rules/code-structure.md` (≤ 465 lines/file, centralised API, reuse), `.claude/rules/brand.md`, `.claude/rules/constitution.md`
- **risks/read-first**: R8 (file-size splits)

## Objective
Create the project skeleton: Next.js App Router with TypeScript (strict), Biome, Vitest,
the `src/` folder layout from the plan, and npm scripts. Initialise git.

## Acceptance Criteria
- [ ] `package.json` with scripts: dev, build, start, typecheck, lint, format, test, verify
- [ ] `tsconfig.json` strict, path alias `@/*` → `src/*`
- [ ] `biome.json` configured; `npm run lint` passes
- [ ] `vitest.config.ts`; a smoke test passes
- [ ] Folder skeleton: `src/app`, `src/contexts/{identity,profile,notebook,qa,growth,insights}`, `src/shared/{domain,application,infrastructure,http,ui,validation,styles}`
- [ ] `.gitignore` covers .env*, node_modules, .next; `.env.example` documents every variable
- [ ] `git init` with an initial commit on `main`, work continues on a feature branch
- [ ] `npm run build` succeeds

## Dependencies
- none

## Testing Requirements
- [ ] Smoke unit test runs in CI script `verify`
