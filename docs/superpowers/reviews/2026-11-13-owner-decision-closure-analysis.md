# Owner Decision Closure Analysis (O1–O5)

**Date:** 2026-11-13  
**Method:** `idea-refine` (divergent challenge → convergent stress-test → closure artifact)  
**Mode:** Analysis and documentation only  
**Verdict (at analysis time):** **READY WITH ONE OPEN QUESTION**  
**Later status (2026-11-13):** Owner closed the open question as **O1 Shape B**, and approved O2 A, O3 D2, O4 E2, and O5 A. See [`2026-11-13-increment4-owner-decisions-o1-o5.md`](./2026-11-13-increment4-owner-decisions-o1-o5.md). **Implementation authorization is not granted.** The analysis body below is unchanged historical recommendation.

---

## 1. Documents and skills reviewed

| Kind | Path |
|---|---|
| Skill | `.agents/skills/idea-refine/SKILL.md`, `refinement-criteria.md` |
| Decision record | `docs/superpowers/reviews/2026-11-13-increment4-owner-decisions-o1-o5.md` |
| Remediation assessment | `docs/superpowers/reviews/2026-11-13-increment4-remediation-assessment.md` |
| Remediation plan | `docs/superpowers/plans/2026-11-13-increment4-remediation-plan.md` |
| Standards audit | `docs/superpowers/reviews/2026-11-13-increment4-implementation-standards-audit.md` |
| Design / plan baselines | Increment 4 design + errata; implementation plan; completion report (context only) |
| Code (read-only) | `web/src/lib/catalog.ts` (`isPublicCatalogEntry`, `publicLabel`); `web/src/lib/catalog-service.ts` (`getCatalogSource`, list filter) |

No application code, evidence, or publication state was modified. No decision was marked Owner Approved.

---

## 2. Problem framing

### How Might We

How might we stop public Verified badges from outrunning the ledger during the F13 attestation gap, without implying upstream publishers are down, without destroying evidence, and without teaching builders the wrong lesson when they return via Home, search, or a bookmark?

### Who is harmed

| Actor | Harm if we do nothing |
|---|---|
| New developer on Home/shortlist | Sees Verified on cards while F13 allows replayed freshness |
| Builder with a bookmarked `/sources/HK-…` | Continues to trust a badge that may not reflect a sealed observation |
| Agent builder with a saved id | Same as bookmark; may hard-code “verified” into agent prompts |
| KnowTheShape as product | Credibility loss if Verified is later walked back |

### Most important user harm

**False confidence:** a public Verified label that the evidence path cannot honestly defend.

### Most important operational risk

**Destructive or silent restoration:** wiping history, or flipping `published=true` again from the same curate script without a new qualifying observation after F13 is “fixed.”

### What suspension must not say

| Bad wording | Why |
|---|---|
| “API unavailable” / “source down” | Confuses KnowTheShape attestation with publisher uptime (BYOK / no proxy) |
| “Stale” / T16 expiry copy alone | Implies freshness clock only; F13 is attestation integrity, not necessarily TTL expiry |
| Soft banner while badge stays Verified | Leaves the false claim in place |

Preferred framing for O1 copy (recommendation, not approved copy): **“Publication suspended — KnowTheShape verification under review.”** Optionally one line that ledger evidence is retained and publishers are unchanged.

---

## 3. O1 comparison matrix (three shapes)

Suspension here means: stop presenting the five as publicly Verified / available, preserve records and evidence, reversible control. Shapes refine how that appears.

| Criterion | A. Full hide (list + detail) | B. List-hide + explanatory detail | C. Visible paused non-Verified |
|---|---|---|---|
| Trust honesty | High if nothing Verified shows; silent 404 teaches little | High if detail never shows Verified and explains suspension | High only if badge cannot say Verified; easy to botch with leftover Verified chrome |
| Bookmark behaviour | 404 / notFound | Explanatory page | Still finds the source |
| Discoverability | None | None on Home/search; URL-only | Full discovery of a paused catalog |
| User confusion | “Did the source disappear?” Medium | Low if copy is precise | Medium–High: new public state + clutter next to samples |
| Implementation complexity | Low today: `published=false` + existing filters | Medium: list stays VERIFIED-only; detail allowlist for suspended ids + dedicated notice | High: new public state/chrome; F15 copy fight; invents paused UX |
| Compatibility with O3 **D2** | Orthogonal; both hide from list | **Strong fit:** same “list strict / detail explanatory” pattern | Weak fit: list shows non-Verified curated rows; fights VERIFIED-only shortlist |
| Evidence retention | Intact if no deletes | Intact | Intact |
| Restoration | Flip publish after new gate | Same, per source | Same; must clear paused chrome |
| Implies API down? | Risk if 404 with no explanation | Low if copy is attestation-focused | Low if copy is careful |

### Challenge to prior packaging

