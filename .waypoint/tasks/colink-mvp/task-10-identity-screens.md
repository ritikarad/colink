# Task 10: Identity screens — sign up, log in, log out, reset password

**Status**: blocked — design gate · **Phase**: 1 · **Size**: M
**Design trigger**: #5 new screens, #6 multi-step flow (sign up → verify → create intro)

## Context
- **Spec**: `.waypoint/specs/colink-mvp.md`
- **Plan**: `.waypoint/plans/colink-mvp.md` (approved 2026-12-08)

## Briefing
- **ledger**: `design/glossary/identity.yaml` — missing
- **flow**: `design/flows/identity` — missing (`/waypoint.design-flow`)
- **requirements**: S1, ID-FR-1..5
- **rules**: `.claude/rules/code-structure.md` (≤ 465 lines/file, centralised API, reuse), `.claude/rules/brand.md`, `.claude/rules/constitution.md`

## Objective
Form-archetype screens for the identity use cases, wired through hooks to Task 08's API.

## Acceptance Criteria
- [ ] Screens match approved mockups; Save/primary action pinned; error template "[what happened] + [how to fix]"
- [ ] `useSignUp`, `useLogIn`, `useLogOut`, `useResetPassword` hooks (one per file)
- [ ] `(app)` layout redirects unauthenticated users to log in
- [ ] Playwright e2e S1

## Dependencies
- [ ] Tasks 08, 09 · **Design**: ledger + flow + mockups approved
