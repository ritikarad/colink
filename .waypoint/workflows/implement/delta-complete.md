---
workflow: implement
step: 4
total_steps: 4
id: delta-complete
name: Delta & Complete
---

# Step 4/4: Delta & Complete

## Objective
Close the turn honestly.

## Memory checkpoint
1. **Validate the delta**: conformance verdict on the change — new/resolved violations, drift ±.
2. **Remember**: `add_memory` with `refs=[{sid, role}]` — the episode surfaces in every referenced concept's packet from now on. Triggers: Decision? Pattern? Solution? Requirement? Context at risk?

## Checkpoint question
Are lint and tests green, and is the turn's knowledge stored with refs?
