# DistrictLens HK — research note

**Working name:** DistrictLens HK.  
**Tagline used in the brief:** Explore Hong Kong through data.  
**Status:** provisional demonstration concept. Not a brand decision, not a product, not a causal study.

## Job of the demonstration

Show whether three independently published subjects can be placed side by side for Hong Kong districts:

- population and demographic characteristics
- transport accessibility
- residential price and rent indicators

The platform catalogue stays domain-agnostic. These three subjects are the test, not the scope.

## Candidate questions, and what the samples can say

| Question | Evidence on 2026-11-11 | Verdict |
|---|---|---|
| How does population differ across District Council districts? | Table `170-05015` returned district names, codes, year, and a count. A boundary-change note applies to Wan Chai and Eastern | Partially answerable for census years, after the full code list is read and the boundary note is kept |
| How does transport accessibility differ between districts? | Detector locations include a district label and coordinates. Segment speeds are a road feed | Not answered. A label on a sensor is not an accessibility measure. No method was defined or calculated |
| What residential price and rent indicators exist? | The RVD package lists many series. The file actually read is quarterly rents by class and broad region for 1982–1998 | A current district indicator was not retrieved |
| Can they share a geographic unit? | Population uses District Council districts. Traffic uses points and segments. The rent sample uses Hong Kong / Kowloon-style regions | Not demonstrated. See the compatibility note |
| Can the workflow be reused for another subject? | The acquisition note says each resource needs its own access block | Plausible as a design, not shown on a second subject |

## What was not claimed

- No link between transport, population, and prices.
- No ranking of districts.
- No statement that 18 districts are a stable join key across all years. The census table itself warns that two districts changed.

## Naming

DistrictLens HK is a research label. The repository name stays as it is. HK Data Atlas is an existing product with a similar parent name. That collision is a future brand question (already noted under D-022). This study does not rename anything and does not treat HK Data Atlas as a data source.

## Recommendation

Keep the demonstration on paper until three gaps close: a current district-level property sample, a district boundary file with its version, and an explicit rule for turning road sensors into a district figure. Those are research tasks. They are not a build approval.
