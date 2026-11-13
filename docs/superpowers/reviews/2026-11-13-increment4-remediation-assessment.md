# Increment 4 — Remediation Assessment (F13–F18)

**Date:** 2026-11-13  
**Mode:** Investigation and planning only. **No remediation implemented.**  
**Decision status (2026-11-13):** O1 Shape B, O2 A, O3 D2, O4 E2, and O5 A are **OWNER APPROVED** in [`2026-11-13-increment4-owner-decisions-o1-o5.md`](./2026-11-13-increment4-owner-decisions-o1-o5.md). **Implementation authorization is not granted.** Sections below that still list O1–O5 as open questions are historical analysis, not the current approval state.  
**Audit baseline:** [`2026-11-13-increment4-implementation-standards-audit.md`](./2026-11-13-increment4-implementation-standards-audit.md)  
**Execution plan:** [`../plans/2026-11-13-increment4-remediation-plan.md`](../plans/2026-11-13-increment4-remediation-plan.md)  
**Authority:** Decision log (D-014) · Increment 4 Design Spec + Errata · Implementation Plan · merged audit.

---

## 1. Skills loaded and applied

| Skill | Role |
|---|---|
| `using-superpowers` | Skill-first workflow |
| `systematic-debugging` | Phase 1–3 root cause before any fix proposal |
| `independent-review` / `intended-vs-implemented` / `code-review-and-quality` | Re-verify findings against code and design |
| `writing-plans` | Sequenced remediation plan |
| `derive-tests` / `test-harness` / `test-driven-development` | Regression matrix and TDD shape (plan only; no tests written) |
| `security-audit-static` | Evidence/publication integrity |
| `requesting-code-review` / `receiving-code-review` | Independent review requirements for future fixes |
| `verification-before-completion` / `release-gate` | Objective done / ship bars |

KnowTheShape decisions override generic skill defaults. Experiment 1 remains deferred. No new decision IDs invented.

---

## 2. Repository baseline

| Item | Value |
|---|---|
| HEAD (last commit) | `0db5ce0` |
| Increment 4 | Uncommitted working tree + untracked files |
| Audit verdict | PASS WITH CONDITIONS |
| Read-only source list (this session) | Five curated `published=true`: `HK-MTR-NEXTTRAIN`, `HK-CTB-COMPANY`, `HK-CSD-115-01011`, `HK-TD-TRAFFIC-CSV`, `HK-HA-AE-ATTND`; `verification_checks=5` |

No application code, schema, migrations, tests, evidence, or publication flags were modified during this assessment.

---

## 3. Findings verified against actual code

All five in-scope findings remain **confirmed** after re-inspection. Supporting High findings F6 (representative UI) and F12 (Postgres journal) are noted as related but out of the owner’s F13–F18 planning list except where they block a safe F13/F16 fix.

| ID | Severity | Status |
|---|---|---|
| F13 | Critical | Confirmed |
| F15 | High | Confirmed |
| F16 | Medium | Confirmed (design rule is clear enough to implement; see §4) |
| F17 | Medium | Confirmed product/design tension; **owner decision required** |
| F18 | Medium | Confirmed (two sub-issues) |

---

## 4. Root-cause analysis

### F13 — Publish / replay / evidence history

**What goes wrong for the person:** A catalog reader can see a public Verified badge whose freshness window was minted by replaying hardcoded HTTP results, without any publisher call in that process, and prior ledger rows for that source can be destroyed.

**Publication / VERIFIED entry points found:**

| Path | Creates evaluation run | Creates complete check | Sets `published=true` | Deletes history |
|---|---|---|---|---|
| `web/scripts/curate-hk-first-slice.ts` | Yes (hardcoded obs) | Yes | Yes | **Yes** (checks then runs by `sourceId`) |
| `verification-repository.insertCompleteCheck` | No | Yes (append) | No | No |
| `evaluation-repository.insertFromObservation` | Yes | No | No | No |
| `setup.ts` | Sample only | Deletes sample-scoped only | No curated publish | Sample-scoped |
| HTTP app routes | None found under `web/src/app/api` | — | — | — |

**Root cause (layered):**

1. **Attestation gap.** The only operator publish path embeds observation literals (`httpStatus: 200`, `applicationOk: true`, notes citing “local GET 2026-11-13”) and sets `observedAt` / effective check time from process clock (`NOW = new Date().toISOString()` at script start; `insertCompleteCheck` defaults `checkedAt` to `new Date()`). There is no in-process fetch, no required external observation artifact, and no content-hash binding to a captured response.
2. **Destructive idempotency.** Lines 313–319 delete all `verification_checks` and `evaluation_runs` for the source before insert. That violates Design Spec append-only verification history and erases prior evidence.
3. **Coupled publish.** Same script flips `published=true` after local `deriveTrustStatus === "VERIFIED"` with no separate publication gate object, no transaction wrapping delete+insert+publish, and no refusal if evidence is replayed.
4. **Repository incompleteness (enabler).** `createVerificationRepository` exposes only `insertCompleteCheck` and `listForSource`. No append-only incomplete/rejected path, no “forbid delete” policy, no publish API. Raw Drizzle deletes bypass repository discipline.

