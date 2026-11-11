# Hong Kong Open Data ecosystem

**Track:** A — broad discovery.  
**Date:** 2026-11-11.  
**Status:** research finding. Not a decision.

KnowTheShape, in this study, means a domain-agnostic way to discover and connect public data. Hong Kong is the first place that idea was tested. DistrictLens HK is a later demonstration and is not the catalogue.

## Verified facts

On 2026-11-11, read-only calls to the official DATA.GOV.HK CKAN API returned:

- `package_search?rows=0`: **3,885** packages (S-DR-62).
- `organization_list`: **129** organization names (S-DR-63).
- `group_list?all_fields=true`: **20** groups (S-DR-67).

Recorded `package_count` values:

| Group (official display name) | Packages |
|---|---:|
| Finance | 621 |
| Commerce and Industry | 437 |
| Miscellaneous | 296 |
| Population | 286 |
| Development, Geography and Land Information | 243 |
| Law and Security | 223 |
| Employment and Labour | 215 |
| Transportation | 198 |
| Community and Social Welfare | 190 |
| Technology and Broadcasting | 188 |
| Recreation, Sports and Culture | 181 |
| Environment | 170 |
| Education | 143 |
| Health | 133 |
| City Management and Utilities | 130 |
| Housing | 59 |
| Climate and Weather | 58 |
| Election and Legislature | 50 |
| Tourism | 36 |
| Food | 28 |

Those counts add to **3,885**, the same figure as `package_search` that day. On this snapshot the groups partition the catalogue. That is a property of this snapshot, not a promise that the next update will match.

The same day, these original endpoints returned data. Details are in the [dataset inventory](./dataset-source-inventory.md).

- Census and Statistics Department table `170-05015` (population by District Council district).
- Transport Department detector-location CSV and a road-segment speed XML.
- Rating and Valuation Department historical rent CSV for 1982–1998.
- Hong Kong Observatory current-weather RSS.
- One Common Spatial Data Infrastructure (CSDI) place-name feature, from the example in the official geospatial-services page.

## Findings

There is no single API that returns all Hong Kong public data.

Three different official entry points were confirmed as far as this pass went:

1. **DATA.GOV.HK CKAN** — dataset metadata, publisher, resource URL, and format. A successful metadata call does not mean the resource file is current or licensed for reuse. On the packages inspected, `license_id` and `license_title` were empty.
2. **Department endpoints named inside those resources** — for example `www.censtatd.gov.hk`, `www.rvd.gov.hk`, `static.data.gov.hk`, `resource.data.one.gov.hk`, and `rss.weather.gov.hk`.
3. **CSDI** — the public geospatial-services page documents WMS, WFS, ArcGIS REST, and a CSW catalogue endpoint. One documented WFS example returned a GeoJSON point in EPSG:4326. The CSW catalogue itself was not queried.

Coverage is already broad. Finance is the largest group. Housing is small (59). Transport is 198 packages, not the catalogue. A platform limited to transport, population, or property would ignore most of what the official catalogue already lists.

The CSDI public information page, already recorded in S-DR-65, says that as of mid-2026 there are over 1,100 spatial datasets from over 70 organisations, and it already describes a district-based spatial dashboard. That is supply. It is also a reason not to treat “a Hong Kong data website” as the product.

## Assumptions

- A package in CKAN is one catalogue record, not one usable table. The property-market package alone has 187 resources.
- Group names are the portal’s categories. They are a discovery aid, not a KnowTheShape taxonomy that has been accepted.
- “Open” in a portal name is not a licence. Unclear reuse stays unresolved.

## Hypotheses

- Progressive coverage can start from CKAN `package_search` and `organization_list`, then follow each resource URL back to the publisher.
- Spatial layers that are not well described in CKAN may still be discoverable through CSDI CSW. That was not tested.
- A useful catalogue is a registry of sources and access methods, not a copy of every file.

## Recommendations

Keep discovery independent of any third-party directory. Use DATA.GOV.HK as a metadata entry, then verify the publisher URL before treating a dataset as accessible.

Do not download the 3,885 packages. The acquisition note explains why a mirror is the wrong default.

## Unresolved

- Which of the 3,885 resource URLs still resolve, and which formats are actually machine-readable.
- The licence that applies to each publisher. CKAN did not carry it on the sampled packages.
- Whether C&SD’s public API page totals 639 tables. That figure remains unconfirmed (S-DR-64).
- Owner figures of 5,800 datasets, 2,600 with an API, and 120 providers. They were not on the pages fetched. Do not quote them.
- Catalogues and feeds from departments that do not list everything on DATA.GOV.HK. MTR, the Lands Department boundary service, and several other bodies were not called in this pass. See the provider inventory.
