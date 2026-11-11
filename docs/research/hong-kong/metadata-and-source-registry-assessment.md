# Metadata and source-registry assessment

**Date:** 2026-11-11.  
**Kind:** research proposal. No database schema was created.

## Can one field list cover the sources that were actually touched?

Yes, as a checklist. No, as a single rigid record.

The population JSON, the detector CSV, the speed XML, the historical rent CSV, the weather RSS, and the place-name WFS all need the same identity and verification facts. They do not share the same technical facts.

## Fields that worked for every sample

| Group | Fields that this pass could fill, or honestly leave empty |
|---|---|
| Identity | Publisher, title, catalogue id, domain, language of the call (`en` where requested) |
| Access | Official page, documentation URL, resource URL, format, whether a key was required (no, on the successful calls) |
| Governance | Licence, commercial reuse, attribution. All unresolved. Empty is a valid value |
| Verification | Status, date, last successful access, limitation note |
| Reuse | Connectors and notebooks. None were tied to these samples in this pass |

## Fields that must vary

| Kind | Extra facts | What went wrong if you pretend it is a generic table |
|---|---|---|
| Statistical table | Table id, statistical variable (`sv`), frequency, period, geographic code (`DC`) | C&SD rejected a call that omitted `full_series` |
| File extract | Vintage in the file name (`82-98`), sheet or column layout | The rent CSV looks like “property prices” and is a closed historical window |
| Sensor / segment feed | Sensor id, road segment, observation time, coordinate pair | A `District` column does not make the feed a district table |
| RSS / report | Channel, item time, station or territory scope | There is no geographic code to join |
| Map service | Service type (WFS), type name, CRS, max feature count | A dataset page on CSDI is not a GeoJSON download |
| Catalogue record | CKAN package vs resource. One package had 187 resources | Storing one row per package hides the file you would actually fetch |

Spatial reference belongs on map services and on files that carry coordinates (the detector CSV has latitude and longitude). It does not belong as a required field on the census table.

`latest_available_period` means a census year on table 170-05015. On the speed XML it would need to mean an observation timestamp, which this pass did not parse. The same field name would blur those.

## Standards worth adopting later, not now

- CKAN package and resource fields, because DATA.GOV.HK already speaks them.
- OGC service type, CRS, and feature type for CSDI.
- A separate licence record, because the CKAN licence fields were empty. The licence has to be read from the publisher or the terms page.
- DCAT or ISO 19115 only if a later design needs to exchange records with another catalogue. Nothing in this pass required them.

## Recommendation

Keep a common header (who published it, where it lives, whether we have read a sample, whether the licence is known). Hang a typed access block off that header: table, file, feed, or map service. Do not require every source to have a district code, a CRS, or an annual period.

## Unresolved

- A controlled vocabulary for Hong Kong geographic units. This pass saw District Council names, broad regions (Hong Kong / Kowloon), road segments, and a point coordinate. Those are different units.
- How to store “licence unresolved” so a later screen cannot render it as open.
