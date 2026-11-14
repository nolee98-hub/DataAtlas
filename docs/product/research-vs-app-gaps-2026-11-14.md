# Research vs app gaps — 2026-11-14

**Status:** Recommendation from a read-only investigation. Not an owner decision. Does not authorize accounts, MCP, publish, share URLs, or Experiment 1 recruitment.  
**Inputs:** [competitor-analysis.md](./competitor-analysis.md), [growth-loops-2026-11-14.md](./growth-loops-2026-11-14.md), [market-segments.md](./market-segments.md), [project-status.md](./project-status.md), [discovery-bridge-v0.md](../engineering/discovery-bridge-v0.md), current `web/` journey.

## What the app already matches

The Phase 1 path is already the right shape for the research wedge.

| Research ask | App today |
|---|---|
| Plain need → shortlist of at most five | `/` search, `limit: 5` (`web/src/app/page.tsx`) |
| Access-first evaluation on candidates | Card eval strip + detail `EvaluationPanel` |
| Thin connection guidance | Detail “Connection Guidance · thin” |
| BYOK, no proxy, no key custody | Notices on home and detail; no call-through UI |
| Sample / trust labels | `publicLabel`; verification non-guarantee copy |
| No accounts / MCP / payments | No routes or UI for those |

Engineering is not demand proof. Experiment 1 is still 0/10 deferred. D-028 keeps the app local.

## Gaps that earn a change (Phase 1 UI)

These fields exist on the record or in Discovery Bridge acceptance, and the research differentiators depend on them. Rows marked done were wired on 2026-11-14 from existing `SourceRecord` fields. Empty sample `docsUrl` values were not filled in.

| Gap | Evidence | Why it matters | Smallest fix |
|---|---|---|---|
| Docs clarity and access clarity not shown | Done. `decisionFields` prints both in the detail “Decide before you connect” box. The card also prints access clarity. | Competitor wedge is decision-ready profiles, not catalog size | Show both on detail; one access-clarity line on the card |
| Official docs / how-to-start is not a link | Partial. Detail renders `docsUrl` as a link only when the record already has one. Sample `docsUrl` values are still empty, so those rows say Unknown and have no href. | Bridge acceptance asks for an official how-to-start link; BYOK handoff needs a place to go | Render `docsUrl` when present. Filling real URLs on curated rows is still separate work. |
| License uncertainty buried | Done. Detail licence row uses notes, the existing licence URL, or “Licence unknown”. | Competitor note lists license flags as a differentiator | Surface licence notes (or “Licence unknown”) on detail for every public row |
| How to start only on detail | Done. The card eval strip includes how to start under the existing chips. | Shortlist comparison is the job; builders decide before opening every card | One short how-to-start line on the card |
| `knownFailure` not drawn in fallback evaluation | Done. The no-run block shows known failure and last checked when those strings are non-blank. The decide box shows known failure when set. | H02 cares whether access/failure evidence changes the shortlist | Show known failure when present |
| Half the sample set has no evidence run | Four of eight samples seed observations; four show “no evidence run” | Beachhead demos look uneven | Seed observations for the remaining samples, or drop weak samples from the default shortlist |
| HK beachhead is soft in filters | Suggestions include Hong Kong; region filters are SEA / East Asia / South Asia only | R-004 / D-022 point at HK for first tests | Country chips already show Hong Kong on cards; optional “Hong Kong” suggestion is enough until Experiment 1. Do not shrink the catalog to HK-only |

## Do not build (research says these are wrong or premature)

| Temptation | Why not |
|---|---|
| Bigger catalog for its own sake | RapidAPI and APIs.io already win on scale claims |
| MCP that executes calls | Crowded (ApyHub). Breaks BYOK / No Proxy |
| Accounts, invites, shared shortlists | Outside Phase 1 approval; S1 is often solo |
| Referral rewards | Needs payments (D-010) |
| Public share / permalink | D-028 local-only; no observed forwards yet |
| Staging / hosted URL | Deferred until formal publication (D-028) |
| Scraper marketplace | D-006 |
| S6 / S7 product modes | Wrong job for Experiment 1 |

## Priority order if you change the app next

1. Done 2026-11-14. Detail “Decide before you connect” shows access clarity, docs clarity, docs link (http(s) only when stored), licence / Licence unknown, coverage, evidence, known failure.  
2. Done 2026-11-14. Card shows how to start plus access, docs clarity, licence, coverage, evidence (text only; no nested links).  
3. ~~Make sample evidence coverage consistent for local demos.~~ **Done 2026-11-14.** Every sample id has an illustrative observation on `api.sample-data.test`. Commercial rows record a missing credential, not a successful call.  
4. Stop. Do not add growth, MCP, or publish work. Do not invent sample `docsUrl` values.

## Tradeoffs

| Option | Upside | Downside | Judgment |
|---|---|---|---|
| A. Surface missing decision fields only | Closes the research vs Bridge gap with a small UI diff | Does not prove H01/H02 | **Do this when coding resumes** |
| B. Add compare / share / MCP / accounts | Looks like a “product” | Violates approvals or research “do not chase” list | **No** |
| C. Resume Experiment 1 before more UI | Tests whether the shortlist changes behaviour | Needs owner recruitment | Owner call only; UI gaps above still help the stimulus |

## Judgment

The app’s architecture already aims at the right job. Presentation of decision fields is in place via `decision-profile.ts` (2026-11-14). Remaining local-demo polish is sample evidence coverage. Do not treat growth loops or competitor MCP features as the next build.
