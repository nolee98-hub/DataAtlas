# Increment 4 Remediation Plan (F13–F18)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task **only after explicit owner authorization**. Steps use checkbox (`- [ ]`) syntax for tracking. This plan was written under a **planning-only** grant; do not execute until the owner authorizes implementation.

**Goal:** Close Critical F13 and related F15–F18 so public VERIFIED badges rest on append-only, non-replayable evidence and consistent Trust UI.

**Architecture:** Keep Trust derivation pure and Evaluation separate. Move curation behind repository APIs that are append-only and attestation-gated. Share one representative-check helper between derive and VerificationPanel. Publication is an explicit step after deriveTrustStatus === VERIFIED, never bundled with destructive deletes.

**Tech Stack:** Existing `web/` Next.js · TypeScript · Zod · Drizzle · PGlite/Postgres · Vitest · Playwright.

**Assessment:** [`../reviews/2026-11-13-increment4-remediation-assessment.md`](../reviews/2026-11-13-increment4-remediation-assessment.md)

**Decision status (2026-11-13):** O1 Shape B, O2 A, O3 D2, O4 E2, and O5 A are **OWNER APPROVED**. Record: [`../reviews/2026-11-13-increment4-owner-decisions-o1-o5.md`](../reviews/2026-11-13-increment4-owner-decisions-o1-o5.md). **Implementation authorization is not granted.** Do not execute this plan until that separate authorization exists. Gate tables below that still say “before owner chooses” describe the pre-approval plan. The chosen options are now fixed in the decision record.

## Global Constraints

- BYOK · no proxy · no credential custody · no accounts · no MCP · no payments · no automated upstream probing in the product runtime.
- Do not invent verification evidence.
- Do not silently unpublish sources without owner O1 authorization.
- Trust Status remains independent of Evaluation Status.
- Append-only `verification_checks` and curated `evaluation_runs` under normal ops.
- TDD: failing tests first for each task.
- Before UI work: load `frontend-design` and `frontend-ui-engineering` (+ accessibility checklist).
- After each task: run relevant tests; before claiming Increment 4 remediations done: independent-review round + release-gate bars.
- Related non-scope unless owner expands: F12 journal, F3/F4 test debt, F10 CLI review (call out as follow-ups).

---

## File map (expected)

| File | Responsibility |
|---|---|
| `web/src/lib/trust/derive.ts` | Representative-first drift (F16) |
| `web/src/lib/trust/representative.ts` (new or colocated) | Shared selector for derive + UI |
| `web/src/lib/verification-repository.ts` | Append-only writes; TTL cap; no deletes |
| `web/src/lib/publication.ts` (new) | Explicit publish gate: derive VERIFIED + checklist flags |
| `web/scripts/curate-hk-first-slice.ts` | Stop wiping; require sealed observation input; call publication API |
| `web/src/lib/catalog.ts` / `catalog-service.ts` | Public visibility helpers (F17 after O3); chip data (F18b) |
| `web/src/components/VerificationPanel.tsx` | Representative snapshots (F6 with F16) |
| `web/src/components/SourceCard.tsx` | Ledger-backed chips if E2 |
| `web/src/app/page.tsx` | Conditional sample/verified chrome (F15) |
| `web/src/lib/trust/derive.test.ts` | F16 cases |
| `web/src/lib/verification-repository.test.ts` (new) | F13/F18a fail-closed |
| `web/src/lib/publication.test.ts` (new) | Publish gate |
| `web/src/lib/catalog.test.ts` | F15/F17 helpers |
| Optional e2e | Mixed labels; STALE detail if D2 |

---

## Owner gates before / during implementation

| Gate | When | Options |
|---|---|---|
| **O1** | Before any publish/unpublish ops | Suspend five public sources Y/N |
| **O2** | Before Task 1 complete | Attestation: sealed observation JSON file path required · OR forbid script publish entirely (manual SQL forbidden) · OR other owner-defined sealed format |
| **O3** | Before Task 5 | F17: D1 / D2 / D3 |
| **O4** | Before Task 3b | Chips E2 (ledger) default vs E1 (relabel) |
| **O5** | Optional | Confirm F16 Alt A (default in this plan) |

