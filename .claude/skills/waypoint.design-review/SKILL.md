---
description: "Run the design fitness gate on a diff — hard-fail semantics"
---

# WayPoint: Design Review Action

Run the design fitness gate on a diff. Hard-fail semantics (D1) — no warn-only.

**Load the MD-UX Reviewer agent from `.claude/agents/md-ux-reviewer.md`.**

## Inputs
- The diff (PR or working tree); touched surfaces mapped to bounded contexts.
- `design/coverage.yaml`, `design/debt.yaml`, ledgers for touched contexts.
- Deterministic runner: `node design/tools/gate-check.mjs verify --touched
  {contexts} [--files ...] [--sids sids.json]` executes checks 7–8 and 10–11
  plus coverage/debt/staleness; its findings are the gate's findings.

## The fourteen mechanical checks (each: PASS/FAIL + evidence + fix path)
1. **Tokens** — no raw hex/px/arbitrary values outside the token vocabulary
   (stack lint config).
2. **Registry** — every component from the project registry; tier
   dependency-direction respected.
3. **Language** — regenerate rules (`node design/tools/vale-from-ledger.mjs`),
   run Vale over UI strings. Banned synonyms and domain-only terms fail.
4. **Verbs** — every button label starts with a canonical verb and matches a
   CTA-matrix row for its object.
5. **Doctrine patterns** — destructive actions implement their severity-ladder
   pattern; every list view defines its empty states (from the slice's
   authored `copy:` on post-v2 slices).
6. **Budgets** — primary actions (1), top-level actions (≤5), weights (≤2),
   elevation (≤2) per touched screen; archetype named by the slice is the
   composition contract the screen is checked against.
7. **CTA↔command bijection** — no phantom affordances (CTA without command);
   no unreachable functionality (user-invocable command without CTA, absent
   `api_only`).
8. **Field lineage** — every rendered field traces to a read-model source in
   its slice.
9. **A11y** — axe against baselines; new violations fail, existing debt stays
   ring-fenced.
10. **QOC integrity** — every QOC referenced from touched contexts parses
    with ≥2 options and criteria before the decision.
11. **Mockup approval** — post-v2 slices for new screens carry a hash-valid
    `mockup:` block (or a recorded skip-debt entry); stale approvals fail
    with the re-approval fix path.

12. **Mockup bijection** — every CTA reachable on a touched screen, across
    every slice naming it, appears as an annotated control in its mockup, and
    every annotated control traces to a CTA row. Screen-scoped: a slice-scoped
    check would cover a fraction of a screen.
13. **Screen integrity** — the archetype names a doctrine archetype, the four
    empty-state copy variants are present, and the approval hash recomputes
    over the screen plus its contributing slices.
14. **Approval state** — `proposed | approved | rejected | stale`, and
    `approved_by` is a human. Agents never author an approval.

**Unparseable is a finding.** A malformed ledger, slice, coverage, debt, or
QOC file fails as `unparseable` — a check never silently passes what it
cannot read.

## Brownfield baseline (DF-FR-036)
If `design/baseline.yaml` exists: mechanical checks fail only on NEW
violations and violations in files this diff touches; verify no baseline
count increased. `migration`-type debt entries block only their covered
files when touched.

## Coverage, debt, staleness (D1/D2/D3)
- FAIL on: missing/stale coverage for touched surfaces; open debt entries for
  them; nouns rejected at ratification appearing in strings; post-v2
  `ratified` stamps missing `ratified_by` (v1 stamps grandfathered).
- PASS provisionals (they expire only via a design.model run in their context).
- **Staleness**: compare each ledger's `ratified_at`/`ratified_sids` against
  sid timestamps from the memory graph (`waypoint memory` / memory_explain);
  on drift, downgrade coverage to `stale` and FAIL.

## Report
Gate verdict first, then per-check results with fix paths, then the
**heuristic review** — the constitution's advisory instrument ("Heuristic
review"), each item answered with evidence or N/A per touched screen. Clearly
separated: advisory can only add human-attention items, never change the
verdict.
