# Increment 4 — Evidence-backed Curated Sources (Design)

**Status:** Design revised (Errata 2026-11-13) · Implementation plan authorized separately · **Not implemented**  
**Date:** 2026-11-13  
**Errata source:** [2026-11-13-increment4-design-review.md](../reviews/2026-11-13-increment4-design-review.md) · Owner authorization 2026-11-13  
**Kind:** Implementation-ready design. Does **not** amend the decision log. Does **not** authorize application code, schema migrations, or VERIFIED curation until the owner explicitly approves **implementation**.  
**Locked choices:** Approach 2 · Verification Bar B · Manual ops · No admin console · No automated re-probing · TTL 30/90 · First public slice = VERIFIED only · HT-13 excluded from first public five · Key-gated sources deferred.

**Authority / constraints:** D-011 · amended D-014 · [phase1-approval-2026-11-12.md](../../product/phase1-approval-2026-11-12.md) · D-024 (Experiment 1 remains 0/10 deferred) · BYOK · no proxy · no credential custody · no accounts / MCP / payments.

---

## 1. Architecture and scope

### Problem

Increments 1–3 ship Discovery Bridge + Access Evaluation (`ae-1.0.0`) against **sample-labelled** fixtures. The product cannot yet claim any source is curated with evidence. Track 01’s 40-row HK coverage sample is **supply research**, not a product catalog.

### User value

Builders see a small Hong Kong curated set where publisher, docs, terms, and a local BYOK observation are recorded — visibly distinct from illustrative samples.

### In scope

| Item | Notes |
|---|---|
| Trust lifecycle | Derived: `SAMPLE` · `OBSERVED` · `VERIFIED` · `STALE` (+ internal `UNPUBLISHED`) |
| Evaluation dimension | Unchanged `ae-1.0.0`: `PASS` · `FAIL` · `PARTIAL` · `UNKNOWN` · `NOT_TESTED` |
| Evidence ledger | Extend `verification_checks`; reuse `evaluation_runs` |
| Same-source integrity | Composite FK + insert validator |
| Freshness | `freshness_class` + absolute `fresh_until`; UTC |
| `record_kind` | `sample` \| `curated` only; trust derived separately |
| First public curated slice | Only rows deriving **VERIFIED**; ≥5 when evidence exists; HT-13 not in that five |
| UI | Trust badges, snapshots, stale/non-guarantee copy, evidence history |
| Tests | Derivation, FK/validation, migration, UI/E2E |

### Out of scope

Admin console · accounts · scheduling · automated upstream probes · server-side publisher calls · proxy · credential custody · OpenAPI import product · Track 01 wholesale import · key-gated sources · decision-log amendments · H01/H02 claims · Experiment 1 recruitment.

### Reuse

| Existing | Role |
|---|---|
| `evaluation_runs` + `ae-1.0.0` | Observation evidence |
| `sources` / `providers` | Catalog rows; curated = new IDs |
| `verification_checks` (scaffold in `web/src/db/schema.ts` + `web/drizzle/0000_*.sql`) | Extend |
| Track 01 + AE feasibility notes | Candidate selection; **not** verification checks |
| Sample seeds | Forever `sample`; never promote |

---

## 2. Evidence ledger / schema

### Principles

1. Evaluation evidence only in `evaluation_runs`.  
2. Trust decisions in `verification_checks` + derived status.  
3. Complete checks must reference a same-source, non-sample evaluation run.  
4. Never store credentials (existing redaction).  
5. Checks are **append-only** for integrity fields.  
6. Trust is derived at read time from checks + runs + clock.

### Relationships

```text
providers 1───* sources
sources   1───* evaluation_runs
sources   1───* verification_checks
verification_checks (evaluation_run_id, source_id) ──FK──► evaluation_runs (id, source_id)
```

### `sources` changes

| Field | Change |
|---|---|
| `record_kind` | Enum **`sample` \| `curated`** only. Not a trust signal. |
| `publisher_authority_url` | text, nullable |
| `licence_url` | text, nullable |
| `licence_notes` | text, nullable |
| `terms_reviewed_at` | timestamptz, nullable |
| `published` | existing boolean — first public curated slice requires `published=true` **and** derived trust `VERIFIED` |

**Invariant:** `record_kind = sample` ⇒ derived trust is always `SAMPLE`. Sample fixtures never qualify for product VERIFIED.

### `evaluation_runs`

Unchanged Increment 3 columns. Curated observations use `record_kind = curated`. Sample fixture runs stay `sample`.

**Valid evaluation row** (for OBSERVED / for linking from a complete check):

- Inserted via evaluation repository path  
- Non-empty `response_summary`  
- `rule_version` present (e.g. `ae-1.0.0`)  
- `dimensions` and `explanation` present  
- `evaluated_at` set  
- No credential-shaped material (redaction)

