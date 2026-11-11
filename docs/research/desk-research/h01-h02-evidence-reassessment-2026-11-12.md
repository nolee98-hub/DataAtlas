# H01 / H02 evidence reassessment

**Filed:** 2026-11-12  
**Trigger:** D-024 — evidence-led research stage; Experiment 1 deferred (still 0/10).  
**Sources audited:** [market-demand-evidence.md](./market-demand-evidence.md), [ws1-asia-gap-closure.md](./ws1-asia-gap-closure.md), [hypothesis-evidence-matrix.md](./hypothesis-evidence-matrix.md), [online-tool-directory-asia-2026-11-08.md](../online-tool-directory-asia-2026-11-08.md), [pain-points-docs-auth-2026-11-07.md](../pain-points-docs-auth-2026-11-07.md), HK coverage + integration paper (supply/feasibility only).  
**Not:** Experiment 1 results. Not Phase 1 approval. Not validated demand.

## Evidence-type legend (use these labels)

| Label | Meaning |
|---|---|
| Direct behavioural evidence | Observed task behaviour under controlled conditions (Experiment 1) |
| First-hand user reports | Primary posts/issues where a builder describes their own task |
| Public demand signals | Repeated launches, directories, surveys — weak alone |
| Competitor / substitute evidence | What alternatives exist and claim |
| Researcher interpretation | Synthesis in this repo |
| Unverified assumption | Hypothesis or strategy choice without supporting grade |

## H01 — Asia discovery / evaluation pain; catalog vs Google / GitHub / docs

| Finding | Type | Strength | Notes |
|---|---|---|---|
| Global “hard to find / trust APIs” threads (MD-03–MD-11, MD-19–MD-22) | First-hand user reports | Moderate for **general** discovery/trust | Not Asia-specific |
| Postman 34% / 55% (MD-01–02) | Public demand signal (survey) | **Invalid** for H01 Asia-external | Mostly internal org discovery |
| JP builders seeking local API lists / building search (AG-09–AG-14, AG-10) | First-hand + solution signal | Weak–moderate **H01-shaped** | Old or maintainer-built tools |
| HK reverse-engineering gov table → API (AG-07) | First-hand user report | Partial H01 (finding the real API) | Single SO case |
| SG Grab/partner API seek (AG-01–02) | First-hand + official access | Partial; often partner-gated | Directory may not unlock |
| TH/VN/MY English “hard to find” threads | — | **Unknown** | Search returned portals, not complaints |
| Official portals exist (OFF-*) | Competitor/supply | Challenges “nothing exists” | Does not prove discovery is easy |
| APIs.io / GovAPI Atlas / Stratum / directories | Competitor / substitute | Challenges “no regional index” | Not demand proof |
| Experiment 1 sessions | Direct behavioural | **None (0/10, deferred)** | Required later for product use proof |

**H01 verdict (desk):** **Unproven**, especially for Asia/SEA regional discovery as a product-market fit claim. Direction A (D-020) remains a **working strategy**, not validated demand. Strongest Asia texture is Japan local-API search culture and scattered HK/SG/ID cases — insufficient to claim market validation.

## H02 — Access / coverage / freshness (and related evaluation) change shortlists

| Finding | Type | Strength | Notes |
|---|---|---|---|
| Docs/auth pain synthesis | Researcher interpretation + cited reports | Supports testing Access fields | Not Experiment behaviour |
| Indonesia gov API production notes (AG-15 A−) | First-hand maintainer production notes | Strong for evaluation/freshness/access | Not discovery-missing |
| Japan e-Gov catalog lacks key column (AG-20 A−) | First-hand hands-on | Strong for Access metadata value | Source already found |
| Breakage / endpoint drift (AG-04, AG-23, AG-26, AG-27) | First-hand | Strong for freshness/docs | Integrators already had a source |
| Credential confusion (AG-21) | First-hand | Moderate Access clarity | Resolved quickly |
| RapidAPI quality / abandoned listings (MD-12–15) | First-hand + secondary | Supports evaluation quality pain | Global marketplace |

**H02 verdict (desk):** **Stronger texture than H01**, still **not** Experiment 1 behavioural proof that structured Access/coverage/freshness fields change shortlists inside KnowTheShape. Safe to keep as differentiation hypothesis; unsafe to treat as validated.

## Alternatives and workarounds (desk view)

| Alternative | Role vs KnowTheShape | Implication |
|---|---|---|
| Google / SEO blogs | Default discovery | Catalog must beat time-to-trust, not only time-to-link |
| LLM-assisted research | Rising workaround | Differentiation must be **evidence-backed metadata + official links**, not another chat wrapper |
| Official publisher docs / portals | Authoritative end state | BYOK / no-proxy means KnowTheShape should **route to** these, not replace calling them |
| Global directories (RapidAPI, APIs.io, public-apis forks) | Crowded substitutes | Asia-local evaluation quality + evidence ledger is the plausible wedge; listing volume alone is weak |
| Maintainer wrappers / MCP / RAG docs helpers | Solution signals | Suggest integration friction after discovery (feeds R-009 as research only) |

## Distinctiveness question (open)

A defensible improvement, if any, is more likely:

1. **Access-first shortlist** with honest Access / coverage / freshness / licence fields, plus  
2. **Evidence ledger** (what was checked, when, from which official URL), plus  
3. **Connection playbook** that keeps credentials and calls with the user (BYOK),

than “another Asia API directory.” Desk evidence supports the **need for evaluation clarity** more than the **need for a new discovery index**. H01 Asia remains the weak link.

## BYOK / no-proxy feasibility (paper check)

Track 02 paper already frames shared metadata + typed access without re-serving publisher data. Feasible product scope under D-008/D-010:

- Index metadata and official start links  
- Compare Access/coverage/freshness/docs clarity  
- Instruct BYOK connection steps  

Out of scope without new owner decisions: proxy execution, key custody, unified billing, resale.

## What remains unknown without Experiment 1 (or equivalent)

- Whether target users **fail recent real Asia/HK discovery tasks** often enough to care  
- Whether KnowTheShape’s UI changes shortlists via Access/coverage/freshness **in behaviour**  
- Whether users prefer KnowTheShape over Google + LLM + official docs for a second task  

## Recommended research next (no recruitment)

1. Deepen **alternatives comparison** (Google / LLM / official docs / APIs.io / RapidAPI) with explicit evidence grades — authorised under D-024; may overlap former WS2 without treating it as Experiment 1.  
2. Separate **discovery-missing** vs **evaluation-after-found** problem statements; prefer product bets that match the stronger H02 desk texture unless new H01 Asia evidence appears.  
3. Keep Experiment 1 kit frozen for later post-usable-product runs.  
4. Do **not** open Phase 1 (D-014).

## Bottom line

| Claim | Status |
|---|---|
| Validated demand for KnowTheShape | **No** |
| Credible desk support for evaluation/access friction | **Yes (H02-leaning)** |
| Credible desk proof of Asia discovery marketplace demand | **No (H01 unproven)** |
| Permission to build Phase 1 | **No** |
