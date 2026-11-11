# Open-source reuse review

**Date:** 2026-11-11.  
**Limit:** this pass did not clone repositories, run their tests, or count stars. Stars and forks are not demand and are not willingness to pay.

Prefer a maintained client when one has been shown to work. This review does not find that client.

## Already recorded in desk research

These were filed as solution signals or breakage notes, not as approved dependencies.

| Project | URL | What the earlier note supports | What it does not support |
|---|---|---|---|
| errchh/hk-open-data | https://github.com/errchh/hk-open-data | A person built an agent skill around Hong Kong open data (AG-08, S-DR-33) | A maintained SDK. Not retested on 2026-11-11 |
| mcp-open-data-hk | https://github.com/mcp-open-data-hk/mcp-open-data-hk | An MCP wrapper exists (AG-08, S-DR-34) | That MCP should be the product, or that it covers the datasets sampled here |
| hkgos/hong-kong-open-data | https://github.com/hkgos/hong-kong-open-data | Community notes, last push around 2018-06-04 (AG-22, S-DR-51) | A current connector. Treat as stale |
| yuhui/datagovsg | https://github.com/yuhui/datagovsg | A Singapore example: an unofficial CKAN client later removed (AG-24) | A Hong Kong tool. It is a warning that catalogue clients rot |

## What this study used instead

The samples were retrieved with ordinary HTTP GET against the publisher URLs. No Hong Kong SDK was required to read:

- the C&SD JSON table
- the Transport Department CSV and XML
- the Rating and Valuation Department CSV
- the Observatory RSS
- one CSDI WFS feature

Generic, widely used libraries would be enough for those formats (CSV, JSON, XML, GeoJSON). Choosing one is an engineering decision and is out of scope. None was installed.

## Finding

Reusable *formats* are real. A reusable *Hong Kong integration layer* was not identified in this pass. An MCP server would be one more client in front of the same publisher URLs. It does not remove the licence gap, the parameter quirks, or the geography mismatch.

## Unresolved

- Licence, maintainer activity, and test status of errchh/hk-open-data and mcp-open-data-hk.
- Whether a current project already joins District Council codes to a boundary file and to RVD district tables.
- Any notebook that documents the C&SD `full_series` requirement. This study found that requirement by a failed call, not by reading a third-party client.
