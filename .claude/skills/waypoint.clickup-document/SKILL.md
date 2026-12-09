----
description: "This will help us document any feature, issue, task or clickup ticket in the designated folder."
----

# WayPoint: clickup.document Action

**Project**: colink

## Before You Begin

1. **Read the manifest** at `waypoint.manifest.yaml` to understand:
   - Current project state and active documents
   - What specs, plans, and tasks exist
   - Document summaries for quick context

2. **Check document status** in the manifest:
   - `specs`: Feature specifications
   - `plans`: Technical designs
   - `tasks`: Implementation tasks with status

## Instructions

**What it does:** turns a feature or issue into one complete, detailed document (a "golden card") and files it in ClickUp under the project's **Documents** doc, inside a **Feature** or **Issue** folder.

It **creates** new pages and **updates** existing ones. A ClickUp ticket is **not** required.

### Quick reference

| Item           | Detail                                                                        |
| -------------- | ----------------------------------------------------------------------------- |
| **Invoke**     | `/waypoint.clickup.document [what to document]`                                    |
| **Needs**      | ClickUp MCP connected                                                         |
| **Writes to**  | Project > Documents > Sub-folder (optional) > Feature or Issue > **Document** |
| **Asks about** | Project, sub-folder, create vs update, and any fact it cannot find            |
| **Never**      | Guesses the location, overwrites without confirming, or invents missing facts |

```text
1. Check ClickUp  >  2. Pick project  >  3. Pick sub-folder  >  4. Gather facts
5. Create or update?  >  6. Category folder  >  7. Write  >  8. Publish + link
```

### Input

`$ARGUMENTS` is optional and can be any of:

| You pass                  | Example                                         |
| ------------------------- | ----------------------------------------------- |
| ClickUp task id           | `/waypoint.clickup.document 86ajrpx2r`               |
| Branch name               | `/waypoint.clickup.document fix/86ajrpx2r-...`       |
| Commit range or PR number | `/waypoint.clickup.document a1b2c3..d4e5f6`, `#412`  |
| File or folder path       | `/waypoint.clickup.document src/lib/billing/`        |
| Plain description         | `/waypoint.clickup.document the document picker`     |
| Nothing                   | `/waypoint.clickup.document`                         |

**When empty, resolve in this order:**

1. The work done or discussed **in this conversation**.
2. Otherwise, the **current git branch**.
3. Otherwise, **ask the user** what to document.

### Folder structure in ClickUp

Every level below Documents is a **page** nested inside the one above it.

```text
colink                     <- project (space / folder)
+-- Documents                          <- the ClickUp Doc
    +-- Website                        <- sub-folder (optional, user picks)
        +-- Feature                    <- category (auto-created if missing)
        |   +-- Automatic release notes          <- the document
        +-- Issue
            +-- Failed uploads now show the file name
```

If the user picks **no sub-folder**, the category pages sit directly under Documents.

If "Documents" turns out to be a ClickUp **folder** holding several Docs instead, tell the user what you found and agree on how to map the levels before writing anything.

### Step 1. Check the ClickUp connection

- Call `clickup_get_user`.
- If the ClickUp tools are missing, the call fails, or it asks for auth, **stop** and tell the user to connect ClickUp in their claude.ai connector settings (or `/mcp` in an interactive session).

### Step 2. Confirm the project

1. `clickup_get_workspace_hierarchy` with `max_depth: "1"` to list spaces and folders.
2. Ask with `AskUserQuestion` which project this belongs to, offering the likely candidates. **Never guess.**
3. Find its Documents doc:
   - `clickup_search` with `keywords: "Documents"`, `asset_types: ["doc"]`, and `location` set to that space/folder.
   - Follow `next_cursor` until it is absent.
   - **Several matches:** ask which one.
   - **None:** ask whether to create one (`clickup_create_document`, `visibility: "PUBLIC"`). Never create it silently.

### Step 3. Confirm the sub-folder

1. `clickup_list_document_pages` with `max_page_depth: 1` on the Documents doc.
2. Ask which sub-folder to use, offering:
   - each existing top-level page that is not a category name,
   - **"No sub-folder, directly under Documents"**,
   - or a new name the user types.
3. Create a new sub-folder only after the user confirms its name.

### Step 4. Gather the facts

**Rule:** read, don't assume. Use every source that applies.

