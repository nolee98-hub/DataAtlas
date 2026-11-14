# Connect-readiness layout audit

**Date:** 2026-11-15  
**Mode:** Read-only measurement on local Discover  
**Question:** Does the live detail page put the fields needed to start a BYOK app call where a builder can see them without hunting?  
**Not:** Experiment 1. Not demand proof. Not a UI change. Not a publisher probe.

**Surface:** `http://localhost:3000/sources/HK-MTR-NEXTTRAIN`  
**Measured at:** scrollY `0`, viewport height `978` px, document height `2345` px  
**Method:** CDP `Runtime.evaluate` on the open tab (prove-it-works against the rendered page)

---

## Verdict

The page **holds** the connect fields for the documented AEL/HOK example. It does **not** present them as the first job.

`Publisher endpoint` sits at about `2158` px from the top. That is **outside the first viewport**. Authentication sits at about `1265` px. That is also below the fold on this viewport.

This audit does **not** prove that strangers build apps faster with KnowTheShape. It proves a layout friction on the one published curated source available locally.

---

## What a builder needs to start one BYOK GET

| Need | Present on page? | First-viewport? |
| --- | --- | --- |
| Example URL with params | Yes. `.code` shows `…/getSchedule.php?line=AEL&sta=HOK` | No. Under `Publisher endpoint` at ~2158 px |
| Auth | Yes. Access profile → Authentication | No. ~1265 px |
| Format | Yes. Access profile and evaluation | No |
| Docs / licence | Yes. Decide before you connect | Partially. That box starts ~669 px |
| Coverage limit | Yes. Coverage UNKNOWN / one pair | Partially in Decide box |
| Trust / eval status | Yes. Access Evaluation · recorded evidence | Yes. Box starts ~377 px |

---

## Section order measured (top → bottom)

1. Title and meta  
2. BYOK notice  
3. Access Evaluation · recorded evidence (~377 px)  
4. Decide before you connect (~669 px)  
5. Connection Guidance · thin (~990 px)  
6. Access profile (~1132 px)  
7. Access Evaluation · recorded evidence again / run detail (~1391 px)  
8. Why this status (~1886 px)  
9. Publisher endpoint (~2158 px)

Headings observed on the live page match this order.

---

## Relation to earlier evidence

| Record | What it showed | What this audit adds |
| --- | --- | --- |
| Product utility assessment | Utility UNKNOWN. Experiment 1 is 0/10 deferred | Unchanged. Layout friction is not stranger utility |
| Founder dogfood 2 | Enough for one AEL/HOK own-client GET after opening detail | Explains why the endpoint felt secondary. It is last |
| Source collection / D-011 | Do not invent live/verified claims | Unchanged |

---

## Options if the owner wants a next step

| Option | What you get | Proves stranger utility? | Notes |
| --- | --- | --- | --- |
| A. Resume Experiment 1 | Behavioural bars from validation-plan | Only path that can | Owner-gated. Do not recruit without resume |
| B. Keep measuring as n=1 dogfood | More founder timings | No | Cheap. Biased |
| C. Feature. Promote a connect strip (endpoint, auth, params, format) above evaluation narrative | Faster findability for the fields already on the page | No | Smallest product change that matches this audit. Needs its own Feature run and TDD |
| D. Claim the site already makes app building easier | False confidence | No | Reject |

**Recommendation.** Treat stranger utility as still UNKNOWN. If the next build is about “see the data needed to connect”, take option C. Do not treat option C as Experiment 1 success.

---

## Confirmation

No application code changed in this audit. No recruitment. No staging. No publisher GET. No ingest of HK-DPO-CARPARK-VACANCY.
