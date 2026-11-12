# WS4 — Hypothesis evidence matrix

**Status:** Interim after WS1 + Asia Gap Closure + 2026-11-12 reassessment + traffic/C&SD same-task benchmarks + access-evaluation feasibility (six cases). Not final. Experiment 1 remains **0/10** deferred.  
**Hypothesis wording:** Locked to [product-proposal.md](../../product/product-proposal.md).  
**Case IDs:** [market-demand-evidence.md](./market-demand-evidence.md) (MD-*), [ws1-asia-gap-closure.md](./ws1-asia-gap-closure.md) (AG-*).  
**Reassessment:** [h01-h02-evidence-reassessment-2026-11-12.md](./h01-h02-evidence-reassessment-2026-11-12.md).  
**Same-task benchmark:** [product-differentiation-validation-2026-11-12.md](./product-differentiation-validation-2026-11-12.md) (traffic) and [product-differentiation-validation-csd-2026-11-12.md](./product-differentiation-validation-csd-2026-11-12.md) (C&SD ST-02); scorecard in [competitor-benchmark.md](./competitor-benchmark.md).  
**Access evaluation feasibility:** [access-evaluation-feasibility-2026-11-12.md](./access-evaluation-feasibility-2026-11-12.md) (AE-01…AE-06).  
**Strategy:** D-020 Direction A = working strategic choice only — **not** validated demand. D-014 unchanged. Experiment 1 = **0** sessions **deferred** (D-024); bars unchanged. Evidence-led alternatives work authorised; not a substitute for Experiment 1.

| ID | Hypothesis (short) | Desk Research so far | Gaps for Experiment 1 |
|---|---|---|---|
| H01 | Asia data API discovery/evaluation time is a real problem; catalog helps vs Google/GitHub/docs | **Still unproven.** 2026-11-12 reassessment unchanged in direction. Same-task HK traffic-speed benchmark (researcher, not participant): Google + DATA.GOV.HK found official TD sources in minutes. Second same-task class (C&SD ST-02 vital events, 2026-11-12): Google + C&SD API list + DATA.GOV.HK found `get.php` in minutes. That **weakens** “cannot discover at all” for two official HK open-data classes (transport and statistics), not only high-traffic transport. It does **not** prove builders lack pain; it separates discovery-missing from evaluation-after-found. Access friction must **not** be inflated into discovery demand. Experiment 1 stays **0/10** deferred. | Later Experiment 1 (deferred): builders with a recent **JP/HK/SG/ID/TH/VN/MY** task; code “couldn’t find” vs access/trust failure |
| H02 | Access / license / freshness metadata changes shortlists | **Stronger desk + hands-on texture (still not Experiment 1).** Prior AG-* and traffic/ST-02 GETs stand. Access-evaluation feasibility (2026-11-12, six cases): MTR bare → NT-301 / params → success; ST-07 Excel URL → HTML; CSDI geoportal → HTML; HA JSON years through **2025-26**; e-Stat without appId → HTTP 200 STATUS **100** auth fail; data.gov.sg default page **100** of **244426**. Recurring pattern: HTTP/metadata ≠ application success. Supports B + thin C as a **technical** differentiation hypothesis. Does **not** prove KnowTheShape UI changes shortlists. Experiment 1 stays **0/10**. | Later Experiment 1: watch Access/coverage/freshness behaviour on a usable product |
| H03 | Natural-language search beats filters alone | **Not tested.** Thai/EN search in AG-25 is a product feature claim, not an Experiment comparison. Brief tags that said “H03” for docs/auth were **not** counted as product H03. | Observe query style in Experiment 1 |
| H04 | Developers return to a free regional catalog | **Not evidenced.** Brief tags that said “H04” for breakage/freshness were mapped to **H02**, not retention. | Later / Experiment 3 |
| H05 | Providers claim/submit free listings | **Indirect** (MD-12–13; AG-11). | Experiment 2 |
| H06 | MCP is an adoption channel | **Solution signals only** (AG-08, AG-25, AG-26). Not demand proof. | Kit only |
| H07 | Builders use agents to find/evaluate APIs | **Not evidenced** as user behaviour; AG-28 is an official docs RAG experiment. | Kit questions |
| RQ-REUSE (R-009, not accepted) | After a source is found, reusable connectors/notebooks/apps are hard to discover or extend | **Not tested.** AG-10, AG-15, AG-22–26, AG-28 are solution or integration-friction signals only. Stars/forks are not evidence. **Do not label this H07** (H07 is already the agent hypothesis). Informal H02–H04 remaps in the ecosystem note are rejected. | Optional probe after Experiment 1 discovery questions; do not change bars |

**Ecosystem frame:** D-021. Detail: [ws1-ecosystem-reuse.md](./ws1-ecosystem-reuse.md). Does not change D-020 or D-014.

**Contradictions / cautions**

- Official Asia/SEA open-data portals and e-Gov/DATA.GOV.HK/data.gov.sg/data.gov.my docs **exist** → blank-map claim is false.  
- Access/WAF/docs/freshness friction ≠ “cannot discover that an API exists.”  
- Do not inflate H02 desk texture into H01 market demand.  
- Partner-gated APIs (Grab) may remain unsolved by a public directory.  
- Same-task benchmark is **researcher** evidence (Grade A for URLs GETed). It is **not** Experiment 1 behavioural proof and must not move 0/10.  
- APIs.io / RapidAPI “absence of TD open speed feeds” and “absence of C&SD `get.php`” are medium confidence (search pass, no full crawl / no RapidAPI login).  
- C&SD empty-HTML-without-Accept from an older table-170 note **did not reproduce** on ST-02 this pass. Do not merge that failure into the ST-02 row.  
- Access-evaluation feasibility supports **technical repeatability** of B + thin C. It is **not** demand validation and must not open D-014.

**Experiment 1 sharpening (bars unchanged)** — see Gap Closure file.
