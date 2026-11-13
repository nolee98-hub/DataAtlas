# Increment 4 Design Review — Evidence-backed Curated Sources

**Review date:** 2026-11-13  
**Kind:** Design review only. Not owner approval. Not an implementation plan. Not a decision-log amendment.  
**Spec under review:** [2026-11-13-increment4-evidence-backed-curated-sources-design.md](../specs/2026-11-13-increment4-evidence-backed-curated-sources-design.md)  
**Reviewer role:** Technical lead / domain specialist (repository-backed).

---

## 1. Overall verdict

**Ready after minor clarification.**

The Increment 4 direction is sound and aligned with D-011, amended D-014, D-024, BYOK / no-proxy, and the existing Increment 3 evidence model. It correctly reuses `evaluation_runs` / `ae-1.0.0` and the scaffolded `verification_checks` table rather than inventing a parallel architecture.

It is **not** yet precise enough to write a no-ambiguity implementation plan without a short spec amendment covering: same-source DB enforcement, incomplete/failed re-check behaviour, observation-vs-check age rules, `record_kind` migration against current `publicLabel` / `canDisplayAsVerified`, and HT-13 placement in the first public five.

No fundamental redesign is required. No code, schema, migration, test, or decision-log changes were made in this review.

---

## 2. Mandatory findings (A–E)

### A. Same-source evidence relationship

**Current design**

- Complete `verification_checks` must reference `evaluation_runs` for the same `source_id`.
- Sample runs must not back curated `VERIFIED`.
- Constraints listed as “app + DB where practical” (§2).

**Identified issue**

A plain FK `evaluation_run_id → evaluation_runs.id` only proves the run exists. It does **not** prove `evaluation_runs.source_id = verification_checks.source_id`, and it does not prove `evaluation_runs.record_kind ≠ sample`. Cross-source or sample-run linkage is therefore possible unless additional constraints or insert validation exist.

Postgres/PGlite **can** enforce same-source at the database layer with a composite foreign key:

1. Unique constraint on `evaluation_runs (id, source_id)` (redundant with PK on `id` alone for uniqueness of id, but required for composite FK targeting).
2. FK from `verification_checks (evaluation_run_id, source_id)` → `evaluation_runs (id, source_id)`.

Sample-run exclusion and “complete ⇒ evaluation_run_id NOT NULL / fresh_until NOT NULL” are awkward as pure CHECK constraints across tables; keep those in a single insert validator (repository) that fails closed. Incomplete/invalid runs (missing summary, wrong rule shape) should also be rejected in that validator — the spec currently says “non-empty sanitized params/summary” for Bar B but does not define a machine checklist for “valid run.”

**Risk:** High (integrity of VERIFIED claims if only soft validation).

**Recommended resolution (simplest reliable)**

| Layer | Rule |
|---|---|
| DB | Composite FK `(evaluation_run_id, source_id)` → `evaluation_runs(id, source_id)` |
| DB | CHECK: `result <> 'complete' OR (evaluation_run_id IS NOT NULL AND fresh_until IS NOT NULL AND fresh_until > checked_at)` |
| App (insert only) | Reject if run `record_kind = sample`; reject if source `record_kind = sample`; reject if booleans for Bar B are false when `result = complete`; reuse credential redaction |
| App | No UPDATE of integrity fields (`fresh_until`, flags, `evaluation_run_id`, `result`) |

Do not rely on application-only same-source checks when a composite FK is available on the same Postgres/PGlite stack already used for Increment 2–3.

**Owner decision required?** No — technical.

---

### B. Trust status derivation

**Current design**

`deriveTrustStatus(source, checks[], now)` with SAMPLE short-circuit; eligible = complete + valid same-source non-sample run; else OBSERVED if any non-sample run; else unpublished; else latest eligible → VERIFIED if `now <= fresh_until` else STALE.

**Confirmations**

- Expired latest complete check correctly yields **STALE**, not VERIFIED — satisfies “old success must not keep VERIFIED after expiry.”
- Evaluation FAIL does not block VERIFIED — consistent with Bar B.
- Append-only history + latest eligible by `checked_at` is deterministic if ties are broken explicitly.

**Identified issues**

