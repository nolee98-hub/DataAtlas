# Online tool feedback, directories, and Asia/SEA observations

**Date:** 2026-11-08  
**Method:** Public web search (Reddit, Hacker News, APIs.io, vendor sites). **Not** interview evidence.  
**Status:** Research only. Does **not** prove H01–H07. Does **not** approve Phase 1.  
**Source:** Owner-supplied note `online-tool-directory-asia-observations-2026-11-08`.

## Purpose

Support Experiment 1 **planning** with secondary observations about:

- (B) public feedback on existing tools  
- (C) existing API directories and comparison tools  
- (D) Asia / Southeast Asia coverage signals  

## B. Public feedback on existing tools

### RapidAPI

- Repeated complaints in public threads: low-quality or spam APIs, uneven documentation, high fees (25%+ **mentioned** in posts — not independently audited), payout delays (especially after Nokia acquisition).  
- Some users say it is unsuitable for building reliable products; some describe building alternatives.  
- **Kind:** reported public discussion. Not a representative sample.  
- Source examples named by the note: Reddit threads in r/SaaS, r/SaasDevelopers, r/LeadGeneration (2024–2026). Exact URLs were not attached to this ingest; treat as leads to re-open if cited externally.

### Postman API Network

- Described as relatively organised for discovery; verified badges and in-product testing noted.  
- Few strong negatives found in the searches performed; also little evidence it solves **cross-source comparison** of Access / coverage / freshness.  
- **Kind:** weak secondary signal.

### APIs.io

- Machine-readable directory; structured scoring (e.g. Kin Score) including Access Clarity.  
- Limited public user discussion found in the searches performed.  
- **Kind:** product capability observation, not demand proof.

## C. Existing directories and comparison tools

| Tool | Observation | Kind |
|---|---|---|
| APIs.io | Structured fields (including Access Clarity), agent-oriented feeds, SEA coverage notes | Capability / positioning |
| public-apis (GitHub) | High-star categorised list; largely static | Substitute list |
| findapis.com / Apivault | Created by people who reported discovery difficulty; low visible traction | Hypothesis that discovery pain recurs |
| APIKeyHub | Claims large API + MCP catalog; emphasises fast discovery | Vendor marketing — do not reuse counts as facts |
| Postman Network | Large network; direct testing | Capability |

**Observation (hypothesis):** New directory projects keep appearing, which may mean some people still perceive a discovery problem. Most new projects show limited public traction.

## D. Asia / Southeast Asia

- APIs.io publishes SEA coverage notes. Payments and logistics dominate in the examples named (Grab, Shopee, Xendit, PayMongo, HitPay).  
- Local payment methods are numerous (PayNow, GCash, QRIS, etc.). Multi-method payment APIs may reduce integration work — **vertical** insight, not proof of a general discovery marketplace gap.  
- English Reddit/HN discussion of “Asia API discovery difficulty” is scarce.  
- Local platforms exist (e.g. api.my.id for Indonesia, HitPay for SEA payments) but are vertical rather than general discovery catalogues.  

**Implication for H01 regional framing:** Asia/SEA **distinct discovery pain** remains **weakly supported** by public English sources. Experiment 1 must still ask builders about their last real search.

## Mapping to hypotheses

| Hypothesis | Online support level (this note) | Note |
|---|---|---|
| Existing tools are insufficient | Medium–High | RapidAPI quality complaints are repeated in public posts |
| H02 — Structured comparison is valuable | Weak–Medium | APIs.io provides fields; user discussion is limited |
| H01 Asia/SEA distinct discovery pain | Weak | Many providers exist; few public “discovery difficulty” threads |
| Docs / Access clarity matters | Medium | Consistent with [pain-points-docs-auth-2026-11-07.md](./pain-points-docs-auth-2026-11-07.md) |

## Limitations

- Public posts are not representative.  
- English sources dominate; non-English discussion may be under-sampled.  
- No behavioural observation of search or abandonment.  
- Vendor marketing is not evidence of user need.  
- Fee percentages and catalog counts from posts or marketing are **not** verified here.

## Use in Experiment 1

Inform question wording only. Do **not** change success / mixed / does-not-support bars.

Ask whether the person already tried RapidAPI, Postman API Network, or APIs.io, and what those tools failed to answer (already partly covered in the kit). Optional add-on: whether they searched for an Asia/SEA-specific source and what was hard.

## Related

- [pain-points-docs-auth-2026-11-07.md](./pain-points-docs-auth-2026-11-07.md)  
- [high-compatibility-solutions-2026-11-07.md](./high-compatibility-solutions-2026-11-07.md)  
- [../product/competitor-analysis.md](../product/competitor-analysis.md)  
- [../experiments/experiment-1-kit.md](../experiments/experiment-1-kit.md)  
- [../product/validation-plan.md](../product/validation-plan.md)  
