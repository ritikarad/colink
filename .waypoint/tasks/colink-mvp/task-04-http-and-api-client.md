# Task 04: Centralised request path — defineRoute, apiClient, query hooks

**Status**: done (2026-12-08) · **Phase**: 0 · **Size**: M · **Design trigger**: none

## Context
- **Spec**: `.waypoint/specs/colink-mvp.md`
- **Plan**: `.waypoint/plans/colink-mvp.md` (approved 2026-12-08)

## Briefing
- **artifacts**: plan § Centralised request path, § API Contracts (wire error), ADR-002
- **rules**: `.claude/rules/code-structure.md` (≤ 465 lines/file, centralised API, reuse), `.claude/rules/brand.md`, `.claude/rules/constitution.md` (§2 is the core of this task)

## Objective
The one path every request takes, so no component or route re-implements it.

## Acceptance Criteria
- [ ] `shared/http/api-error.ts` — wire shape `{ error: { code, message, field? } }` and `DomainError → HTTP status` map (NotFound 404, ValidationFailed 422, Forbidden 403, Conflict 409, Unauthenticated 401)
- [ ] `shared/http/define-route.ts` — `defineRoute({ auth, body?, query?, handler })`: resolves `Actor` through an injected session resolver, zod-parses input, maps errors, never leaks stack traces
- [ ] `shared/ui/lib/api-client.ts` — `get/post/patch/put/delete<T>`, same-origin credentials, throws `ApiError`
- [ ] `shared/ui/lib/routes.ts` (API paths) and `query-keys.ts` (key factories) — the only place paths/keys are defined
- [ ] `shared/ui/hooks/use-api-query.ts`, `use-api-mutation.ts` (TanStack Query wrappers), `QueryProvider`
- [ ] Logger `shared/infrastructure/logger.ts` that never logs request bodies

## Dependencies
- [ ] Task 03

## Testing Requirements
- [ ] defineRoute: auth required → 401; invalid body → 422 with field; NotFound → 404; unknown error → 500 generic
- [ ] apiClient: parses wire error into ApiError