- **Reject “keep Verified + soft banner.”** Not one of A/B/C; fails trust honesty.
- **Challenge Shape C for MVP.** It invents a public “paused” product state the Trust enum does not include (`SAMPLE` / `OBSERVED` / `VERIFIED` / `STALE` / `UNPUBLISHED`). Using `UNPUBLISHED` + visible listing contradicts `isPublicCatalogEntry` today and expands discoverability of incomplete attestation. Cost exceeds benefit during a temporary F13 window.
- **Challenge Shape A as default.** Simplest mechanically (`published=false`), but bookmarks and agent-saved ids become opaque failures. During a *temporary* integrity hold, teaching “under review” beats silence.
- **Prefer Shape B** as product recommendation: same structural idea as O3 D2 (strict list, explanatory detail), with **different copy** (suspended / under review ≠ STALE expired).

### O1 recommendation (not an owner decision)

| Layer | Choice |
|---|---|
| Suspend? | **Yes** (decision-record Option A) |
| Public shape | **B — List-hide + explanatory detail** |
| Wording | Publication / verification **under review**, not API down, not Verified, not bare Stale |

**Open sub-question for the owner:** Confirm Shape **B** vs Shape **A**. Shape C is not recommended.

---

## 4. O2–O5 package coherence

Exact definitions taken from the decision record / remediation plan (not reinvented).

| ID | Option under test | Coherence with rest of package |
|---|---|---|
| **O2 A** | Structured database attestation | Fits ledger + append-only F13 fix; lowest MVP cost. **Keep.** |
| **O2 B/C** | External / hybrid sealed artifacts | Valid if audits demand offline packs; unnecessary for F13 root cause (hardcoded script + wipe). **Defer** unless owner requires external packs. |
| **O3 D2** | List VERIFIED-only; detail allows `published && trust ∈ {VERIFIED,STALE}`; STALE copy, never Verified badge | Aligns with O1 Shape B pattern. **Keep.** D1 abandons Design T16 for public users. D3 expands public slice (needs plan amendment). |
| **O4 E2** | Ledger-backed Discover chips | Coherent with honesty theme; must not run on suspended/hidden list rows. If a suspended detail page exists, chips must not show static PASS. **Keep E2 for post-restore public cards;** during suspension, chips are N/A on list. |
| **O5 A** | Representative-check-then-drift | Independent of O1; aligns Spec §3. Five sources currently one check each → low immediate blast radius. **Keep.** |

### Hidden dependencies

```text
O1 Shape B ──shares detail-allowlist pattern──► O3 D2
O2 A ──defines what may re-publish──► restoration after F13
O5 A ──changes derive──► what STALE vs VERIFIED means on detail (O3)
O4 E2 ──reads evaluation ledger──► must not contradict Trust label (F15)
F13 fix ──blocks honest restore──► O1 lift
```

### Contradictions checked

| Pair | Issue | Resolution |
|---|---|---|
| O1 suspend vs O3 STALE | Same UI machinery, different meaning | Separate copy paths; do not reuse T16 expiry text for F13 hold |
| O4 E2 vs static sample cards | Samples have no curated ledger | Keep sample chips as sample-labelled summary; E2 for curated only |
| O2 A vs “sealed” language | “Sealed” ≠ cryptography | Decision record already means structured DB attestation; avoid implying signatures unless added later |
| O1 full hide vs O3 D2 | Both hide list; D2 wants explanatory detail for STALE | If O1=A and O3=D2, STALE detail works later but F13-hold bookmarks stay 404 — inconsistent teaching |

### Should any decision change because of another?

- If owner picks **O1 Shape A**, O3 D2 remains fine for post-fix STALE, but the product teaches two bookmark behaviours (404 during hold, explain on STALE). Acceptable but slightly inconsistent.
- If owner picks **O3 D1**, O1 Shape B is still valuable for F13-only; STALE would 404 forever publicly.
- **O4 E1** would weaken the honesty package but is a smaller engineering path; not required if E2 is scoped to curated cards only.
- **Do not change O5** based on O1–O4.

### Package risks

| Risk | Mitigation |
|---|---|
| Shape B implemented as “show STALE for suspended” | Forbidden; wrong semantics |
| Restore all five in one script run without per-source sealed obs | F13 regression; publish gate must be per-source |
| E2 chips imply live availability | Copy: evaluation evidence, not uptime |
| O2 A still allows clock-stamped inserts | Attestation rules must forbid rewrite of `observedAt` to `now` at publish |

---

## 5. User-journey analysis

Assumes recommended package: **O1 yes + Shape B**, **O2 A**, **O3 D2**, **O4 E2**, **O5 A**, with F13 still Critical until fixed.

| # | Journey | Expected public behaviour | Evidence / trust state |
|---|---|---|---|
| 1 | New developer discovers from Home | Five HK curated ids absent from shortlist; samples remain; no Verified badge for those five | Rows retained; checks retained; not presented as public VERIFIED |
| 2 | Old bookmarked `/sources/HK-MTR-NEXTTRAIN` | Detail loads with **suspended / under review** notice; **not** Verified; BYOK note that publisher is unchanged | Ledger readable to ops; public sees non-Verified explanation |
| 3 | Agent builder uses saved id | Same as (2); agents must not treat page as Verified | Same |
| 4 | Source becomes STALE after honest publish (post-F13) | Absent from list; detail shows STALE / expired messaging (D2); never Verified | Complete checks retained; derive STALE |
| 5 | F13 fixed; old observation no longer fresh | Cannot restore to Verified on old window alone; need new qualifying observation + publish gate | Old checks remain history; new append-only check required |
| 6 | One source ready to restore; four not | Only the ready id returns to list as Verified; others stay suspended | Per-source `published` / visibility; no batch force-publish |
| 7 | Re-verification incomplete or rejected | No publish; prior suspended/public state unchanged; incomplete check append-only if recorded | Trust stays non-VERIFIED for public; history length non-decreasing |

