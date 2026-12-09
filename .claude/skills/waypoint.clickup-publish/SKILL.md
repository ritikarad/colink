---
description: "Publish a ClickUp breakdown artifact to ClickUp — creates Epic, Stories, Tasks, and dependencies via the ClickUp MCP."
---

# WayPoint: ClickUp Publish Action

**Project**: waypoint-web

## Before You Begin

1. **Read the manifest** at `waypoint.manifest.yaml`.
2. **Verify MCP connection**. Call `mcp__claude_ai_ClickUp__clickup_get_workspace_hierarchy`. If it fails or returns nothing, tell the user to reconnect the ClickUp connector and stop.
3. **Resolve destination**. From the artifact (or `--list` override), find the target List ID via the hierarchy call.
4. **Print the pre-flight plan** (see Progress Reporting below) before any writes.

## Input

- **Default**: `.waypoint/clickup/{feature}.md` — produced by `/waypoint.clickup-breakdown`.
- **Override**: explicit path as first positional argument.
- **Parameter overrides**:
  - `--list <name>` — override target List name.
  - `--epic-name <name>` — override Epic name (default: artifact H1).
  - `--dry-run` — print the creation plan, don't write, don't archive.

## Creation Order (IDs flow forward — do not reorder)

1. **Epic** — one `clickup_create_task` into the target List. Record returned `task_id`.
2. **Stories** — parallel batch (≤10), each with `parent: <epic_id>`. Record IDs.
3. **Tasks** — parallel batches (≤13) per Story, each with `parent: <story_id>`. Record IDs.
4. **Dependencies** — parallel batches (**≤5**) of `clickup_add_task_dependency`. Story-level edges first, then intra-Story task edges.

## Rules

- **Hierarchy**: plain parent/subtask. Do NOT use ClickUp custom task types (Epic/Story/Task) unless the user explicitly opts in — most workspaces don't have them configured.
- **Batch size**:
  - Task creation: ≤13 parallel writes.
  - Dependency edges: **≤5 parallel writes** — empirically more 502-prone than creates due to fast burst rate.
- **Status / priority / assignees / estimates**: leave defaults. Don't set unless the user specifies.
- **Markdown**: pass artifact content verbatim to `markdown_description`.
- **Dependency direction**: use `waiting_on`. `task_id` is the constrained task; `depends_on` is the prerequisite.

## Retry Strategy

For any transient failure (502 Bad Gateway, "ClickUp server error", or other retryable response):

- **Exponential backoff** — retry after 1s, then 4s, then 12s.
- **Max 3 retries** per call. After the third failure, mark the call as **failed** and continue with the rest of the batch.
- **Do not re-issue successful writes.** Track completed `task_id`s and dependency edges so a partial-batch retry never duplicates.
- **Collect all failures** into a list. At the end of the run, surface the failed items with enough context (intended parent, intended fields) for the user to retry manually if needed.

Note: the harness blocks long leading sleeps. Use the per-call backoff above (each retry is one tool call after a Bash sleep that is short enough to be allowed, or by interleaving other progress reporting between retries) — do not add inter-batch sleeps.

## Error Handling

- **MCP disconnected** at step 2: halt, inform user, do NOT partial-create anything.
- **502 / transient** on any individual call: apply Retry Strategy above.
- **Validation error** (parent not found, invalid field): halt, report which step and surface the failure context. Do not retry — these are not transient.
- **Persistent failure after max retries**: continue the batch, accumulate to the failure list, surface at end.

## Progress Reporting

The publish run can produce ~80–100 ClickUp operations and take several minutes. Required output cadence:

### Pre-flight summary (before any writes)
Print a small ASCII tree showing the plan:

```
Publish plan
├─ 1 Epic
├─ N Stories
├─ M Tasks (X batches)
└─ K Dependencies (Y batches)
Total: <total> ClickUp operations
```