If O2/O3 missing at implementation time: stop at the gated task; do not invent policy.

---

## Task 1: F13 — Evidence and publication integrity

**Risk:** Critical  
**Owner approval:** Implementation auth + **O2** (attestation). **O1** for any suspension.  
**Dependencies:** None  
**Files:** `verification-repository.ts`, new `publication.ts`, `curate-hk-first-slice.ts`, new tests  
**DB impact:** No schema required if deletes are removed in app layer; optional later DB revoke of DELETE grants out of scope.  
**API impact:** None (no public write API).  
**UI impact:** None directly.  
**Security impact:** Stops fabricated freshness and history wipe.  
**Existing data:** Do not delete current checks. Do not auto-unpublish.  
**Rollback:** Revert PR; ledger rows appended during failed rollout remain (safe).

### Root cause (locked)

Script deletes history, inserts hardcoded observations with clock `NOW`, derives VERIFIED, sets `published=true` without in-process observation artifact.

### Proposed fix

1. **Append-only:** Remove delete loops from curation script. Repository must not expose delete. Corrections = new evaluation run + new complete check.
2. **Sealed observation input (O2):** Script (or successor) reads operator-supplied observation JSON (sanitized) written by a separate capture step the operator ran; refuse embedded literal success payloads as the sole evidence. Minimum fields: those already required by `EvaluationObservation`, plus `capturedAt` that must equal `observedAt` and must not be rewritten to `Date.now()` inside the publisher. Prefer requiring `responseSummary` / content fingerprint fields already produced by evaluate path.
3. **Split publish:** `requestPublish(sourceId)` (or equivalent) loads runs+checks, runs `deriveTrustStatus`, sets `published=true` only if VERIFIED; otherwise throws. Never publish inside the same function that inserts observations unless a single DB transaction commits evidence first then publish, and never deletes.
4. **Idempotent re-run:** If latest evidence already yields VERIFIED and published, exit 0 without wiping. New observation only when operator supplies a new sealed file.
5. **Transactions:** Where the driver supports it, wrap insert run + insert check in one transaction; publish in a second step after derive succeeds.

### Test requirements (write failing first)

- [ ] **Step 1:** Add `verification-repository.test.ts` — delete not available; insertCompleteCheck still rejects sample/cross-source/Bar B/ttl/2.
- [ ] **Step 2:** Add publish-gate tests — cannot publish without VERIFIED; cannot publish if only hardcoded path without sealed input (script unit or integration with fixture file).
- [ ] **Step 3:** History length non-decreasing across two curation attempts with two sealed files.
- [ ] **Step 4:** Implement repository/publication changes to pass.
- [ ] **Step 5:** Rewrite `curate-hk-first-slice.ts` to remove deletes; load sealed observations; call publish gate.
- [ ] **Step 6:** Run vitest for new + derive tests. Do **not** run destructive re-curate against prod evidence without O1.

### Acceptance criteria

- Normal ops cannot delete curated checks/runs.
- Publish requires derive VERIFIED from ledger state.
- Replay without new sealed observation cannot extend `fresh_until`.
- Failed publish leaves prior evidence intact.
- Independent reviewer can cite tests that fail if deletes return.

### Recovery

If a bad publish occurred historically: owner O1 may unpublish; re-attest with sealed files; append new checks. Do not invent GETs.

---

## Task 2: F16 (+ F6) — Representative drift and UI

**Risk:** Medium (correctness)  
**Owner approval:** Default Alt A; confirm O5 if desired  
**Dependencies:** Prefer after Task 1 so publish path uses fixed derive  
**Files:** `derive.ts`, `derive.test.ts`, `VerificationPanel.tsx`, optional `representative.ts`, `catalog-service` if needed  
**DB / API:** None  
**UI:** Verification panel snapshots  
**Existing data:** Single-check sources unchanged  

