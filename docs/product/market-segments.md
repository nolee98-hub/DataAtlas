# Market segments — KnowTheShape

**Updated:** 2026-11-12  
**Skill:** market-segments  
**Inputs:** D-002, D-004, D-007, D-022, D-023; [target-users.md](./target-users.md); [hk-gba-market-evidence.md](../research/desk-research/hk-gba-market-evidence.md)  
**Status:** Needs-based segments for later Experiment 1 and product focus. **Not** validated. No TAM. S1–S5 IDs are unchanged. S6 and S7 are evidence segments, not a new beachhead. **Experiment 1 (D-024):** deferred; when resumed, recruit S1 in Hong Kong first (D-022); S2 as overflow; S6/S7 excluded.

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
| S6 | Live-feed operators | Keep a known transport, weather, or map feed running | Do not recruit for Experiment 1 |
| S7 | Civic one-off downloaders | Fetch a public number for personal or nonprofit use | Do not recruit for Experiment 1 |

---

## S1 — Asia-data independent builders

**Overview.** Solo developers and very small product teams shipping an app that needs Asia / SEA data (transit, public stats, commerce signals, local business registries, weather, etc.).

**Size / growth.** No source found for segment size. Do not invent percentages.

**Demographics / firmographics (hypothesis).** Independent or 1–5 person teams. **First interview pool (D-022):** Hong Kong builders (or builders targeting Hong Kong data). Later Asia/SEA pools may include Singapore, Malaysia, Indonesia, Thailand, Vietnam, Philippines, Japan, or diaspora builders targeting those markets — not the initial Experiment 1 focus.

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

**Desired gains.** Machine-readable profiles (D-015); search-then-schema (D-009); clear auth metadata for the agent or human; no requirement to store keys in KnowTheShape.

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

**Product fit.** Medium for catalog MVP; may later need SLAs KnowTheShape will not offer in v0. Adoption barrier: want managed runtime or unified billing (out of scope, D-010).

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

## S6 — Live-feed operators

**Overview.** Apps and services that already call a known Hong Kong real-time feed: bus arrival, road speed, weather, or base maps. The 2025 official usage file puts 76.8% of positive download counts on four transport operators. Observatory and Lands Department are the next large rows. Census is under 0.01% of that sum.

**Size / growth.** 97.0 billion positive download counts in 2025 is a call volume, not a headcount. Government slides show that volume rising for several years. That rise is feed traffic. It is not segment growth for a discovery product.

**Demographics / firmographics (hypothesis).** Mobile-app and map teams. The decision maker is the engineer who owns the feed, not a person searching a catalogue.

**Job to be done.** “Keep this feed current and parsable.” Frequency: continuous. Stakes: a broken arrival time or a map tile, not a failed search.

**Pain points.** Format changes, rate limits, and silent feed breakage. Discovery is not the job. They already know the publisher.

**Desired gains.** A stable schema and a status page. A second catalogue does not finish the job.

**Product fit.** Weak for the current discovery catalog. Strong apparent market size is a trap. Adoption barrier: the department endpoint is the product they already use.

**Alternatives.** Transport Department, bus operators, Observatory, and Lands Department endpoints directly. Existing app backends.

---

## S7 — Civic one-off downloaders

**Overview.** Residents and some IT-trained people who look up a public figure for personal interest, study, or a nonprofit. This is the population in the 2021 ISOC / HKPORI survey.

**Size / growth.** In that survey, about one in five of the weighted public subsample had downloaded open data in the past year. About half had never heard the term. The IT subsample (667, not representative) reported 32% use. Fieldwork is 2021. Do not treat these rates as a 2026 market size.

**Job to be done.** “Get the number I need.” Frequency: occasional. Stakes: low. About 70% of public users said they got most of what they needed.

**Pain points.** The search feels worse than the data. The one-stop portal was their least-used channel. Timeliness and granularity lag what they wanted. Housing and land were wanted more than they were used.

**Desired gains.** A page that is easy to find from a search engine, free, and recent enough.

**Product fit.** Weak. KnowTheShape is aimed at builders (D-007). This segment does not show a willingness to adopt a developer catalog, and the survey did not ask about payment.

**Alternatives.** Department sites, utility sites, Google, and the existing DATA.GOV.HK portal.

---

## Opportunity assessment (qualitative only)

| Segment | Distinctness | Access for Experiment 1 | Fit with current MVP | Competitive intensity | Recommendation |
|---|---|---|---|---|---|
| S1 | Clear regional + evaluation job | High | High | High (Google/hubs) | **Explore first** (R-004) |
| S2 | Agent/tool discovery job | Medium–high | Medium now / high later | Rising (MCP vendors) | Parallel questions (H07) |
| S3 | Maintenance + multi-API job | Medium | Medium | High | Wave 2 |
| S4 | Supply job | Medium | Needed for catalog | Medium | Exp. 2 |
| S5 | Compliance job | Low | Low | High | Defer |
| S6 | Feed-operations job, not discovery | High traffic, wrong job | Low | The publisher already won | Do not explore first |
| S7 | One-off lookup | Visible in a 2021 survey | Low | Department sites and Google | Do not explore first |

## What Experiment 1 should learn per segment

- **S1:** Is evaluation friction real and frequent for a Hong Kong or Asia source the person does not already call? (H01, H02). Geography for the first conversations is Hong Kong (D-022). That does not shrink the product to Hong Kong.
- **S2:** One question only, inside the same sessions: do they already use an agent to find sources? (H07). Do not make MCP the product.
- **S3:** Only if a small-team integrator appears. Do not fill the 10 slots with them by force.
- **S6 and S7:** Not the recruitment list. Their volume and survey rates are supply-and-use facts, not demand for KnowTheShape.

## Gaps requiring research

- Headcount for S1, S2, and S3. No source found. Do not convert download billions into users.
- Willingness to pay. Still unknown, and outside the Experiment 1 gate (D-003, D-010, D-023).
- Whether S1’s search pain in Hong Kong is still the 2021 pattern. The survey is five years old and was not a builder task.
- Completed task sessions remain **0/10**.
