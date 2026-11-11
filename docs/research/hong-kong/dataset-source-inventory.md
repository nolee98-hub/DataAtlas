# Dataset and source inventory

**Verified:** 2026-11-11, read-only.  
**Statuses used:** DISCOVERED, DOCUMENTED, ACCESS_TESTED, SAMPLE_RETRIEVED, STRUCTURE_VERIFIED, LICENCE_REVIEWED, INTEGRATION_CANDIDATE.

A higher status is recorded only when that step happened. Empty licence fields are **unresolved**, not open. No row is an integration candidate.

## Catalogue entry point

| Field | Value |
|---|---|
| Name | DATA.GOV.HK CKAN catalogue |
| Publisher | DATA.GOV.HK official catalogue. The responsible bureau was not re-read on this pass |
| Domain | Cross-domain metadata |
| Official URL | https://data.gov.hk/ |
| Documentation | https://data.gov.hk/en/help/ckan-api-development-guide |
| Endpoint tested | `package_search`, `group_list`, `organization_list`, `package_show` |
| Format | CKAN JSON |
| Authentication | None on these calls |
| Licence | Not a data licence. Portal terms were not reviewed as a reuse licence for department files |
| Update | Live catalogue. Counts below are a one-day snapshot |
| Status | ACCESS_TESTED |
| Limitation | Resource metadata can list a URL that is historical, an HTML page, or a map portal rather than a current table |

## Population

| Field | Value |
|---|---|
| Name | Population Census — Population by District Council district |
| Publisher | Census and Statistics Department |
| Domain | Population |
| Catalogue id | `hk-censtatd-tablechart-170-05015` |
| Table id | `170-05015` |
| Documentation | API help URL returned inside the JSON header |
| Endpoint | `https://www.censtatd.gov.hk/api/get.php?id=170-05015&lang=en&full_series=1` |
| Format | JSON |
| Authentication | None on the successful call |
| Licence | Unresolved. CKAN `license_id` was null |
| Update | Annual periods in the sample (`freq` = `Y`) |
| Geography | District Council district, plus a Total row |
| Sample | Header status Success, 176 records. First data rows included Total for 2006 and Central and Western (`DC` = `A`) |
| Fields seen | `DC`, `DCDesc`, `freq`, `period`, `sv`, `svDesc`, `figure`, `sd_value` |
| Contact published in the payload | Demographic Statistics Section (2); enquiry phone 3863 2645; census@censtatd.gov.hk |
| Status | STRUCTURE_VERIFIED. Not LICENCE_REVIEWED |
| Limitation | The table note says Wan Chai and Eastern boundaries used since 2016 differ from earlier years, so those two districts are not strictly comparable across that break. This pass did not list every district code |

**Failed attempt, same table:** `get.php` without `full_series` returned JSON status Fail, “Validation error”. An earlier request that did not send a browser-like `Accept` header came back `200` with `text/html` and an empty body. The endpoint is sensitive to parameters and headers. A 200 is not a sample.

## Transport

| Field | Value |
|---|---|
| Name | Traffic Data of Strategic / Major Roads — detector locations |
| Publisher | Transport Department |
| Catalogue id | `hk-td-sm_4-traffic-data-strategic-major-roads` |
| Resource URL | `https://static.data.gov.hk/td/traffic-data-strategic-major-roads/info/traffic_speed_volume_occ_info.csv` |
| Format | CSV |
| Authentication | None |
| Licence | Unresolved |
| Geography | Point locations. Header includes `District`, road name, easting/northing, latitude/longitude, direction |
| Sample | HTTP 200, CSV header and one Southern district detector row |
| Status | STRUCTURE_VERIFIED for the header only |
| Limitation | A district label on a sensor is not a district accessibility score |