Overall status may be `FAIL` / `PARTIAL` / `UNKNOWN` / `PASS` / `NOT_TESTED`.

### `verification_checks` — extended columns

| Field | Required | Notes |
|---|---|---|
| `id` | yes | UUID PK |
| `source_id` | yes | FK → `sources.id` |
| `checked_at` | yes | timestamptz UTC — verification package time |
| `checked_by` | yes | Free-text curator handle (not accounts) |
| `scope` | yes | `curation_v1` |
| `result` | yes | `complete` \| `incomplete` \| `rejected` |
| `evaluation_run_id` | yes if complete | Part of composite FK |
| `publisher_identity_ok` | yes | boolean |
| `docs_url_recorded` | yes | boolean |
| `docs_url_snapshot` | yes | text (may be empty only if not complete) |
| `licence_reviewed` | yes | boolean |
| `licence_url_snapshot` | yes | text |
| `licence_notes_snapshot` | yes | text |
| `freshness_class` | yes if complete | `realtime` \| `periodic` |
| `fresh_until` | yes if complete | timestamptz UTC |
| `evidence_notes` | optional | Desk-research pointers only |
| `created_at` | yes | insert time |

### Enforcement — database vs application

**Database-level (required):**

1. Unique index/constraint on `evaluation_runs (id, source_id)` to support the composite FK target.  
2. Composite FK:  
   `verification_checks (evaluation_run_id, source_id)` → `evaluation_runs (id, source_id)`.  
   This **prevents cross-source** evidence references.  
3. CHECK:  
   `result <> 'complete' OR (evaluation_run_id IS NOT NULL AND fresh_until IS NOT NULL AND freshness_class IS NOT NULL AND fresh_until > checked_at)`.

**Application-level (insert validator, fail closed):**

1. Reject if `sources.record_kind = sample`.  
2. Reject if linked run `record_kind = sample`.  
3. Reject if run fails “valid evaluation row” checklist.  
4. Reject `result = complete` unless all Bar B booleans true and snapshots non-empty for docs/licence URLs as required by Bar B.  
5. Reject run reuse when `evaluated_at < checked_at - (ttl/2)` for the check’s class TTL.  
6. No UPDATE of integrity fields: `result`, `evaluation_run_id`, `fresh_until`, `freshness_class`, Bar B booleans, snapshots. Optional typo-only edit of `evidence_notes` may be forbidden in v1 for simplicity (prefer append a corrected incomplete/rejected note check).

---

## 3. Trust lifecycle and derivation

### Dimensions (independent)

| Trust (derived) | Evaluation (`ae-1.0.0`) |
|---|---|
| `SAMPLE` · `OBSERVED` · `VERIFIED` · `STALE` | `PASS` · `FAIL` · `PARTIAL` · `UNKNOWN` · `NOT_TESTED` |

Internal non-badge state: `UNPUBLISHED` (curated row with no valid runs — must not appear in public catalog).

### Meaning

| Status | Meaning |
|---|---|
| SAMPLE | Illustrative fixture |
| OBSERVED | Curated; ≥1 valid non-sample evaluation run; no still-fresh complete verification package |
| VERIFIED | ≥1 complete package still within `fresh_until`; Bar B met |
| STALE | ≥1 complete package exists; none still fresh |
| UNPUBLISHED | Curated with zero valid runs (not a public badge) |

`VERIFIED` means documentation + local BYOK observation were packaged within the freshness window. It does **not** guarantee continuous availability, auth success for every user, or universal reliability.

`FAIL` / `PARTIAL` / `UNKNOWN` evaluation **does not** block `VERIFIED`.

### Deterministic derivation

```text
deriveTrustStatus(source, checks[], runs[], now: Instant UTC) →
  SAMPLE | OBSERVED | VERIFIED | STALE | UNPUBLISHED

1. if source.record_kind == sample → SAMPLE

2. validRuns = runs where record_kind != sample AND isValidEvaluationRow(run)

3. complete = checks where
     result == complete
     AND evaluation_run_id points to a run in validRuns
     AND fresh_until IS NOT NULL
     AND freshness_class IS NOT NULL
   (Composite FK already ensures same source_id.)

4. Order key for any check set: checked_at DESC, created_at DESC, id DESC

5. freshComplete = complete where now <= fresh_until   # inclusive boundary
   if freshComplete non-empty → VERIFIED
      (representative = first of freshComplete under order key)
      Incomplete/rejected checks are ignored for this decision.

6. else if complete non-empty → STALE
      (incomplete/rejected rows still ignored;
       STALE only when every complete check is past fresh_until)

7. else if validRuns non-empty → OBSERVED

8. else → UNPUBLISHED
```

**Clarifications (normative):**

