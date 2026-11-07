# Validation plan — DataAtlas

**Updated:** 2026-11-07  
**Stage:** Experiment 1 is the authorized next work (D-014). Phase 1 engineering is **not** approved.  
**Hypothesis IDs:** Match [product-proposal.md](./product-proposal.md) (H01–H07).  
**Session kit:** [../experiments/experiment-1-kit.md](../experiments/experiment-1-kit.md) (script, blank record sheet, same bars). No sessions recorded.  
**Earlier copy:** `docs/experiments/validation-plan.md` now points here.  
**Results:** None. Do not treat this plan as evidence that interviews happened.

## Authorized work until Phase 1 is approved

1. Maintain the existing static HTML prototype.  
2. Prepare and run Experiment 1 with 8–10 real participants.  
3. Validate H01 and H02 (H03 is also observed in the same sessions; it does not replace H01/H02).  
4. Record actual requirements, search behaviour, time spent, and difficulties.  
5. Analyse which API metadata fields genuinely affect provider selection.  
6. Review the results with the product owner.

Documentation and experiment preparation are allowed. Do not scaffold an application, add a database, rewrite the prototype, or invent participants or outcomes.

## Rules

- Do not claim validation from prototype clicks alone.  
- Capture behaviour, not only opinions.  
- “Would you use this?” is a weak signal; shortlist quality and second-task intent matter more.  
- Do not log API keys, credentials, or sensitive query payloads.

## Experiment 1 — Real-task discovery usability

- **Hypotheses:** H01, H02, H03. Ask the agent-use question in the kit for H07; do not add a pass/fail bar for it.  
- **Participants:** 8–10 independent builders / AI app teams with a recent external-data integration (prefer R-004 cohort). Recruit across Singapore, Malaysia, Indonesia, Thailand, Vietnam, Philippines, Japan where possible.  
- **Method:** Remote ~20-minute sessions. Participant brings a real data requirement. Use the prototype (or a thin real-catalog slice if available). Do not coach the “right” answer.  
- **Observe:** Prior workaround; time to first useful result; shortlist quality; whether they open access/licensing/freshness; dead ends; next integration step; second-search intent.  
- **Success threshold:** ≥6/10 plausible shortlist in &lt;5 minutes; ≥5/10 use access/coverage/freshness to choose; ≥4/10 ask to run a second search.  
- **Revisit thesis if:** &lt;4 participants can name a recent real discovery problem.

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

## Decision after Experiment 1

Use only the thresholds already stated for Experiment 1. Do not add new numeric bars. No results are recorded yet.

| Result against existing thresholds | What it means | Next step (D-014) |
|---|---|---|
| **Success** — all three bars met: ≥6/10 plausible shortlist in under 5 minutes; ≥5/10 use access, coverage, or freshness to choose; ≥4/10 ask for a second search | Evidence supports H01 and H02 for this test | Prepare Phase 1 implementation specifications. Do not scaffold until the owner explicitly approves Phase 1. |
| **Mixed** — at least 4/10 can name a recent discovery problem, but one or more success bars are missed | Inconclusive for a build | Refine the target segment or problem statement. Consider another validation experiment. No engineering scaffold. |
| **Does not support** — fewer than 4/10 can name a recent real discovery problem | Revisit-thesis bar | Revisit product positioning before any engineering investment. |

The broader continue / narrow / pivot / stop table below still applies when later experiments (including provider supply) have actually been run. It does not override the Experiment 1 bars above, and it is not a claim that those later experiments have happened.

| Outcome | Action |
|---|---|
| Continue | Clear recent pain; prototype shortens task; repeat intent; some provider engagement |
| Narrow | Pain concentrated in one country/category or one builder type |
| Pivot | Directory liked but unused → try paid/manual research, OpenAPI-focused discovery, or provider docs tooling |
| Stop | No recent problem, no behaviour change, no supply path after a fair test |

## Link to MVP acceptance

Experiment 1 thresholds are also the lab acceptance bar for [mvp-scope.md](./mvp-scope.md) Verified Catalog v0. Meeting them authorizes specification work only, not Phase 1 implementation (D-014).