### Root cause (locked)

`freshComplete` filters by snapshot match on **all** rows; Spec requires in-window set → pick representative → then snapshot match.

### Proposed fix (Alt A)

```text
inWindow = complete where now <= fresh_until, sorted by order key
if inWindow empty:
  complete nonempty → STALE else OBSERVED/UNPUBLISHED
representative = inWindow[0]
if snapshotsMatch(representative, source) → VERIFIED
else → STALE  # complete nonempty
```

Export the same representative picker for `VerificationPanel` (fix F6). Incomplete/rejected ignored. T18/T19 remain green with updated assertions that name representative id.

### Test requirements

- [ ] **Step 1:** Failing unit — newer in-window drifted, older matches → expect `STALE`.
- [ ] **Step 2:** Failing UI/unit — panel uses representative id’s snapshots when newer complete is expired.
- [ ] **Step 3:** Implement derive + panel.
- [ ] **Step 4:** Run `derive.test.ts`; fix T11 tautology only if touched (optional, not scope creep).

### Acceptance criteria

- Spec §3 drift bullet satisfied.
- Panel and derive share one selector.
- No migration.

### Rollback

Revert derive/UI commit.

---

## Task 3a: F18 — Cap `freshUntilOverride`

**Risk:** Medium  
**Owner approval:** None if cap = class TTL only (no new extension policy)  
**Dependencies:** Task 1 repository changes (same file)  
**Files:** `verification-repository.ts`, tests  

### Proposed fix

Reject override when `until > freshUntil(checkedAt, freshnessClass)` or when `until <= checkedAt` (existing). Do not add owner-exception notes unless O-decision invents them later.

### Test requirements

- [ ] Fail then pass: override beyond TTL rejected; at TTL accepted; malformed/past rejected.

### Acceptance criteria

Override cannot extend past 30/90 policy.

---

## Task 3b: F18 — Discover chips

**Risk:** Low–Medium  
**Owner approval:** **O4** (default E2)  
**Dependencies:** Stable attachTrust  
**Files:** `catalog-service.ts`, `types.ts`, `SourceCard.tsx`, tests  
**UI skills:** Required before SourceCard changes  

### Proposed fix

- **E2 (default):** When attaching trust, also attach latest curated evaluation `overallStatus` (and optionally app dimension) for card strip; keep sample fixtures as today.
- **E1:** If owner rejects E2, change strip labels to “Catalog summary” and stop implying ledger PASS.

### Test requirements

- [ ] Card/view helper: PARTIAL ledger ≠ PASS chip text for curated fixture.

### Acceptance criteria

No silent contradiction between chip and EvaluationPanel overall for curated sources (under E2).

---

## Task 4: F15 — Home / shortlist copy consistency

**Risk:** Medium (trust communication)  
**Owner approval:** None (copy consistency with existing statuses)  
**Dependencies:** Task 1 so Verified cards are meaningful  
**Files:** `page.tsx`, small helper in `catalog.ts`, tests  
**UI skills:** Required  

### Proposed fix

Compute from current result list:

- If any curated VERIFIED → results chrome must not say “All listings marked as sample”; use mixed copy (e.g. samples labelled Sample; curated show trust label).
- If sample-only → keep sample chrome.
- Soften hero “does not verify publishers” to match Trust non-guarantee language when VERIFIED present (do not claim live publisher success).

### Test requirements

- [ ] Unit for copy helper with mixed vs sample-only lists.
- [ ] Optional e2e assert absence of “All listings marked as sample” when a VERIFIED curated card is visible (needs seeded DB in e2e).

### Acceptance criteria

No contradictory SAMPLE-global + VERIFIED-card messaging.

### Rollback

Revert page/helper.

---

## Task 5: F17 — STALE / T16 public behaviour

