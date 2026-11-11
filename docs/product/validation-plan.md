# Validation plan — KnowTheShape

**Updated:** 2026-11-12  
**Stage (D-024):** **Evidence-led product research** is the current operational stage. Experiment 1 is **retained** but **deferred** to post-usable-prototype / product validation. Status **0/10** — deferred, not completed. Desk research and public signals are **not** equivalent to 10 sessions.  
**D-019:** Desk Research First — WS1 + Asia Gap Closure filed; further non-participant research authorised under D-024. WS2-style alternatives work may proceed as evidence-led research without treating it as Experiment 1.  
**D-020:** Direction A (Regional API Discovery) remains an exploration hypothesis, not validated demand.  
**D-021 / D-022 / D-023:** Unchanged in substance; Track 03 timing clarified by D-024.  
**Phase 1:** **Not** approved (D-014). Deferred Experiment 1 does **not** open scaffolding.  
**Bars:** Unchanged. R-009 is not an accepted hypothesis.  
**Change record:** [validation-strategy-update-2026-11-12.md](./validation-strategy-update-2026-11-12.md).  
**H01/H02 desk reassessment:** [../research/desk-research/h01-h02-evidence-reassessment-2026-11-12.md](../research/desk-research/h01-h02-evidence-reassessment-2026-11-12.md).  
**Hypothesis IDs:** Match [product-proposal.md](./product-proposal.md) (H01–H07).  
**Session kit (frozen for later):** [../experiments/experiment-1-kit.md](../experiments/experiment-1-kit.md). **Completed task sessions: 0/10 (deferred).**  
**Recruitment log:** [../experiments/experiment-1-recruitment-log.md](../experiments/experiment-1-recruitment-log.md) — recruitment **not** the default next action.  
**Interim review:** [../experiments/experiment-1-owner-review-packet.md](../experiments/experiment-1-owner-review-packet.md).  
**Next-stage frame:** [../research/next-stage-research-framework.md](../research/next-stage-research-framework.md).  
**Desk Research:** [../research/desk-research/README.md](../research/desk-research/README.md).  
**Earlier copy:** `docs/experiments/validation-plan.md` now points here.

## Authorized work until Phase 1 is approved

1. Maintain the existing static HTML prototype (D-016).  
2. Conduct **evidence-led product research** (D-024): audit WS1/Gap Closure; reassess H01/H02; study public developer discussions and integration problems; compare alternatives (Google, LLM research, official docs, directories); test BYOK/no-proxy feasibility on paper.  
3. Keep Experiment 1 materials ready; run Experiment 1 **only when** a sufficiently usable prototype/product experience exists **and** the owner resumes that track.  
4. Do not invent participants, contacts, or interview outcomes.  
5. Do not scaffold an application, add a database, or start MCP (D-014).

## Rules

- Do not claim validation from prototype clicks alone.  
- Do not treat public discussion volume, competitor reviews, or desk research as Experiment 1.  
- Capture behaviour over opinions when Experiment 1 eventually runs.  
- Do not log API keys, credentials, or sensitive query payloads.  
- Do not repeatedly ask the owner for outreach contacts unless the owner resumes recruitment.

## Current stage — Evidence-led product research

**Goal:** Establish, with graded evidence, whether KnowTheShape addresses a real and meaningful problem before significant engineering.

Distinguish always:

- Direct behavioural evidence  
- First-hand user reports  
- Public demand signals  
- Competitor evidence  
- Researcher interpretation  
- Unverified assumptions  

## Experiment 1 — Real-task discovery usability (deferred)

**Role (D-024):** Post-prototype / post-product user validation. Evaluates whether real target users can complete discovery and source-selection tasks in KnowTheShape, and whether H01/H02 are supported by behaviour.

