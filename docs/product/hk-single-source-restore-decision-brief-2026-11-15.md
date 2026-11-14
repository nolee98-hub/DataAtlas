# Owner decision brief — HK public-source governance

**Date:** 2026-11-15  
**Kind:** Level 3 owner decision package  
**Status:** Awaiting owner answer. **No restore or publish has been executed.**

## Why this brief exists

Evidence integrity can PASS while Discover still cannot support a real Hong Kong connect decision. Founder dogfood n=1 and the governance assessment already showed that. Another technical verification round does not change that gap.

The next real need is whether the owner will change the **public Hong Kong source governance scope** (O1 Shape B). If the answer is later “open,” the smallest compliant unit is **one** independent restore / publish approval, not a five-source unwind.

## Confirmed constraints (unchanged until owner acts)

- D-026 / D-027 / D-028 do **not** authorize restore or publish.
- Samples stay labelled. No invented verification (D-011).
- BYOK, no proxy, no key custody (D-008, D-010).
- Experiment 1 stays 0/10 deferred (D-024).
- Code path `requestPublish` already clears suspension for a **single** `sourceId` when Trust is VERIFIED and attestation gates pass. Engineering for per-source restore exists. Permission does not.

## Exact decision requested

Choose one:

1. **Keep O1 Shape B.** No public curated HK on Discover. Accept that connect-decision dogfood against real publishers stays blocked on Discover.
2. **Authorize a single-source restore/publish review** for one named id below. This authorizes preparation and, if gates pass, one `requestPublish` for that id only on local catalog. It does **not** authorize the other four, staging, Experiment 1 recruitment, or deploy.
3. **Defer.** Keep Shape B. Revisit after a named trigger (for example you resume Experiment 1 with a published surface plan).

Default if you say nothing new. Option 1 / 3 behaviour (no restore).

## Recommended first source (if option 2)

**HK-MTR-NEXTTRAIN** (MTR Next Train Schedule).

| Criterion | Why this id first |
| --- | --- |
| Matches measured need | Dogfood need was HK next-stop / arrivals. This is the curated counterpart to sample HK-MOB-002. |
| Real publisher URL | Stored against `rt.data.gov.hk` … `getSchedule.php` (recorded evidence, not a sample host). |
| Access shape | Prior recorded observation. No key. Params present. Useful BYOK teaching case. |
| Unit size | One id. `requestPublish` is already source-specific. |

Alternatives if you prefer a different first wedge:

| Id | Better if you care more about… | Tradeoff |
| --- | --- | --- |
| HK-CTB-COMPANY | Bus company JSON | Still mobility. Narrower than “next train.” |
| HK-TD-TRAFFIC-CSV | Static CSV download | Easier format story. Weaker match to arrivals dogfood. |
| HK-CSD-115-01011 | Stats API | Different job than mobility dashboard. |
| HK-HA-AE-ATTND | A&E JSON | Sensitive domain. Worse first public wedge. |

Recommendation stays **HK-MTR-NEXTTRAIN** unless you name another id.

## What option 2 would authorize (and not)

**Would authorize (after you approve in plain words):**

1. Read-only publish-gate check for that one id (Trust, representative check, attestation).
2. If gates fail, report the failing gate. Do **not** invent evidence.
3. If gates pass and you still want the write, run one `requestPublish` for that id on local PGlite only.
4. Re-run a short Discover dogfood for the same HK arrivals need.
5. Record the outcome. Keep the other four suspended.

**Would not authorize:**

- Bulk restore of all five
- Staging / Vercel / Neon (D-028)
- Experiment 1 recruitment
- New publisher probes unless you separately authorize a named probe
- Claiming Experiment 1 success from n=1 after restore

## Preconditions before a successful publish

`requestPublish` requires derived Trust `VERIFIED` plus structured attestation for the representative complete check. Prior inventory showed complete checks with future `fresh_until` on local PGlite as of the evidence refresh. That is **not** a guarantee publish will succeed today. The first step after approval is to measure the gate, then report.

Eval overall PARTIAL (coverage untested) does not by itself block VERIFIED under current trust rules. UI must keep recorded-evidence and NON_GUARANTEE honesty after publish.

## Skills note

`/test-driven-development` does not apply until there is a behavioral code change. This brief is governance only. `/programming-advisor`, `/source-driven-development`, and `/reverse-api-engineer` were attached by name but no matching project `SKILL.md` was found in the available skill roots for this run. Work proceeded as a poteto Investigation / Level 3 decision package.

## How to answer

Reply in your own words with one of:

- Keep Shape B / do not restore.
- Approve single-source restore/publish review for `HK-MTR-NEXTTRAIN` only (or name a different single id).
- Defer until [your trigger].

Do not treat silence as approval to restore.

## Measured gate (2026-11-15, read-only)

Owner named **HK-MTR-NEXTTRAIN**. Local PGlite was checked with the same functions `requestPublish` uses (`deriveTrustStatus`, `selectRepresentativeCheck`, attestation lookup). `requestPublish` was **not** called. Database was not written (`wrote=false`).

| Gate | Result |
| --- | --- |
| recordKind curated | Pass |
| Trust | **VERIFIED** at `2026-11-14T17:10:55Z` |
| Representative complete check | Present. `freshUntil` `2026-12-12T18:36:18.393Z` |
| Docs/licence snapshots match live source | Pass |
| Observation attestation for that run | **Missing** |
| Eval overall | PARTIAL (does not block Trust) |
| Target URL | `https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php` |
| Still suspended / unpublished | Yes |

**Publish would fail** with `publish requires structured observation attestation for the representative evaluation run`.

Other four HK curated sources were not touched. Creating an attestation is a new evidence write and is not authorized by naming the id.

## Attestation write (owner authorized 2026-11-15)

Owner authorized a structured attestation for **HK-MTR-NEXTTRAIN** only. No sealed JSON file existed on disk. The row was built from the stored representative run `b5c056f5-8724-4de1-ae86-269e20682040` and inserted only after `evaluateFromObservation` reproduced every stored dimension status and observed string, plus overall `PARTIAL`.

| Fact | Value |
| --- | --- |
| observationId | `reconstructed-from-run:b5c056f5-8724-4de1-ae86-269e20682040` |
| Actor | `owner@local-increment4` (same actor already on the complete check) |
| Digest check | match |
| published | false |
| suspended | still true |
| requestPublish | not called |

This is a reconstruction of the stored run, not a new publisher probe. It does not restore or publish the source.

## requestPublish (owner authorized 2026-11-15)

Owner named `requestPublish` for this one source. Local PGlite only. No publisher probe. No deploy.

| Fact | Value |
| --- | --- |
| sourceId | `HK-MTR-NEXTTRAIN` |
| publishedBy | `owner@local-increment4` |
| trust | `VERIFIED` |
| clearedSuspension | true |
| published | true |
| Other four HK curated | still `published=false` and suspended |

After a dev-server restart, `/?q=MTR` shows **MTR Next Train Schedule** with label Verified. Detail says Trust status VERIFIED and keeps Access Evaluation overall PARTIAL. The dogfood query `Hong Kong transport arrivals` still returns only the sample card **Arrival and Departure Board Feed**. Every search token must appear in the record. That sample matches `arrivals`. The MTR record does not.

## Next Asia source

The owner set the collection order on 2026-11-15. The operating copy is `.cursor/rules/source-collection.mdc`. This turn did not start that collection.