### Per-batch progress line (after each batch settles)
One line per batch, format:

```
[Tasks]   Batch 2/4 ✓  (22/38 created · 1 retry)
[Deps]    Batch 1/4 ✓  (9/9 story-level edges)
```

Or for batches with permanent failures:

```
[Deps]    Batch 3/4 ⚠  (4/5 succeeded · 1 failed after retries)
```

### Final summary
After all batches and archival are complete, print:
- Epic URL
- Counts (Stories, Tasks, Dependencies)
- Retry count (transient errors recovered)
- Failure list (if any)
- Archive paths (see After Completion below)
- Total elapsed time if measurable

## After Completion

### 1. Update the manifest

Mark the breakdown artifact as `published` in `waypoint.manifest.yaml` with:
- `epic_task_id` — the Epic's ClickUp task ID
- `epic_url` — the Epic's ClickUp URL
- `published` — ISO date
- `published_counts` — { epics, stories, tasks, dependencies }

### 2. Archive source artifacts

After successful publish (and only if NOT `--dry-run`), the source artifacts that produced the ClickUp tickets are no longer the active source of truth — ClickUp is. Move them to archive subdirectories:

| From | To |
|---|---|
| `.waypoint/specs/{feature}.md` (the `/waypoint.specify` output) | `.waypoint/specs/archive/{feature}.md` |
| `.waypoint/clickup/{feature}.md` (the breakdown artifact) | `.waypoint/clickup/archive/{feature}.md` |

**Do NOT archive** the brainstorm document (`.waypoint/specs/brainstorm-{feature}.md`) or other upstream documents — only the formal specification (the `/waypoint.specify` output) and the breakdown artifact get archived.

If a target archive path already exists from a prior publish, append a timestamp suffix (`{feature}-{ISO-date}.md`) rather than overwrite.

### 3. Prepend the ARCHIVED banner to each archived file

Insert this at the top of every archived file (above any existing frontmatter or title):

```markdown
> **⚠ ARCHIVED ON PUBLISH** — This document was the source for the ClickUp Epic
> [{Epic Name}]({Epic URL}).
> ClickUp is now the source of truth for what to build. Per-task scope and
> approach decisions belong to the implementing developer — they should run
> `/waypoint.specify` on their assigned task to spec their own work.
> This file is preserved for historical context only. Do not treat it as authoritative.

---
```

Substitute `{Epic Name}` and `{Epic URL}` from the Epic created during this run.

### 4. Remove the spec entry from the manifest

After archiving the `/waypoint.specify` output, **remove its entry entirely** from `documents.specs` in `waypoint.manifest.yaml` — as if `/waypoint.specify` never ran for that feature. Rationale: ClickUp is the source of truth for what to build; leaving a stale spec entry pointing to an archived file invites future agents to read it as authoritative.

The brainstorm entry (and any other upstream documents) **stay in the manifest** untouched.

The breakdown's manifest entry (under `documents.clickup`) **stays** — it carries the `epic_task_id`, `epic_url`, and `published_counts` that are useful for future reference (e.g., "what features have been published?"). Its `path` field is left pointing at the archived location.

### 5. Add archive folders to `.gitignore`

Ensure these lines exist in `.gitignore` (append if missing):

```
# Archived WayPoint sources — ClickUp is the source of truth post-publish
.waypoint/specs/archive/
.waypoint/clickup/archive/
```

Idempotent — don't duplicate if already present.

### 6. Final report

Print a final summary covering:
- Counts (Epic + Stories + Tasks + Dependencies)
- Retries (transient errors that recovered)
- Failures (if any — with retry instructions)
- Archive paths (so the user knows where the old artifacts went)
- Reminder: ClickUp is now the source of truth; developers run `/waypoint.specify` per-task for their own scope

---

## Arguments

$ARGUMENTS

---

_WayPoint ClickUp Publish command — mechanical creation, archives sources on success, no design decisions_
