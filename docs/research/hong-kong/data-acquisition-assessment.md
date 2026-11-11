# Data acquisition assessment

**Date:** 2026-11-11.  
**Question:** how should KnowTheShape obtain Hong Kong public data?  
**Answer:** not one model. A catalogue of links, plus direct reads when a dataset is selected, is the only combination this evidence supports. A warehouse is not justified.

This is a research recommendation. It does not approve a pipeline, a cache, or a database.

## What the calls showed

- Metadata retrieval is cheap and broad: one CKAN search describes thousands of packages.
- Data retrieval is uneven. The same catalogue id can point at a small CSV, a large XML speed feed, an RSS file, a CSDI map page, or a JSON API that rejects a missing parameter.
- The property package has 187 resources. Storing “the dataset” would mean choosing files, vintages, and geographies on purpose.
- Licence fields were empty. Copying files into a KnowTheShape store before a licence review would create a reuse problem, not a product.

## Model A — metadata catalogue

Store the publisher, the resource link, the format, and the verification status. The person or agent follows the original URL.

| | |
|---|---|
| Complexity | Low. CKAN already returns these fields |
| Cost | Low. No file warehouse |
| Freshness | As fresh as the last metadata check. The file itself stays at the publisher |
| Reliability | High for discovery, low for “can I use this number” |
| Storage | Small |
| Rate limits | Catalogue calls were fast. Still need a polite schedule |
| Licence | Safest. KnowTheShape does not redistribute the file |
| Duplication | None of the data |
| Maintenance | Broken links and empty licence fields still need review |
| Fit | Default for the long tail of 3,885 packages |

## Model B — direct connection

When someone selects a dataset, KnowTheShape calls the original URL and returns that response, or hands the URL to the caller (bring your own key if a later source needs one).

| | |
|---|---|
| Complexity | Medium. Each publisher has its own parameters. C&SD failed until `full_series=1` and a normal `Accept` header were set |
| Cost | Low if calls stay on demand |
| Freshness | Good for feeds that the publisher updates (traffic XML, weather RSS) |
| Reliability | Depends on the publisher. KnowTheShape would fail when they fail |
| Storage | None beyond a short response |
| Rate limits | Unknown. This pass made a handful of calls. A polling product could breach unpublished limits |
| Licence | Still the publisher’s. Passing the payload through KnowTheShape can look like redistribution |
| Fit | Selected datasets whose URL and parameters are known. Matches bring-your-own-key for anything that later needs credentials |

## Model C — on-demand retrieval and normalisation

Fetch a chosen file, reshape it, and pass the reshape to an analysis step. Do not keep it as the system of record.

| | |
|---|---|
| Complexity | High. The population table, the rent CSV, and the speed XML do not share a schema |
| Cost | Compute only when a question is asked |
| Freshness | As fresh as the fetch, if the fetch is the current file. The 1982–1998 rent file is fresh as a historical file and stale as a market file |
| Reliability | Requires a tested parser per resource, not per portal |
| Storage | Temporary |
| Licence | Transformation does not remove a reuse limit. Attribution still has to be checked |
| Fit | The few datasets in a demonstration, after a sample has been structure-verified |

## Model D — cache or mirror

Keep a local copy and refresh it.

| | |
|---|---|
| Complexity | Highest. Refresh, schema change, and takedown handling |
| Cost | Storage plus a scheduler. The speed XML and a full spatial warehouse would dominate |
| Freshness | Only as good as the job. A mirror of a real-time feed goes stale in minutes |
| Reliability | Hides publisher outages until the cache expires, then shows old data |
| Licence | Weakest position. Several files were retrieved without a reviewed licence |
| Duplication | Full. KnowTheShape would become a second publisher |
| Fit | Not the default. Consider only a small extracted table after licence, geography, and refresh are known |

## Recommendation

Use **A for the catalogue**, **B for anything a person opens**, and **C only for a short list that has passed a sample test**. Keep **D closed** until a specific file has a reviewed licence, a reason to refresh, and a size that is worth storing.

The long-term shape is a registry of access methods, one method per resource. Forcing every source through a mirror would copy the historical rent file and the live speed feed as if they were the same kind of object.

## Unresolved

- Publisher rate limits and terms pages were not read.
- Whether a “pass-through” response is allowed when the file’s terms forbid republication.
- How large `irnAvgSpeed-all.xml` and a district-boundary WFS response actually are. This pass stopped at the first few hundred bytes, except for the single place-name feature.
