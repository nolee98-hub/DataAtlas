# Product proposal — KnowTheShape (working name)

**Updated:** 2026-11-12  
**Status:** Direction confirmed (D-001–D-011). Priority exploration hypothesis: **Regional API Discovery / Asia–SEA** (D-020) — strategy choice, **not** validated demand. Ecosystem research frame (D-021) does not replace D-020 or prove H01. **Initial exploration market: Hong Kong** (D-022); Asia vision unchanged. Research frame (D-023) plus **D-024:** current stage is evidence-led research; Experiment 1 retained but **deferred** (0/10, not completed). Engineering provisional (D-012–D-013). Phase 1 **not** approved (D-014). Desk Research First (D-019). Machine-readable / agent-friendly shape required, depth undecided (D-015). Full proposal **not accepted**.  
**Prototype:** [`prototype/index.html`](../../prototype/index.html) (sample data only)  
**Related:** [competitor-analysis.md](./competitor-analysis.md) · [target-users.md](./target-users.md) · [mvp-scope.md](./mvp-scope.md) · [validation-plan.md](./validation-plan.md) · [decision-log.md](./decision-log.md)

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
| D-014 | Phase 1 is not approved until Experiment 1 is reviewed. |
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
| H01 | Builders repeatedly lose meaningful time finding and evaluating Asian data APIs; a structured catalog improves task completion versus Google / GitHub / official docs. | Untested | Owner direction + competitor substitutes; **no user interviews yet** |
| H02 | Structured access, licensing, and freshness metadata materially changes shortlist decisions. | Untested | Differentiation hypothesis |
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

**Build a discovery-first Asia / Southeast Asia API and data-source catalog.** Help a developer or AI agent answer five questions before integration:

1. Does a relevant source exist?
2. What data and geographic coverage does it provide?
3. What access method and credentials are required?
4. What does it cost, and what usage / licensing restrictions apply?
5. How recently were the source, documentation, and schema verified?

Do **not** begin as a reseller, proxy gateway, raw-data warehouse, or universal connector runtime. Prove catalog usefulness first; then add progressive MCP discovery and BYOK handoff.

**Positioning draft:** Find the right data source before you write the integration.

**Product promise (hypothesis):** KnowTheShape helps builders discover and evaluate Asian APIs and datasets in one place, so they spend less time searching scattered documentation and less time discovering access and quality constraints after implementation starts.

## Discovery evaluation (2026-11-07)

### 1. Is positioning differentiated enough?

**Partially.** Competing on catalog count loses to RapidAPI, API.market, Postman, Zyla, and indexes such as APIs.io. Differentiation that is **plausible and consistent with D-006–D-011** is *decision-ready discovery*: region/coverage clarity, access and license clarity, dated verification evidence, comparable source profiles, progressive MCP, BYOK handoff.

**Risk:** APIs.io already indexes Southeast Asia providers/APIs by region (self-reported counts on its region page; treat as positioning, not audited coverage). Differentiation must be **quality of evaluation metadata and verification evidence**, not “we list Asia.”

### 2. Is the first customer segment appropriate?

**D-007 is confirmed** (developers, AI agent builders, small SaaS teams). For *first experiments*, **R-004** (independent builders + small AI teams with Asia data needs) remains the better test cohort: self-serve, observable search-to-shortlist journey, easier recruitment. SaaS teams and enterprises can wait until the catalog proves useful. This is a recommendation, not a change to D-007.

### 3. Does the MVP solve a real developer problem?

**Unknown — H01 untested.** The problem statement is credible given fragmented substitutes (search, GitHub lists, official portals) and mature global marketplaces that may under-serve regional public/commercial data evaluation. Without task-based interviews, treating pain as proven would violate product rules.

### 4. Does the current prototype demonstrate main user value?

**Yes for the discovery interaction; no for trust or real coverage.**

| Works in prototype | Does not work / not demonstrated |
|---|---|
| Search, filters, sort on 6 sample listings | Real providers or verified endpoints |
| Source profile: access, coverage, freshness, format | License depth, last-checked evidence, schema viewer |
| Sample “verified” vs unverified labels | Actual verification workflow |
| Simulated endpoint copy + connect toast | BYOK connection, live calls, MCP |
| Submit-source modal (local only) | Persistence, review queue, provider claim |

Stack: single static HTML file, inline CSS, vanilla JS; no build step, backend, auth, or deps. Functional as a **concept preview**.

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
| E8 | Prototype implements search/filter/detail/submit on six sample records and labels demo metrics. | Observed (repo) | `prototype/index.html`, 2026-11-07 |
| E9 | Asia builders will prefer this catalog over Google + RapidAPI. | Unsupported assumption | — |
| E10 | Weekly Successful API Connections is the right north-star. | Agent recommendation (R-005) | — |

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
| Decide if I can integrate this | Source profile drawer | Can I access it, and is it fresh enough? | Open profile / copy sample endpoint |
| Suggest a missing source | Submit modal | Can I contribute a candidate? | Preview submission |

## Owner preview flows

1. Search “weather Thailand” → sample climate listing appears; open profile → see access/coverage (sample).  
2. Toggle “Verified only” → unverified commercial samples drop out.  
3. Open “Company Registry Lookup” → notice unverified + commercial access.  
4. Submit a source → toast confirms nothing was uploaded.  
5. Click Collections → toast that it is not in this preview.

## Feasibility note

A discovery catalog with manual verification and BYOK links is feasible without proxy rights. Progressive MCP matches published MCP client guidance (E7). Feasibility does **not** prove demand (H01).

## Open decisions for the owner

Each with agent recommendation:

1. **Accept this proposal direction for customer testing?** Recommendation: **Yes**, with Experiment 1 before any production plan.  
2. **Narrow first acquisition to R-004?** Recommendation: **Yes** for recruiting; keep D-007 as the stated user set.  
3. **First catalog: multi-category Asia/SEA vs one country/category?** Recommendation: start with **2–3 categories × a few countries** with real verified records, not all Asia at once.  
4. **Is MCP required in the first shipped milestone?** Recommendation: **No** — catalog + verification first; MCP after schema is stable (aligns with D-009 timing).  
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
