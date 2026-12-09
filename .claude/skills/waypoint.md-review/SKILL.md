---
description: "Review implementation against fitness functions and interface contracts — structural conformance, not just code quality."
---

# WayPoint: Model-Driven Review Action

**Project**: colink

## Before You Begin

1. **Read the manifest** at `waypoint.manifest.yaml` for project state

Load the **Model-Driven Reviewer** agent from `.claude/agents/md-reviewer.md`.

## Workflow

1. Identify target bounded context
2. Run fitness functions:
   ```
   python manage.py run_fitness --context {context}
   ```
3. Extract component contracts:
   ```
   python manage.py extract_subgraph --component "{component}" --hops 1
   ```
4. Read the implementation code
5. Evaluate: fitness results + contract compliance + requirement traceability
6. Produce conformance report

## After Completion

Update `waypoint.manifest.yaml` to reflect documents created or status changes.

---

## Arguments

$ARGUMENTS

---

_WayPoint Model-Driven Review command for unknown stack + Domain-Driven Design_