1. **Incomplete / rejected re-check vs existing VERIFIED** — Spec does not state that non-`complete` rows are ignored by derivation. Under the pseudo-rules they are (only `eligible` counts), so a failed or incomplete newer check **must not** demote an older still-fresh complete check. This should be stated as an explicit rule and tested (missing from T1–T17).
2. **Newer expired complete vs older still-fresh complete** — Taking `max(checked_at)` among all complete checks means a **newer but already-expired** complete check would force **STALE** even if an older complete check’s `fresh_until` is still in the future. That is harsh but deterministic. Prefer: among eligible complete checks, choose those with `now <= fresh_until` first; if any exist, VERIFIED from the latest such; else if any complete eligible exist, STALE; else fall through to OBSERVED. This matches “do not stay VERIFIED on expired records” without letting a late bad/expired package erase a still-valid earlier package unless the curator intentionally issued a newer complete package that has also expired.
3. **Docs/terms change after VERIFIED** — Source-level `licence_*` / `docs_url` can drift from check snapshots; derivation does not re-read source fields. Risk: UI shows updated source docs while trust still VERIFIED on old snapshots. Spec should require: verification section displays **check snapshots**; material docs/terms changes require a **new** check; until then status unchanged (still time-bounded by `fresh_until`).
4. **OBSERVED threshold** — Only “≥1 non-sample `evaluation_runs`.” Acceptable for Increment 4 if “valid run” means successfully inserted via the existing evaluation repository (rule_version set, dimensions/explanation present). State that explicitly; do not require PASS.
5. **Tie-break** — If two complete checks share `checked_at`, use `created_at` then `id` descending.

**Risk:** High for (2) if left ambiguous; Medium for (1)(3)(4).

**Recommended resolution**

Publish a single ordered algorithm in the spec (see §4 below). Add tests: incomplete re-check leaves VERIFIED; newer expired complete with older in-window complete → VERIFIED (under recommended rule) or document the harsher alternative if owner prefers “latest package wins even if expired.”

**Owner decision required?** Only if choosing the harsher “latest complete always wins (may STALE over an older in-window check)” vs the recommended “prefer any still-fresh complete check.” **Recommendation: prefer still-fresh complete.** Technical default unless owner objects.

---

### C. Freshness policy

**Current design**

- 30 days near-real-time; 90 days periodic / portal teaching; offset from `checked_at`; missing `fresh_until` ⇒ ineligible; STALE without rewriting history.

**Confirmations**

- Absolute `fresh_until` + read-time comparison correctly allows automatic STALE with no historical mutation.
- Desk-research dates correctly excluded from product freshness.
- No automated re-probing — in scope control is good.

**Identified issues**

1. **Class assignment** — “Real-time vs periodic” is curator judgment with examples but no stored field. Without `freshness_class` (or equivalent) on the check or source, TTLs are not auditable or testable beyond free-text notes.
2. **Clock basis** — Spec starts TTL from `checked_at` (verification package time), while re-verification guidance also talks about observation age (“half the class TTL”). Observation time is `evaluation_runs.evaluated_at`. These can diverge if a curator reuses an old run. §4 allows reuse “still-acceptable” without a hard max age relative to `checked_at`.
3. **Boundary** — `now <= fresh_until` is inclusive; good. Must specify **UTC / timestamptz** comparison; tests inject a clock.
4. **Delayed re-check** — Source becomes STALE automatically; remains published with STALE badge; no auto probe. Underspecified but acceptable if UI copy from §7 applies.

**Risk:** Medium.

**Recommended resolution**

| Rule | Value |
|---|---|
| Store on each complete check | `freshness_class`: `realtime` \| `periodic` (portal teaching uses `periodic`) |
| Default TTL | realtime 30d; periodic 90d from **`checked_at`** (verification completion), computed into `fresh_until` at insert |
| Observation reuse | Linked run’s `evaluated_at` must be ≥ `checked_at - ttl/2` (same class TTL); else require a new local BYOK run |
| Timezone | All timestamps `timestamptz`; derivation compares instants; tests use fixed UTC `now` |
| STALE | Purely derived; no row update |
| Cap | Shorter allowed; longer only with owner exception note (already in spec) |

30/90 days are operationally reasonable for a manual HK open-data catalog. They are product defaults, not physics.

**Owner decision required?** Yes for accepting **30/90** defaults (already listed in spec §10). Class field and observation-reuse window are technical.

---

### D. `record_kind` migration and compatibility

**Current design**

Narrow `record_kind` to `sample | curated`; stop using it as trust; derive trust separately.

**Repository reality (inspected)**

