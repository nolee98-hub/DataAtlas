# Increment 4 Final Acceptance Hardening — Completion Report

**Date:** 2026-11-13  
**Authorization:** Owner-approved hardening of three Important findings only  
**Branch:** `main`  
**HEAD (unchanged):** `7edebc47a7167d3b620e1ba071a8cc32789a4756`  
**Working tree:** Remains uncommitted (no commit, push, deploy, or production operation)

This report does **not** declare unconditional Final Acceptance. Owner decides after evidence review.

**Later owner status (pointer only; body below is historical):** Increment 4 was **ACCEPTED** on 2026-11-13 as Owner Decision **D-026** with residuals. Record: [`../../product/increment4-final-acceptance-2026-11-13.md`](../../product/increment4-final-acceptance-2026-11-13.md).

Experiment 1 remains **0/10 Deferred**.

---

## 1. Summary of the three findings

| # | Finding | Disposition |
|---|---|---|
| 1 | Publish checked attestation row presence without recomputing `content_digest` vs payload | **Addressed** — publish-time digest integrity + recursive key-sort canonicalization for jsonb round-trip |
| 2 | Missing adversarial tests for cross-source refs and concurrent same-`observationId` ingest | **Addressed** — tests + minimal concurrency conflict handling |
| 3 | Doc drift (assessment-and-plan, README curation command, remediation-completion Postgres status) | **Addressed** — three files synchronized; post-review contradictions in §6/§9/§10/actions closed |

---

## 2. Files changed and reasons

| File | Reason |
|---|---|
| `web/src/lib/attestation.ts` | `digestFromPersistedPayload`; `canonicalizeJsonValue` (recursive key sort); digest uses sorted `requestParams` |
| `web/src/lib/attestation.test.ts` | Key-order independence unit test |
| `web/src/lib/publication.ts` | `assertAttestationDigestIntegrity`; publish re-reads attestation + verifies digest inside transaction; concurrent unique (`23505`) → idempotent resolve |
| `web/src/lib/publication.test.ts` | Digest match/mismatch/missing/malformed; multi-key jsonb round-trip publish; concurrent ingest |
| `web/src/lib/verification-repository.test.ts` | Cross-source app rejection; composite FK raw-insert rejection |
| `docs/engineering/assessment-and-plan.md` | Remediation + owner Postgres evidence; hardening implemented; Final Acceptance is owner decision |
| `web/README.md` | Require `--sealed-dir`; document optional `--publish` and suspend script |
| `docs/superpowers/reviews/2026-11-13-increment4-remediation-completion.md` | §7 Postgres owner PASS; §6/§9/§10/actions aligned (probe PASS vs product migrate NOT VERIFIED; current HEAD) |
| `docs/superpowers/reviews/2026-11-13-increment4-final-acceptance-hardening-completion.md` | This report |

`web/scripts/probe-composite-fk.mjs` was **not** modified (hash `8c2211330dbbb4c33e272a64a2e50fde69abd0a8`).

---

## 3. Digest verification design and integrity limitations

**Design**

1. Ingest stores `content_digest = observationContentDigest(sealed)` and payload containing the sealed fields.
2. `observationContentDigest` stringifies a fixed field order and recursively sorts object keys inside `requestParams` via `canonicalizeJsonValue`, so digests survive Postgres/PGlite `jsonb` key reordering on read.
3. Publish loads the representative run’s attestation inside a DB transaction, then calls `assertAttestationDigestIntegrity`.
4. That helper refuses empty digest; recomputes via `digestFromPersistedPayload` (same schema parse + same canonicalizer + sha256); compares equality; never overwrites digest.

**Post-review fix:** Independent review found unmodified multi-key `requestParams` failed publish after jsonb round-trip because ingest hashed in-memory key order while publish hashed reordered keys. Canonicalization now sorts recursively on both sides.

**Migration note:** Digests written before key-sort canonicalization may not match recomputation for multi-key `requestParams`. Suspended HK sources already require fresh sealed ingest before `--publish`; re-ingest under the sorted digest algorithm.

**Limitations (explicit)**

