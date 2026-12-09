---
description: "Run ORCA for a bounded context and ratify its seam ledger"
---

# WayPoint: Design Model Action

Run ORCA for one bounded context and ratify its seam ledger — through the
cadence: propose → direct → record → ratify. YAML is the record of a decision,
never its presentation (design constitution, "The cadence").

**Load the MD-UX Architect agent from `.claude/agents/md-ux-architect.md`.**

## Inputs
- Argument: the bounded context slug (e.g. `billing`). Required.
- `.claude/rules/design-constitution.md`, `design/glossary/{context}.yaml`
  (may not exist yet), `design/coverage.yaml`, `design/debt.yaml`
- Memory graph: `memory_resolve(task="model the {context} context's user-facing objects")`

## Workflow
1. **Forage nouns**: candidates from the graph (aggregates, entities, read
   models, events), specs in `.waypoint/specs/`, and any user-research notes.
   **Brownfield**: the existing screens, UI strings, and routes of this
   context are first-class foraging sources — document what IS before
   adjudicating what SHOULD be. Vocabulary adjudicated away enters
   banned_synonyms at warning level bound to a `migration` debt entry
   (error once the migration closes) — never an instant build-breaker.
2. **Litmus each candidate** (real object vs attribute vs action). Concepts
   that fail visibility are recorded `zone: domain-only` — absence of a
   decision is how jargon leaks.
3. **Adjudicate every noun** (definition of done — unadjudicated nouns block
   ratification): `renamed` alias | new domain candidate (route to
   md-architect; do NOT ratify it yourself) | `ui-only` with rationale.
   Ratify or reject every `provisional` noun in this context (D3).
4. **PROPOSE the object model** — in the terminal, as pictures: an ASCII
   object/relationship diagram, a nav tree (entry points + list→detail
   spine), and per-object ranked-attribute tables (class `core|metadata`,
   rank, derived `card_fields` + `default_sort`). At any contested point
   (model shape, contested noun) present ≥2 genuinely different alternatives
   with plain-language trade-offs; criteria stated before options are scored.
   **End your turn at the proposal. Do not choose. Do not continue.**
5. **DIRECT → RECORD**: apply the developer's direction (their edits are
   first-class). Record: ledger (`design/glossary/{context}.yaml` — CTA rows
   carry `why:`, roles declared in `_shared`), object map
   (`design/objects/{context}.yaml` — attribute class/rank, `card_fields`,
   `default_sort`, per-relationship `representation`, `navigation:` with
   `entry_points`, `spine`, and a `reachability:` row per non-entry-point
   object — `{object, via, representation}`, recorded not derived, so the
   gate reads it instead of inverting every relationship), QOC in `design/decisions/`
   for every contested choice (≥2 options, criteria before decision — the
   gate parses this).
6. **CHECKPOINT (ratify)**: present the ledger diff as before/after
   vocabulary tables, every contested adjudication, and the CTA matrix.
   Interactive: on explicit confirmation stamp coverage `{context}.glossary`
   and `{context}.objects` → `ratified` with `ratified_at`, `ratified_sids`,
   and `ratified_by` (git config user.name); clear resolved debt. If you
   cannot present to a human this turn, you are unattended: stamp
   `provisional` and STOP — an agent never stamps `ratified`.
7. Regenerate language rules: `node design/tools/vale-from-ledger.mjs`.

## Definition of done
No unadjudicated or provisional nouns remain (interactive runs); every CTA row
has a command sid + severity + surface + why; object map carries ranks,
representations, and navigation; coverage stamped with `ratified_by`; debt
cleared; QOC recorded (≥2 options) for every contested decision.

## After completion
Update `waypoint.manifest.yaml` if new documents were created.
