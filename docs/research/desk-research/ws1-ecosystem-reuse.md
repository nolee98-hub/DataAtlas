# WS1 supplement — Ecosystem reuse research frame

**Filed:** 2026-11-11  
**Status:** Research frame only. **No new demand evidence in this file.**  
**Parent:** [ws1-asia-gap-closure.md](./ws1-asia-gap-closure.md) · [README.md](./README.md)  
**Not:** a product proposal rewrite, a build plan, Experiment 1 results, or approval of Phase 1.

## What the owner framed (D-021)

KnowTheShape is being explored as an **Asia Open Data Ecosystem**: a discovery/collaboration hub at the centre, open-source projects as content, and developer community as a growth engine.

Working line (strategy, not proof):

> Don’t just find data. Build with data.

Platform vs ecosystem (keep distinct):

| | Platform | Ecosystem (this frame) |
|---|---|---|
| Centre | A product where people search, use, and manage APIs/data | A hub plus reusable open-source integration tools and applications |
| Content | Catalog records | Catalog **and** connectors, notebooks, pipelines, apps others can fork |
| Growth | Users of the product | Contributors, maintainers, and reusers as well as searchers |

This frame **does not** replace:

- **D-020** Regional API Discovery as the priority exploration hypothesis  
- **D-006** first product = discovery catalog (not reseller, warehouse, or proxy)  
- **D-014** Phase 1 blocked until Experiment 1 is reviewed  
- **H01** still unproven  
- Experiment 1 bars (unchanged; **0** sessions)

Commercial tracks (enterprise integration, managed pipelines, hosted MCP, premium discovery, sponsorship) are **unvalidated hypotheses**. They do not override D-008 BYOK, D-010 no resale/unified billing/payments, or D-014.

## Locked hypotheses vs informal labels

Do **not** renumber existing hypotheses. Informal labels in the ecosystem note collide with the locked table in [product-proposal.md](../../product/product-proposal.md).

| Informal label in the ecosystem note | Do not use as | Locked ID that already exists |
|---|---|---|
| H01 Discovery — cannot find a suitable source | — | **H01** (keep this wording) |
| H02 Evaluation — found but cannot judge quality | H02 | Locked **H02** = access / licence / freshness metadata changes shortlists |
| H03 Access — found but cannot obtain | H03 | Locked **H03** = natural-language search vs filters |
| H04 Integration — obtained but hard to integrate | H04 | Locked **H04** = return to a free regional catalog |
| “H07 Reusability” | H07 | Locked **H07** = builders use an AI agent to find/evaluate APIs |

### Proposed research question (not accepted)

**RQ-REUSE** (suggested future ID **H08** only if the owner accepts it; **not recorded as H07**):

> Even after a public API or dataset is found, builders and researchers still spend large effort integrating, cleaning, standardising, and shipping an application, and existing open-source connectors, analysis examples, and apps are hard to discover, reuse, or extend.

| Question | What would count as support | What would not |
|---|---|---|
| H01 (locked) | People cannot find a suitable Asia/SEA source | “Many APIs exist” |
| Locked H02 | Access / licence / freshness fields change a real shortlist | Docs friction alone |
| **RQ-REUSE** | People find a source, then cannot find a **maintained, licensed, reusable** connector/notebook/app, and rebuild from scratch | Stars, forks, or repo counts; a maintainer publishing a wrapper |

RQ-REUSE does **not** replace H01 and does **not** change D-020.

## What this supplement is allowed to study next

Still inside WS1 (evidence prep). **WS2–WS4 stay on hold. No scaffold.**

Look for Asia/SEA cases (JP, HK, SG, ID, TH, VN, MY) of:

1. A builder who **already found** a public source and still could not reuse an existing connector, notebook, or app.  
2. A project that was forked or depended on by a **second, independent** project (reuse), with dates.  
3. Maintenance failure: last commit, broken endpoint, abandoned maintainer, licence mismatch between **code** and **data**.  
4. A complete application that cites local open data **and** shows someone else reused it.

### Evidence rules

| Signal | Grade ceiling | Do not treat as |
|---|---|---|
| Primary issue/discussion: “I rebuilt X because I couldn’t reuse Y” | A | Market size |
| Dated hands-on note: endpoint dead, licence blocks reuse | A− / B | H01 discovery failure |
| Maintainer README that a wrapper exists | C (solution signal) | User demand or reuse |
| Stars, forks, repo counts | Context only | Usage or willingness to pay |
| Official portal docs | Supply counter-evidence | Pain |
| AI inference | D | Fact |

One project = one case. Extra READMEs in the same repo are not independent cases.

Code licence ≠ data licence. Record both when a connector is discussed.

Not every GitHub repo is a “verified KnowTheShape project.” This file does not create a verification programme or a contribution workflow in software.

## Starting texture already in the gap log (not RQ-REUSE proof)

These are **solution or integration-friction signals**. They do not show a second party reused the project.

| ID | Why it is only texture |
|---|---|
| AG-10 | Author built a JP API search site (solution signal) |
| AG-15 | Maintainer notes on ID gov API breakage — integration pain, not proven reuse |
| AG-22, AG-23, AG-24 | Format/docs/endpoint drift after a source was already known |
| AG-25, AG-26 | MCP wrappers; pause/WAF notes — not user demand |
| AG-28 | Official docs assistant — indirect docs friction |

## Illustrative beachhead — now D-022

Hong Kong is the **initial exploration market** (D-022). The long-term vision stays Asia. A cross-domain district question (population + housing + transport) is the recommended first **research** task, not a build. Supply notes: [hk-initial-focus.md](./hk-initial-focus.md).

## Audiences (research priority, not validated segments)

Suggested order for **questions**, not a commitment to build for all four:

1. Independent developers — find source **and** a reusable connector.  
2. Analysts / researchers — cleaned dataset, notebook, repeatable pipeline.  
3. Open-source contributors — who maintains, under which licences.  
4. AI builders — later; MCP is an access method (locked H06/H07), **not** evidence of customer demand.

## Experiment 1

Bars unchanged. Sessions = 0. Optional extra probe **after** the existing discovery questions, labelled opinion until behaviour is seen:

- After you found a source, did you look for an existing connector, notebook, or app?  
- Did you reuse one, or rebuild?  
- What blocked reuse (licence, freshness, docs, trust, couldn’t find it)?

Do not score RQ-REUSE against the Experiment 1 success table.

## Out of scope

- Implementing connectors, SDKs, MCP servers, ETL, notebooks, dashboards, or a project hub  
- Hosted data, usage billing, enterprise integration, or sponsorship  
- Marking any repository “verified”  
- Starting WS2–WS4  
- Changing D-014, D-020, or Experiment 1 thresholds
