# Product proposal — KnowTheShape (working name)

**Updated:** 2026-11-12 (Phase 1 approved)  
**Status:** Direction confirmed (D-001–D-011). **MVP direction approved (amended D-014):** primary **B Access-first Evaluation**, supporting **thin C Connection Guidance**, secondary **A General Directory**. This is implementation authorization, **not** experimental validation of H01/H02 or commercial demand. **D-024:** Experiment 1 **deferred** (0/10). Phase 1 engineering **approved** — see [phase1-approval-2026-11-12.md](./phase1-approval-2026-11-12.md).  
**App:** [`web/`](../../web/) · Reference prototype: [`prototype/index.html`](../../prototype/index.html)  
**Related:** [competitor-analysis.md](./competitor-analysis.md) · [target-users.md](./target-users.md) · [mvp-scope.md](./mvp-scope.md) · [validation-plan.md](./validation-plan.md) · [decision-log.md](./decision-log.md) · [phase1-approval-2026-11-12.md](./phase1-approval-2026-11-12.md)

## What was shared / already exists

| Input | Where it lives |
|---|---|
| Product Engineering Agent charter | `.cursor/rules/product-engineering.mdc` |
| Earlier proposal + hypotheses | this file (supersedes narrative in `proposal.md`) |
| Owner decisions | `decision-log.md` |
| Evidence links | `../research/source-register.md` |
| Clickable sample prototype | `prototype/index.html` |
| Project stage instructions | `AGENTS.md`, `START_HERE_CODING_AGENT.md`, `README.md` |
| Owner context note, 2026-11-07 | `../research/owner-context-2026-11-07.md` |

## A. Confirmed decisions

Do not silently change these. Full table: [decision-log.md](./decision-log.md).

| ID | Decision |
|---|---|
| D-001 | Core product is a Universal API / Data Marketplace (not primarily an industrial IoT gateway). |
| D-002 | Long-term customer scope is cross-industry / all customer types. |
| D-003 | Grow supply and users before meaningful monetisation. |
| D-004 | Asia / Southeast Asia is the initial regional focus. |
| D-005 | Working name is KnowTheShape (not final brand). |
| D-006 | First product is a discovery catalog — not reseller, warehouse, or API proxy. |
| D-007 | Initial users: developers, AI agent builders, and small SaaS teams. |
| D-008 | First integration model is BYOK. |
| D-009 | MCP is lightweight discovery with progressive retrieval. |
| D-010 | First MVP excludes API resale, unified billing, and payment processing. |
| D-011 | Do not claim an API is live, verified, or available without evidence. |
| D-014 | Phase 1 MVP engineering approved 2026-11-12 (B + thin C, A secondary). Experiment 1 still deferred. |
| D-015 | Stay machine-readable and agent-friendly. Automation depth is not approved. |
| D-019 | Desk Research First — evidence prep only; does not complete Experiment 1. |
| D-020 | Priority exploration: Regional API Discovery (Asia/SEA). Not market validation. |
| D-021 | Ecosystem research frame (hub + open-source reuse). Does not replace D-020, prove H01, or approve build. |
| D-022 | Initial exploration market: Hong Kong. Asia vision unchanged. Not validated demand. |
| D-023 | Next research frame: coverage sample, paper integration architecture, Experiment 1 as the use gate (0/10). Does not change D-014, D-020, or D-021. |
| D-024 | Experiment 1 deferred to post-usable-product validation; evidence-led research is the current stage. Bars unchanged. D-014 not lifted. |

## B. Unvalidated hypotheses

| ID | Hypothesis | Status | Rests on |
|---|---|---|---|
| H01 | Builders repeatedly lose meaningful time finding and evaluating Asian data APIs; a structured catalog improves task completion versus Google / GitHub / official docs. | Untested (desk: discovery-missing weakened for two HK official classes) | Owner direction + substitutes; same-task discovery was easy via Google + portals; **no user interviews** |
| H02 | Structured access, licensing, and freshness metadata materially changes shortlist decisions. | Untested behaviourally; stronger hands-on texture | Access-evaluation feasibility 2026-11-12; traffic/C&SD same-task GETs |
| H03 | Natural-language search improves discovery over filters / keywords alone. | Untested | Prototype UX assumption |
| H04 | Developers will return to a free regional catalog. | Untested | Growth loop hypothesis |
| H05 | Providers will submit or claim listings for free distribution. | Untested | Supply-side assumption |
| H06 | MCP discovery is an adoption channel, not only a feature. | Untested | MCP progressive-discovery guidance (technical, not demand proof) |
| H07 | Builders already use, or will use, an AI agent to find and evaluate APIs, and machine-readable comparison fields help that agent. | Untested | Owner context note, 2026-11-07. Not interview evidence. |

