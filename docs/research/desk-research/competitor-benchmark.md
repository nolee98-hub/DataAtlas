# Alternatives and competitor benchmark — evidence-led pass

**Updated:** 2026-11-12 (access-evaluation feasibility added)  
**Status:** Desk synthesis **plus** two same-task benchmarks (traffic; C&SD ST-02) **plus** six-case access-evaluation feasibility. Not Experiment 1. Not Phase 1 approval.  
**Inputs:** [competitor-analysis.md](../../product/competitor-analysis.md), [market-demand-evidence.md](./market-demand-evidence.md), [ws1-asia-gap-closure.md](./ws1-asia-gap-closure.md), [h01-h02-evidence-reassessment-2026-11-12.md](./h01-h02-evidence-reassessment-2026-11-12.md), [online-tool-directory-asia-2026-11-08.md](../online-tool-directory-asia-2026-11-08.md), [product-differentiation-validation-2026-11-12.md](./product-differentiation-validation-2026-11-12.md), [product-differentiation-validation-csd-2026-11-12.md](./product-differentiation-validation-csd-2026-11-12.md), [access-evaluation-feasibility-2026-11-12.md](./access-evaluation-feasibility-2026-11-12.md).  
**Method:** Synthesise already-filed evidence. Add Grade A hands-on rows for fixed tasks. No participant interviews.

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

## Hands-on same-task rows, C&SD vital events (2026-11-12)

**Task:** Find a machine-readable Hong Kong C&SD vital-events statistics source a developer could integrate (access, freshness, docs, terms).  
**Full write-up:** [product-differentiation-validation-csd-2026-11-12.md](./product-differentiation-validation-csd-2026-11-12.md).  
**Grounding:** Coverage sample ST-02 (`115-01011`). Not an invented customer requirement. Traffic rows above are unchanged.

| Channel | Official C&SD `get.php` / ST-02 found? | Access | Freshness / first-call check | First-call / docs | Time (approx.) | Grade |
|---|---|---|---|---|---|---|
| Google (WebSearch) | Yes (Guide + API list; ST-02 package with table-id query) | Open HTTPS; no key in docs | Not verified by SERP alone | Guide vs 2023 dictionary (`param`) disagree | &lt;2 min to first official API | A (SERP) |
| LLM-assisted triage | Yes if steered to ST-02; cold SERP prefers table 110-01001 | Same | Weak until GET | Ranks official over hubs | ~3–5 min shortlist | A (workflow log) |
| DATA.GOV.HK + C&SD + GET | Yes | Open JSON with `full_series=1`; no key | Success JSON periods **1961–2025**, 1984 records. Omit `full_series` → HTTP **200 Fail** JSON. CKAN CSV URL → **text/html**. CKAN `license_*` empty | Guide required params; CSV listing is an HTML app | ~5–10 min to compare Success vs Fail vs HTML | A (HTTP) |
| APIs.io | No C&SD `get.php` listing this pass | CKAN catalog; US Census distractor | N/A for ST-02 | Catalog OpenAPI elsewhere | ~5–8 min | A (search); medium confidence of absence |
| RapidAPI | No official C&SD listing this pass | Marketplace key (conflicts BYOK-to-publisher) | Unverified (no signup) | Third-party population playgrounds | ~5 min | A (search); medium confidence of absence |

**One-line result:** Discovery was also easy for this non-transport C&SD class. The evaluation gap is HTTP 200 Fail JSON without `full_series`, plus CKAN CSV URLs that return HTML. Narrow to evaluation-first B + thin C **holds**.

## Distinctiveness assessment (current)

| Claim | Status |
|---|---|
| “Nobody indexes Asia APIs” | **False / unsafe** — APIs.io and portals exist |
| “Builders struggle to evaluate Access/docs/freshness after finding a source” | **Plausible**; traffic task shows stale-vs-live and bare-URL failure; C&SD ST-02 shows HTTP 200 Fail JSON and HTML-for-CSV |
| “Builders cannot discover Asia sources at all, at market scale” | **Unproven** (H01). Discovery was easy on **two** official HK classes (traffic and C&SD) via Google + publisher/portal |
| “KnowTheShape beats Google + LLM + official docs today” | **Unproven** — gap exists; preference and shortlist change untested (Experiment 1 deferred 0/10) |

**Recommendation (Level 2):** Aim the product story at **evaluation after discovery** and **honest evidence**, not at catalog size. Keep BYOK handoff to official publishers. Treat Asia discovery-index positioning as secondary until H01 strengthens. Smallest promising scope from the timed task: Access-first shortlisting (scope B) plus selective BYOK playbooks where listing URLs fail (thin scope C).

## BYOK / no-proxy compatibility

| Competitor pattern | Compatible with D-008 / D-010? |
|---|---|
| Link-out + user gets own key | Yes |
| Unified marketplace key / proxy execution | No (conflict) |
| MCP that executes publisher calls through KnowTheShape | No without new owner decision |
| Metadata + connection playbook only | Yes |

## Access evaluation feasibility (six additional cases, 2026-11-12)

**Report:** [access-evaluation-feasibility-2026-11-12.md](./access-evaluation-feasibility-2026-11-12.md).  
**Baseline preserved:** ST-02 not redone. Traffic and C&SD same-task rows above unchanged.  
**Working hypothesis (not a decision):** B Access-first Evaluation + thin C Connection Guidance; A directory secondary.

| Case | Publisher pattern | Strongest observation |
|---|---|---|
| AE-01 MTR HT-07 | Required params + HTTP 200 app fail | Bare → NT-301; `line`/`sta` → success |
| AE-02 C&SD ST-07 | Format mismatch | `download_excel=1` → `text/html` |
| AE-03 CSDI HT-13 | Portal HTML as resource | Geoportal page, not a data file |
| AE-04 HA HT-19 | Open success / freshness | JSON years through **2025-26** |
| AE-05 e-Stat JP | Auth appId; HTTP 200 auth fail | STATUS 100 without appId (no key used) |
| AE-06 data.gov.sg | Pagination | Default page 100 of **total 244426** |

**One-line result:** Evaluation method repeats across HK + JP + SG. Differentiation is strongest on application-success, format integrity, and partial-result checks, not on discovery. Feasibility: technical **supported**; differentiation and operations **partially supported**. Experiment 1 still **0/10**.

## Still to do (authorised research, no recruitment)

1. ~~Optional second same-task row on a **non-transport** HK class (C&SD table API)~~. Filed 2026-11-12. Narrow holds.  
2. ~~Access evaluation feasibility across six additional cases~~. Filed 2026-11-12. This assignment stops here.  
3. Do not recruit; Experiment 1 stays deferred (D-024). Do not start Phase 1.

## Bottom line

Desk evidence, two timed HK discovery tasks, and a six-case access-evaluation feasibility pass support **B + thin C** as a working differentiation hypothesis. Google and official portals already win discovery on tested official classes. Experiment 1 remains necessary later to test whether users prefer KnowTheShape. Phase 1 remains closed.
