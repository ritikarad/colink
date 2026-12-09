# Task 08: Better Auth integration, session → Actor, /api/me

**Status**: done (2026-12-08) · **Phase**: 1 · **Size**: M · **Design trigger**: none (API only)

## Context
- **Spec**: `.waypoint/specs/colink-mvp.md`
- **Plan**: `.waypoint/plans/colink-mvp.md` (approved 2026-12-08)

## Briefing
- **sids**: adapter:identity.better-auth, port:identity.auth-provider, uc:identity.log-in, uc:identity.log-out, uc:identity.delete-account
- **requirements**: ID-FR-1..7, NFR-SEC-3/4
- **rules**: `.claude/rules/code-structure.md` (≤ 465 lines/file, centralised API, reuse), `.claude/rules/brand.md`, `.claude/rules/constitution.md`
- **risks/read-first**: R2 (Better Auth must stay inside identity/infrastructure)

## Objective
Email + password auth with the domain policies enforced server-side.

## Acceptance Criteria
- [ ] Better Auth configured in `identity/infrastructure/auth.ts`, Drizzle adapter, tables in pg schema `identity`, `role` field (member|admin)
- [ ] Sign-up hook enforces `validateSignUp`; rejection returns a readable error
- [ ] Built-in rate limiting on sign-in/sign-up; secure cookies
- [ ] `src/app/api/auth/[...all]/route.ts`
- [ ] Session resolver for `defineRoute` → `Actor`; nothing outside identity imports Better Auth
- [ ] `GET /api/me`, `DELETE /api/me` via `defineRoute`
- [ ] Email verification and reset wired to an `EmailSender` port (console adapter in dev)

## Dependencies
- [ ] Tasks 04, 05, 07

## Testing Requirements
- [ ] Integration (PGlite): sign up allowed domain ✓, disallowed ✗, short password ✗, log in, /api/me returns actor, unauthenticated /api/me → 401
