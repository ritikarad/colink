# Brainstorm: CoLink app scope

> Brainstorm Coach session, 2026-12-08. Input: `discovery.md` (grey areas G1–G11).
> Techniques: Day-in-the-life walkthrough + Starbursting, then convergent decision rounds.
> Outcome: MVP scope settled and phased **by bounded context**, not by feature.

## 1. Divergent ideas (captured unfiltered)

| Moment in a new hire's week | Idea |
|---|---|
| Just met someone in a 1:1 | Quick-add colleague: name, role, team, works on, where met |
| Right after the 1:1 | 1:1 notes linked to one or more colleagues |
| "Who handles RevOps?" | Search by what people work on ("who to ask") |
| Saving a question for later | Personal questions tagged with the colleague who might know |
| Got the answer | Mark answered, record answer + who gave it |
| Learned something | Learning, tagged by topic, optionally linked to a colleague |
| Friday | Weekly recap: people met, open questions, learnings |
| Two weeks later | Follow-up reminder ("catch up with Samid") |
| Before the next 1:1 | Prep card: last notes + open questions for this colleague |
| Wild | AI summary of notes · M365 directory import · Outlook meeting import · "starter pack" for the next hire · org graph view |
| From the developer (round 2) | **Public intro** with icebreaker answers · **Stack Overflow–style Q&A** visible to everyone · private to-dos, reminders, **visions** |

## 2. Decisions

| # | Topic | Decision |
|---|---|---|
| D1 | Privacy model | **Two zones.** Public: member intro + icebreaker answers, Q&A board. Private: colleague notes, 1:1 notes, personal questions for a colleague, to-dos, reminders, visions, learnings. Private items are never visible to anyone else. |
| D2 | Intro questions | **Icebreaker answers** — fixed prompts (e.g. "What I work on", "Ask me about", "Fun fact") answered on the public intro. |
| D3 | Audience | **All CoPoint employees** can join. New hires ask; everyone can answer. |
| D4 | Q&A format | Stack Overflow style: question, answers, votes, accepted answer, tags. Public to all members. |
| D5 | Learnings | **Private by default**; owner may publish one to the Q&A board as a self-answered post. |
| D6 | Sign-in | **Email + password** (no Microsoft SSO). |
| D7 | People source | **Manual entry** in MVP, behind a directory port. **M365 lookup deferred to v1.1** (requires app registration + tenant admin consent under email/password auth). |
| D8 | Reminders & recap delivery | **In-app only** (home screen). No email in MVP. |
| D9 | Phasing | **By bounded context**, private value first (see §4). |
| D10 | Extras wanted | Search/who-to-ask, 1:1 prep card, follow-up reminders, weekly recap/AI summary — placed into contexts and phases below. |

## 3. Context map (proposed — ratified at architect / design-model)

```
 ┌──────────── PUBLIC ZONE ─────────────┐   ┌────────── PRIVATE ZONE ───────────┐
 │  [2] Profile & Intro                 │   │  [3] Notebook (core)              │
 │      member, intro, icebreakers,     │◄──┤      colleague notes, 1:1 notes,  │
 │      works on / ask me about         │ref│      questions for colleague,     │
 │                                      │   │      prep card                    │
 │  [4] Q&A board (core)                │◄──┤  [5] Personal growth              │
 │      question, answer, vote,         │pub│      to-dos, reminders, visions,  │
 │      accepted answer, tags           │   │      learnings                    │
 └──────────────────────────────────────┘   └───────────────────────────────────┘
 [1] Identity & Access — accounts, email+password, sessions (upstream of all)
 [6] Insights — search / who-to-ask, weekly recap, AI summary (read-only over all, scoped to the viewer)
```

**Structural privacy rule:** the public zone never depends on the private zone.
Private contexts may *reference* public identities (a colleague note can link to a member).
The only private → public flow is an explicit owner action (D5: publish a learning).

| Context | Type | Owns |
|---|---|---|
| Identity & Access | Generic | Account, credentials, session |
| Profile & Intro | Supporting | Member profile, icebreaker answers |
| Notebook | **Core** | Colleague (private card), 1:1, question for colleague |
| Q&A board | **Core** | Question, answer, vote, tag |
| Personal growth | Supporting | To-do, reminder, vision, learning |
| Insights | Supporting (read model) | Search index, recap — no source of truth |

## 4. Phases (each phase = one context, demoable on its own)

| Phase | Context | MVP slice |
|---|---|---|
| 1 | Identity & Access | Sign up, log in, log out, password rules |
| 2 | Profile & Intro | Create/edit own intro, icebreaker answers, view member directory |
| 3 | Notebook | Colleague cards (optionally linked to a member), 1:1 notes, questions for a colleague (open → answered), 1:1 prep card |
| 4 | Q&A board | Ask, answer, vote, accept answer, tags, list/filter |
| 5 | Personal growth | To-dos, follow-up reminders (in-app), visions, learnings (+ publish to Q&A) |
| 6 | Insights | Search / who-to-ask, weekly recap, AI summary; M365 lookup (v1.1) |

## 5. Discovery grey areas — status

| # | Status |
|---|---|
| G1 Lead expectations (Neeraj) | **Open** — validate this scope with him |
| G2 Privacy | Resolved → D1 |
| G3 People source | Resolved → D7 |
| G4 Sign-in | Resolved → D6 |
| G5 Meetings from Outlook | Out of scope (manual 1:1s) |
| G6 Word for a colleague | Open — adjudicate at `/waypoint.design-model` (Member = public account; Colleague = private card are working terms) |
| G7 Follow-ups | Resolved → Phase 5, in-app |
| G8 New-hire lifecycle | Resolved → open to all employees (D3) |
| G9 Database | Open → `/waypoint.architect` |
| G10 Existing prototype | Open |
| G11 AI features | Phase 6 |

## 6. New questions raised
- Can Q&A questions be asked **anonymously**? (psychological safety for new hires)
- Moderation: can anyone edit/delete others' answers? Who removes inappropriate posts?
- Can a member hide their intro, or is it always public once created?
- Account deletion: what happens to their public Q&A answers?