| Source                    | When                          | How                                                                                                                                                   |
| ------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| **This conversation**     | Work was built/discussed here | The problem, decisions, trade-offs, changes, test results. Best source for the _why_; confirm it against git and code.                                 |
| **Older work, no ticket** | Feature from long ago         | `git log --all -i --grep=<keyword>`, `git log -S <symbol>`, search the code, `git log --follow <path>`. **Show the commits and confirm** before writing. |
| **ClickUp task**          | Id given or in branch name    | `clickup_get_task` and `clickup_get_task_comments`.                                                                                                   |
| **Pull request**          | A PR exists                   | `gh pr view <number> --json title,body,mergedAt,url`, or `gh pr list --search <id> --state all`.                                                       |
| **Git**                   | Always                        | `git log` for the branch/range, `git diff --stat`, key diffs. If commit subjects carry ticket ids, `git log --grep=<id>` finds earlier work.           |
| **WayPoint docs**         | A spec/plan exists            | Look up the matching spec, plan, and tasks in `waypoint.manifest.yaml`.                                                                               |
| **Code**                  | Always                        | Main files touched: what they do now, not line by line.                                                                                               |
| **Tests**                 | Tests exist                   | Which tests cover it and whether they pass.                                                                                                           |

**Blockers** are easy to miss. Look for them in this conversation, ticket comments, PR review threads, and commit history (reverts, fix commits on the same branch, approaches that were tried and abandoned).

If something important is missing (why it was built, the root cause, what blocked the work), **ask the user**. Never invent it.

### Step 5. Create or update?

Search the **whole** Documents doc with `clickup_list_document_pages` (`max_page_depth: -1`), because an earlier run may have filed it under a different sub-folder:

- if there is a ticket, first check its comments for a link to an existing doc page (Step 8 leaves one there),
- otherwise match on the **feature name / title**, and ask if a near-match might be the same work.

| Result         | Action                                                                                                                                                                                                                                    |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **None found** | Create a new page (Steps 6 to 8).                                                                                                                                                                                                         |
| **Found**      | Read it (`clickup_get_document_pages`, `content_format: "text/md"`). Ask: **update it in place** (merge new facts, keep hand-written text that is still true) or **create a separate page**. An update stays where it is; do not move it. |

**Before overwriting**, show a short summary of what will change.

| Edit mode | Use for                                    |
| --------- | ------------------------------------------ |
| `replace` | Only with the **full merged** document     |
| `append`  | Only for adding a dated **Update** section |

### Step 6. Category folder

**Category** (one of exactly these page names):

| Work type   | Folder    |
| ----------- | --------- |
| New feature | `Feature` |
| Bug fix     | `Issue`   |

Decide from the ticket type, branch prefix (`feat/`, `fix/`), commit prefixes, or the conversation. If unclear, or the work is neither, ask.

Under the sub-folder (or Documents), find a page named exactly the category. If absent, create it **without asking** with `clickup_create_document_page` (short one-line content, e.g. `Feature documents.`). Otherwise reuse it.

**Date** for the document's header table (format `DD-MM-YYYY`), first match wins: PR merge date (`mergedAt`), then the ClickUp ticket's closed/done date, then the date the action runs.

### Step 7. Write the document

The document is a **golden card**: the one page someone reads to understand what this work was, why it happened, what it took, and where it ended up. The reader is a **human** (teammate, new joiner, product or client-facing person), and it must read as if a careful engineer wrote it by hand.

It is **not** an implementation plan or a code walkthrough. Leave out file paths, function names, code-level or database diagrams, migration steps, and test listings unless one is essential to understanding a root cause or blocker, and then explain it in plain words.

#### Writing rules (strict)

- **No em dashes or en dashes.** Use a comma, a full stop, parentheses, or "and" instead. Hyphens inside words (`follow-up`, `read-only`) are fine.
- **No emojis or decorative symbols** anywhere: not in headings, tables, or lists. No check marks or arrows used as bullets.
- **Write in full sentences and paragraphs.** Use bullet lists only for genuinely list-shaped things (steps to reproduce, a short list of affected screens).
- **Bold sparingly**, only for a few terms a reader must not miss.
- **Plain, specific language.** Real screen names, case names, numbers, and dates. Avoid filler and stock phrases ("seamless", "robust", "leverage", "delve", "it's worth noting", "in summary").
- **No jargon or spec shorthand** (`FR-02`, `OQ-7`) without a plain explanation.
- **Story first, then mechanism**, with a concrete example from the real case. If the project's `CLAUDE.md` has a communication style, follow it.
- **Detailed and complete**: someone who was not involved should come away knowing what happened and why, without opening the code or the ticket.
- **No ticket links** in the document unless a reader genuinely needs one (for example, an open follow-up they must track). The link lives on the ticket instead (Step 8).

