---
description: "Observe an existing application — measured styles, real structure, routes, actions — and diff it against the design record"
---

# WayPoint: Design Audit Action

Observe an existing application and record what it actually is — measured
styles, real page structure, the routes it serves, the actions it offers —
then diff that against the design record. The audit **observes**; it never
ratifies, approves, or edits a ledger, screen, slice, or coverage stamp.

**Load the MD-UX Architect agent from `.claude/agents/md-ux-architect.md`.**

## Inputs

- Argument: an optional context slug to scope the gap report.
- `design/survey/env-contract.yaml` — the boot and seed recipe. **Authored by
  a human.** Without it the audit runs at a lower tier and says so in every
  artifact it writes.
- The audited repo's own `design/tools/parsers.mjs` — the same module its gate
  runs, so a gap can never be an artifact of parser skew.

## The fidelity ladder

Accuracy is a property of the environment, not of the tool. Every artifact
records which rung it stands on:

| Tier | Source | What it proves |
|---|---|---|
| T1 | the running app, seeded | painted truth: real values, real layout boxes |
| T2 | static mocks over `file://` | style truth; structure only where the mock has it |
| T3 | source only, no browser | declared vocabulary; nothing was painted |

A T3 row never presents itself as measurement. The first run of an audit on a
repo with no contract is a T3 audit, and that is a useful floor — not a
failure.

## Workflow

1. **detect** — identify the stack, router, and styling system; write
   `design/survey/stack.yaml`. When no contract exists, scaffold one and
   **stop for the developer to fill it in**: the audit cannot invent a boot
   command, and a capture of an unseeded app is accurate and useless.
2. **inventory** — extract declared routes from the adapter AND crawl the
   running app, then cross-check. The disagreement is the product:
   `declared-unreachable` and `reached-undeclared` are both findings.
   `design/survey/routes.yaml` is the resumable TODO — its row statuses are
   the progress, and editing it by hand is a supported way to steer a sweep.
3. **capture** — one snapshot per route and state: a style census weighted by
   painted area, a region skeleton with repeat groups, a screenshot, and the
   controls a user can reach, with their labels verbatim. A state that cannot
   be reached is recorded `unreachable` with its reason, never skipped.
4. **harvest** — the source layer: utility-class census, arbitrary values with
   file and line, custom properties declared and used.
5. **derive** — candidate workflows from controls, backend commands, and the
   nav graph. Candidates only: no canonical verbs, no severity, no surface.
6. **validate** — diff the observations against the ledgers, CTA matrices and
   screen contracts; write `design/survey/gaps.yaml` and a report naming the
   action that would close each gap. **Pause here with the developer**: the
   gap list is evidence for a design decision, and the decision is theirs.

## What the audit never does

- Writes outside `design/survey/` — enforced, not reviewed.
- Writes `ratified` or `approved`, or touches `coverage.yaml` or `debt.yaml`.
- Maps an observed label onto a canonical verb. "Send to manager" stays
  "Send to manager" until a human adjudicates it at design-flow.
- Reports a gap it cannot support. Where a fact is unknowable — screen
  coverage without declared routes, a relationship's representation — it is
  listed under `notComputed` with the reason.

## Definition of done

`stack.yaml`, `routes.yaml`, `style-census.json`, per-screen skeletons,
`observed-flows.yaml` and `gaps.yaml` exist and every one carries its tier
and commit; the developer has seen the gap report; each gap names its next
action (`/waypoint.design-model`, `/waypoint.design-flow`, or
`/waypoint.design-tokens`).

## Re-running

Re-runs resume: rows already captured at the current commit are skipped.
`--force` re-captures everything, `--stage <name>` runs one stage. A route
that has disappeared is marked `vanished` and kept, because its
disappearance is itself a finding.