- **Hypotheses:** H01, H02, H03. Ask the agent-use question in the kit for H07; do not add a pass/fail bar for it.  
- **Participants:** 8–10 independent builders / AI app teams with a recent external-data integration (prefer R-004 / **S1**). **Geography (D-022):** Hong Kong first when recruitment resumes. Do not recruit S6 or S7.  
- **Method:** Remote ~20-minute sessions. Participant brings a real data requirement. Use a sufficiently usable prototype or product experience. Do not coach the “right” answer.  
- **Observe:** Prior workaround; time to first useful result; shortlist quality; whether they open access/licensing/freshness; dead ends; next integration step; second-search intent.  
- **Success threshold:** ≥6/10 plausible shortlist in &lt;5 minutes; ≥5/10 use access/coverage/freshness to choose; ≥4/10 ask to run a second search.  
- **Revisit thesis if:** &lt;4 participants can name a recent real discovery problem.  
- **Status:** **0/10 — deferred.** Do not mark complete.

## Experiment 2 — Provider supply test

- **Hypothesis:** H05.  
- **Participants:** ~10 public-data publishers, niche API providers, or regional data companies.  
- **Offer:** Free listing with attribution; verified profile process; claim/correction flow; no paid upgrade pitch.  
- **Observe:** Response rate; ownership confirmation; official docs/licence details; willingness to maintain or remove.  
- **Success threshold:** ≥5 respond; ≥3 confirm authoritative details; ≥2 agree to maintain or discuss distribution.  
- **Risk:** Indexing public metadata ≠ permission to republish or resell. Store metadata + link to official source unless reuse rights are explicit.

## Experiment 3 — Search demand landing (optional, after Exp. 1)

- **Hypotheses:** H01, H04.  
- **Variants:** Developer early access vs provider submission.  
- **Track:** Sessions, search demos, signup, country/category requests, provider submissions.  
- Do not treat registration count as sole success. Prefer repeat intent and source-request quality.

## Experiment 4 — MCP adoption (after catalog schema stable)

- **Hypothesis:** H06.  
- **Method:** Minimal search-first MCP over a small real catalog; observe agent-mediated successful queries.  
- **Refute if:** Agent builders prefer direct tools and do not connect.

## Prototype-stage analytics (manual notes only)

Do **not** add Clarity, PostHog, or another analytics script. There is no public landing page, privacy page, or project id. See [product-analytics.md](./product-analytics.md).

Suggested notes: `search_started`, `search_results_shown`, `source_profile_opened`, `access_requirements_viewed`, `schema_viewed`, `shortlist_created`, `provider_submission_started`, `provider_submission_completed`, `second_search_in_session`.

Do not log API keys, credentials, private user data, or full sensitive query payloads.

## Decision after Experiment 1 (when eventually run)

Use only the thresholds already stated for Experiment 1. Do not add new numeric bars. No results are recorded yet.

| Result against existing thresholds | What it means | Next step (D-014) |
|---|---|---|
| **Success** — all three bars met | Evidence supports H01 and H02 for this test | Prepare Phase 1 implementation specifications. Do not scaffold until the owner explicitly approves Phase 1. |
| **Mixed** — ≥4/10 name a recent discovery problem, but one or more success bars missed | Inconclusive for a build | Refine segment or problem. Consider another validation experiment. No scaffold. |
| **Does not support** — &lt;4/10 name a recent real discovery problem | Revisit-thesis bar | Revisit positioning before engineering investment. |

| Outcome | Action |
|---|---|
| Continue | Clear recent pain; product shortens task; repeat intent; some provider engagement |
| Narrow | Pain concentrated in one country/category or one builder type |
| Pivot | Directory liked but unused → try paid/manual research, OpenAPI-focused discovery, or provider docs tooling |
| Stop | No recent problem, no behaviour change, no supply path after a fair test |

## Link to MVP acceptance

Experiment 1 thresholds remain the lab acceptance bar for [mvp-scope.md](./mvp-scope.md) Verified Catalog v0 **when Experiment 1 is run**. Meeting them authorizes specification work only, not Phase 1 implementation (D-014). Changing that unlock path requires a separate owner decision — see [d014-gate-reinterpretation-proposal.md](../engineering/d014-gate-reinterpretation-proposal.md).