Before publishing, scan the finished text for em dashes, en dashes, and any emoji, and rewrite every sentence that contains one.

#### At a glance diagram

Every document's **At a glance** section carries exactly **one** diagram. The skill decides which kind by asking what the reader's first question about this work will be.

**Step A. Pick the situation**

| Situation                  | Pick it when the reader's first question is...           | Typical work                                                                     |
| -------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------- |
| **How this fits together** | "What does this touch, and what talks to what?"          | A new integration, or a change that spans several systems or screens             |
| **How this works**         | "What happens, step by step, and where can it go wrong?" | Most issues, and any feature whose value is a process                            |
| **Functionality overview** | "What can it do?" or "What happened, and when?"          | A feature with several capabilities, or an issue best told as a sequence of events |

If two situations fit, use this tie-break: an **issue** gets **How this works**, a **feature** gets **Functionality overview**, and **How this fits together** wins only when connections are the main point.

**Step B. Pick the pattern inside the situation**

| Situation                  | Default pattern          | Switch to                                                                                                      |
| -------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------- |
| **How this fits together** | System context           | (no alternative)                                                                                               |
| **How this works**         | Flowchart with decisions | **Swimlane** when people or teams take turns. **State machine** when the story is a status changing over time. |
| **Functionality overview** | Feature tree             | **Timeline** for an issue told as events (broke, reported, cause found, fixed, confirmed).                     |

A second diagram is allowed elsewhere in the document (usually **Root cause** or **What we did**) only when it shows something the first one does not. Never more than two in total.

**Step C. Draw it in the house style**

1. **Always inside a plain code block** (three backticks, no language). Outside a code block ClickUp uses a proportional font and the alignment falls apart.
2. **Max width 78 characters.** Wider blocks scroll sideways and wrap badly on mobile.
3. **Plain ASCII only:** `+ - | < > v ^ [ ] ( ) * = .` No box-drawing or Unicode characters.
4. **Spaces, never tabs.**
5. **A title and one sentence** above every diagram, in normal text: what it shows and what it leaves out.
6. **Label every arrow** that is not obvious, with what moves along it, in plain words.
7. **Plain-language labels** a non-engineer understands ("User uploads a file"), never function, file, or table names.
8. **Same symbol, same meaning, everywhere:**

```
  [ Name ]        a step, state or part of the product
  [[ Name ]]      an end state
  ( Name )        start / end point, a person, or an outside system
  < Question? >   a decision (always label the exits Y / N or with values)
  ----->          happens next
  - - - >         happens later, or optional
  <---->          two-way
  ...             steps left out (say which, nearby)
```

**Step D. Copy the matching sample and fill it in**

The samples below all describe one illustrative feature (users uploading documents). Replace every label with the real work's facts and keep the shape.

_System context_ (How this fits together). Draw the boundary box, and label each arrow with what flows, not how.

```
                          ( User )
                              |  uploads files
                              v
  +------------------------------------------------------------+
  |  Document upload                                           |
  |                                                            |
  |   Upload screen  ----->  File checks  ----->  Text reader  |
  |                                                            |
  +------------------------------------------------------------+
        |                       |                      |
        | fetches originals     | saves status         | readable text
        v                       v                      v
   ( File storage )        ( Records )           ( Search )

  ( ) = outside this feature.  Arrow direction = which way data flows.
```

_Flowchart with decisions_ (How this works). Main path straight down, branches to the right, every exit labelled.

```
  ( User uploads a file )
      |
      v
  [ Download the file ] <----------------------------------+
      |                                                    |
      v                                                    |
  < Download complete? > ---N---> < Retries left? > ---Y---+
      |                                   |
      Y                                   N
      v                                   v
  < Text readable? > ---N-------> [ Show file name and reason ]
      |
      Y
      v
  [[ Ready for review ]]
```

_Swimlane_ (How this works, when people or teams take turns). Number the steps, and draw an arrow only when work changes lanes.

```
  Step | User                | Platform             | Background job
 ------+---------------------+----------------------+---------------------
   1   | Uploads a file      |                      |
   2   |       \------------>| Saves it, shows      |
       |                     | "processing"         |
   3   |                     |       \------------->| Downloads, reads
   4   |                     | Marks ready or   <---| Reports the result
       |                     | failed               |
   5   | Sees the result <---|                      |
```

