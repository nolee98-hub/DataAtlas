# Discovery Bridge validation plan

> **For agentic workers:** Do **not** implement a backend from this plan. Phase 1 is not approved (D-014). Execute only the validation tasks below. Do not use subagent-driven-development to scaffold Next.js, PostgreSQL, MCP, or a proxy.

**Goal:** Prepare Experiment 1 so a facilitator can test whether a person can describe an API need in everyday language and tell how they would start, using the existing sample prototype.

**Architecture:** No new runtime. The foreground artifact stays `prototype/index.html`. The background app shape stays a document: `docs/engineering/discovery-bridge-v0.md`. Sessions are written by hand into a blank log.

**Tech Stack:** Static HTML prototype already in the repo. No new dependencies. No dev server. Chrome debug launch opens `prototype/index.html` via `.vscode/launch.json`.

## Global Constraints

- Do not initialize Next.js, PostgreSQL, migrations, auth, payments, API proxy, live crawling, or MCP.
- Do not invent API providers, endpoints, verification results, or interview outcomes.
- Sample listings stay labelled illustrative.
- BYOK and no resale stay in force (D-008, D-010). “Obtain the API through KnowTheShape” is out of scope.
- Confirmed users remain developers, AI agent builders, and small SaaS teams (D-007). “Low-technical SMEs” is a hypothesis, not a new decision.
- Experiment 1 bars stay: ≥6/10 plausible shortlist in under 5 minutes; ≥5/10 use access, coverage, or freshness; ≥4/10 ask for a second search. Revisit if fewer than 4/10 name a recent discovery problem.
- Do not commit unless the owner asks.

---

### Task 1: Facilitator sheet

**Files:**
- Create: `docs/experiments/facilitator-sheet.md`
- Modify: none
- Test: read-back against `docs/product/validation-plan.md` and `docs/engineering/discovery-bridge-v0.md`

**Interfaces:**
- Consumes: existing bars and the Discovery Bridge watch list
- Produces: a one-page run-of-show a facilitator can follow without opening the rest of the docs

- [x] **Step 1: Write the sheet**

Include, in this order:

1. Say aloud: listings are sample data, not live or verified APIs.
2. Recruit note: 8–10 people, prefer S1, add S2 when available.
3. Last-search block: where they looked (including RapidAPI, Postman, APIs.io), auth stuck point, whether they abandoned an API over docs or auth.
4. Prototype block: timer to first useful card and to an explained shortlist; which fields changed the choice.
5. Bridge watch (not a pass/fail bar): everyday-language need, which option fits, how they would start, continue / abandon / why.
6. Score row: recent problem, shortlist under 5 minutes, used access/coverage/freshness, asked for a second search.
7. Stop line: do not fill scores from memory of public web posts.

- [x] **Step 2: Check the sheet**

Confirm the four numeric bars match `docs/product/validation-plan.md` exactly. Confirm the sheet does not add a fifth numeric bar.

- [x] **Step 3: Do not commit unless the owner asks**

### Task 2: Blank session log

**Files:**
- Create: `docs/experiments/sessions/README.md`
- Test: the folder contains no filled participant rows

**Interfaces:**
- Consumes: the record template in `docs/experiments/experiment-1-kit.md`
- Produces: a place to paste real sessions later, starting empty

- [x] **Step 1: Write the README**

State: 0 sessions recorded. Paste one block per person from the kit. Do not invent rows. Link the facilitator sheet and the validation plan.

- [x] **Step 2: Check emptiness**

The README must not contain a fake participant, time, or yes/no result.

- [x] **Step 3: Do not commit unless the owner asks**

### Task 3: Owner review checkpoint

**Files:**
- Modify: `docs/product/product-proposal.md` observation log only after real sessions exist
- Test: if no sessions exist, do not edit hypothesis status

**Interfaces:**
- Consumes: filled session blocks and the score sheet
- Produces: one observation-log row and a recommendation of success, mixed, or does-not-support

- [ ] **Step 1: Wait for real sessions**

This task is blocked until the owner pastes completed notes. Do not start it in the same turn as Task 1.

- [ ] **Step 2: Score only completed sessions**

If fewer than 10 finish, do not rescale 6/10. Mark any bar that cannot be scored against 10 as not yet evaluable.

- [ ] **Step 3: Write the outcome in plain language**

Success → prepare Phase 1 specifications, still no scaffold until the owner approves Phase 1. Mixed → refine segment or problem. Does not support → revisit positioning.

## Spec coverage

| Discovery Bridge requirement | Where this plan handles it |
|---|---|
| Plain-language need | Facilitator sheet, bridge watch |
| 3–5 candidates and how to start | Watched on the current prototype; not built as a new ranker |
| Structured, agent-readable output | Deferred; D-015 already requires the later shape |
| Continue / abandon / reason | Facilitator sheet |
| No backend, proxy, or scoring engine | Global constraints |
| Does not change Experiment 1 bars | Task 1 Step 2 |

## Not in this plan

A separate future plan is required before any application code. That plan must not start until Experiment 1 is reviewed and Phase 1 is explicitly approved. It would cover the provisional stack already named in D-013 (Next.js, TypeScript, PostgreSQL, Drizzle, Zod, Vitest, Playwright). Do not write that plan as if it were approved.