- Detects payload-only tampering when the digest column is left unchanged.
- Does **not** stop a privileged DB actor who can rewrite both payload and digest.
- No signatures, key management, or hash chains (out of authorization).

---

## 4. Cross-source test results

Executed this session (`npx vitest run src/lib/verification-repository.test.ts`):

| Test | Result |
|---|---|
| rejects cross-source evaluation run at application layer | **PASS** |
| rejects cross-source pair at database composite FK layer | **PASS** |

App throws `/cross-source/`; raw insert leaves zero rows for the foreign source id.

---

## 5. Concurrent ingestion test results

Executed this session:

| Test | Result |
|---|---|
| handles concurrent ingest of the same observationId without duplicates | **PASS** |

Outcome: both callers receive defined results; exactly one attestation row and one complete check. Unique conflict on `observation_attestations_observation_id_uidx` is mapped to idempotent resolve when a complete check exists.

---

## 6. Regression results (executed this session)

| Command | Result |
|---|---|
| Focused attestation/publication/verification | **PASS** — 19 tests (includes multi-key jsonb + key-order unit) |
| `npx vitest run` | **PASS** — 8 files, **58** tests |
| `npm run typecheck` | **PASS** — exit 0 |
| `npm run build` | **PASS** — Next.js 16.4.6 |
| `npm run test:e2e` | **PASS** — 2/2 |

PostgreSQL probe: **not rerun** (probe file unchanged; prior owner-provided evidence retained).

---

## 7. Independent review findings and disposition

Independent reviewer: [Review hardening findings](21e9b84c-3afa-4c5d-b6e3-d21b4738417a) (read-only; separate session).

**Reviewer assessment:** Needs fixes before owner re-acceptance.

| Severity | Finding | Disposition |
|---|---|---|
| Important | Unmodified multi-key `requestParams` fail publish after jsonb key reorder | **Fixed** — recursive key sort in `observationContentDigest`; unit + publish round-trip tests added; focused tests green |
| Important | Remediation §6/§9/§10/actions and assessment-and-plan contradicted §7 probe PASS / hardening-done state | **Fixed** — docs aligned; historical 49-test / `0db5ce0` / “re-run probe” wording superseded |
| — | Cross-source + concurrent ingest | Reviewer **PASS** — no code change required |
| Minor | Concurrent path does not re-compare replay payload digest | Accepted residual; outside acceptance bar (existing complete-check idempotency contract) |

**Builder does not self-approve.** Owner may request a fresh independent pass after these fixes before Final Acceptance.

---

## 8. Documentation synchronization results

| Document | Change |
|---|---|
| `assessment-and-plan.md` | Hardening marked implemented; Final Acceptance reserved for owner |
| `web/README.md` | `--sealed-dir` required; no bypass command |
| `remediation-completion.md` | §7 probe PASS retained; §6 counts labeled historical; §9 splits probe PASS vs product migrate NOT VERIFIED; §10 HEAD `7edebc47`; recommended actions no longer ask to re-run probe |

---

## 9. Git branch, HEAD, working-tree status

| Item | Value |
|---|---|
| Branch | `main` |
| HEAD | `7edebc47a7167d3b620e1ba071a8cc32789a4756` |
| Remoteness | ahead of `origin/main` by 2 (pre-existing) |
| Hardening + remediaion | **Uncommitted** |
| Commit / push | **None** under this authorization |

---

## 10. Remaining limitations and release blockers

| Item | Status |
|---|---|
| Privileged actor rewriting payload **and** digest | Residual integrity limit (documented) |
| Full product schema migrate on PostgreSQL | **NOT VERIFIED** by probe |
| Pre-canonicalization multi-key digests | May need re-ingest before publish |
| Fresh non-builder Final Acceptance re-inspection | Owner / process |
| Unrelated `prototype/index.html` commit on HEAD | Untouched |
| Experiment 1 | 0/10 Deferred |

---

## 11. Explicit non-ops confirmation

No git commit, push, merge, rebase, reset, stash, or branch creation occurred.  
No production database operation, deployment, or publisher probing occurred.  
No O1–O5 policy changes, new trust states, or accounts/MCP/payments/proxy scope were introduced.
