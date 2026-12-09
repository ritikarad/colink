---
description: "Produce a typed C4 architectural model with contracts, fitness functions, and decision records."
---

# WayPoint: Model-Driven Architect Action

**Project**: colink

## Before You Begin

1. **Read the manifest** at `waypoint.manifest.yaml` for project state
2. **Check document status**: specs, plans, tasks

Load the **Model-Driven Architect** agent from `.claude/agents/md-architect.md`.

## Workflow

1. Read structured requirements (`.waypoint/domain/contexts/{context}/requirements.yaml`)
2. Produce all model files:
   - `model.dsl` — Structurizr DSL (C4 structure)
   - `contracts.yaml` — interface contracts per component
   - `invariants.yaml` — business rules
   - `fitness.yaml` — Cypher queries for conformance
   - Decision entries in `decisions/log.yaml`
3. Write files to `.waypoint/domain/contexts/{context}/`
4. Load model: `python manage.py load_model --context {context} --clear`
5. Verify fitness: `python manage.py run_fitness --context {context}`
6. Update manifest

## After Completion

Update `waypoint.manifest.yaml` to reflect documents created or status changes.

---

## Arguments

$ARGUMENTS

---

_WayPoint Model-Driven Architect command for unknown stack + Domain-Driven Design_