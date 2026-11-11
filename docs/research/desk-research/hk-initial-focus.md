# Hong Kong — initial exploration market

**Filed:** 2026-11-11  
**Decision:** D-022. Hong Kong is the **first exploration and experiment market**.  
**Not:** a decision that KnowTheShape only serves Hong Kong. Long-term vision stays Asia (D-004, D-020, D-021).  
**Not:** demand validation, a catalog build, or Phase 1 approval (D-014). Experiment 1 remains **0** sessions. Bars unchanged. WS2–WS4 stay on hold.

The later read-only study is in [../hong-kong/README.md](../hong-kong/README.md). The next-stage frame is [../next-stage-research-framework.md](../next-stage-research-framework.md) (D-023). It does not change D-014, D-020, or D-021.

## What was checked on 2026-11-11

| Claim in the owner note | Check | Grade | Use |
|---|---|---|---|
| DATA.GOV.HK shows 5,800 datasets, 2,600 with API, 120 providers | Homepage text fetch did **not** show these figures. CKAN `package_search?rows=0` returned **count 3,885**. CKAN `organization_list` returned **129** names. Later DPO slides state **5,500+** datasets and **2,400+** APIs (January 2025) and **5,700+** datasets (December 2025). Those slide units are not the same thing as a CKAN package. See [hk-gba-market-evidence.md](./hk-gba-market-evidence.md) | Owner figures **not confirmed** as 5,800 / 2,600 / 120. Slide totals and the CKAN count both stand | Supply exists. Counts are not H01 proof |
| CKAN API can search dataset metadata | [CKAN API Development Guide](https://data.gov.hk/en/help/ckan-api-development-guide) already in OFF-HK | A | Supply / access |
| C&SD lists 639 web tables via API | [censtatd.gov.hk/en/API.html](https://www.censtatd.gov.hk/en/API.html) is a real API list of web tables. This pass did **not** find a stated total of 639 | Page = A for “API list exists”. **639 not confirmed** | Do not cite 639 as fact yet |
| CSDI: over 1,100 spatial datasets as of mid-2026, 70+ organisations | [CSDI information](https://www.csdi.gov.hk/about-us/csdi-information.html) states that | A | Supply. Same page already describes a **District-based Spatial Information Dashboard** |
| HK Data Atlas is a Hong Kong dataset catalog with API filter and update frequency | [hkdataatlas.com](https://hkdataatlas.com/) snapshot 2026-11-07: **3,885** dataset records. Filter `api=true`: **1,821** “Publisher-declared API: Has API” | C (third-party index; counts not re-audited row by row) | Competitor / naming collision. Not demand |

## Name collision

**HK Data Atlas** (`hkdataatlas.com`) already uses “Data Atlas” for a Hong Kong dataset catalog. That collision is why the previous working name DataAtlas was retired on 2026-11-11. The working name is now KnowTheShape (D-005). This note does not clear the new name.

## What the supply check does and does not say

Hong Kong already has official catalogs and at least one third-party catalog. A new Hong Kong dataset website is a weak first product. The open research question is whether scattered sources can be **combined into a reusable application**, and whether anyone needs that (H01 still unproven; R-009 not accepted).

## Candidate domains (not validated demand)

1. Transport and mobility  
2. Property and district statistics  
3. Weather, environment, and city facilities  
4. **Cross-domain district picture** — population + housing + transport together  

## First research task (not a build)

**Recommended concept: cross-domain “district convenience”**, not a single-topic catalog and not a new DATA.GOV.HK.

Question to study, not to ship:

> Can a person compare how convenient different Hong Kong districts are to live in, using official population, housing, and transport sources — and is there already a maintained connector or app that does this?

Research steps only:

1. Name the official datasets for population, housing, and transport that would be needed.  
2. Record format, update frequency, access, and **data licence** separately from any code licence.  
3. Search for an existing connector, notebook, or app that already joins them (R-009 texture).  
4. Note where names, boundaries, or formats do not match.  
5. Stop before building a dashboard, catalog, or connector.

CSDI’s own district dashboard is counter-evidence that “no combined view exists.” The research must say what that dashboard does **not** cover before claiming a gap.

A finished demo would be two artifacts later, after evidence and a separate build approval: one usable view, and reusable connectors. This file does not create either.
