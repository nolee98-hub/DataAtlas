# Experiment 1 kit — prepared, not run

**Updated:** 2026-11-12  
**Status:** 0 sessions recorded. **Deferred under D-024** (post-usable-product validation). Do not fill this file with imagined participants. Do not treat deferred as completed.  
**Recruitment:** [experiment-1-recruitment-log.md](./experiment-1-recruitment-log.md). **Records folder:** [experiment-1-session-records/](./experiment-1-session-records/).  
**Rules and bars:** [validation-plan.md](../product/validation-plan.md). This kit does not add thresholds.  
**Hypotheses in the room:** H01, H02, H03. The agent question informs H07 only. It does not change the pass/fail bars.  
**Also watch (Discovery Bridge draft, no new bar):** could they say the need in everyday language, pick an option, and explain how they would start? Continue / abandon / why. See [discovery-bridge-v0.md](../engineering/discovery-bridge-v0.md).

## Who to recruit

8–10 people who recently looked for an external API or dataset. Prefer **S1** Asia-data independent builders ([market-segments.md](../product/market-segments.md)); include **S2** agent builders when available (R-004). **Geography (D-022):** Hong Kong first; other Asia/SEA only as overflow. Do not recruit **S6** or **S7**. The accepted range stays 8–10 (D-014).

If fewer than 10 finish, do **not** rescale “6/10” into a new percentage. Mark any bar that cannot be scored against 10 completed sessions as not yet evaluable, and review that with the owner.

## Session shape (about 20 minutes)

Do not coach the “right” source. The prototype listings are sample data. Say that before the task.

| Minutes | Block | Tests |
|---|---|---|
| 0–7 | Last real search, before showing the prototype | H01 |
| 7–16 | Prototype task on a requirement they brought | H01, H02, H03 |
| 16–20 | One agent question, then whether they want a second search | H07; second-search bar |

## Interview script

**Opening.** “We are testing whether a catalog helps you choose a data source. The screen uses made-up sample listings. Nothing on it is a live or verified API.”

**Last real search**

1. What were you building, and what data or API did you need?
2. Where did you look (Google, GitHub, a marketplace, APIs.io, Postman, APIs.guru, docs, an AI chat, someone you know)? What did that tool fail to tell you?
3. How long did that take, and where did you get stuck?
4. What did you end up using, or why did you stop?
5. Which facts did you need before you would integrate: access, price, license, coverage, update frequency, or something else?
6. In that integration, how much time did **auth** take? Where did you get stuck (OAuth, token refresh, finding keys, approval)?
7. Have you ever abandoned an API mainly because auth or documentation was too painful?

**Prototype task**

8. Use the prototype to find 1–3 sources you would consider for that same need. Think aloud.
9. Start a timer when they first search. Note time to first useful card, and time to a shortlist they can explain.
10. Which fields on the card or profile changed your mind? If none did, say so.
11. If the profile showed clear fields such as auth type, typical token lifetime, approval required, and common errors, would that change your shortlist? (Opinion — mark as hypothesis unless behaviour already showed Access use.)
12. What is your next step to actually connect? (Expected honest answer: the prototype cannot connect.)

**Agent question (does not change the success bars)**

13. Have you tried an AI agent, ChatGPT, or Cursor to find an API? What happened?
14. (If agent builder) How do you manage credentials across services? Have you tried MCP or similar?

**Close**

15. Would you run a second, different search in this catalog? Yes or no, and why.

## Record template

Copy one block per person. Leave unknown cells blank.

```text
ID:
Date:
Country / city:
Segment: S1 | S2 | S3 | other
Role: developer | agent builder | small SaaS | other
Requirement (their words):

Last search — places used:
Last search — time they reported:
Last search — stuck point:
Auth time / stuck point:
Abandoned an API over auth or docs? yes | no | unclear
Recent discovery problem? yes | no
Used an agent to find an API? yes | no | unclear
What the agent did well / badly:

Prototype — time to first useful card (mm:ss):
Prototype — time to explained shortlist (mm:ss):
Shortlist plausible for their requirement? yes | no
Fields that changed the choice (access / coverage / freshness / price / license / none):
Said Access fields would change shortlist? yes | no | unclear
Dead ends:
Asked for a second search? yes | no
Notes:
```

## Score sheet (empty)

| # | Recent problem | Shortlist < 5 min | Used access, coverage, or freshness | Asked for second search |
|---|---|---|---|---|
| 1–10 | | | | |

Totals stay blank until real sessions exist.

## How to judge (existing bars only)

| Result | Rule already in the validation plan |
|---|---|
| Success | ≥6/10 plausible shortlist in under 5 minutes; ≥5/10 use access, coverage, or freshness to choose; ≥4/10 ask for a second search |
| Mixed | ≥4/10 can name a recent discovery problem, but at least one success bar is missed |
| Does not support | <4/10 can name a recent real discovery problem |

H07 is a side tally: count how many have used an agent to find an API, and whether they said structured fields would have helped. That tally does not pass or fail Experiment 1.

## After the sessions

Review the sheet with the product owner. Update the observation log in [product-proposal.md](../product/product-proposal.md). Do not start Phase 1 from this kit alone (D-014).
