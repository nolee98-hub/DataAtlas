# Next-stage research framework

**Filed:** 2026-11-11  
**Updated:** 2026-11-12 (D-024 timing clarification)  
**Decision:** D-023 (frame) · D-024 (Experiment 1 deferred; evidence-led research now).  
**Does not change:** D-014, D-020, D-021, D-022, hypothesis wording, or the Experiment 1 success bars.

Three questions. They stay separate. A pass on coverage or on a paper architecture is not evidence that anyone will use KnowTheShape.

| | Question | Kind | Gate |
|---|---|---|---|
| 01 | Data Coverage | Supply evidence | No |
| 02 | Integration Feasibility | Paper assessment | No |
| 03 | Product Value | Real-task validation (Experiment 1) | **Yes, later.** Core behavioural gate when a usable product experience exists (D-024). **Not** the current operational blocker |

## 01 — Data Coverage

Measure, by sampling, how much Hong Kong Open Data can be independently discovered and actually read. The population is public data from government departments and public bodies. The denominator is a defined sample, not the full 3,885-package catalogue.

**Sample status (updated):** the 40-row sample is **fixed** and rates are published in [hong-kong/coverage-sample-results.md](./hong-kong/coverage-sample-results.md) (design: [coverage-sample-design.md](./hong-kong/coverage-sample-design.md)). Do not invent a second denominator or treat these supply rates as demand proof.

Four indicators:

| Indicator | Counts as a hit |
|---|---|
| Official-catalogue independent discovery | The dataset was found from an official catalogue or publisher list (DATA.GOV.HK, CSDI, or the department’s own list). A third-party directory does not count |
| URL content read | The original resource URL returned a non-empty body of the stated type on a read-only request |
| Structure understood | The fields needed to interpret that sample were identified from the payload or its official documentation |
| Terms understood | An official terms or licence page was read, and reuse was classed as allowed, restricted, or still ambiguous after that reading. “Not yet opened” is not a class |

HK Data Atlas is not a discovery source for this measure.

Supply rates do not answer whether a builder needs the catalogue.

## 02 — Integration Feasibility

Study a general access architecture on paper. Do not implement it.

The candidate shape is one shared metadata header, plus a typed access block for each of:

- Statistical tables
- Files
- Real-time feeds
- Geospatial services

Access stays BYOK: the caller uses the original source, with their own credentials when a source requires them. The architecture excludes proxy resale and excludes KnowTheShape fetching data in order to serve it on the user’s behalf.

A written architecture is not Phase 1 approval (D-014).

## 03 — Product Value

Validate whether a real user will use KnowTheShape to finish a data search and a judgment. The instrument is Experiment 1, unchanged: [validation-plan.md](../product/validation-plan.md) and [experiment-1-kit.md](../experiments/experiment-1-kit.md).

**Completed interviews / task tests: 0 / 10 (deferred under D-024).**

Desk research, coverage samples, and the paper architecture do not increment this count. Willingness to pay is outside this gate (D-003, D-010).

Secondary evidence filed on 2026-11-11 — official download totals, the 2021 ISOC survey, and nearby-city statistics — is in [hk-gba-market-evidence.md](./desk-research/hk-gba-market-evidence.md). It does not change 0/10 and does not show willingness to pay.

H01/H02 desk reassessment (2026-11-12): [desk-research/h01-h02-evidence-reassessment-2026-11-12.md](./desk-research/h01-h02-evidence-reassessment-2026-11-12.md).

### Progress

| Track | Status |
|---|---|
| 01 Coverage | Sample fixed (40). Rates published: discovery 100%, content 85%, structure 85%, terms 97.5%. See [hong-kong/coverage-sample-results.md](./hong-kong/coverage-sample-results.md) |
| 02 Integration | Paper filed: [hong-kong/integration-architecture-paper.md](./hong-kong/integration-architecture-paper.md). No implementation |
| 03 Product value | Experiment 1 **0/10 deferred** (D-024). Materials preserved. Interim review: [../experiments/experiment-1-owner-review-packet.md](../experiments/experiment-1-owner-review-packet.md) |
| Evidence-led research | Active now — see [validation-plan.md](../product/validation-plan.md) |

## Order

**Now:** evidence-led product research (D-024). Track 01 may continue as supply sampling. Track 02 stays on paper. Track 03 runs later against a usable experience. **None of these authorise an access-layer build or Phase 1 scaffold (D-014).**
