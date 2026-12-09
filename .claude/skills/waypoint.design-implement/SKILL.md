---
description: "Build a screen against its slice, statechart, registry, and constitution"
---

# WayPoint: Design Implement Action

Build a screen against its slice, statechart, registry, and the constitution.
**No mockup approval, no code** (design constitution, "Presentation ladder" —
the mockup gate).

**Load the MD-UX Implementer agent from `.claude/agents/md-ux-implementer.md`.**

## Inputs
- Argument: the flow slice (or screen) to implement.
- Load order (mandatory): design constitution → `design/glossary/{context}.yaml`
  → the slice → the statechart → the component registry.
- If the slice or ledger entry is missing/stale: STOP and redirect to
  /waypoint.design-model or /waypoint.design-flow (record debt if proceeding).

## Workflow
0. **Mockup gate (before any application code)** — keyed to the **screen**
   (`design/screens/{context}.{screen}.yaml`), not the slice. A screen is named
   by every slice whose CTA lands on it, so approval and its hash live here.
   - **Valid approval?** Recompute the hash per the flow prompt's AD-3 contract
     — the screen minus its `mockup:`/`rejections:` blocks, plus every slice
     referencing this screen, sorted by filename. Matches `content_hash`?
     Proceed to step 1.
   - **Hash mismatch** — the screen or one of its contributing slices changed
     after approval. STOP. The approval is stale: run
     `/waypoint.design-flow {context} {screen}` to re-direct the wireframe,
     then return here to re-approve.
   - **No approval** — render `design/mockups/{context}.{screen}.html`:
     registry component markup, built tokens, and fixture data generated from
     the read-model **shapes** the contributing slices name. Never from a live
     database. Zero logic.
     Emit the constitution's annotation vocabulary on the markup it describes
     (`data-wp-screen | object | cta | command | severity | surface | field |
     reads-from`), every value read from the artifacts — a binding they do not
     contain fails review. The visible overlay is CSS attribute selectors over
     those same attributes; a mockup carries no script.
     Present it, and PAUSE. **End your turn at the mockup. Do not approve it
     yourself. Do not continue.**
   - **On explicit approval** write `mockup:` to the screen — `state: approved`,
     `approved_by` (git config user.name), `approved_at`, `content_hash`,
     `artifact`. You never write `approved` or `rejected` on your own judgment.
   - **On rejection** append to `rejections:` — `rejected_by`, `rejected_at`,
     `reason`, and `scope`. The scope decides where the loop restarts:
     `layout` returns to `/waypoint.design-flow {context} {screen}`, and the
     refused shape may not be re-offered without naming what changed;
     `rendering` re-renders here against the standing wireframe. Keep the
     rejected mockup file — it is what the next proposal is reviewed against.
   - If you cannot present to a human this turn, you are unattended: STOP here.
     An explicit developer skip is recorded as a debt entry (D2) and satisfies
     this gate.
1. Compose from the registry only. Object-views bind one ledger object and
   carry its CTA slots; patterns and primitives per the tier rules in the
   stack's substrate section.
2. Strings: ledger vocabulary only, externalized (locale files / .resx).
   Empty states and error messages come from the slice's authored `copy:`;
   toast defaults from the feedback grammars. Implement never writes copy.
3. Surfaces, confirmations, empty states: implement exactly what the slice's
   severity/surface annotations mandate; layout implements the slice's
   `archetype` composition contract and its `wireframe` — both decided at
   design time, never here.
4. Wire the statechart; screens implement their machine's states 1:1.
5. **Screenshot self-review loop (mandatory)**: implement → screenshot →
   compare against the APPROVED MOCKUP (fallback for legacy/baselined
   screens without one: the archetype contract + budgets) → iterate. Attach
   the final screenshot to the PR description.
6. Run locally before PR: token lint, registry/tier lint, Vale
   (`node design/tools/vale-from-ledger.mjs` then `vale`), budget checks, and
   `node design/tools/gate-check.mjs verify --touched {context}`.

## Definition of done
Mockup approval valid (or skip-debt recorded); screen renders only ledger
vocabulary and the slice's authored copy; machine implemented; local lint +
gate suite green; screenshot evidence attached against the approved mockup.
