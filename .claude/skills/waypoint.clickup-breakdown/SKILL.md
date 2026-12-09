---
description: "Break a spec into a ClickUp-ready Epic + Stories + Tasks draft. Produces a preview and writes .waypoint/clickup/{feature}.md for review before publish."
---

# WayPoint: ClickUp Breakdown Action

**Project**: waypoint-web

## Before You Begin

1. **Read the manifest** at `waypoint.manifest.yaml`.
2. **Locate the source spec**. Breakdown assumes a completed spec exists at `.waypoint/specs/{feature}.md`. If unclear which, ask.
3. **Confirm target ClickUp destination** — List name (e.g. "WayPoint Agent Framework"). This skill does NOT write to ClickUp — `/waypoint.clickup-publish` does.

## Workflow: Step-by-Step

This skill is self-contained — all five steps are below. Work through them in order, stopping at each checkpoint for user sign-off before moving on.

### Entry Conditions

- Completed spec at `.waypoint/specs/{feature}.md` (or alternate path if provided).
- Target ClickUp List name confirmed.

### Final Outputs

- `.waypoint/clickup/{feature}.md` — full breakdown artifact.
- ASCII preview rendered in the conversation for user sign-off.

---

### Step 1/5: Gather Context

> Locate the source spec and confirm the ClickUp target.

Read the spec fully. Summarize the feature, personas, and the major sections (schema, loader, UI, migration, etc.). If the spec isn't at the default path, ask the user. Confirm the target ClickUp List name.

**Tips**
- If the spec is at `clarified` status rather than `specified`, flag it — the breakdown may need updating once the spec is finalized.
- Note any open questions the spec has left for the architect; these may affect how Stories are scoped.

**Checkpoint** — Do I have the source spec and target list?

---

### Step 2/5: Propose Structure

> Design the Epic + Stories + Tasks shape before drafting content.

Identify natural seams in the spec — typically: data model / foundation, core logic (loader / services), authoring UI, consumer UI, migration / rollout. One seam per Story.

For each Story, select a visual aid only when it earns its place:

- **ASCII tree** — conceptual hierarchies / entity relationships.
- **Markdown state table** — state-machine flows (Current / Trigger / Next / Side effects).
- **Numbered sequence** — ordered flows (data path, migration cutover).
- **None** — prose is enough (typical for pure CRUD or simple CLI integrations).

Never propose Mermaid or any other diagram DSL — ClickUp does not render them.

Present the shape as a compact summary (Epic name + summary, Stories with one-line summaries, task count per Story, dependency graph, visual-aid selection per Story) for user review. Loop on shape adjustments until approved.

**Tips**
- Aim for 3–7 Stories per Epic. Fewer and you're under-splitting; more and you're over-splitting.
- Migration / cutover work usually earns its own Story (high-risk, different acceptance criteria from build work).
- Foundation Stories (schema, types) typically block everything else.

**Checkpoint** — Is the breakdown shape right?

---

### Step 3/5: Calibration Loop

> Draft one representative Story + Tasks in full, then iterate until the depth and tone are right. **At least one review round is required** — do not skip.

Pick the most representative Story — typically Story 1 (foundation), or the Story with the widest task fan-out. Draft it in full using the Core Principles below:

- **Self-contained** — every item reads cold.
- **Outcomes + locked + open** — not step-by-step.
- **No code snippets** — no function signatures, file edits, imports.

Present the full draft to the user. Expect calibration feedback on: length, level of prescription, what to lock vs leave open, tone of the context sections. Iterate until approved.

**Tips**
- If the first draft is too prescriptive, the user will say so. Strip code, strip step-by-step, leave shape to the engineer.
- If the first draft is too sparse, the user will ask for more context — add "Locked" items to prevent re-litigation, not "how-to" instructions.
- The goal: a colleague can pick up any task cold and have enough to start — but still own their implementation shape.

**Checkpoint** — Is the depth calibrated? Is the locked/open balance right?

---

### Step 4/5: Draft Remaining

> Apply the calibrated pattern to every other Story and Task.

For each remaining Story:

- Write the Story description (why, locked, open, acceptance, visual aid if selected in Step 2).
- Write all its Tasks using the calibrated pattern.

Apply the self-contained rule: no references to `.waypoint/specs/*` or any uncommitted doc. Inline any required context. Apply the visual-aid rules from Step 2's selections — don't add new visuals here that weren't agreed upon.

**Tips**
- If a Story feels thin (fewer than 2 tasks), consider merging it.
- If a Story feels overloaded (more than 7 tasks), consider splitting — but don't second-guess the Step 2 shape without flagging to the user.
- Keep Task titles concise (full titles under ~80 chars).

**Checkpoint** — Are all items self-contained? No refs to uncommitted docs?

---

### Step 5/5: Write Artifact + Preview

> Produce the final breakdown file and the preview for user sign-off.

Assemble the artifact file with this layout:

1. Epic section at the top (H1) with its markdown description.
2. For each Story (H2): full Story description followed by all its Tasks.
3. Each Task section (H3): Parent / Depends-on / Outcome / Locked / Open / Acceptance / Context.
4. Dependency map at the end (story-level + intra-story).

Write the artifact to `.waypoint/clickup/{feature}.md` (create the directory if needed). Render an ASCII preview tree in the conversation with task titles truncated to ≤30 chars. Confirm explicitly that the user is ready to publish.

**Tips**
- The preview truncation is display-only — the artifact carries full titles.
- Once approved, the next action is `/waypoint.clickup-publish`.
- If the user wants changes, go back to Step 4 (or further) rather than editing the artifact in place.

**Checkpoint** — Is the artifact ready for publish?

## Core Principles (apply at every step)

### 1. Self-contained items
Every Epic/Story/Task description must stand on its own. Do NOT reference uncommitted docs (`.waypoint/specs/*`, `.waypoint/plans/*`) in the content — a developer may not have them. Include required context inline.

### 2. "Outcomes + Locked + Open", not step-by-step
Structure each Task with:
- **Outcome** — what is true when done (not what steps to take).
- **Locked** — product/architecture decisions that must NOT be re-litigated.
- **Open** — deliberately left to the engineer (shape, naming, file layout, tests).
- **Acceptance** — testable checklist.
- **Context** — plain-English rationale; no code.

Do NOT prescribe code snippets, exact function signatures, specific file paths to edit, or "edit file X, add line Y" instructions. Over-specification kills the colleague's opportunity to contribute judgment.

### 3. Visual aid selection (per Story, only when it earns its place)

Default: none. Otherwise pick ONE:
- **ASCII tree** — conceptual hierarchies / entity relationships. Use monospace code block.
- **Markdown state table** — state-machine flows. Three-column "Current / Trigger / Next".
- **Numbered sequence** — ordered flows (data path, migration cutover).

DO NOT use Mermaid, PlantUML, or other diagram DSLs. ClickUp does NOT render them — they appear as raw text.

### 4. Preview before handoff
Step 5 renders an ASCII tree (Epic → Stories → Tasks). Task titles truncated to ≤30 chars for the preview only; full titles remain in the artifact. Require explicit user sign-off before marking done.

### 5. Dependencies
- **Story-level**: which Stories block which.
- **Task-level within a Story**: which tasks block which.
- **Cross-story task-level**: usually redundant with Story-level; omit unless structurally critical.

## After Completion

Register `.waypoint/clickup/{feature}.md` in `waypoint.manifest.yaml` under `documents` with status `drafted`. Next: `/waypoint.clickup-publish`.

---

## Arguments

$ARGUMENTS

---

_WayPoint ClickUp Breakdown command — produces review artifact, does not write to ClickUp_