| Field | Value |
|---|---|
| Name | Traffic speeds of road network segments |
| Publisher | Transport Department |
| Resource URL | `https://resource.data.one.gov.hk/td/traffic-detectors/irnAvgSpeed-all.xml` |
| Format | XML |
| Authentication | None |
| Licence | Unresolved |
| Sample | HTTP 200. Root element `segment_speed_list`. Schema location points at `static.data.gov.hk`. Body after the first 500 bytes was not read |
| Status | SAMPLE_RETRIEVED. Not STRUCTURE_VERIFIED |
| Limitation | Real-time or frequently refreshed road segments. Not a census geography. Update time inside the file was not recorded |

The older package `hk-td-sm_1-traffic-speed-map` only exposed a notification CSV and pointed readers at the strategic-roads dataset. It is not the speed feed.

## Residential property

| Field | Value |
|---|---|
| Name | Property Market Statistics |
| Publisher | Rating and Valuation Department |
| Catalogue id | `hk-rvd-tsinfo_rvd-property-market-statistics` |
| Page | https://data.gov.hk/en-data/dataset/hk-rvd-tsinfo_rvd-property-market-statistics |
| Formats on the package | 119 CSV, 46 XLS, 22 API, 187 resources |
| Licence | Unresolved. CKAN licence fields null |
| Update note on the dataset page | Monthly, except completions, forecast, stock, vacancy, and take-up, which are annual |
| Status of the package | DOCUMENTED |
| Status of district price indices | Not tested. Do not assume a price index exists for every district |

| Field | Value |
|---|---|
| Name | Private domestic average rents by class, quarterly, 1982–1998 |
| Resource URL | `http://www.rvd.gov.hk/datagovhk/1.1Q(82-98).csv` |
| Format | CSV |
| Sample | HTTP 200. Header is rents by class for Hong Kong, Kowloon, and further region columns |
| Status | SAMPLE_RETRIEVED |
| Limitation | Historical. Geography is class by broad region, not District Council district. Useless as a current district price series |

Some API resources on the same package are CSDI dataset pages for price indices of selected popular developments (annual, monthly, quarterly from 1992). Those pages were not opened. “Selected developments” is not an 18-district series.

## Weather (coverage sample, not a DistrictLens domain)

| Field | Value |
|---|---|
| Name | Current weather report |
| Publisher | Hong Kong Observatory |
| Catalogue id | `hk-hko-rss-current-weather-report` |
| Resource URL | `https://rss.weather.gov.hk/rss/CurrentWeather.xml` |
| Format | RSS / XML |
| Sample | HTTP 200, RSS channel titled as a current weather report |
| Status | SAMPLE_RETRIEVED. Schema of observations not read |
| Limitation | Not a district demographic or property series |

## Spatial (one documented example)

| Field | Value |
|---|---|
| Name | Geographic place names (Lands Department layer used in the CSDI documentation example) |
| Documentation | https://portal.csdi.gov.hk/csdi-webpage/doc/GeoSpatialServices |
| Endpoint | The page’s WFS GetFeature example for `GEO_PLACE_NAME`, `outputFormat=GeoJSON`, `srsName=EPSG:4326`, `count=1` |
| Sample | HTTP 200, one GeoJSON point, coordinates near 114.09 E, 22.50 N, CRS EPSG:4326 |
| Status | SAMPLE_RETRIEVED for that example only |
| Limitation | Not a District Council boundary. CSW `GetRecords` was not called. Licensing of the layer was not read |

## Discovered and not downloaded

| Name | Publisher | Why it stopped here | Status |
|---|---|---|---|
| Domestic properties available for leasing | Government Property Agency | CKAN showed a CSDI dataset id and a GeoJSON URL on `www.gpa.gov.hk`. File not fetched | DISCOVERED |
| RVD stock, completions, vacancy by district | Rating and Valuation Department | Named on the property-market package, including resources marked API. Bytes not read | DOCUMENTED |
| Indoor air quality CSV | Water Supplies Department | URL seen in a CKAN search result. File not fetched | DISCOVERED |
| CSDI catalogue (CSW) | CSDI | Endpoint documented. Not queried | DOCUMENTED |

## What “verified” does not mean here

No dataset above is marked live, official-for-commercial-use, or integration-ready. The successful calls show that a specific URL responded on one date with a readable sample.
