# Code structure rules — binding for every colink task

> Set by the developer, 2026-12-08: "so that we are not coming back again to this".
> Every `/waypoint.implement` task follows these; `/waypoint.review` fails a change that breaks them.

## 1. File size: ≤ 465 lines
- **No source file may exceed 465 lines** (code, tests, styles, config — generated files and
  lockfiles excepted). Approaching the limit is the signal to split by responsibility, never to
  compress formatting.
- Split along the DDD seams: one aggregate/entity per file, one use case per file, one component
  per file, one hook per file.

## 2. Centralised API and data access
- **One API client module** for all browser → server calls (base URL, auth/session handling,
  error mapping, JSON parsing). Components and hooks never call `fetch` directly.
- Server side: each bounded context exposes its use cases through its application layer;
  route handlers / server actions are thin and only call use cases.
- **One place per concern:** database connection, auth/session lookup, env config, error types,
  logging. Nothing re-creates these inline.
- Endpoint paths and query keys are defined once (constants), not as string literals scattered
  through components.

## 3. Reuse components
- Before writing a component, check the shared component folder; extend an existing one rather
  than copying it.
- UI primitives (Button, Input, Dialog, Drawer, Card, EmptyState, Toast, Badge, Avatar, PageHeader,
  List) live once in a shared `components/ui` folder and are used everywhere.
- A component that appears in two contexts moves to shared.
- Components are presentational where possible: data comes from hooks, not fetched inside markup.

## 4. Hooks and shared functions
- Data loading, mutations, form state and repeated UI behaviour live in **custom hooks**
  (`useXxx`), one per file, in the owning context's `hooks/` folder, or `shared/hooks` when used
  by more than one context.
- Pure helpers (formatting dates, names, markdown sanitising, validation) live in `shared/lib`
  and are unit-tested. **No copy-pasted logic**: the second time a snippet appears, extract it.
- Validation schemas are defined once and shared by the client form and the server boundary.

## 5. Layering (from the constitution)
- Domain code has no framework, database or React imports.
- Presentation → application → domain; infrastructure implements application ports.
- Privacy (spec NFR-SEC-1): ownership checks live in the domain/application layer, never only in UI.

## 6. Styling
- Styles only through the brand tokens (`.claude/rules/brand.md`); no raw hex, px spacing or
  font weights outside the token scale.