**Hypothesis (tested by inspection):** F13 is not a derive bug. Derive correctly turns complete+fresh+matching rows into VERIFIED. The defect is that **untrusted inputs and destructive writes** can manufacture those rows.

**Not a root cause:** Public catalog filter (`isPublicCatalogEntry`) correctly requires `published && VERIFIED`. Cross-source FK and sample-run rejects in the repository still hold for normal inserts.

**Guarantees a correct design must provide:**

- Publication requires a qualifying complete check linked to a same-source valid curated run.
- Replay of hardcoded script payloads cannot mint a *new* freshness window without an explicit new observation artifact (or owner-approved attestation format).
- Checks and curated runs are append-only under normal ops; corrections = new rows.
- Invalid/incomplete observations cannot silently qualify.
- Repeated publish is safe (idempotent no-op or append + re-evaluate), never wipe.
- Failures cannot leave half-deleted evidence + published true (transaction or ordered fail-closed steps).

### F16 — Representative check and drift

**What goes wrong:** Live docs/licence can drift from the *latest* in-window check while an *older* in-window check still matches; trust stays VERIFIED.

**Design Spec §3 (normative algorithm + clarifications):**

- Build `complete`, then in-window set by `now <= fresh_until`.
- Representative = first of in-window set by `checked_at DESC, created_at DESC, id DESC`.
- Drift clarification: if live URLs differ from **representative** snapshots → must **not** remain VERIFIED (STALE if any complete exists).
- Incomplete/rejected never demote a still-fresh VERIFIED.
- Step 6’s “STALE only when every complete is past `fresh_until`” describes the **expiry** path; it does not override the separate drift bullet.

**Current code (`derive.ts:133-138`):** filters completes by freshness **and** snapshot match, then VERIFIED if any remain. That implements “any matching fresh check”, not “representative must match”.

**Also related (F6):** `VerificationPanel` sorts by `checkedAt` only and ignores `selectRepresentativeCheck`, so UI can disagree with derive even after F16 is fixed unless both share one selector.

**Owner decision?** Not required for the drift rule itself. Faithful implementation of the representative + drift clarification is enough. Optional clarification doc note: step 6 expiry wording vs drift STALE.

**Alternatives (if owner rejects representative-only drift):**

| Alt | Behaviour | Risk |
|---|---|---|
| A (recommended) | Representative in-window check must match snapshots → else STALE | Matches Spec §3 drift bullet |
| B | Any matching fresh check → VERIFIED (current) | Allows stale docs on the newest check |
| C | All in-window checks must match | Stricter; may STALE more often |

Recommend **A**. No data migration. Existing five sources with a single complete check behave identically under A and B.

### F15 — Home / shortlist vs card labels

**Root cause:** Static marketing copy, not a trust-pipeline bug.

- Cards: `publicLabel(source, trustStatus)` → can show `Verified` (`SourceCard.tsx`).
- Home: unconditional “All listings marked as sample” (`page.tsx:179`); section “all sample labels” (`104-107`); hero “does not … verify publishers” (`56-59`).
- Partial truth at catalog-origin note (`page.tsx:69`) when origin is database.

**Shared model needed:** One helper for page-level copy based on whether the result set contains any curated VERIFIED (and any sample). Cards keep per-row `publicLabel`. No new product feature.

Frontend skills (`frontend-design`, `frontend-ui-engineering`) must be loaded before implementing UI copy/layout changes.

### F17 — STALE / T16 public reachability

**Conflict (confirmed):**

| Source | Rule |
|---|---|
| Plan / first public slice | Public curated list = **VERIFIED only** |
| Design §7 / T16 | STALE detail shows expiry messaging |
| Code | `isPublicCatalogEntry` requires VERIFIED; STALE → filtered / `notFound()` |

**Interpretations for owner decision:**

| Option | Meaning | Consequence |
|---|---|---|
| **D1** Maintainer-only STALE | Public never sees STALE; expired rows vanish | Matches plan VERIFIED-only; T16 becomes internal/ops only |
| **D2** Public STALE detail, not list | List stays VERIFIED-only; direct URL of previously published source shows STALE + non-guarantee, not Verified badge | Preserves T16; needs allowlist (e.g. `published && trust in {VERIFIED,STALE}` on detail only) |
| **D3** Public STALE on list + detail | STALE cards visible with distinct label | Expands first public slice beyond plan; needs explicit plan amendment |

