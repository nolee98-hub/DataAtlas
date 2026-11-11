# Target users — KnowTheShape

**Updated:** 2026-11-11  
**Confirmed user set:** D-007 — developers, AI agent builders, and small SaaS teams.  
**Confirmed market:** D-004 — Asia / Southeast Asia first.  
**Full segment write-up:** [market-segments.md](./market-segments.md)  
**Canonical proposal:** [product-proposal.md](./product-proposal.md)

## Confirmed vs recommended

| Item | Status |
|---|---|
| Long-term: cross-industry / many customer types | Confirmed (D-002) |
| Initial users: developers, AI agent builders, small SaaS teams | Confirmed (D-007) |
| First **acquisition** focus: independent developers + small AI teams needing Asia/SEA data | Recommendation (R-004) — not yet an owner decision |

## Segments (needs-based)

| ID | Segment | Job to be done | Fit for first test | Key uncertainty |
|---|---|---|---|---|
| S1 | Asia-data independent builders | Shortlist a regional source before integrating | High (R-004) | Is pain frequent? (H01) |
| S2 | AI agent / MCP builders | Discover tools without loading every schema | Parallel | H06 / H07 |
| S3 | Small SaaS integration teams | Choose and maintain multiple APIs | Wave 2 | Catalog enough without SLAs? |
| S4 | API / data providers | Get discovered accurately | Supply (Exp. 2) | Will they maintain listings? (H05) |
| S5 | Enterprise / research | Provenance and license for procurement | Defer | MVP too thin |
| S6 | Live-feed operators | Keep a known transport, weather, or map feed running | Do not recruit | 2025 download volume is this job, not discovery |
| S7 | Civic one-off downloaders | Fetch a public number for personal use | Do not recruit | 2021 survey population. Weak fit for D-007 |

**Market size per segment:** no source found — do not invent.

## Beachhead recommendation (R-004)

**Recommended first experiment cohort:** S1, with S2 as parallel interviews when available.

**Why (agent inference, not validated):**

- Matches discovery catalog + BYOK.  
- Self-serve; search-to-shortlist is observable.  
- Docs/auth evaluation pain is a testable Access signal ([pain-points note](../research/pain-points-docs-auth-2026-11-07.md)).  
- Opens a path to S2/S3 without forcing enterprise first.

**Beachhead scores (hypothesis only, 1–5 — not interview data):**

| Segment | Pain | Access to users | Early adoption | Referral | Judgement |
|---|---:|---:|---:|---:|---|
| S1 Asia-data builders | 4 | 5 | 4 | 5 | Recommended first test |
| S2 Agent / MCP builders | 4 | 4 | 4 | 5 | Parallel interviews |
| S3 Small SaaS teams | 4 | 3 | 3 | 3 | Second wave |
| S4 Providers | 3 | 3 | 3 | 4 | Supply cohort |
| S5 Enterprise / research | 3 | 2 | 2 | 2 | Defer |

Re-score after ≥10 buyer interviews and ≥5 provider conversations.

## Value proposition (6-part JTBD)

**Who:** S1 builders (experiment cohort under R-004); product users include full D-007.

**Why:** They need a source that fits requirement, region, and budget without wasting cycles on fragmented docs or late access/quality surprises.

**What before:** Google, GitHub lists, vendor docs, government portals, communities, manual comparison, then write a connector — and repeat when sources change.

**How:** Search a curated catalog; compare coverage, auth/Access, price, license, and verification evidence; inspect schema; connect with their own credentials (BYOK).

**What after:** Confident shortlist before coding; later, agents can search first and load schemas only after selection (D-009, D-015).

**Alternatives:** Search engines, portals, Postman, RapidAPI, API.market, ApyHub, paid data vendors, scrape, do nothing.

**One-liner:** Find the right API for the data you need — with access, coverage, and trust signals clear before you integrate.

## What we have not learned yet

- Whether S1 actually abandons or delays features because of discovery/evaluation friction (H01).  
- Whether Access / docs fields change shortlists in practice (H02).  
- Whether they return to a free catalog (H04).  
- Whether agent builders will connect an MCP discovery server (H06) or already use agents to find APIs (H07).  
- Exact country/category concentration inside S1.
