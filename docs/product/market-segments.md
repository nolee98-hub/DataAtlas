# Market segments — DataAtlas

**Updated:** 2026-11-07  
**Skill:** market-segments  
**Inputs:** D-002, D-004, D-007; [target-users.md](./target-users.md); [pain-points-docs-auth-2026-11-07.md](../research/pain-points-docs-auth-2026-11-07.md); competitor notes  
**Status:** Segmentation for Experiment 1 planning. **Not** validated customer findings. No TAM / share figures — **no source found**.

## Market explored

Job market: people who need to **find and evaluate** an external API or dataset before integrating, initially for Asia / Southeast Asia use cases (D-004), across industries (D-002).

Segmentation used here is **needs-based** (job + pain), not company-size alone. Confirmed buyer-side types remain developers, AI agent builders, and small SaaS teams (D-007). Providers are supply-side. Enterprise is deferred.

## Segment overview

| # | Segment | Distinct job | Experiment priority |
|---|---|---|---|
| S1 | Asia-data independent builders | Shortlist a regional source before writing a connector | First (aligns with R-004) |
| S2 | AI agent / MCP builders | Discover tools without loading every schema; manage multi-API access clarity | Parallel interviews |
| S3 | Small SaaS integration teams | Choose and keep multiple external APIs maintainable | Wave 2 |
| S4 | API / data providers | Get discovered by builders without building full GTM | Supply test (Exp. 2) |
| S5 | Enterprise / research buyers | Provenance, license, procurement-safe sources | Defer |

---

## S1 — Asia-data independent builders

**Overview.** Solo developers and very small product teams shipping an app that needs Asia / SEA data (transit, public stats, commerce signals, local business registries, weather, etc.).

**Size / growth.** No source found for segment size. Do not invent percentages.

**Demographics / firmographics (hypothesis).** Independent or 1–5 person teams; often Singapore, Malaysia, Indonesia, Thailand, Vietnam, Philippines, Japan, or diaspora builders targeting those markets.

**Job to be done.** “Find a usable data source for this feature before I burn a week on the wrong docs.” Frequency: whenever a new feature needs external data. Stakes: delayed launch or abandoned feature.

**Pain points.** Fragmented Google / GitHub / portal search; unclear auth and registration; weak coverage signals; late discovery that the source is stale or unsuitable. Docs/auth friction from the research note is especially relevant here ([pain-points note](../research/pain-points-docs-auth-2026-11-07.md)).

**Desired gains.** Fast shortlist; clear Access (auth type, approval, keys); coverage and freshness; official docs link; BYOK path.

**Product fit.** High for discovery catalog + Access/coverage fields. Matches MVP scope. Adoption barrier: habit of Google/Postman; sample prototype may not feel “real.”

**Alternatives.** Google, GitHub Awesome lists, official portals, RapidAPI, Postman, asking an LLM, scraping, doing nothing.

---

## S2 — AI agent / MCP builders

**Overview.** People wiring agents that must pick and call external capabilities, or that need progressive tool discovery.

**Size / growth.** No source found.

**Demographics / firmographics (hypothesis).** Indie AI builders, small agent startups, or platform engineers experimenting with MCP.

**Job to be done.** “Let the agent find a relevant API/schema without stuffing every tool definition into context.” Stakes: token cost, wrong tool selection, credential sprawl.

**Pain points.** Tool explosion; multi-key auth pain (research note); registries that list tools without Access/license/coverage comparison; temptation of single-key marketplaces that conflict with BYOK (e.g. ApyHub execute model).

**Desired gains.** Machine-readable profiles (D-015); search-then-schema (D-009); clear auth metadata for the agent or human; no requirement to store keys in DataAtlas.

**Product fit.** High for progressive MCP **after** catalog schema is stable. Not first ship milestone (D-014). Adoption barrier: existing MCP registries and vendor MCP servers.

**Alternatives.** MCP registries, ApyHub-style MCP, custom tool definitions, Postman collections, hand-written wrappers.

---

## S3 — Small SaaS integration teams

**Overview.** Small product/engineering teams that integrate several third-party data APIs into a commercial SaaS.

**Size / growth.** No source found.

**Demographics / firmographics (hypothesis).** ~5–50 people; one or two engineers own integrations; Asia expansion or Asia-sourced data as a product need.

**Job to be done.** “Pick an API we can live with for a year: access, cost, license, and ops load.” Frequency: new integration or vendor swap. Stakes: support cost and SLA risk.

**Pain points.** Re-evaluating auth and docs across vendors; license ambiguity; no shared comparison sheet; iPaaS may be overkill.

**Desired gains.** Comparable Access/price/license/freshness; verification evidence; contribution of corrections.

**Product fit.** Medium for catalog MVP; may later need SLAs DataAtlas will not offer in v0. Adoption barrier: want managed runtime or unified billing (out of scope, D-010).

**Alternatives.** Direct vendor sales, RapidAPI subscriptions, iPaaS, internal wiki of APIs.

---

## S4 — API / data providers (supply)

**Overview.** Public agencies, niche API companies, and regional data firms that want developers to find them.

**Size / growth.** No source found.

**Job to be done.** “Get accurate listing and docs in front of builders without standing up a marketplace.”

**Pain points.** SEO alone is weak; marketplaces take cut or force proxy; listing metadata drifts.

**Desired gains.** Free claim/correct flow; attribution; verified profile; no forced resale.

**Product fit.** Supply for Experiment 2 (H05). Not the Experiment 1 interviewee unless dual-role.

**Alternatives.** Own docs site, RapidAPI publish, Apify/other stores, partnerships.

---

## S5 — Enterprise / research buyers

**Overview.** Procurement-led or research teams needing provenance and commercial-use clarity.

**Size / growth.** No source found.

**Job to be done.** “Approve a source that will pass legal and compliance review.”

**Pain points.** Licensing opacity; weak provenance; enterprise SSO/SLA expectations.

**Product fit.** Poor for MVP. Defer (matches earlier beachhead table).

**Alternatives.** Consultants, data brokers, internal catalogs, AWS/Azure marketplaces.

---

## Opportunity assessment (qualitative only)

| Segment | Distinctness | Access for Experiment 1 | Fit with current MVP | Competitive intensity | Recommendation |
|---|---|---|---|---|---|
| S1 | Clear regional + evaluation job | High | High | High (Google/hubs) | **Explore first** (R-004) |
| S2 | Agent/tool discovery job | Medium–high | Medium now / high later | Rising (MCP vendors) | Parallel questions (H07) |
| S3 | Maintenance + multi-API job | Medium | Medium | High | Wave 2 |
| S4 | Supply job | Medium | Needed for catalog | Medium | Exp. 2 |
| S5 | Compliance job | Low | Low | High | Defer |

## What Experiment 1 should learn per segment

- **S1:** Is evaluation friction (docs/auth/access) real and frequent? (H01, H02)  
- **S2:** Do they already use agents to find APIs? Would Access fields help? (H07)  
- **S3:** Only if recruited; do not force into the first 8–10 if S1/S2 fill the slate.

## Gaps requiring research

- Absolute or relative segment sizes — no source found.  
- Willingness to pay — out of MVP monetisation scope; still unknown.  
- Country/category concentration inside S1 — untested.  
- Whether docs/auth pain actually drives abandonment in Asia/SEA — untested (use kit follow-ups).