---

## 6. Recommended final package

| ID | Product recommendation | Rationale |
|---|---|---|
| **O1** | Suspend public Verified/availability (**Option A**), shape **B** (list-hide + explanatory detail) | Stops false confidence; preserves bookmarks as teaching moments; aligns mechanically with D2 without inventing a paused Trust enum |
| **O2** | **A** Structured database attestation | Fixes F13 with existing ledger; B/C over-scope for MVP |
| **O3** | **D2** | VERIFIED-only list + STALE detail; matches Design T16 without plan amendment (D3) |
| **O4** | **E2** Ledger-backed chips for curated cards | Honesty; scope chips off suspended list rows |
| **O5** | **A** Confirm Alt A | Spec alignment; low impact on current single-check sources |

### Distinctions (mandatory)

| Kind | Meaning here |
|---|---|
| Product recommendation | This section — agent judgment for the owner |
| Technical implementation requirement | Append-only ledger; publish gate; detail allowlists; no Verified badge when suspended/STALE; TTL cap; representative derive |
| Formal owner decision | Only when §6 table in the decision record is filled by the owner |
| Separate implementation authorization | Required after decisions; this analysis does **not** grant it |

### Proposed final decision table (for owner to fill)

| ID | Recommended selection | Owner selection | Status |
|---|---|---|---|
| O1 | Suspend + **Shape B** | Pending | Pending |
| O2 | **A** | Pending | Pending |
| O3 | **D2** | Pending | Pending |
| O4 | **E2** | Pending | Pending |
| O5 | **A** | Pending | Pending |

---

## 7. Remaining owner questions

Only one decision-critical open question:

1. **O1 public shape: B (recommended) or A (full hide)?**  
   Confirm that Shape C is rejected.

Optional (non-blocking for choosing the package, blocking for copy lock):

2. Exact public sentence for suspension (under review vs verification suspended).  
3. Whether suspended detail should show historical check snapshots or only a short notice (recommendation: short notice + no Verified badge; full snapshots after F13 or for ops).

O2–O5 recommendations do not need further product invention if the owner accepts the table above.

---

## 8. Acceptance criteria (implementation must satisfy later)

These are criteria for a future implementation authorization — **not** work to do now.

### O1 / suspension

- [ ] No public list/search card for the five while suspended.
- [ ] Detail for those ids never shows Verified / `publicLabel` Verified.
- [ ] Copy does not claim publisher API outage.
- [ ] All evaluation runs and verification checks for those ids remain queryable (no deletes).
- [ ] Suspension reason and date recorded in ops notes or equivalent.
- [ ] Restore is per-source and requires post-F13 publish gate + qualifying observation (O2 A).

### O2

- [ ] Publish path cannot mint VERIFIED from clock-stamped hardcoded script payloads alone.
- [ ] Observation timestamps are not rewritten to `now` at publish.
- [ ] Append-only checks/runs under normal ops.

### O3 D2

- [ ] List/search: curated public ⇒ VERIFIED only.
- [ ] Detail: published + STALE allowed; STALE messaging; never Verified badge.
- [ ] STALE copy ≠ F13 suspension copy.

### O4 E2

- [ ] Curated card chips reflect ledger evaluation fields when shown.
- [ ] Sample cards remain clearly sample.
- [ ] Chips do not claim real-time publisher availability.

### O5 A

- [ ] Derive uses representative in-window check then drift.
- [ ] Regression: newer drifted + older matching ⇒ STALE.
- [ ] VerificationPanel uses same representative helper.

### Governance

- [ ] F13 remains Critical until independently verified.
- [ ] Experiment 1 remains 0/10 Deferred.
- [ ] No auto-unpublish/publish without owner implementation auth.

---

## 9. Explicit non-approval / non-implementation statement

**No implementation occurred.**  
**No owner approval was recorded.**  
**No source was published, unpublished, or suspended in the database.**  
**F13 remains a Critical release blocker.**  
**Experiment 1 remains 0/10 Deferred.**  
**D-014 and existing scope boundaries are unchanged.**

This document is a **product recommendation** for closing O1–O5. The owner must still fill the formal approval table in `2026-11-13-increment4-owner-decisions-o1-o5.md`. A later, separate instruction is required before remediation coding.

---

## Verdict

### READY WITH ONE OPEN QUESTION

The O2 A · O3 D2 · O4 E2 · O5 A package is coherent and should be adopted as the default recommendation. O1 should be **suspend**, with a single remaining owner choice between **Shape B (recommended)** and **Shape A (full hide)**. Shape C is not recommended.

Do not approve implementation from this document alone.