**Weakest consequential assumption:** **H01**. If false, do not build a broad catalog; narrow to one country/category or pivot to a connector / research workflow.

## C. Missing information

- No customer interviews, task studies, or usage analytics yet.
- No hands-on audit of Asia / Southeast Asia coverage quality on RapidAPI, API.market, Postman, or APIs.io versus our proposed fields.
- No verified real catalog (prototype uses invented sample listings, including illustrative Hong Kong entries for Experiment 1 relevance).
- No acceptance of beachhead narrowing (R-004) versus serving all of D-007 equally.
- No accepted north-star metric (R-005 remains a candidate).
- Provisional stack only (D-013). Phase 1 is not approved (D-014).
- No proof that Asia-focused API discovery marketplaces are scarce. The owner note treats that as a hypothesis.
- No trademark / domain decision for KnowTheShape.
- Willingness to pay is **out of scope for MVP monetisation** (D-003, D-010) but remains unknown for later.

## D. Recommendations (not owner decisions)

| ID | Recommendation |
|---|---|
| R-004 | First **acquisition** focus: independent developers and small AI product teams needing Asia / SEA data (narrower than D-007’s full list). |
| R-005 | North-star candidate: Weekly Successful API Connections — not catalog size or signups. |
| R-006 | Accept this proposal only after prototype review + at least Experiment 1 in the validation plan; then approve a scoped first milestone. |
| R-007 | Keep first catalog to 50–100 **human-verified** Asia / SEA records in a few categories before MCP or provider portal investment. |

R-008 was accepted on 2026-11-08 (D-018). The `product` skills are installed in `.agents/skills/`.

## Recommendation

**Current recommendation (rewritten 2026-11-12):** Ship the validation stimulus and later first version as **Access-first Evaluation (B)** with **thin Connection Guidance (C)**. Keep a catalog shell only as far as it supports shortlisting. Do **not** compete primarily as a general Asia API directory (A).

Help a developer answer, before writing a connector:

1. What access method and required parameters apply?
2. Did a documented request succeed at the application layer (not only HTTP 200)?
3. Does the declared format match the body?
4. What coverage and freshness evidence exists from a dated check?
5. What is the minimum BYOK start path to the original publisher?

Do **not** begin as a reseller, proxy, warehouse, or key custody service. Do not promote B/C into an owner decision without approval. Do not open Phase 1 (D-014). Experiment 1 remains deferred at 0/10 until a usable stimulus exists and the owner resumes it.

**Positioning draft:** Evaluate whether a source is usable before you connect.

**Product promise (hypothesis):** KnowTheShape shows Access Evaluation evidence and thin connection steps so builders spend less time on false-start integrations after they already found a publisher page.

## Discovery evaluation (2026-11-07)

### 1. Is positioning differentiated enough?

**Partially, and narrowed.** Competing on catalog count loses to RapidAPI, Postman, and APIs.io. 2026-11-12 same-task passes showed Google + official portals already find HK traffic and C&SD sources quickly. Differentiation that remains **plausible** is Access Evaluation: HTTP ≠ application success, format integrity, required params, freshness evidence, thin BYOK guidance — not “we list Asia.”

**Risk:** Without Experiment 1, builders may still ignore structured fields and retry Google/LLM.

### 2. Is the first customer segment appropriate?

**D-007 is confirmed** (developers, AI agent builders, small SaaS teams). For *first experiments*, **R-004** (independent builders + small AI teams with Asia data needs) remains the better test cohort: self-serve, observable search-to-shortlist journey, easier recruitment. SaaS teams and enterprises can wait until the catalog proves useful. This is a recommendation, not a change to D-007.

### 3. Does the MVP solve a real developer problem?

**Unknown — H01 untested.** The problem statement is credible given fragmented substitutes (search, GitHub lists, official portals) and mature global marketplaces that may under-serve regional public/commercial data evaluation. Without task-based interviews, treating pain as proven would violate product rules.

### 4. Does the current prototype demonstrate main user value?

**Yes for Access Evaluation interaction on illustrative records; no for real verification or demand.**

| Works in prototype (after 2026-11-12 re-run) | Does not work / not demonstrated |
|---|---|
| Search, filters, sort on sample listings | Real publishers or live GETs from the page |
| Cards and drawer show Access Evaluation fields (params, app success, format, freshness evidence) | Actual re-probe workflow or evidence ledger DB |
| Thin Connection Guidance steps (copy local command pattern; no key custody) | Real BYOK success confirmation back to KnowTheShape |
| Sample labels on every record | Experiment 1 behavioural proof |
| Submit-source modal (local only) | Persistence, MCP, Phase 1 stack |

Stack: single static HTML file. Still a **validation stimulus**, not a production catalog.

### 5. What must be validated before major development?