**Recommendation for planning:** Prefer **D2** as the smallest way to honour both VERIFIED-only shortlist and T16, but **do not implement until owner chooses**.

Accurate public info without implying current VERIFIED: STALE label + existing non-guarantee + “Verification expired” copy; never `publicLabel` → `Verified` when trust is STALE.

### F18 — Freshness override and Discover chips

**`freshUntilOverride`:**

- Accepted only on `insertCompleteCheck` (`verification-repository.ts:103-107`).
- Validated only as `until > checkedAt`.
- No upper bound to class TTL (30d realtime / 90d periodic).
- Affects stored `fresh_until` → **trust derivation** (not display-only).
- Curate script does not pass override today; any future caller can.

**Root cause:** Missing policy enforcement at repository boundary. Design TTL is normative; override semantics are undocumented → propose bound to `freshUntil(checkedAt, class)` max unless owner invents an exception policy (do not invent here).

**Discover chips:**

- `SourceCard` eval strip uses denormalized catalog fields (`evalAppSuccess`, etc.), not latest `evaluation_runs.overallStatus`.
- Curation observations leave `coverageComplete: null` → engine often PARTIAL while card text says PASS-like strings.

**Smallest fix:** Either (E1) document chips as “catalog summary, not ledger” and stop implying they are evaluation results, or (E2) attach latest evaluation overall/dimensions in `attachTrust` / card props. Prefer **E2** only if plan Task 4 intended ledger-backed chips; otherwise E1 + copy tweak is smaller. Owner preference if ambiguous. Plan said Discover evaluation chip from ledger → treat E2 as intended.

---

## 5. Existing five-source impact

| Source id | DB (read-only) | Evidence under corrected F13 rules |
|---|---|---|
| HK-MTR-NEXTTRAIN | curated, published, 1 check expected | Checklist + script claim local GET 2026-11-13. Ledger holds sanitized observation + complete check. **No response body artifact** proving the GET. |
| HK-CTB-COMPANY | same | same |
| HK-CSD-115-01011 | same | same |
| HK-TD-TRAFFIC-CSV | same | same |
| HK-HA-AE-ATTND | same | same; licence snapshot is DATA.GOV.HK T&Cs while authority is HA |

**Integrity assessment:**

- Under **current** code, all five can be public VERIFIED if checks are in-window and snapshots match (measured: five curated published, five checks).
- Under **corrected** F13 rules (require in-process or sealed observation artifact), **historical honesty is uncertain**: the first run may have followed real GETs the same day; the code cannot prove it; any re-run would have wiped prior rows.
- F16 with a **single** complete check per source: **no behavioural change**.
- F18 override: **not used** on these inserts.
- F15: UI contradiction **affects** how these appear on Home today.
- F17: when windows expire, these five will **disappear** from public view rather than show STALE.

**Release risk classification:** Credible risk that Verified badges over-claim freshness if the script was re-run after 2026-11-13 without new GETs. **Recommend owner consider temporary publication suspension** until F13 fix + attestation policy are decided. **Do not auto-unpublish** in remediation planning or implementation without separate owner authorization.

**F13 remains a Critical release blocker** until a safe fix and regression tests are independently verified.

---

## 6. Cross-finding dependency map

```text
F13 (publish/replay/history)
  └─ blocks trustworthy VERIFIED for any source
  └─ enables F15 confusion (Verified cards exist)
  └─ must land before treating five sources as release-safe

F16 (representative drift) + F6 (UI representative)
  └─ shared selector module
  └─ independent of F13 for pure unit behaviour
  └─ after F13 so publish path uses same derive

F18a (freshUntilOverride cap)
  └─ repository boundary; do before any new writers
  └─ pairs with F13 publish redesign

F18b (Discover chips)
  └─ catalog-service / SourceCard; after derive stable

F15 (Home copy)
  └─ after public VERIFIED semantics stable (post-F13 policy)
  └─ needs frontend skills at implement time

F17 (STALE public)
  └─ owner decision gate
  └─ after F16/F6 so STALE messaging uses representative snapshots
  └─ may touch isPublicCatalogEntry / getCatalogSource
```

**Recommended sequence (matches owner priority unless unsafe):**

1. F13  
2. F16 (+ fold F6 into same derive/UI selector task)  
3. F18a then F18b  
4. F15  
5. F17 (after owner decision)

Do not ship intermediate states that leave `curate-hk-first-slice.ts` able to wipe+republish while claiming F13 fixed.

