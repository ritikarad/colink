---
description: "Fetch latest bundle and apply non-destructively"
---

# WayPoint: Update Framework

Pull the latest agent framework bundle from the WayPoint platform and apply files non-destructively, respecting each file's write strategy.

## Instructions

1. Fetch the latest bundle from the WayPoint API:
   - Call `GET /api/agent-framework/bundle?project_id=<PROJECT_ID>` (find project_id in `.waypoint/config.yaml`)
   - Or run `waypoint bundle` if using the CLI
2. For each file in the bundle, check the `writeStrategy` field:
   - **`"overwrite"`**: Always write the file (agents, skills, rules, hooks, CLAUDE.md)
   - **`"create"`**: Only write if the file doesn't already exist (manifest, config, constitution)
   - **`"merge"`**: Deep-merge the JSON content into the existing file (settings.json)
   - If `writeStrategy` is absent, treat it as `"overwrite"` (backward compat)
3. Report a summary of what was done:
   - Files written (overwrite)
   - Files created (new)
   - Files skipped (create, already existed)
   - Files merged

## Arguments

$ARGUMENTS
## Module convergence

The refresh also converges the repo to the org's **current module states** —
enabling or disabling a module (e.g. Memory in the admin features panel)
propagates through this same command, no module-specific steps to know:

- Newly **enabled** module: its content arrives (protocol text, hooks, rules)
  and its onboarding runs automatically — for Memory: consent prompt (once),
  `architecture/` skeleton (create-only), project registration. New MCP tools
  appear in your **next session**.
- Newly **disabled** module: content converges to inert tombstones and gated
  sections drop out on the same refresh. Nothing to clean up manually.

Prefer `waypoint refresh -y` when the CLI is installed — it applies files and
runs module onboarding in one pass.
