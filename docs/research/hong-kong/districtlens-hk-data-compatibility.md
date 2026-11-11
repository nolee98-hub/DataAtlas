# DistrictLens HK — geographic and temporal compatibility

**Date:** 2026-11-11.  
**Rule:** no crosswalk was invented. A territory-wide or regional figure was not copied onto a district.

## Geographic units actually seen

| Source | Unit in the sample | Can it be a District Council district figure? |
|---|---|---|
| C&SD `170-05015` | `DC` code and `DCDesc` name, plus a Total row. Example: `A`, Central and Western, year 2006 | Yes, for the years and districts the table defines. The table note says Wan Chai and Eastern boundaries from 2016 are not strictly comparable with earlier years |
| TD detector CSV | A `District` text field on a point, plus latitude and longitude. Example row: Southern | Only as the district a sensor sits in. Not a district total. The boundary used to assign `District` was not documented in the bytes read |
| TD speed XML | Road-segment speeds. Geometry and district code were not read | No, not from this sample |
| RVD `1.1Q(82-98).csv` | Class A (and further classes) for Hong Kong, Kowloon, and other region columns | No. Broad region and property class |
| RVD package, unread resources | Titles include stock and vacancy “by district”, and price indices for selected popular developments | Unknown until a file is opened. “By district” on a title is not a verified code list. Selected developments are not 18 districts |
| CSDI place-name example | One point in EPSG:4326 | No. It proves a WFS GeoJSON response, not a boundary join |
| HKO weather RSS | Territory weather report | No |

## Are the 18 districts the common unit?

**Not yet.** They are a reasonable candidate because the census table is already published that way, and because CSDI’s own public page describes district views. This pass did not:

- download a District Council boundary dataset
- record which boundary vintage that file uses
- list all codes in table `170-05015`
- check whether the Transport Department’s `District` strings match `DCDesc`
- open an RVD file that is actually keyed by those districts

Until those exist, a join would be a guess. Guesses are not mappings.

## Time

| Source | Rhythm seen or stated | Comparison risk |
|---|---|---|
| Population table | Annual (`freq` = `Y`). Sample year 2006. The series length was not listed row by row | A census or mid-year snapshot |
| RVD package page | Monthly for many market series. Annual for completions, forecast, stock, vacancy, and take-up | Mixing a monthly price index with an annual stock figure needs both periods printed |
| RVD file that was read | Quarterly, 1982–1998 | Cannot sit next to a 2006 or later population figure as a “current” market |
| Traffic speed | A live XML feed. Observation timestamp not parsed | A single day of speeds is not a structural accessibility fact. It also does not match a census year |
| Weather RSS | Current report | Out of scope for the three-domain test |

Putting an annual population, a live speed, and a 1980s regional rent on one district card would compare different eras and different places. That comparison is not valid.

## What a later join would need, in order

1. The boundary file and the year it represents.
2. The census code list for the same year, with the Wan Chai / Eastern note attached.
3. An RVD resource whose header really is a District Council district, for a stated year.
4. A written rule for transport: for example, count of detectors, or a speed summary, inside that boundary, for a stated day. The rule was not chosen here because the speed schema was not fully read.

## Finding

Geographic compatibility is the blocking gap for DistrictLens HK. The population table is the only sample that is already a district statistic. The other two domains were readable, and they were not on the same map.
