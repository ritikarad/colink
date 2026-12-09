---
description: "Run the Dreamer — three-phase sleep consolidation to reconcile the architectural model with the codebase."
---

# WayPoint: Model-Driven Dream Action

**Project**: colink

Load the **Dreamer** agent from `.claude/agents/md-dreamer.md`.

## Usage

Run all three phases:
```
python manage.py dream --phase all --since HEAD~5 --context {context}
```

Or individual phases:
```
python manage.py dream --phase light --since HEAD~1
python manage.py dream --phase rem
python manage.py dream --phase deep --auto-apply
```

## Flags

- `--phase light|rem|deep|all` — which phase
- `--since` — git ref for Light Sleep
- `--context` — scope to bounded context
- `--auto-apply` — auto-promote trivial changes
- `--dry-run` — preview without writing

## Output

- Light Sleep: observations from git diffs
- REM Sleep: scored candidates
- Deep Sleep: promoted or flagged for review

Exit code 1 if structural changes need review.

---

## Arguments

$ARGUMENTS

---

_WayPoint Model-Driven Dream command for unknown stack_