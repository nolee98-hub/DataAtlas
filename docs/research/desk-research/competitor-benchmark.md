# Alternatives and competitor benchmark — evidence-led pass

**Updated:** 2026-11-12  
**Status:** Desk synthesis (earlier same day) **plus** one hands-on same-task benchmark. Not Experiment 1. Not Phase 1 approval.  
**Inputs:** [competitor-analysis.md](../../product/competitor-analysis.md), [market-demand-evidence.md](./market-demand-evidence.md), [ws1-asia-gap-closure.md](./ws1-asia-gap-closure.md), [h01-h02-evidence-reassessment-2026-11-12.md](./h01-h02-evidence-reassessment-2026-11-12.md), [online-tool-directory-asia-2026-11-08.md](../online-tool-directory-asia-2026-11-08.md), [product-differentiation-validation-2026-11-12.md](./product-differentiation-validation-2026-11-12.md).  
**Method:** Synthesise already-filed evidence. Add Grade A hands-on rows for one fixed Hong Kong task. No participant interviews.

## Question

For a builder who needs Asia / Hong Kong data, does KnowTheShape have a **distinct and defensible** improvement over the default alternatives — especially Google, LLM-assisted research, and official publisher documentation — under BYOK / no-proxy constraints?

## Alternative scorecard (desk)

| Alternative | Job it does well | Where it fails (filed evidence) | Evidence type | KnowTheShape wedge (hypothesis) |
|---|---|---|---|---|
| Google / SEO blogs | Fast link finding | SEO noise; weak trust signals (MD-03) | First-hand report | Decision-ready Access/coverage/freshness + evidence dates |
| LLM chat / coding agents | Zero-setup research | Hallucinated endpoints/status risk (competitor-analysis substitute table) | Researcher interpretation + common risk | Cite official URLs; never invent live/verified claims (D-011) |
| Official portals (DATA.GOV.HK, data.gov.sg, e-Gov, data.gov.my, …) | Authoritative source of truth | Fragmented; Access often unclear until each spec opened (AG-20, OFF-*) | Official docs + hands-on | Compare across publishers; route BYOK to original |
| RapidAPI / hubs | Habit, testing, monetisation | Abandoned/low-quality listings; ranking/fee friction (MD-12–15) | First-hand + secondary | Provenance + evaluation quality over marketplace sprawl |
| APIs.io / regional indexes | Regional browse exists | Index ≠ Access/licence/freshness decision profile (MD-23; competitor-analysis) | Competitor evidence | Do **not** claim “no SEA index”; compete on evaluation depth |
| GitHub public-api lists / awesome lists | Free starting points | Staleness / commercial capture (MD-14–15) | Secondary + first-hand | Freshness and maintenance evidence |
| Maintainer wrappers / MCP / RAG docs helpers | Integration after find | Solution signals, not demand proof (AG-08, AG-25, AG-26, AG-28) | Competitor/solution | Optional later; not MVP core (D-014) |

## Hands-on same-task rows (2026-11-12)

**Task:** Find a machine-readable Hong Kong road traffic speed source a developer could integrate (access, freshness, docs, terms).  
**Full write-up:** [product-differentiation-validation-2026-11-12.md](./product-differentiation-validation-2026-11-12.md).  
**Grounding:** Coverage sample HT-01 / HT-02 family. Not an invented customer requirement.

| Channel | Official TD speed source found? | Access | Freshness check | First-call / docs | Time (approx.) | Grade |
|---|---|---|---|---|---|---|
| Google (WebSearch) | Yes | Open HTTPS for CSV/XML listings | Not verified by SERP alone | Dataspec links; no playbook | &lt;2 min to first link | A (SERP) |
| LLM-assisted triage | Yes | Same | Weak until GET | Ranks official over hubs | ~3–5 min shortlist | A (workflow log) |
| DATA.GOV.HK + GET | Yes | Open CSV/XML; TDAS bare URL **HTTP 500** | **Dashboard CSV `capture_date` 2026-06-11; `irnAvgSpeed-all.xml` date 2026-11-12** | Dataspec PDFs; TDAS needs params beyond listing URL | ~5–10 min to compare live vs stale | A (HTTP) |
| APIs.io | No TD open speed feed found this pass | TomTom/HERE keyed; HK GeoData ≠ traffic speed | N/A for TD | Commercial OpenAPI elsewhere | ~5–8 min | A (search); medium confidence of absence |
| RapidAPI | No TD open speed feed found this pass | Marketplace key (conflicts BYOK-to-publisher) | Unverified (no signup) | Scraper playgrounds | ~5 min | A (search); medium confidence of absence |

**Measured differentiator (not a product claim):** Payload freshness and first-call success differ across official URLs that all look “live” in search and portal copy.

## Distinctiveness assessment (current)

| Claim | Status |
|---|---|
| “Nobody indexes Asia APIs” | **False / unsafe** — APIs.io and portals exist |
| “Builders struggle to evaluate Access/docs/freshness after finding a source” | **Plausible**; hands-on HK traffic task shows stale-vs-live and bare-URL failure |
| “Builders cannot discover Asia sources at all, at market scale” | **Unproven** (H01). This task’s discovery step was easy via Google + portal |
| “KnowTheShape beats Google + LLM + official docs today” | **Unproven** — gap exists; preference and shortlist change untested (Experiment 1 deferred 0/10) |

**Recommendation (Level 2):** Aim the product story at **evaluation after discovery** and **honest evidence**, not at catalog size. Keep BYOK handoff to official publishers. Treat Asia discovery-index positioning as secondary until H01 strengthens. Smallest promising scope from the timed task: Access-first shortlisting (scope B) plus selective BYOK playbooks where listing URLs fail (thin scope C).

## BYOK / no-proxy compatibility

| Competitor pattern | Compatible with D-008 / D-010? |
|---|---|
| Link-out + user gets own key | Yes |
| Unified marketplace key / proxy execution | No (conflict) |
| MCP that executes publisher calls through KnowTheShape | No without new owner decision |
| Metadata + connection playbook only | Yes |

## Still to do (authorised research, no recruitment)

1. Optional second same-task row on a **non-transport** HK class (e.g. C&SD table API) for contrast.  
2. Keep feeding Grade A GET failures into the evidence ledger narrative without claiming Experiment 1.  
3. Do not recruit; Experiment 1 stays deferred (D-024).

## Bottom line

Desk evidence plus one timed HK traffic-speed task support a **differentiation hypothesis** around Access / evidence / freshness evaluation more than around “missing Asia directories.” Google and DATA.GOV.HK already win discovery for this task. Experiment 1 remains necessary later to test whether users prefer KnowTheShape. Phase 1 remains closed.
