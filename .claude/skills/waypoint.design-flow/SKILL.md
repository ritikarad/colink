---
description: "Turn CTA-matrix rows into event-model slices and statecharts"
---

# WayPoint: Design Flow Action

Turn ratified CTA-matrix rows into event-model slices and statecharts —
through the cadence: the developer sees and directs every screen as an ASCII
wireframe BEFORE it is recorded (design constitution, "The cadence" and
"Presentation ladder").

**Load the MD-UX Architect agent from `.claude/agents/md-ux-architect.md`.**

## Inputs
- Argument: context slug, optionally a specific object or CTA.
- Requires `{context}.objects = ratified` in `design/coverage.yaml` — if not,
  stop and run /waypoint.design-model first (this is the redirect protocol
  applied to yourself).

## Workflow
1. For each new or structurally changed screen: **PROPOSE wireframes** — ≥2
   genuinely different ASCII alternatives in the terminal (≤100 columns),
   with plain-language trade-offs. ≥2 is mandatory at the first slice of a
   new archetype in this context. The wireframe decides tab organization,
   list-view structure (columns from `card_fields`, filter set from
   `metadata`-class attributes, default sort), detail layout, and CTA
   placement — traced to the object map's ranks and the CTA matrix.
   **End your turn at the proposal. Do not choose. Do not continue.**
   At most one unreviewed proposal in flight per context.
2. **DIRECT → RECORD**, into two artifacts. Schema v3 splits them: the
   **screen** owns how it looks, the **slice** owns what flows.

   **`design/screens/{context}.{screen}.yaml`** — one per screen, one mockup:
   - `archetype:` — names a constitution archetype; never chosen at build
   - `wireframe: |` — the directed ASCII, verbatim (the developer's edit is
     the contract)
   - `copy:` — authored: four empty-state variants (first_use / no_results /
     error / no_permission) + error-message instances ([what happened] +
     [how to fix]); toast defaults still derive from the feedback grammars
   - `walkthrough:` — first-time-user simulation findings + resolutions
     (knows what to do? sees it worked? can recover?)
   - `mockup:` — written later by design.implement step 0; leave absent here
   - `rejections:` — a list, appended never deleted; each entry carries
     `scope: layout | rendering`, which decides where the loop restarts

   **`design/flows/{context}.{slug}.yaml`** — one per CTA, lineage only:
   screen → command (ledger verb + noun) → domain event → read model(s) →
   screen. `screens:` now holds **references** (`- screen: gallery`) plus that
   screen's field lineage; it never defines a screen. Every rendered field
   names its read-model source (the gate checks this). Severity and surface
   are copied from the matrix, never re-decided.

   **Hash contract (AD-3).** `content_hash` = first 12 hex of SHA-256 over the
   screen file with its `mockup:` and `rejections:` blocks removed, followed by
   every slice that references the screen, sorted by filename, lines
   right-trimmed, `\n` endings, trailing newlines stripped.

   **Each slice contributes only what binds this screen** (QOC-design-010):
   its top-level keys — object, cta, command, severity, surface, feedback,
   labels — and this screen's own `- screen:` block. A sibling screen's block
   changing does not invalidate this screen's approval; a severity, surface,
   verb or command change invalidates every screen the slice feeds.

   **Comments are excluded** from both the screen and the slices
   (QOC-design-007). An approval covers the design — archetype, wireframe,
   copy, walkthrough — not the prose explaining it, so editing a note never
   sends a human back to re-approve what they already approved. A `#` inside a
   block scalar or a quoted string is content, not a comment, and is hashed.

   Contributing slices are **derived by scanning, never recorded** (AD-4), so
   adding a CTA that lands on a screen invalidates its approval by itself. This
   supersedes md-ux-craft AD-2, which hashed one slice on the assumption that
   one slice equals one screen — studio disproves it, where `gallery` is named
   by three.

3. For each screen with modes (editing/saving/error/empty): a **statechart**
   in `design/machines/` (XState on TS stacks; Stateless on .NET). Undefined
   transitions are unbuildable by design.
4. **Stamp** coverage `{context}.flows` (draft on first write, ratified when
   the slice set covers every CTA in the matrix); clear resolved debt.

## Definition of done
Every field has lineage; every slice carries severity/surface, an archetype,
its directed wireframe, authored copy, and walkthrough findings with
resolutions; machines exist for every moded screen; coverage stamped.
