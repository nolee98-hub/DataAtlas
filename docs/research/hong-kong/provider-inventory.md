# Provider inventory

**Date:** 2026-11-11.  
**Rule:** a row is “called” only when this study sent a read-only request. “Named” means the brief or an official page pointed at the provider and this study did not call it.

HK Data Atlas is not a provider in this inventory.

## Called

| Provider | What was confirmed | Access seen | Limit |
|---|---|---|---|
| DATA.GOV.HK | CKAN `package_search`, `group_list`, `organization_list`, `package_show` | Public metadata API, no key on these calls | Metadata only. Licence fields empty on sampled packages |
| Census and Statistics Department | Table `170-05015` JSON | `get.php` with `full_series=1` | A call without `full_series` returned a validation error. An earlier call without a browser `Accept` header returned an empty HTML response |
| Transport Department, via DATA.GOV.HK resources | Detector CSV and segment-speed XML | Public file URLs | Speed feed is a road network, not a district statistic. Full XML schema not read |
| Rating and Valuation Department | Property-market package (187 resources) and one historical CSV | Public CSV on `www.rvd.gov.hk` | Sample is 1982–1998 rents by class and broad region. District tables were listed, not downloaded |
| Hong Kong Observatory | Current weather RSS | Public RSS | Territory report, not a district series |
| CSDI portal | Geospatial-services documentation, plus one example WFS GetFeature | WFS GeoJSON, EPSG:4326, count 1 | Place name, not a district boundary. CSW not called |

## Named, not called

These remain discovery leads. None is a verified KnowTheShape source yet.

| Provider | Why it is on the list | Expected access | This pass |
|---|---|---|---|
| Lands Department | District boundaries and address/place data. The tested WFS example is a Lands Department place-name layer | WFS / map services via CSDI | Boundary download not tested |
| Planning Department | Planning and land-use layers | Often CSDI | Not called |
| Housing Department / Housing Authority | Public housing stock | Catalogue or files, unknown | Not called |
| Buildings Department | Building records | Unknown | Not called |
| MTR Corporation | Stations, lines, coordinates | Unknown. May not be a government open-data licence | Not called |
| Environmental Protection Department | Air, water, noise, waste | DATA.GOV.HK has environment and climate groups (170 and 58). A specific EPD feed was not opened | Not called |
| Hong Kong Monetary Authority | Banking and markets | Separate from the CKAN groups | Not called |
| Food and Environmental Hygiene Department | Food and public hygiene | Food group has 28 packages | Not called |
| Leisure and Cultural Services Department | Venues, libraries, sports | Recreation group has 181 packages | Not called |
| Water Supplies Department | A CKAN search surfaced an indoor-air-quality CSV on `wsd.gov.hk` | File URL seen in metadata only | File not downloaded |
| Electrical and Mechanical Services Department | Energy and installations | Unknown | Not called |
| Marine Department | Harbour and vessel data | Unknown | Not called |
| Government Property Agency | Domestic properties for leasing, with a CSDI dataset id and a GeoJSON URL | URL recorded from CKAN | File not downloaded |
| Development Bureau | Works and development statistics | Development group has 243 packages | Not called |

## Finding

The practical discovery path is the official catalogue first, then the publisher URL printed on the resource. Department sites still matter because the catalogue record often points at them, and because some spatial services are documented on CSDI rather than as a simple file.

## Unresolved

Whether every named department publishes a stable API, a file dump, a map service, or only HTML tables. That has to be checked per provider. This inventory does not guess.