- **Incomplete/rejected re-checks never demote** a still-fresh `VERIFIED`. They are history only.  
- **Still-fresh complete takes precedence** over a newer expired complete (because step 5 filters to `freshComplete` before considering STALE).  
- **Expired checks cannot keep VERIFIED** (step 5 requires `now <= fresh_until`).  
- **Docs/Terms changes (drift):** If live `sources.docs_url` / `licence_url` differ from the representative complete check snapshots, derived trust must **not** remain `VERIFIED` (treat as `STALE` when any complete check exists, else `OBSERVED`). Curator must insert a **new** verification check with updated snapshots. Verification UI shows **check snapshots**, not “current source fields as if historically reviewed.”  
- **Contradictory evidence:** Multiple complete checks — only in-window completes drive VERIFIED; among them the latest by tie-break is the representative for display. Evaluation status remains from latest valid evaluation run (separate).  
- **OBSERVED minimum:** ≥1 `validRuns` entry (checklist above). No requirement that evaluation be PASS.

### Transitions (informational)

| From | To | Trigger |
|---|---|---|
| UNPUBLISHED | OBSERVED | First valid curated evaluation run |
| OBSERVED | VERIFIED | Complete check in window |
| VERIFIED | STALE | Clock passes all complete `fresh_until` values |
| STALE | VERIFIED | New complete check still in window |
| * | SAMPLE | Only `record_kind=sample` |

---

## 4. Freshness policy

| `freshness_class` | Default TTL from `checked_at` | Typical sources |
|---|---|---|
| `realtime` | **30 days** | MTR, Citybus, HKO RSS |
| `periodic` | **90 days** | C&SD tables, TD CSV, HA JSON |

- **Start:** `fresh_until = checked_at + TTL(class)` (or shorter curator choice).  
- **Cap:** Must not exceed class maximum without owner exception in `evidence_notes`.  
- **Missing `fresh_until`:** Check ineligible for VERIFIED (DB CHECK rejects `complete` without it).  
- **Timezone:** All columns `timestamptz`; store and compare as UTC instants. Tests inject fixed `now`.  
- **Inclusive boundary:** `now <= fresh_until` ⇒ still fresh.  
- **STALE:** Derived only; **no** historical row mutation.  
- **Run reuse:** Allowed iff `run.evaluated_at >= checked_at - (TTL(class) / 2)`. Otherwise require a new local BYOK observation.  
- **No automated upstream re-probing.**

Desk-research dates are never product freshness clocks.

---

## 5. Manual curation workflow

1. Select candidate (§6).  
2. Confirm publisher identity → `publisher_authority_url`.  
3. Record official docs URL.  
4. Review licence/terms → `licence_url`, `licence_notes`, `terms_reviewed_at`.  
5. Local BYOK Access Evaluation (operator machine only).  
6. Insert curated `evaluation_runs` via redacting repository.  
7. Insert `verification_checks` (complete) with snapshots, class, `fresh_until`, composite FK satisfied.  
8. Set `published=true` only when derivation is VERIFIED for the first public slice.  
9. UI reads derived trust + evaluation; verification section uses **snapshots**.  
10. Re-verify by **inserting** new checks/runs before expiry or after material docs/terms change.

Optional human trail: `docs/curation/hk/<source-id>.md` — DB remains authoritative for badges.

---

## 6. First curated slice

**None of these are VERIFIED in this design document.** Historical Track 01 / AE evidence is desk research only.

### First public five (target)

| # | Proposed id | Ref | Pattern |
|---|---|---|---|
| 1 | `HK-MTR-NEXTTRAIN` | HT-07 · AE-01 | JSON + required params |
| 2 | `HK-CTB-COMPANY` | HT-04 | Open JSON |
| 3 | `HK-CSD-115-01011` | ST-02 | Stats JSON + params |
| 4 | `HK-TD-TRAFFIC-CSV` | HT-01 | CSV download |
| 5 | `HK-HA-AE-ATTND` | HT-19 · AE-04 | Open JSON success / freshness |

**Sixth if capacity:** `HK-HKO-CURR-WX` (HT-09, RSS/XML).

### Excluded from first public five

| Id | Ref | Disposition |
|---|---|---|
| `HK-LANDSD-CSDI-PORTAL` | HT-13 · AE-03 | **Internal teaching / Batch 2 only.** Not in first public curated slice. May exist unpublished or in test fixtures with strong “portal ≠ data file” framing when later published. |

### Publish policy (first slice)

- Public curated listings: derived trust **VERIFIED** only (plus sample fixtures remaining labelled sample).  
- **OBSERVED** and **UNPUBLISHED** curated rows: not in the first public slice (`published=false` or filtered out).  
- **STALE** may appear later after a previously VERIFIED row expires; first ship should start VERIFIED.  
- Drop candidates rather than weaken Bar B. Minimum shippable public curated set: **5** with real qualifying evidence — or fewer if evidence fails.  
- No key-gated sources in Increment 4.