| Location | Behaviour today |
|---|---|
| `RecordKindSchema` | `sample \| unverified \| verified` |
| All seeds | `sample` only |
| `evaluation-repository` insert | `sample \| unverified` |
| `canDisplayAsVerified` | **`recordKind === "verified" && hasPassingCheck`** — trust proxy |
| `publicLabel` | Uses `recordKind` for Sample / Verified / Unverified |
| Detail/card UI | Always frames records as illustrative sample |
| Filters | `sampleOnly` on catalog search |

**Identified issue**

The design’s separation is correct and necessary, but **current code already uses `record_kind` as a trust proxy**. Migration is not a rename-only change: `verification.ts` and `publicLabel` must switch to derived `TrustStatus`. Leaving `verified` in the enum while also deriving trust will create dual sources of truth.

**Risk:** High (D-011 regression if UI keeps `recordKind === "verified"` paths).

**Recommended resolution (backward-compatible transition)**

1. Add `TrustStatus` + `deriveTrustStatus` as the only path to Verified/Observed/Stale badges.  
2. Change Zod `record_kind` to `sample | curated`.  
3. Migration: existing rows stay `sample`; no production curated rows yet → low data risk.  
4. Map legacy enum if any row ever had `unverified`/`verified` → `curated` (none in seeds today).  
5. Replace `canDisplayAsVerified(source, hasPassingCheck)` with derivation-based API; keep a thin deprecated wrapper only if tests need a bridge, then delete.  
6. `evaluation_runs.record_kind`: allow `sample | curated` (drop `unverified` or treat as curated).  
7. Update UI copy: sample fixtures keep illustrative notice; curated pages must **not** use the universal “Illustrative record…” banner.  
8. E2E that assumes sample-only labels must be extended, not broken silently.

**Owner decision required?** No — technical. Aligns with D-011.

---

### E. HT-13 and the first public source slice

**Current design**

Seven candidates including `HK-LANDSD-CSDI-PORTAL` (HT-13 / AE-03) as a deliberate portal-HTML ≠ data teaching case, eligible for VERIFIED with FAIL/PARTIAL evaluation.

**Assessment**

| Criterion | Judgment |
|---|---|
| Real-world access limitation | **Yes** — Track 01 content miss; AE-03 documents catalogue→portal mismatch. High product teaching value for Access Evaluation. |
| User mistake as usable download | **High risk** if shown as a normal curated card without dominant “not a machine-readable resource” framing. |
| Educational value | **High** for Access-first story; partly duplicated later by ST-07. |
| Credibility of first curated catalog | **At risk** if one of five public “Verified” rows is a known non-delivery URL and users skim badges only. |
| Internal test/teaching case | **Better fit** for first ship. |

**Recommendation**

**Do not include HT-13 in the first public five.** Keep it as:

- an **internal / QA teaching fixture**, or  
- a later **batch-2 curated** row published only when UI can show a dedicated “Delivery mismatch” callout above the fold (evaluation FAIL + plain-language “portal page, not a data file”).

First public five should prioritize: MTR (params), Citybus (open JSON), C&SD (stats API), TD CSV (file), HA or HKO (open success / format diversity). That still covers the required access-pattern mix without leading with a non-resource.

**Risk:** Medium (product trust), not a schema blocker.

**Owner decision required?** **Yes** — this is a product presentation choice (already §10 item 6). Reviewer recommendation: **exclude from first public five.**

---

## 3. Additional findings

| ID | Finding | Risk | Notes |
|---|---|---|---|
| F1 | Spec vs Phase 1 approval | Low | Manual verification with evidence is explicitly authorized; no conflict with D-014 exclusions (accounts/MCP/payments/proxy). |
| F2 | D-024 / demand claims | Low | Spec correctly disclaims H01/H02; keep that in UI and status docs. |
| F3 | Dual write of truth: source fields vs check snapshots | Medium | See B.3 — pin UI to snapshots for verification section. |
| F4 | `published` flag vs “do not publish until OBSERVED” | Medium | Spec mixes unpublished draft vs OBSERVED public; §10 item 4 still open. Recommend: first slice publishes only rows that derive VERIFIED (or STALE after earlier verify); OBSERVED stays unpublished or clearly filtered. |
| F5 | CI “curated fixture publishers” (§9) | Medium | Must remain test-only and labelled; never seed fake VERIFIED into default `db:setup` for demo DB without sample/curated clarity. Prefer clock-injected unit tests over pretending CI GETs live publishers. |
| F6 | Schema weight | Low | Extending `verification_checks` is appropriate; avoid new tables this increment. |
| F7 | `checked_by` free text | Low | Acceptable without accounts; not auth. |
| F8 | Missing tests | Medium | Add: incomplete re-check; still-fresh vs newer-expired complete; observation too old for reuse; curated detail not showing sample-only banner; HT-13 exclusion is content not a unit test. |
| F9 | Security | Low | No new credential paths if server-side probes stay forbidden; reinforce in implementation plan. |
| F10 | `verification_checks` already in `schema.ts` / `0000` migration | Low | Design correctly extends rather than duplicates; confirm migration alters existing table. |
| F11 | Soft update of `evidence_notes` | Low | Spec allows typo fixes; forbid any UPDATE touching `fresh_until` / flags / `evaluation_run_id` / `result` (repository deny-list). |
| F12 | Hidden ops scope (`docs/curation/…`) | Low | Optional markdown trail — fine; DB remains authoritative. |

