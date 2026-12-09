# Task 07: Identity domain — email domain and password policies

**Status**: done (2026-12-08) · **Phase**: 1 Identity · **Size**: S · **Design trigger**: none

## Context
- **Spec**: `.waypoint/specs/colink-mvp.md`
- **Plan**: `.waypoint/plans/colink-mvp.md` (approved 2026-12-08)

## Briefing
- **sids**: bc:identity, agg:identity.account, port:identity.breached-password-checker, adapter:identity.hibp, uc:identity.sign-up
- **requirements**: ID-FR-1, ID-FR-3, NFR-SEC-3
- **rules**: `.claude/rules/code-structure.md` (≤ 465 lines/file, centralised API, reuse), `.claude/rules/brand.md`, `.claude/rules/constitution.md`

## Objective
Pure domain policies for who may sign up and which passwords are acceptable.

## Acceptance Criteria
- [ ] `EmailDomainPolicy` VO built from `ALLOWED_EMAIL_DOMAINS`; case-insensitive; `allows(email)`
- [ ] `PasswordPolicy` — ≥ 12 chars; returns specific `ValidationFailed('password')` messages (what happened + how to fix)
- [ ] `BreachedPasswordChecker` port; HIBP k-anonymity adapter (only 5-char SHA-1 prefix leaves the server); timeout → allow + log (never blocks sign-up on outage)
- [ ] Application use case `validateSignUp(email, password)` combining both

## Dependencies
- [ ] Task 03

## Testing Requirements
- [ ] Unit: allowlist cases, password length, breached → rejected (fake checker)
- [ ] Adapter test with mocked fetch: prefix-only request, timeout path