Publisher / URL / terms / gap details for the five (+ HKO + HT-13 disposition) remain as in the pre-errata shortlist research; HT-13 stays documented as Batch 2 teaching case only.

---

## 7. UI (minimum)

D-017 skills at implementation time. D-011 wins on truth.

| Surface | Requirement |
|---|---|
| Discover cards | Trust badge from derivation; never Verified for sample; evaluation chip for curated |
| Sample cards | Existing sample labelling |
| Curated VERIFIED cards | Trust + optional “Checked … · fresh until …” from **representative check** |
| Detail — sample | Keep illustrative notice |
| Detail — curated | **No** sample-only “illustrative fixture” banner; show trust + non-guarantee when VERIFIED/STALE |
| Verification section | Snapshots from representative complete check (`docs_url_snapshot`, licence snapshots, `checked_at`, `fresh_until`, `checked_by`, linked run id) |
| Evidence history | Checks newest-first; Expired flag when `now > fresh_until` |
| STALE copy | Verification expired — re-check before relying |

Non-guarantee phrase (VERIFIED/STALE):

> Verified means KnowTheShape recorded documentation and a local BYOK observation within the freshness window. It does not guarantee the publisher will succeed for you.

---

## 8. Acceptance tests

| ID | Case | Expect |
|---|---|---|
| T1 | No complete check | Not VERIFIED |
| T2–T4 | Missing publisher / docs / licence flags | complete rejected |
| T5 | Missing `evaluation_run_id` on complete | rejected (DB/app) |
| T6 | Cross-source run | rejected (composite FK) |
| T7 | Sample run linked | rejected (app) |
| T8 | Valid fresh complete | VERIFIED |
| T9 | Expired complete only | STALE |
| T10 | Re-verification append | history +1; latest fresh wins |
| T11 | Evaluation FAIL + fresh complete | VERIFIED + FAIL both visible |
| T12 | `record_kind=sample` | Always SAMPLE |
| T13 | `fresh_until` null on complete | rejected |
| T14 | Cross-source insert | fail closed |
| T15 | Discover sample vs curated | Correct badges |
| T16 | STALE detail copy | Expired messaging |
| T17 | Credential redaction | still strips keys |
| T18 | Incomplete newer check + older fresh complete | VERIFIED |
| T19 | Older fresh complete + newer expired complete | VERIFIED |
| T20 | Run older than ttl/2 before `checked_at` | insert rejected |
| T21 | Curated detail | No sample-only banner |
| T22 | Composite FK | DB rejects cross-source |
| T23 | First public list | No OBSERVED curated; no HT-13 public |

---

## 9. Implementation sequence (summary)

See plan: [2026-11-13-increment4-evidence-backed-curated-sources.md](../plans/2026-11-13-increment4-evidence-backed-curated-sources.md).

High level: types + derivation tests → migration (composite FK + columns) → verification repository → retire `canDisplayAsVerified` trust proxy → UI → ops path for local BYOK → curate ≥5 when implementing → E2E → docs.

---

## 10. Risks and owner decisions

### Risks

| Risk | Mitigation |
|---|---|
| Desk research as verification | Historical notes ≠ checks |
| VERIFIED misread as “works for me” | Non-guarantee copy |
| Silent freshness extension | Append-only; no `fresh_until` UPDATE |
| Cross-link / sample runs | Composite FK + app validator |
| Pad count | Drop rows; don’t lower Bar B |
| SSRF via server probes | Forbidden this increment |
| Legacy `recordKind === "verified"` | Remove in `verification.ts` / `catalog.ts` |

### Owner decisions (status after 2026-11-13 authorization)

| Item | Status |
|---|---|
| Spec Errata | **Approved** (this document) |
| Implementation **plan** | **Authorized to write** (separate file) |
| Implementation **code** | **Not approved** |
| TTL 30/90 | **Accepted** |
| HT-13 in first public five | **Excluded** |
| Publish OBSERVED in first slice | **No** |
| Key-gated in I4 | **Deferred** |
| Formalize Bar B in decision log | Optional; not done |

### Governance

D-011 / D-014 / D-024 unchanged. Experiment 1 **0/10 deferred**. Engineering ≠ demand proof.

---

## Document control

| Field | Value |
|---|---|
| Spec | `docs/superpowers/specs/2026-11-13-increment4-evidence-backed-curated-sources-design.md` |
| Review | `docs/superpowers/reviews/2026-11-13-increment4-design-review.md` |
| Plan | `docs/superpowers/plans/2026-11-13-increment4-evidence-backed-curated-sources.md` |