_State machine_ (How this works, when a status changes over time). Happy path in a straight line first, then the side exits.

```
  [ Uploaded ] --picked up--> [ Processing ] --text read--> [[ Ready ]]
                                 |      ^
                download cut off |      | try again
                                 v      |
                              [ Retrying ]
                                 |
                                 | no retries left
                                 v
                              [[ Failed ]]   also reached if the text
                                             cannot be read
```

_Feature tree_ (Functionality overview, features). The feature at the top, capabilities grouped by purpose, at most three levels.

```
  Document upload
  +-- Adding files
  |   +-- From the computer
  |   +-- From file storage
  +-- Checking files
  |   +-- Retries a download that was cut off
  |   +-- Flags files whose text cannot be read
  +-- Showing results
      +-- File list on the record page
      +-- File name and reason for every failure
```

_Timeline_ (Functionality overview, issues told as events). One fixed scale, with real dates from the ticket, PR, or commits.

```
  02 Nov         05 Nov          12 Nov            18 Nov          22 Nov
    |--------------|---------------|-----------------|---------------|
  first          reported        cause found:      fix released    confirmed
  skipped file   by a user       cut-off download  with retries    on 3 cases
```

#### Page title

A plain, descriptive title with no ticket id, e.g. `Failed uploads now show the file name`. The category folder already says whether it is a feature or an issue.

#### Template

Sections in this order. Each is written as paragraphs, not a checklist.

| #   | Section                               | Required             | What goes in it                                                                                                            |
| --- | ------------------------------------- | -------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 1   | **At a glance**                       | Always               | Two or three sentences on what this is and where it ended up, then one diagram (see At a glance diagram). A busy reader can stop here. |
| 2   | **What it is and why it matters**     | Always               | The feature or issue and its purpose. For an issue: what users saw, with a real example. For a feature: the need it serves. |
| 3   | **Root cause**                        | Issues only          | Why it actually happened, in plain words. Not the symptom.                                                                 |
| 4   | **What we did**                       | Always               | The approach and why it was chosen over the alternatives.                                                                  |
| 5   | **Blockers and how we got past them** | Always               | What got in the way and how each was resolved. If there were none, say so in one sentence.                                 |
| 6   | **Changes since**                     | Only if any happened | Later adjustments after the first release, and why.                                                                        |
| 7   | **End result**                        | Always               | How it works today from the user's side, with a before and after example from a real case.                                 |
| 8   | **Known limitations**                 | Only if any exist    | What it still does not do, so nobody assumes otherwise.                                                                    |

````markdown
| Type  | Status  | Date       |
| ----- | ------- | ---------- |
| Issue | Shipped | 22-11-2026 |

## At a glance

## What it is and why it matters

## Root cause

## What we did

## Blockers and how we got past them

## Changes since

## End result

## Known limitations
````

Drop an optional section entirely when it does not apply, and **never leave placeholder text**.

### Step 8. Publish and report

1. **Create** with `clickup_create_document_page`:
   - `document_id`: the Documents doc
   - `parent_page_id`: the **category** page id from Step 6
   - `content_format: "text/md"`
2. **Update** with `clickup_update_document_page` (edit mode per Step 5).
3. **Link it on the ticket(s)**, when the work has one or more ClickUp tickets:
   - Page URL: `https://app.clickup.com/<workspace_id>/v/dc/<document_id>/<page_id>`.
   - Post `clickup_create_task_comment` on each ticket: `Documentation: [<page title>](<page url>)`.
   - Skip a ticket whose comments already hold a link to this page (an update keeps the existing link).
4. **Reply** in one line: created or updated, the folder path (e.g. `Website > Issue`), and the page as a markdown link named after its title. Don't paste the document into chat.

### Rules

- **Confirm before every write** that creates the Documents doc or a sub-folder, or overwrites a page. The Feature and Issue folders are the exception (Step 6).
- **No em dashes, en dashes, or emojis** in anything written to ClickUp.
- **Golden card, not implementation plan**: no code walkthroughs, file paths, or test listings in the document.
- **Ticket links go on the ticket**, not in the document, unless a reader genuinely needs one.
- **No sensitive data**: never include secrets, credentials, env values, or customer personal data.
- **One work item per page.**

## After Completion

Update `waypoint.manifest.yaml` to reflect any documents you created or status changes.

This action writes to ClickUp, not to the project's WayPoint documents, so the manifest normally needs no update.

---

## Arguments

$ARGUMENTS

---

_WayPoint clickup.document command for unknown stack + Domain-Driven Design_