**Risk:** Medium  
**Owner approval:** **O3 required** before coding  
**Dependencies:** Task 2 (representative STALE messaging)  
**Files:** `catalog.ts`, `catalog-service.ts`, `sources/[id]/page.tsx`, tests  

### Proposed fix (by owner choice)

| O3 | Implementation |
|---|---|
| D1 | Keep VERIFIED-only public; document T16 as ops-only; remove or gate STALE panel behind non-public tooling (none today → docs only) |
| D2 | `listCatalogSources` stays VERIFIED-only; `getCatalogSource` allows `published && trust ∈ {VERIFIED,STALE}`; detail shows STALE copy, never Verified badge |
| D3 | Extend `isPublicCatalogEntry` to STALE with distinct label — **requires plan amendment acknowledgment** |

### Test requirements

- [ ] Matrix rows for chosen Di only.
- [ ] STALE never maps to `publicLabel` Verified.

### Acceptance criteria

Owner-chosen Di met; no accidental Verified for STALE.

### Rollback

Revert visibility helpers.

---

## Task 6: Verification and independent review (close remediations)

**Risk:** Process  
**Dependencies:** Tasks 1–5 as authorized  

- [ ] Run `npx vitest run`, typecheck, build, e2e.
- [ ] Run FK probe if F12 also authorized (else note residual).
- [ ] Fresh independent-review round on remediation commits only.
- [ ] Update `project-status.md` and audit follow-up note: which findings closed.
- [ ] **Do not** claim H01/H02 or Experiment 1 progress.

### Acceptance criteria

- F13 Critical closed with tests.
- F15–F18 closed or explicitly deferred with owner waiver + revisit trigger.
- Release-gate: no INTRODUCED High/Critical open on remediation subject.

---

## Cross-task execution order

1. Owner O1/O2 (and optional O5).  
2. Task 1 (F13).  
3. Task 2 (F16+F6).  
4. Task 3a (override cap) then Task 3b after O4.  
5. Task 4 (F15).  
6. Owner O3 → Task 5 (F17).  
7. Task 6 verification + independent review.

Do not merge Task 1 without removing destructive deletes even if attestation format is temporarily “manual sealed file only”.

---

## Per-finding summary table

| ID | Root cause | Fix | Files | DB | UI | Data impact | Tests | Deps | AC | Rollback | Risk | Owner |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| F13 | Wipe+hardcode+clock publish | Append-only + sealed obs + publish gate | repo, publication, curate script | none required | none | no auto-unpublish | repo+publish+history | — | no wipe; no replay window | revert | Critical | O1,O2 |
| F16 | Any-match drift | Representative-first | derive, tests, panel | none | panel | none | derive T16 cases | after F13 | Spec §3 | revert | Medium | O5 opt |
| F18a | Uncapped override | Cap to TTL | verification-repository | none | none | none | override matrix | w/ F13 | no bypass | revert | Medium | — |
| F18b | Static chips | E2 ledger (or E1 label) | catalog-service, SourceCard | none | card | none | chip vs ledger | O4 | consistent | revert | Low–Med | O4 |
| F15 | Static “all sample” | Conditional copy | page, catalog helper | none | home | none | copy helper | after F13 | no contradiction | revert | High | — |
| F17 | VERIFIED-only vs T16 | D1/D2/D3 | catalog-service, detail | none | detail/list | visibility | Di matrix | O3, after F16 | chosen Di | revert | Medium | O3 |

---

## Follow-ups (not in this plan’s five findings)

Record for owner; do not silently expand:

- F12: add `0002` to Drizzle journal; Postgres FK probe.
- F3/F4: setup.ts preserve test; verification-repository suite completeness.
- F10: independent-review CLI availability.
- Licence snapshot accuracy for HA/C&SD (ops checklist quality).

---

## Stop condition for planning

This plan is complete for implementation handoff. **No code was changed under the planning authorization.** Implementation agents must wait for explicit owner go, including O1–O5 as applicable.
