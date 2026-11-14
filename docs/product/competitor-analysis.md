# Competitor analysis — KnowTheShape

**Updated:** 2026-11-14  
**Scope:** Alternatives for discovering and evaluating Asia / Southeast Asia APIs and data sources for developers, AI agent builders, and small SaaS teams (S1–S3; beachhead recommendation R-004 = S1 Hong Kong).  
**Rule:** Vendor pages show positioning, not proven customer outcomes. No market size, share, or funding figures without a source — none invented here.  
**Canonical proposal:** [product-proposal.md](./product-proposal.md)

## Market overview & definition

**Job:** From a plain-language need → a shortlist the builder trusts → BYOK call against the original publisher (no KnowTheShape proxy or key custody).

**Industry slice:** API / data discovery and evaluation for product builders — not API resale gateways as the core product, not scraper stores, not enterprise internal API governance.

| Claim | Source | Date read | Status |
|---|---|---|---|
| Global “API marketplace” TAM / CAGR | — | 2026-11-14 | **no source found** (not estimated) |
| Competitor market share | — | 2026-11-14 | **no source found** |
| Primary customers (ours) | D-007 decision log | 2026-11-14 | Confirmed: developers, AI agent builders, small SaaS teams |
| Initial geography | D-004, D-022 | 2026-11-14 | Asia / SEA; HK interview wedge when Experiment 1 resumes |

**Key success factors in this slice (inference from product decisions + competitor gaps):** time-to-trusted shortlist; access / license / coverage / freshness clarity; evidence dates; handoff to publisher credentials without a middleman.

**Competitive intensity:** High on **global discover + buy**. Crowded on **agent MCP execution**. Thin on **regional access-first evaluation with verification evidence** — that thinness is a **hypothesis**, not measured demand (Experiment 1 still 0/10 deferred).

## Competitive set summary

| # | Competitor | Role | Position (how they pitch themselves) |
|---|---|---|---|
| 1 | RapidAPI Hub | Leader (marketplace) | Discover + subscribe + call through one hub |
| 2 | Postman Public API Network | Leader (workflow discovery) | Discover public APIs inside Postman |
| 3 | APIs.io | Challenger / niche (index) | Open, machine-readable API search network |
| 4 | ApyHub | Challenger (agent + utility catalog) | One key, one subscription; MCP discovers **and executes** |
| 5 | APILayer | Niche / first-party hub | 40+ own APIs, one account, one key |

**Substitutes:** Google/Bing; GitHub Awesome / public-apis lists; official open-data portals; ask an LLM; spreadsheet shortlists; agencies / freelancers; manual scrape or custom connector.  
**Doing nothing:** skip the integration; ship without the data.

---

## 1. RapidAPI Hub

### Competitor profile
- **Company / product:** RapidAPI Hub (rapidapi.com). Founding date / funding: **no source found** in this pass (Nokia acquisition claims appear in third-party blogs only — not used as fact).
- **Focus:** Global API providers ↔ consumers; monetised consumption.
- **Customer base / share:** Vendor and third-party “millions of developers” claims — **not audited here**; **no source treated as market share**.
- **GTM:** Self-serve catalog; provider listings; unified billing narrative.

