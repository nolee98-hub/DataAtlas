# DistrictLens HK — proof-of-concept assessment

**Date:** 2026-11-11.  
**Kind:** research score only.  
**Not:** an Experiment 1 result, a success-bar result, or permission to build.

Weights are the ones proposed in the study brief. They are not project decisions.

## Mandatory conditions

Both must hold before a high score can mean “ready for an engineering proposal”.

| Condition | Result | Why |
|---|---|---|
| All three domains have a reliable source and a usable sample | **Not met** | Population: usable district sample. Transport: usable detector sample and a partial speed sample, neither of which is a district accessibility measure. Property: the only file retrieved is a 1982–1998 regional rent series. District property files were listed and not opened |
| At least one cross-domain method is shown, with evidence | **Not met** | The shared unit would be District Council district. Only population is in that unit. No boundary file, no code crosswalk, and no property district sample were retrieved |

The scores below are still shown so the gaps are visible. They do not override the two failures.

## Scores

| Criterion | Weight | Score (0–5) | Evidence |
|---|---:|---:|---|
| Data availability | 20% | 3 | Official packages exist in all three domains. Two domains returned a relevant sample. Property’s relevant district sample did not |
| Geographic and temporal compatibility | 25% | 1 | Units and periods disagree. Census note already breaks two districts across 2016. No join |
| Data quality and traceability | 15% | 3 | Publishers, URLs, and failure cases are recorded. Licence is unresolved, so traceability is incomplete |
| Analytical usefulness | 15% | 1 | A district population table is useful on its own. The three-domain question is not answerable from these samples |
| Reusable integration assets | 15% | 1 | Plain HTTP worked. No maintained Hong Kong connector was verified. No shared parser exists |
| Expansion potential | 10% | 3 | The CKAN catalogue is already multi-domain (finance is the largest group). Expansion of the *catalogue* is separate from this demonstration |

Weighted total: (3×0.20) + (1×0.25) + (3×0.15) + (1×0.15) + (1×0.15) + (3×0.10) = **1.90 / 5**.

## Recommendation

**Further research only.** Do not open an engineering proposal from this score.

The next research checks, in order:

1. Open one current RVD resource whose title says district, and record the actual geographic labels.
2. Retrieve one District Council boundary from the Lands Department or CSDI, and record the boundary version and CRS.
3. Read the licence or terms page for C&SD, RVD, and the Transport Department before any copy is stored.
4. Parse the speed XML far enough to see segment identifiers and timestamps, then decide whether a district roll-up is even meaningful.
5. Only then draft a one-page method for a single year. Still no application.

## What would change the score

A later pass can raise geographic compatibility only by showing the four items in the compatibility note. It cannot raise the score by adding more catalogue links.
