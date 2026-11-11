# Competitor analysis — KnowTheShape

**Updated:** 2026-11-07  
**Scope:** Alternatives for discovering and evaluating Asia / Southeast Asia APIs and data sources for developers, AI agent builders, and small SaaS teams.  
**Rule:** Vendor pages show positioning, not proven customer outcomes. No market size, share, or funding figures without a source — none invented here.  
**Canonical proposal:** [product-proposal.md](./product-proposal.md)

## Market definition

**Job:** Find a usable API or dataset for a product requirement, understand access/cost/license/coverage, then integrate with the user’s own credentials.

**Not this market (for MVP):** API resale gateways, scraper marketplaces as the core product, enterprise internal API governance suites, data warehouses.

## Direct competitors

### 1. RapidAPI / Rapid Hub

- **Positioning:** Broad API hub for discovery, testing, publishing, and monetised consumption.  
- **Evidence:** Official monetisation docs describe Free, Pay Per Use, Freemium, and Paid plan types, quotas, and overages ([RapidAPI monetisation docs](https://docs.rapidapi.com/v2/docs/monetizing-your-api-on-rapidapicom), read 2026-11-07).  
- **Strengths:** Mature catalog UX, in-browser testing, provider monetisation, unified subscription patterns.  
- **Gaps vs our thesis (hypothesis):** May not optimise for Asia/SEA public-data provenance, license uncertainty, or verification evidence as a first-class object — **must be audited hands-on before claiming a gap**.  
- **Threat:** Default destination for “find an API”; high switching habit.

### 2. API.market

- **Positioning:** Marketplace for AI, data, and utility APIs; marketing emphasises MCP and agent workflows ([api.market](https://api.market/), read 2026-11-07).  
- **Strengths:** AI/agent narrative; unified marketplace packaging.  
- **Gaps vs our thesis (hypothesis):** Competing on “has MCP” is weak (D-009 is progressive discovery, not marketplace parity). Regional depth and verification evidence remain the intended wedge.  
- **Threat:** Absorbs agent-builder mindshare if MCP listing quality is good enough.

### 3. Postman Public API Network

- **Positioning:** Discover and consume public APIs inside the Postman workflow ([Postman docs](https://learning.postman.com/docs/postman-api-network/explore/overview), read 2026-11-07).  
- **Strengths:** Huge developer habit; collections + testing; verified publisher concept in docs.  
- **Gaps vs our thesis (hypothesis):** Optimised for API collections/testing, not cross-provider geographic coverage, license, and freshness comparison for Asia data selection.  
- **Threat:** “Search in Postman” remains easier than adopting a new catalog.

### 4. APILayer / Zyla API Hub

- **Positioning:** Multi-category API hubs with self-serve access (summarised in third-party marketplace roundups such as [Guideflow](https://www.guideflow.com/blog/api-marketplaces), read 2026-11-07 — editorial, verify pricing on official pages before commercial decisions).  
- **Strengths:** Breadth and one-account access patterns.  
- **Gaps vs our thesis (hypothesis):** Same as other global hubs — regional evaluation metadata and verification evidence not proven as their primary product.  
- **Threat:** Price and convenience for commodity APIs.

### 5. APIs.io (regional index)

- **Positioning:** Indexes APIs/providers by region. Southeast Asia page self-reports **307 providers** and **543 indexed APIs** ([APIs.io Southeast Asia](https://apis.io/regions/southeast-asia/), read 2026-11-07).  
- **Strengths:** Explicit regional browsing; links out to provider artifacts.  
- **Gaps vs our thesis (hypothesis):** Index ≠ decision-ready profile (access, license, freshness, verification outcome). Counts are self-reported, not an audit of listing quality.  
- **Threat:** Undercuts “nobody indexes SEA APIs” as a claim — **do not use that claim**.

## Adjacent competitor

### Apify Store

- Ready-made scrapers / Actors marketplace (vendor comparison: [Apify blog](https://blog.apify.com/best-api-marketplaces/), 2025-11-25, read 2026-11-07).  
- **Differentiation rule:** KnowTheShape must stay on licensed APIs and open data with clear rights — not become a scraper store (D-006).

## Substitutes and doing nothing

| Alternative | Why users choose it | Implication |
|---|---|---|
| Google / Bing | Fast, familiar | Must beat time-to-confident shortlist |
| GitHub Awesome lists | Curated links, free | Lists go stale; weak access/license structure |
| Official open-data portals | Authoritative | Fragmented across countries/agencies |
| Ask an LLM | Zero setup | Hallucinated endpoints/status risk |
| Manual connector / scrape | Control or “free” | Legal and maintenance cost |
| Do nothing | Avoid integration cost | Feature never ships |

## Differentiation opportunities (aligned with confirmed decisions)

Compete on **decision-ready discovery**, not catalog size:

1. Region-aware coverage (country, locality, language where relevant).  
2. Access clarity (open / key / OAuth / approval) + who applies.  
3. License clarity and uncertainty flags.  
4. Dated verification evidence (docs / schema / endpoint check).  
5. Comparable source profiles.  
6. Progressive MCP after catalog stability (D-009).  
7. BYOK handoff only (D-008, D-010).

## Strategic synthesis

| Finding | Kind |
|---|---|
| Global API marketplaces and indexes already exist; regional listing alone is not differentiation. | Observed + inference from E2–E6 in the proposal |
| Agent-oriented MCP positioning is crowded; progressive retrieval is a design requirement, not a moat by itself. | Inference from E3 + E7 |
| Strongest testable wedge is verification + access/license/coverage metadata that changes shortlist behaviour (H02). | Hypothesis |
| First risk is habit: Google + Postman + RapidAPI. | Inference |

## Added from the owner context note (2026-11-07)

These are not a new audit. Details: [owner-context-2026-11-07.md](../research/owner-context-2026-11-07.md).

### ApyHub (direct, agent-oriented marketplace)

- **Positioning (vendor site, read 2026-11-07):** curated utility APIs for developers and agents; one subscription and one key; MCP that searches and then **calls** the API ([apyhub.com](https://apyhub.com/), [MCP post](https://apyhub.com/blog/apyhub-mcp-server-native-api-discovery-and-execution-for-ai-agents)).
- **Why it matters:** it shows agent-ready discovery is already a marketed category (supports treating H07 as worth asking). It does **not** prove demand for KnowTheShape.
- **Do not copy:** ApyHub executes calls and holds the key. KnowTheShape stays BYOK and does not proxy or resell (D-008, D-010).
- **Counts** such as “1,500+ endpoints” are the vendor’s own wording. Another ApyHub page in the same read used different catalog counts. Do not repeat either number as an audited fact.

### AWS Marketplace and Azure Marketplace

Named in the owner note as enterprise procurement substitutes, not the daily discovery habit of an independent developer. That fit judgement is an **owner assertion**, not a usage study.

### Gap claims left as hypotheses

The note suggests RapidAPI is hard to trust because the catalog is large, Postman under-plays access/coverage/freshness comparison, Zyla/APILayer are narrower, and Asia-only discovery marketplaces are scarce. **None of those gaps were measured in this pass.** Asia scarcity stays unverified.

## Online directory observations (2026-11-08)

Secondary public-web synthesis only. Full note: [online-tool-directory-asia-2026-11-08.md](../research/online-tool-directory-asia-2026-11-08.md).

| Finding | Kind |
|---|---|
| RapidAPI draws repeated public complaints about listing quality, docs, and fees | Reported discussion — not representative |
| Postman Network is organised for discovery/testing; little evidence it solves Access/coverage/freshness comparison | Weak secondary signal |
| APIs.io exposes structured fields (e.g. Access Clarity) and SEA coverage notes | Capability observation |
| New small directories (findapis / Apivault, APIKeyHub marketing) keep appearing with limited visible traction | Hypothesis that discovery pain recurs |
| English public talk of “Asia API discovery difficulty” is scarce; SEA APIs often look vertical (payments, logistics) | Weakens, does not refute, a broad Asia-discovery thesis until Experiment 1 |

## Claims not used

- Market size / CAGR for “API marketplace” — no reliable source selected for this pass.  
- Competitor customer counts, G2 ratings, or funding — omitted unless re-verified for a specific decision.  
- Any claim that Asia APIs are “missing” from RapidAPI or API.market — **unverified**.  
- RapidAPI “25%+” fees or payout timelines as audited facts — only mentioned in public posts; not verified here.  
- APIKeyHub catalog counts — vendor marketing.
