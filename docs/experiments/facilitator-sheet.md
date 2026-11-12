# Experiment 1 — Facilitator sheet

**Status:** Prepared. 0 sessions recorded. Do not invent results.  
**Sources of truth:** [validation-plan.md](../product/validation-plan.md) · [experiment-1-kit.md](./experiment-1-kit.md) · [discovery-bridge-v0.md](../engineering/discovery-bridge-v0.md)  
**Artifact:** `prototype/index.html` (sample data only)  
**Session paste location:** [sessions/](./sessions/)

## 1. Say aloud (before the task)

“We are testing whether a catalog helps you choose a data source. The screen uses made-up sample listings. Nothing on it is a live or verified API.”

## 2. Recruit note

- **N:** 8–10 people who recently looked for an external API or dataset.  
- **Prefer:** S1 Asia-data independent builders.  
- **Also when available:** S2 agent / MCP builders.  
- **Do not:** invent participants or fill this sheet from public web posts.

If fewer than 10 finish, do **not** rescale 6/10. Mark any bar that cannot be scored against 10 completed sessions as not yet evaluable.

## 3. Last-search block (before showing the prototype)

Ask and note:

- What they were building and what data/API they needed.  
- Where they looked (Google, GitHub, marketplace, RapidAPI, Postman, APIs.io, APIs.guru, docs, AI chat, someone they know) — and what that tool failed to tell them.  
- How long it took and where they got stuck.  
- What they ended up using, or why they stopped.  
- Which facts they needed before integrating (access, price, license, coverage, update frequency, other).  
- Auth time / stuck point (OAuth, token refresh, finding keys, approval).  
- Whether they ever abandoned an API mainly because auth or documentation was too painful.  
- Recent discovery problem? **yes / no**

## 4. Prototype block (timer on)

Do not coach the “right” source.

1. They use the prototype for the same need. Think aloud.  
2. Start the timer at first search.  
3. Record: time to first useful card (`mm:ss`).  
4. Record: time to an explained shortlist (`mm:ss`).  
5. Shortlist plausible for their requirement? **yes / no**  
6. Which fields changed the choice: access / coverage / freshness / price / license / **none**.  
7. Dead ends.  
8. Next real connect step (honest answer may be: prototype cannot connect).

## 5. Bridge watch (not a pass/fail bar)

Note only — these do **not** add a fifth numeric success bar:

- Could they describe the need in everyday language?  
- After a result, which option fits?  
- How would they start (apply / docs / key / other)?  
- Continue / abandon / why?

## 6. Close questions

- Agent use (H07 side tally only): tried an AI agent / ChatGPT / Cursor to find an API? What happened?  
- Would they run a **second, different** search in this catalog? **yes / no** and why.

## 7. Score row (one person)

| Field | Value |
|---|---|
| Recent discovery problem? | yes / no |
| Plausible shortlist in under 5 minutes? | yes / no |
| Used access, coverage, or freshness to choose? | yes / no |
| Asked for a second search? | yes / no |

Paste the full kit record block into `docs/experiments/sessions/` after the session. Leave unknown cells blank.

## 8. Experiment 1 bars (unchanged — do not add a fifth)

| Result | Rule |
|---|---|
| **Success** | ≥6/10 plausible shortlist in under 5 minutes; ≥5/10 use access, coverage, or freshness to choose; ≥4/10 ask for a second search |
| **Mixed** | ≥4/10 can name a recent discovery problem, but at least one success bar is missed |
| **Does not support** | &lt;4/10 can name a recent real discovery problem |

H07 agent-use counts are a side tally only. They do not pass or fail Experiment 1.

## 9. Stop line

Do **not** fill scores from memory of public web posts, desk research, or competitor reviews. Do not invent participants. Do not start Phase 1 from this sheet alone.