Related out-of-list blockers for a full Increment 4 close (not expanded here): F12 Postgres journal, F3 setup preserve test honesty, F4 verification-repository tests, F10 independent-review CLI round.

---

## 7. Proposed remediation sequence (summary)

See the plan file for task checklists. High-level:

| Step | Finding | Fix shape |
|---|---|---|
| 1 | F13 | Append-only ledger; split evidence ingest from publish; require sealed observation input; remove destructive deletes; transactional publish gate |
| 2 | F16 (+F6) | Derive: in-window set → representative → snapshot match; UI uses same helper |
| 3 | F18 | Cap override to TTL; wire chips to evaluation ledger or relabel |
| 4 | F15 | Conditional Home/shortlist copy from result composition |
| 5 | F17 | Implement owner-chosen D1/D2/D3 |

---

## 8. Regression test matrix (derived; not implemented)

### F13

| Case | Type | Assert |
|---|---|---|
| Publish without sealed observation | unit/integration | Rejected |
| Replay hardcoded obs without new artifact | integration | No new freshness window / no publish |
| Delete checks via publish path | integration | Forbidden; history length non-decreasing |
| Repeat publish | integration | Idempotent or append-only; no wipe |
| Fail mid-transaction | integration | No published=true without complete check (or rolled back) |
| Invalid / sample / cross-source evidence | integration | Cannot reach VERIFIED+published |
| Traceability | integration | Prior check ids still queryable after correction |

### F16

| Case | Type | Assert |
|---|---|---|
| Representative selection order | unit | checked_at → created_at → id |
| Newer in-window drifted, older matches | unit | STALE (Alt A) |
| Incomplete newer does not demote | unit | VERIFIED (T18) |
| Expired newer, fresh older | unit | VERIFIED + representative is older |
| Expiry all complete | unit | STALE |
| UI shows representative snapshots | unit/component | Matches derive helper |

### F15

| Case | Type | Assert |
|---|---|---|
| Mixed sample + curated VERIFIED results | unit/e2e | No “all sample” chrome; cards labelled correctly |
| Sample-only results | unit | Sample copy OK |
| No contradictory SAMPLE+VERIFIED on same card | unit | `publicLabel` rules |

### F17 (depends on owner option)

| Case | Type | Assert |
|---|---|---|
| D1 | unit | STALE not in list or detail |
| D2 | unit/e2e | List excludes STALE; detail shows expiry, not Verified |
| D3 | unit/e2e | List shows Stale label, never Verified |

### F18

| Case | Type | Assert |
|---|---|---|
| Override > TTL | unit | Rejected |
| Override == TTL | unit | Accepted |
| Override <= checkedAt | unit | Rejected (existing) |
| Past / malformed | unit | Rejected |
| Chip vs ledger overallStatus | unit | Match if E2 chosen |

Also plan for: PGlite + Postgres where applicable; setup preserve calling real setup; five-source **read-only** regression (no destructive re-curate in CI).

---

## 9. Owner decisions required

| ID | Decision | Blocking |
|---|---|---|
| **O1** | Temporary suspension of the five published sources until F13 fixed? | Release communication; not code |
| **O2** | Observation attestation format for publish (sealed JSON from operator machine vs require live GET in script vs one-shot signed checklist) | F13 implementation |
| **O3** | F17 public STALE policy: D1 / D2 / D3 | F17 implementation |
| **O4** | Discover chips: ledger-backed (E2) vs explicitly non-ledger summary (E1) | F18b (default recommendation: E2 if Task 4 stands) |
| **O5** | Confirm F16 Alt A (representative drift) without redesign | Optional rubber-stamp; plan assumes A |

F16 Alt A and F15 copy fix do **not** need new product decisions if O5 defaults to Spec §3.

---

## 10. Risks and release blockers

| Blocker | Severity |
|---|---|
| F13 unfixed | **Critical** — Increment 4 must not claim evidence-backed public VERIFIED |
| Five sources may over-claim freshness | High — owner O1 |
| F12 Postgres `0002` journal (related) | High for dual-engine close |
| F17 undecided | Medium — blocks T16 honesty |
| Independent-review CLI still open (F10) | Medium process |

**Uncertainties:**

- Whether the five sources’ original GETs occurred (cannot prove from ledger alone).
- Whether `curate-hk-first-slice.ts` was re-run after first publish (history would be gone).
- Exact owner preference among D1/D2/D3 and attestation format O2.

---

## 11. Explicit non-implementation statement

**No remediation has been implemented.**  
No commits, pushes, schema changes, test writes, publication changes, evidence mutations, or Trust policy edits were performed under this authorization.

Await **explicit owner authorization** before executing [`2026-11-13-increment4-remediation-plan.md`](../plans/2026-11-13-increment4-remediation-plan.md).
