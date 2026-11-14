# Product Utility Assessment

**Date:** 2026-11-15  
**Mode:** Read-only product utility assessment  
**Question:** Does KnowTheShape help developers choose Asia APIs / datasets faster and with more confidence?  
**HEAD context:** assessment follows evidence-quality refresh at `643799c`  
**Not:** Experiment 1 results, demand proof, or an engineering ticket

TDD does not apply. This deliverable is research judgment, not behavioral code.

---

## A. Executive verdict

**Utility is unproven.**

KnowTheShape is **designed** to support faster, more confident shortlisting through Access-first fields and labelled evidence. It has **not** been shown to do that for target users.

| Claim | Status | Evidence type |
| --- | --- | --- |
| Helps developers choose Asia sources **faster** | **Unknown** | Experiment 1 bar (≥6/10 shortlist in &lt;5 min) has **0/10** sessions |
| Helps developers choose with **more confidence** | **Unknown** | Experiment 1 bar (≥5/10 use access/coverage/freshness) has **0/10** sessions |
| Evidence claims stay honest (integrity) | **PASS WITH CONDITIONS** | Source evidence quality audit refresh, not a utility test |
| Desk support that evaluation friction is real (H02-leaning) | **Partial** | `h01-h02-evidence-reassessment-2026-11-12.md` |
| Desk proof of Asia discovery marketplace demand (H01) | **No** | Same reassessment |

Do **not** treat engineering progress, CI green, or evidence-integrity PASS as product utility.

---

## B. What “utility” means here

Authoritative bars live in `docs/product/validation-plan.md` (Experiment 1, unchanged):

1. Speed. ≥6/10 produce a plausible shortlist in under five minutes.
2. Confidence via evaluation. ≥5/10 let access, coverage, or freshness change the shortlist.
3. Repeat intent. ≥4/10 want a second search.

Those bars measure behaviour on a real task with a usable product surface. Desk research, founder dogfood, and code reviews are not substitutes.

Related hypotheses:

- H01. Real Asia discovery / evaluation pain versus Google, docs, directories.
- H02. Access, coverage, and freshness change selection.

---

## C. What exists today (capability readiness, not utility)

Measured and documented product surface (Phase 1 local `web/`):

- Plain-language Discover search with a shortlist of up to five candidates.
- Access Evaluation dimensions under rule `ae-1.0.0` (HTTP ≠ application).
- Sample fixtures labelled as sample. Curated path uses recorded evidence language.
- Thin connection guidance and BYOK notices. No proxy, no key custody.
- Five HK curated sources remain suspended and unpublished (O1 Shape B). Public Discover is sample-heavy.

Readiness judgment:

- The **fields that Experiment 1 needs to observe** (access, coverage, freshness, shortlist) are present on the surface.
- The **catalog content** available to a stranger on Discover is mostly sample fixtures, not a dense Asia publisher set.
- Integrity is in better shape than demand. The evidence audit closed the `evidence-backed` heading issue. Chip vs Detail divergence remains a clarity condition.

Readiness ≠ proven utility. A usable surface that can host Experiment 1 is not the same as Experiment 1 having been run.

---

## D. Why this question after the evidence audit

Sequence that already ran:

1. Engineering built Access-first Evaluation and a trust ledger.
2. Evidence quality audit asked whether claims overstate verification. Verdict PASS WITH CONDITIONS. Integrity remediation is not the next build.
3. This assessment asks the next product question. Even honest evidence is useless if nobody shortlists faster or with more confidence.

Motivation recorded in D-024 and the H01/H02 reassessment. Desk work supports testing evaluation clarity more than claiming a validated Asia discovery marketplace. Direct behavioural proof remains empty.

---

## E. Options for answering the utility question

| Option | What you get | Cost / risk | Recommendation |
| --- | --- | --- | --- |
| A. Resume Experiment 1 (owner-gated) | Direct behavioural answer to speed and confidence bars | Recruitment + sessions; D-024 requires owner resume; D-028 still blocks stranger-facing publish unless owner starts publication | **Only path that can answer the title question** |
| B. Desk / alternatives deepening (D-024) | Stronger H01/H02 texture, still not KnowTheShape utility | Cheap; already authorised; cannot meet Exp 1 bars | Useful background, not a substitute |
| C. Founder timed dogfood on local `web/` | n=1 timing and shortlist notes | Fast; biased; not 6/10 | Optional warm-up only |
| D. More product engineering (Unit C, restore HK, MCP, staging) | More surface or supply | Does not measure utility; restore/publish/staging need separate approval | **Not** the answer to this question |
| E. Declare utility from evidence-audit PASS | False confidence | Violates Prove It Works and validation-plan rules | **Reject** |

---

## F. Recommended next action

**Treat utility as UNKNOWN and stop pretending otherwise.**

1. Keep Experiment 1 kit frozen. Do not recruit unless the owner explicitly resumes that track.
2. Do not invent participants, timings, or shortlist success.
3. If the owner wants a measurement path without opening full recruitment, the honest smaller step is option C (timed dogfood with written notes), labelled n=1 and non-binding.
4. Clarity polish (sample card vs Detail) can wait. It does not unlock the utility answer.
5. When Experiment 1 eventually runs, use the existing three bars only. Do not rescale a sample smaller than ten.

---

## G. Files consulted

- `docs/product/validation-plan.md`
- `docs/research/desk-research/h01-h02-evidence-reassessment-2026-11-12.md`
- `docs/product/project-status.md`
- `docs/superpowers/reviews/2026-11-14-source-evidence-quality-audit-refresh.md`
- `docs/experiments/experiment-1-kit.md` (referenced as frozen kit; not re-run)

## Confirmation

No application code changed. No recruitment. No staging. No HK restore. Working tree may add this report and a project-status pointer only.