### Core product strengths
- Browse, subscribe, in-browser test ([Connecting to an API](https://docs.rapidapi.com/docs/connecting-to-an-api), read 2026-11-14).
- Plan types: Free / Pay Per Use / Freemium / Paid ([Monetizing docs](https://docs.rapidapi.com/docs/monetizing-your-api-on-rapidapicom), read 2026-11-14).
- Habit default for “find an API and try it”.

### Product weaknesses & gaps
- Optimised for **consumption through the hub**, not access-first evaluation of original publishers (license / approval / regional provenance as first-class).
- Bandwidth platform fee on consumers from Dec 2025: 10 GB included then $1/GB ([same connecting doc](https://docs.rapidapi.com/docs/connecting-to-an-api), read 2026-11-14) — convenience tax risk.
- Asia / SEA depth and verification evidence as product objects: **not proven on this pass** (hypothesis only).

### Business model & pricing
- Consumer pays plan + overages per listing; providers set tiers (vendor example BASIC free / PRO $25 / ULTRA $75 / MEGA $150 is a **recommendation**, not a market average — same monetizing doc, read 2026-11-14).
- Marketplace fee: **25%** on payments through the Hub from 15 Nov 2025 ([Payouts and Finance](https://docs.rapidapi.com/docs/payouts-and-finance), read 2026-11-14).
- GTM: marketplace PLG + provider incentives.

### Threats vs KnowTheShape
- Default destination; high switching habit.
- Does **not** threaten BYOK positioning — different model — but wins if users only need “any working API” not “right publisher with clear rights”.

---

## 2. Postman Public API Network

### Competitor profile
- **Product:** Postman API Network (public + private). Founding / funding of Postman Inc.: **no source found** in this pass.
- **Focus:** Discover and consume public APIs inside the Postman workflow ([Explore overview](https://learning.postman.com/docs/postman-api-network/explore/overview), read 2026-11-14).
- **Customer base:** Postman marketing historically cites large developer communities; **no audited share used here**. Blog copy has quoted “17 million” / “20 million” in different posts — **vendor marketing, inconsistent, not used as fact**.
- **GTM:** Embedded in daily API tooling; category browse ([postman.com/categories](https://www.postman.com/categories/), read 2026-11-14).

### Core product strengths
- Search / browse workspaces, collections, APIs, flows ([Find public APIs](https://learning.postman.com/docs/postman-api-network/explore/find/overview), read 2026-11-14).
- Verified publisher concept in docs; fork → test in familiar UX.
- Zero new-tool adoption cost for teams already on Postman.

### Product weaknesses & gaps
- Built for **collections and testing**, not cross-provider geographic coverage, license, and freshness comparison for Asia data selection (hypothesis; not a measured UX study).
- Does not replace access-evaluation shortlists for regional public data.

### Business model & pricing
- Network discovery is free; monetisation is Postman’s product plans (not re-verified pricing tiers this pass — **check postman.com/pricing before commercial decisions**).
- Providers keep their own billing (directory, not resale hub).

### Threats vs KnowTheShape
- “Search in Postman” remains easier than adopting a new catalog.
- Weak threat on access-first regional evaluation if we stay sharp there.

---

## 3. APIs.io

### Competitor profile
- **Product:** Federated API search / open index ([About](https://apis.io/about/), read 2026-11-14).
- **Founding / funding:** **no source found**.
- **Focus:** Machine-readable catalog (APIs.json root); humans + agents; regional taxonomies.
- **Scale claims (vendor self-report, not audit):** “38,800+ providers”, “188,000+ APIs” and related artifact counts on About page (read 2026-11-14). SEA page previously self-reported 307 providers / 543 APIs ([SEA region](https://apis.io/regions/southeast-asia/), prior read 2026-11-07 — re-check before citing live counts).
- **GTM:** Open Explore plan + paid Understanding tier for ratings/insights ([Developer overview](https://apis.io/developer/overview/), read 2026-11-14); MCP at `https://apis.io/mcp`.

### Core product strengths
- Explicit regions / industries; structured artifacts (OpenAPI, Postman, schemas).
- Agent-friendly discovery without requiring call execution through APIs.io for catalog search (Explore keyless for many GETs — vendor docs).
- Undercuts “nobody indexes SEA” — **do not use that claim**.

### Product weaknesses & gaps
- Index + Kin Score ≠ decision-ready access / license / freshness evidence for a shortlist (hypothesis).
- Counts are self-reported catalog size, not quality audit.

### Business model & pricing
- Freemium API over the catalog; plan gates on ratings / insights (docs, read 2026-11-14). Exact dollar prices: **verify on site before quoting**.

### Threats vs KnowTheShape
- Closest **discovery-index** neighbour; can absorb “search Asia APIs” if profiles get decision-ready.
- Less threat on BYOK connection playbooks if they stay index-first.

---

## 4. ApyHub

### Competitor profile
- **Product:** Curated utility APIs for developers and agents ([apyhub.com](https://apyhub.com/), read 2026-11-14).
- **Founding / funding:** **no source found**.
- **Focus:** One subscription, one key; MCP that **searches and calls** ([MCP page](https://apyhub.com/mcp), [MCP blog](https://apyhub.com/blog/apyhub-mcp-server-native-api-discovery-and-execution-for-ai-agents), read 2026-11-14).
- **Customer claims:** “65,000+ developer workspaces” and “1,500+” endpoints appear on vendor pages — **vendor wording only; do not treat as audited**.

### Core product strengths
- Agent narrative + progressive search-then-call MCP story.
- Free Starter: 3,000 atoms/mo, MCP access; Pro from **$16/mo**; Pro+ **$42/mo** ([pricing](https://apyhub.com/pricing), read 2026-11-14).
- Hosted execution, certification marketing (GDPR / SOC 2 / ISO alignment — vendor claims).

### Product weaknesses & gaps
- **Executes calls and holds the platform key model** — opposite of KnowTheShape BYOK / No Proxy (D-008, D-010).
- Utility / kit catalog, not regional public-data publisher evaluation.
- Catalog counts inconsistent across pages historically — never cite as audited facts.

### Business model & pricing
- Atom-based usage pool across catalog; freemium → Pro / Pro+ (pricing page, read 2026-11-14).
- Provider publish path marketed on quickstart (vendor).

### Threats vs KnowTheShape
- Absorbs **S2 agent-builder** mindshare if “MCP that works” is enough.
- Clarifies our wedge: we must **not** copy execution; compete on **publisher-direct evaluation + BYOK handoff**.

---

## 5. APILayer

### Competitor profile
- **Product:** First-party hub of 40+ data APIs ([apilayer.com](https://apilayer.com/), read 2026-11-14).
- **Founding / funding:** **no source found**.
- **Focus:** One account, one key across their own portfolio (IP, email, flights, stocks, etc.).
- **Customer claims:** “2.2M+ Developers”, “30M+ API calls per month” on homepage — **vendor marketing, not audited**.

### Core product strengths
- Fast start; free tiers without card ([FAQ](https://apilayer.com/faqs/), read 2026-11-14).
- Unified identity across products; clear per-API paid ladders (e.g. IPStack Starter **$12.99/mo** on compare-plans, read 2026-11-14 — per-product, not hub-wide).

### Product weaknesses & gaps
- Not a third-party Asia publisher discovery surface.
- Does not solve “which Hong Kong / SEA official source fits my need”.

### Business model & pricing
- Per-API subscription plans under one account; enterprise custom ([enterprise](https://apilayer.com/enterprise/), read 2026-11-14).
- GTM: PLG product pages + enterprise sales.

### Threats vs KnowTheShape
- Wins commodity utility data jobs.
- Low threat on regional access-first discovery if we stay publisher-evaluation focused.

---

## Adjacent (not in primary five)

| Alternative | Why note it | Rule |
|---|---|---|
| Apify Store | Scraper / Actor marketplace | Stay licensed APIs + open data (D-006); not a scraper store |
| API.market | AI/data marketplace + MCP marketing (prior read 2026-11-07) | Same agent crowding as ApyHub; re-audit before decisions |
| AWS / Azure Marketplace | Enterprise procurement substitute | Owner assertion in context note — not S1 daily habit |
| GitHub public-apis | Community free list | Stale-link risk; weak access/license structure |

## Differentiation opportunities for KnowTheShape

Derived from **competitor weaknesses**, not wishes:

1. **Decision-ready profiles** (access, who applies, license uncertainty, coverage, freshness evidence with dates) — not catalog size (Rapid / APIs.io already win on scale claims).
2. **BYOK handoff to original publishers** — explicit anti-position vs Rapid billing middleman and ApyHub execute-for-you MCP.
3. **Asia / HK-first shortlists** that change selection (H02) — Postman/APILayer do not own this job.
4. **Thin connection guidance** without proxy — gap left by indexes that stop at links and hubs that stop at their own key.
5. **Progressive agent-readable fields later** (D-015) without racing ApyHub on “MCP that calls”.
6. **Never claim** “nobody indexes SEA” (APIs.io) or live/verified without evidence (D-011).

## Competitive positioning recommendation

| Item | Recommendation |
|---|---|
| Position | Access-first evaluation catalog for Asia-data builders: shortlist you can trust, then connect with **your** credentials |
| Emphasise | Access clarity · license flags · coverage · dated evidence · BYOK · no proxy |
| Target | S1 (R-004 recommendation) → S3; ask S2 only as secondary (H07) |
| Avoid | Competing on catalog count; MCP-execution parity; API resale |
| Monitor | Rapid habit; Postman Network; APIs.io decision-ready features; ApyHub agent GTM |
| 12–18 mo risks | Agent builders standardize on execute-MCP hubs; indexes add access/license fields; Experiment 1 still deferred → engineering ≠ demand proof |
| 12–18 mo opportunities | If H01/H02 hold when Experiment 1 runs: wedge is evaluation quality, not marketplace economics |

## Strategic synthesis

| Finding | Kind |
|---|---|
| Global hubs + indexes already exist; regional listing alone is not differentiation | Observed |
| Agent MCP-with-execution is crowded (ApyHub and peers) | Observed (vendor positioning) |
| Strongest testable wedge remains verification + access/license/coverage metadata that changes shortlists (H02) | Hypothesis |
| First risk is habit: Google + Postman + RapidAPI | Inference |
| Implementation progress is not proof of demand (D-024) | Confirmed process rule |

## Claims not used

- Market size / CAGR for “API marketplace”.
- Competitor funding, market share, G2 ratings unless re-sourced for a specific decision.
- Any claim that Asia APIs are “missing” from RapidAPI.
- Vendor customer counts as audited facts.
