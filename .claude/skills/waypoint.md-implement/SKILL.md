---
description: "Implement code against architectural contracts with subgraph context injection."
---

# WayPoint: Model-Driven Implement Action

**Project**: colink

## Before You Begin

1. **Read the manifest** at `waypoint.manifest.yaml` for project state
2. **Check document status**: specs, plans, tasks

Load the **Model-Driven Implementer** agent from `.claude/agents/md-implementer.md`.

## Workflow

1. Identify target component and bounded context from the task
2. Extract architectural subgraph:
   ```
   python manage.py extract_subgraph --component "{component}" --hops 2
   ```
3. Inject the subgraph output as [ARCHITECTURE] context
4. Optionally query recent decisions:
   ```
   python manage.py model_query "all decisions"
   ```
5. Implement code with contracts as constraints
6. After implementation, optionally run the Dreamer:
   ```
   python manage.py dream --phase light --since HEAD~1
   ```

## Context Budget

Subgraph extract: ~150-500 tokens per component. Total architecture context under 10K tokens.

## After Completion

Update `waypoint.manifest.yaml` to reflect documents created or status changes.

---

## Arguments

$ARGUMENTS

---

_WayPoint Model-Driven Implement command for unknown stack + Domain-Driven Design_