No finding elevates Increment 4 into accounts, MCP, payments, proxy, or automated upstream probing.

---

## 4. Required spec changes

Amend [the design spec](../specs/2026-11-13-increment4-evidence-backed-curated-sources-design.md) as follows (do **not** treat this review file as having edited the spec).

### 4.1 §2 Constraints — replace “where practical” with

1. Composite FK: `verification_checks(evaluation_run_id, source_id)` → `evaluation_runs(id, source_id)`.  
2. CHECK on complete rows: non-null `evaluation_run_id`, non-null `fresh_until`, `fresh_until > checked_at`.  
3. Insert validator: reject sample sources, sample runs, incomplete Bar B booleans when `result=complete`, and runs failing the “valid evaluation row” checklist (persisted via evaluation repository with `rule_version` + dimensions + explanation).  
4. Integrity fields are insert-only.

### 4.2 §2 Status derivation — replace pseudo-rules with

```text
deriveTrustStatus(source, checks, runs, now):
  if source.record_kind == sample: return SAMPLE

  validRuns = runs where record_kind != sample and isValidEvaluationRow(run)
  complete = checks where result == complete
                and evaluation_run linked and in validRuns
                and fresh_until is not null

  freshComplete = complete where now <= fresh_until
  if freshComplete non-empty:
    return VERIFIED  # latest by checked_at, then created_at, then id

  if complete non-empty:
    return STALE     # latest complete is expired; ignore incomplete/rejected rows

  if validRuns non-empty:
    return OBSERVED

  return UNPUBLISHED  # not a public badge; row must not appear in public catalog
```

State explicitly: **incomplete/rejected checks never change trust**; they are history only.

### 4.3 §4 Freshness — add

- Persist `freshness_class` on the check.  
- TTL from `checked_at`.  
- Reuse linked run only if `evaluated_at >= checked_at - (class TTL / 2)`.  
- UTC instants; inclusive `fresh_until`.  
- STALE without writes.

### 4.4 §2 / §7 `record_kind`

- Target enum `sample | curated`.  
- Retire trust meaning of `verified`/`unverified`.  
- Require replacing `canDisplayAsVerified` / `publicLabel` trust branches.  
- Curated detail must not reuse sample-only illustrative banner.

### 4.5 §6 HT-13

- Move HT-13 out of “first public five” into “batch-2 / internal teaching” pending owner confirmation.  
- Name the default first public five explicitly (recommended: MTR, Citybus, C&SD, TD CSV, HA A&E; HKO as sixth if capacity).

### 4.6 §8 Tests — add

| ID | Case | Expect |
|---|---|---|
| T18 | Incomplete newer check while older complete in window | VERIFIED |
| T19 | Older complete in window + newer complete expired | VERIFIED (under §4.2) |
| T20 | Linked run older than ttl/2 before checked_at | Insert rejected |
| T21 | Curated detail page | No sample-only “illustrative fixture” banner |
| T22 | Composite FK cross-source insert | DB/app reject |

### 4.7 §10 Owner decisions — keep, but mark reviewer recommendations

- HT-13: exclude from first public five.  
- TTL 30/90: accept.  
- Auth-gated source: defer.  
- First slice publish policy: VERIFIED (+ later STALE); OBSERVED unpublished.

---

## 5. Owner decisions

| # | Decision | Type | Reviewer recommendation |
|---|---|---|---|
| 1 | Approve writing the **implementation plan** (not code)? | Owner | Yes, **after** spec amendments in §4 are applied (or owner accepts amendments as binding errata). |
| 2 | Approve **implementation / schema / curation** later? | Owner | Not requested by this review. |
| 3 | Formalize Bar B in decision log? | Owner | Optional; not required to plan. |
| 4 | TTL 30 / 90 days? | Owner | Accept. |
| 5 | HT-13 in first public five? | Owner | **No** — batch-2 / internal teaching. |
| 6 | Publish OBSERVED in first slice? | Owner | **No** — unpublished until VERIFIED. |
| 7 | Key-gated HK source in Increment 4? | Owner | **Defer.** |
| 8 | Prefer still-fresh complete over newer-expired latest? | Owner only if disagreeing | Prefer still-fresh (technical default). |

