---
workflow: implement
step: 1
total_steps: 4
id: orient-resolve
name: Orient & Resolve
---

# Step 1/4: Orient & Resolve

## Objective
Know where this task lands before touching code.

## Memory checkpoint
1. **Gate**: does the task name code structure, touch >2 files, or ask about architecture/history? If **no** — skip every memory step in this workflow; proceed to implementation with zero memory cost.
2. If session-first: `memory_orient()` — project shape in ~150 tokens.
3. `memory_resolve(task="what you're about to do")` — seed sids, rules in scope, likely surface files.

## Checkpoint question
Do I know which bounded contexts and rules this task touches (or that it touches none)?

