---
workflow: implement
step: 2
total_steps: 4
id: plan-validate
name: Plan & Validate
---

# Step 2/4: Plan & Validate

## Objective
Design the change; know it's legal before writing it.

## Memory checkpoint
1. `memory_context(sid)` for each seed that matters — definition, edges, evidence, linked episodes.
2. **Validate the plan**: project intended new edges against intent. An illegal plan comes back with the rule id AND the conforming alternative (e.g. the mediating port). Nothing persists.

## Checkpoint question
Does the planned change pass validation — or do I understand exactly which rule it crosses and why that's intended?