Do not invent new D-numbers. Items 4–7 are product choices already foreshadowed in the spec; this review only sharpens recommendations.

---

## 6. Implementation readiness

### Already sufficiently specified

- Product goal and Approach 2 / Bar B independence of trust vs evaluation.  
- Reuse of `evaluation_runs` + extend `verification_checks`.  
- Append-only history; no automated probing; no accounts/MCP/payments/proxy.  
- Non-guarantee copy for VERIFIED.  
- Candidate research basis (Track 01 / AE) and omission list.  
- High-level UI surfaces and most of T1–T17.  
- Governance boundaries vs D-011 / D-014 / D-024.

### Must resolve before writing the implementation plan

1. Spec amendments §4.1–4.6 (or owner-written equivalent errata).  
2. Owner call on HT-13 first-public placement (§5 item 5).  
3. Owner call on first-slice publish policy for OBSERVED (§5 item 6).  
4. Owner acceptance of 30/90 TTL (§5 item 4) — can be “accept defaults” in one line.

### Safely deferred

- Decision-log formalization of Bar B.  
- Key-gated source.  
- Admin console / scheduling.  
- OpenAPI import.  
- Markdown curation packs polish.  
- Optional `trust_status` cache column.  
- Batch-2 content (ST-07, HT-13 public, etc.).

---

## 7. Recommended next step

1. Apply the **Required Spec Changes** (§4) to the design document (owner or agent on explicit instruction — **not** done by this review).  
2. Owner confirms HT-13 / OBSERVED publish / TTL decisions (§5).  
3. Owner then authorizes **writing the implementation plan only** (`docs/superpowers/plans/…`).  

**Approval to write the implementation plan is not approval to implement code, migrate schema, or mark any source VERIFIED.**

---

## 8. Review execution record

### Files inspected

- `docs/superpowers/specs/2026-11-13-increment4-evidence-backed-curated-sources-design.md`
- `docs/product/project-status.md`
- `docs/engineering/assessment-and-plan.md`
- `docs/product/decision-log.md` (D-011, D-014, D-024 context)
- `docs/product/phase1-approval-2026-11-12.md` (via prior authority / constraints)
- `docs/research/hong-kong/coverage-sample-results.md` / design (HT-13 context)
- `docs/research/desk-research/access-evaluation-feasibility-2026-11-12.md` (AE-03)
- `web/src/db/schema.ts`
- `web/src/lib/types.ts`
- `web/src/lib/verification.ts`
- `web/src/lib/catalog.ts`
- `web/src/lib/evaluation-repository.ts`
- `web/src/lib/evaluation/status.ts`
- `web/src/app/sources/[id]/page.tsx`
- `web/src/components/SourceCard.tsx` / EvaluationPanel (via grep)
- `web/src/data/sample-sources.ts` (recordKind usage)
- `web/drizzle/0000_modern_red_wolf.sql` / `0001_evaluation_runs.sql` (presence)

### Created

- `docs/superpowers/reviews/2026-11-13-increment4-design-review.md` (this file)

### Not modified

- Application code  
- Database schemas / migrations  
- Tests / fixtures  
- Decision log  
- Design specification  
- `project-status.md` (still accurately “Design Prepared / Awaiting Owner Approval”)

### Key findings (short)

1. Same-source integrity needs a **composite FK**, not app-only hope.  
2. Derivation must explicitly ignore incomplete re-checks and define fresh-vs-expired complete precedence.  
3. Freshness needs a stored class + observation reuse age rule.  
4. `record_kind` is **already** a trust proxy in code — migration must replace `canDisplayAsVerified`.  
5. **Exclude HT-13 from the first public five.**

### Ready for implementation plan?

**Not yet** — ready **after minor spec clarification** and the owner decisions above. Then yes: authorize the plan document only, still without code.

---

## Disposition (2026-11-13)

Owner authorized Spec Errata + Implementation Plan. Errata applied to the design spec; plan: [2026-11-13-increment4-evidence-backed-curated-sources.md](../plans/2026-11-13-increment4-evidence-backed-curated-sources.md). **Implementation code remains unapproved.**