Validate **H01 and H02** with real-task sessions before production infrastructure. Validate a small **human-verified catalog** before MCP (H06) and before scaling ingestion. Do not start payments, proxying, or crawling (D-010, D-006, AGENTS.md).

## Evidence (claim kinds)

| # | Claim | Kind | Source, date read |
|---|---|---|---|
| E1 | Owner chose discovery marketplace, Asia/SEA, BYOK, progressive MCP, no MVP payments/resale. | Owner decision | Product rule + decision log, 2026-11-07 |
| E2 | RapidAPI documents Free / Pay Per Use / Freemium / Paid plan types for hub APIs. | Observed (vendor docs) | https://docs.rapidapi.com/v2/docs/monetizing-your-api-on-rapidapicom , 2026-11-07 |
| E3 | API.market positions as AI/data APIs and MCP marketplace (self-marketing). | Observed positioning | https://api.market/ , 2026-11-07 |
| E4 | Postman documents a Public API Network for discovering and consuming public APIs. | Observed (vendor docs) | https://learning.postman.com/docs/postman-api-network/explore/overview , 2026-11-07 |
| E5 | Guideflow lists RapidAPI, API.market, Postman, Zyla and others as API marketplaces (editorial). | Observed (third-party) | https://www.guideflow.com/blog/api-marketplaces , 2026-11-07 |
| E6 | APIs.io Southeast Asia page states 307 providers / 543 indexed APIs for that region (self-reported). | Observed positioning | https://apis.io/regions/southeast-asia/ , 2026-11-07 |
| E7 | MCP client best practices recommend progressive tool discovery (search, then load schema). | Observed (protocol docs) | https://modelcontextprotocol.io/docs/develop/clients , 2026-11-07 |
| E8 | Prototype implements search/filter/detail/submit on sample records, demo metrics, and (as of 2026-11-12) Access Evaluation fields on illustrative cards/drawer. | Observed (repo) | `prototype/index.html`, 2026-11-12 |
| E9 | Asia builders will prefer this catalog over Google + RapidAPI. | Unsupported assumption | — |
| E10 | Weekly Successful API Connections is the right north-star. | Agent recommendation (R-005) | — |
| E11 | For HK road traffic speed and C&SD ST-02, Google + official portals found usable publisher URLs in minutes. | Observed (researcher same-task) | `docs/research/desk-research/product-differentiation-validation-2026-11-12.md`, `…-csd-2026-11-12.md`, 2026-11-12 |
| E12 | Recurring access failures: HTTP 200 with app-level fail; declared CSV/Excel returning HTML; required params; auth STATUS 100; default page ≪ total. | Observed (GET) | `docs/research/desk-research/access-evaluation-feasibility-2026-11-12.md`, 2026-11-12 |
| E13 | Technical feasibility of B + thin C: supported; differentiation and operations: partially supported; demand: unproven. | Agent inference from E11–E12 | Feasibility report, 2026-11-12 |
| E14 | Owner wants to keep B primary, thin C supporting, A secondary for now. | Owner preference | Owner chat, 2026-11-12 — **not** a formal D-row |

Market size, share, funding, and unaudited customer counts: **no source used; none invented.**

## Alternatives (summary)

Full write-up: [competitor-analysis.md](./competitor-analysis.md).

Direct: RapidAPI, API.market, APILayer/Zyla, Postman Public API Network, APIs.io (index).  
Adjacent: Apify Store (scrapers).  
Substitutes: Google, GitHub Awesome lists, official open-data portals, manual connectors, ask-an-LLM, scrape, do nothing.

## Jobs map (prototype screens)

| Job, in the user’s words | Screen | One question | Primary action |
|---|---|---|---|
| Find a data source for my feature | Discover + search | Which sources match my need? | Search sources |
| Narrow by region / category / access | Filters | Which constraints matter? | Apply filters |
| Decide if this source is usable | Source profile · Access Evaluation | Did a documented request succeed, and what must I pass? | Open profile / read eval fields |
| Start a BYOK first call | Connection Guidance (thin) | What is the minimum local command? | Copy sample steps (no key to KnowTheShape) |
| Suggest a missing source | Submit modal | Can I contribute a candidate? | Preview submission |

## Owner preview flows

1. Search “Hong Kong transport arrivals” → open **Arrival and Departure Board Feed** → Access Evaluation shows required params + HTTP 200 app-fail pattern (illustrative).  
2. Open **District Statistics Snapshot** → see format/parameter evaluation labels and thin Connection Guidance.  
3. Open **Regional Population Statistics** → see auth/`appId`-style guidance (illustrative Japan pattern).  
4. Search “Singapore” → open metro feed → pagination / partial-result note on the eval strip.  
5. Submit a source → toast confirms nothing was uploaded. No Phase 1, no live calls.

## Feasibility note

