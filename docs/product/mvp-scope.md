# MVP scope — KnowTheShape

**Updated:** 2026-11-07  
**Status:** Proposed scope for first useful product; **not** an approved production build.  
**Constraints:** D-006 discovery catalog; D-008 BYOK; D-009 progressive MCP; D-010 no resale/billing/payments; D-011 no unverified live/available claims.  
**Canonical proposal:** [product-proposal.md](./product-proposal.md)

## Product priorities (from charter)

1. Reliable API catalog and metadata  
2. Search, filtering, and API detail pages  
3. API documentation and schema ingestion  
4. Verification status and data freshness  
5. Natural-language discovery and comparison  
6. MCP discovery interface  
7. Provider onboarding and marketplace features  

## Proposed MVP milestone — “Verified Catalog v0”

**Goal:** A human can find and shortlist real Asia / SEA sources with trustworthy metadata — not sample cards.

### In scope

| # | Capability | Notes |
|---|---|---|
| 1 | 50–100 curated source records | Real providers only; no invented endpoints |
| 2 | Search + filters | Name, country/region, category, access model; NL query as best-effort over structured fields |
| 3 | Source detail page | Provider, official docs URL, access, price model, coverage, format, update cadence, license notes, rate-limit notes, last-checked, verification status |
| 4 | OpenAPI import (compatible REST) | Metadata extraction; mark uncertainty when incomplete |
| 5 | Manual verification before “verified” label | Document what was checked and when (D-011) |
| 6 | Contribution / claim flow | Manually reviewed; no auto-publish |
| 7 | BYOK handoff | Link to official signup/docs; user uses own credentials — no proxy |

### Explicitly out of scope (first MVP)

- API proxy, credential vault, or resale  
- Unified billing, payments, payouts  
- Live authenticated crawling / CAPTCHA bypass  
- Data warehouse / lake / sensor ingestion  
- Enterprise SSO, complex RBAC, SLAs  
- Guaranteeing liveness without a verification record  
- Full provider self-serve portal  
- MCP **required** in the first shipped milestone (add after catalog schema is stable — see below)

### MCP (after catalog stability)

Small progressive surface only, e.g.:

- `search_data_sources`  
- `get_source_profile`  
- `get_access_requirements`  
- `get_schema` (only after selection)

Aligns with D-009 and MCP client progressive-discovery guidance. Not a substitute for a useful web catalog.

## What the current prototype covers

Functional **concept** only (`prototype/index.html`):

- 6 sample listings (illustrative names/endpoints)  
- Search, filter, sort, detail drawer, submit modal  
- Demo metrics clearly labelled illustrative  

Does **not** satisfy Verified Catalog v0.

## Acceptance criteria for Verified Catalog v0

Measurable product criteria (owner can tighten after Experiment 1):

1. **Catalog truth:** Every listed source has a real official documentation URL and is marked sample/unverified until a dated check exists. Zero invented providers.  
2. **Verification integrity:** A source labelled verified includes last-checked date and check scope (docs / schema / endpoint as applicable).  
3. **Task success (lab):** In Experiment 1, ≥6/10 participants produce a plausible shortlist in &lt;5 minutes; ≥5/10 use access/coverage/freshness to decide; ≥4/10 ask for a second search ([validation-plan.md](./validation-plan.md)).  
4. **BYOK only:** No path stores third-party API keys or proxies upstream calls.  
5. **Claims hygiene:** UI copy never says live/available/verified without meeting D-011.  
6. **Scope hygiene:** No payments, resale, or enterprise SSO modules shipped.

## Architecture recommendations (non-binding)

Recorded for later planning — **do not implement until proposal + milestone approved**:

- Static or simple read-optimized catalog store for metadata  
- Manual ops checklist for verification  
- Separate auth only when contribution volume requires it  
- MCP as a thin read API over the same catalog schema  

No production backend work in this discovery pass.
