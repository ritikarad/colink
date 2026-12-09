# Task 09: Shared UI kit and app frame

**Status**: blocked — design gate · **Phase**: 0 · **Size**: M
**Design trigger**: #5 new screen/surface + navigation entries (menu rail)

## Context
- **Spec**: `.waypoint/specs/colink-mvp.md`
- **Plan**: `.waypoint/plans/colink-mvp.md` (approved 2026-12-08)

## Briefing
- **ledger**: `design/glossary/colink.yaml` — **missing** (run `/waypoint.design-model colink`)
- **artifacts**: mockup of AppFrame + MenuRail (not yet approved)
- **rules**: `.claude/rules/code-structure.md` (≤ 465 lines/file, centralised API, reuse), `.claude/rules/brand.md`, `.claude/rules/constitution.md`
- **read-first**: design-constitution § Budgets, § Feedback grammars

## Objective
Primitives (Button, Input, Textarea, Select, Dialog, Drawer, Card, Badge, Avatar, EmptyState,
Toast, PageHeader, ListToolbar, Markdown, Tabs) and the branded frame with the left rail.

## Acceptance Criteria
- [ ] Each primitive one file in `shared/ui/components/ui`, tokens only, keyboard and focus states
- [ ] Markdown component with rehype-sanitize (ADR-009)
- [ ] AppFrame/MenuRail match the approved mockup; logo top-left with "CoLink"
- [ ] Empty states: first-use / no-results / error / no-permission variants

## Dependencies
- [ ] Tasks 02, 04 · **Design**: seam ledger ratified + frame mockup approved

## Testing Requirements
- [ ] Component tests for Button variants, Dialog focus trap, Markdown sanitising