Access Evaluation fields are technically feasible from documented GETs without proxying or key custody (E12–E13). A discovery shell with BYOK links remains feasible without reseller rights. Progressive MCP matches published client guidance (E7). Feasibility does **not** prove demand (H01) or that evaluation fields change shortlists (H02 behaviour still open).

## Open decisions for the owner

Each with agent recommendation. Picks here do **not** auto-write D-rows.

1. **Keep B + thin C as the working hypothesis (A secondary) without promoting to a formal decision yet?** Recommendation: **Yes.** Evidence supports technical direction; H02 behaviour is still open.  
2. **When to resume Experiment 1?** Recommendation: **After** this Access Evaluation stimulus is accepted as “usable enough,” and only when the owner chooses to recruit (D-024).  
3. **Narrow first acquisition to R-004?** Recommendation: **Yes** for later recruiting; keep D-007 unchanged.  
4. **Is MCP required before Experiment 1?** Recommendation: **No.**  
5. **Accept R-005 as working north-star?** Recommendation: **Yes as candidate**, revisit after Experiment 1.

## Observation log

| Date | Observation | Source | Hypotheses |
|---|---|---|---|
| 2026-11-07 | Product charter confirmed; prototype inspected; no user tests run. | This discovery pass | H01–H06 remain untested |
| 2026-11-07 | Owner context note ingested. No sessions, no new providers, no scaffold. | `docs/research/owner-context-2026-11-07.md` | H07 added, untested |
| 2026-11-07 | Market segments S1–S5 written; docs/auth pain note filed. Still no interviews. | `docs/product/market-segments.md`, `docs/research/pain-points-docs-auth-2026-11-07.md` | H01–H02 still untested |
| 2026-11-08 | Online directory / Asia observations filed. Public RapidAPI complaints; weak public Asia-discovery threads. Still no Experiment 1 sessions. | `docs/research/online-tool-directory-asia-2026-11-08.md` | H01–H07 still untested |
| 2026-11-08 | Discovery Bridge v0 filed as a background app plan only. No interviews attached. No build. | `docs/engineering/discovery-bridge-v0.md` | H01–H07 still untested |
| 2026-11-11 | Desk Research First (D-019). WS1 first pass filed. Not Experiment 1. No Phase 1. Bars unchanged. | `docs/research/desk-research/` | H01–H07 still untested by interviews |
| 2026-11-11 | Direction A Regional API Discovery as priority exploration (D-020). WS1 Asia Gap Closure started. | `docs/research/desk-research/ws1-asia-gap-closure.md` | H01 Asia still unproven |
| 2026-11-11 | Ecosystem frame filed (D-021). Reuse question is R-009 only — not a new H07. No build. | `docs/research/desk-research/ws1-ecosystem-reuse.md` | H01 still unproven; RQ-REUSE not accepted |
| 2026-11-11 | Hong Kong set as initial exploration market (D-022). Supply counts checked. No catalog or demo built. | `docs/research/desk-research/hk-initial-focus.md` | H01 still unproven |
| 2026-11-11 | Next-stage frame filed (D-023): coverage sample, paper integration, Experiment 1 still 0/10. No build. | `docs/research/next-stage-research-framework.md` | H01 still untested by interviews |
| 2026-11-11 | Coverage sample n=40 rates filed; integration paper filed; Experiment 1 recruitment opened; sessions still 0/10. No Phase 1. | `docs/research/hong-kong/coverage-sample-results.md`, `integration-architecture-paper.md`, `docs/experiments/experiment-1-owner-review-packet.md` | H01 still untested by interviews |
| 2026-11-12 | D-024: Experiment 1 deferred; evidence-led research now. H01/H02 desk reassessment filed. Bars unchanged. No Phase 1. | `docs/product/validation-strategy-update-2026-11-12.md`, `docs/research/desk-research/h01-h02-evidence-reassessment-2026-11-12.md` | H01 still unproven; H02 desk texture stronger |
| 2026-11-12 | Same-task alternatives (HK traffic; C&SD ST-02) + six-case access-evaluation feasibility. Narrow to B + thin C. | `docs/research/desk-research/product-differentiation-validation-*.md`, `access-evaluation-feasibility-2026-11-12.md` | H01 discovery-missing weakened for tested classes; H02 texture stronger; behaviour still untested |
| 2026-11-12 | Propose re-run: recommendation rewritten to B + thin C; prototype Access Evaluation fields added (illustrative). No D-row change. No Phase 1. | This file; `prototype/index.html` | H01–H07 still untested by interviews; Experiment 1 still 0/10 deferred |
| 2026-11-12 | Owner approved Phase 1 MVP development under D-014; B + thin C, A secondary. Scaffold `web/` started. Experiment 1 remains 0/10 deferred. | `docs/product/phase1-approval-2026-11-12.md`; amended D-014 | H01–H07 still untested by interviews; engineering ≠ demand |
