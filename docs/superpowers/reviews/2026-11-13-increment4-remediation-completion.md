# Increment 4 Remediation Completion Report (F13–F18)

**Date:** 2026-11-13  
**Authorization:** Owner formal implementation authorization for F13–F18 (same day).  
**Binding policy:** Owner Decisions O1–O5 APPROVED — [2026-11-13-increment4-owner-decisions-o1-o5.md](./2026-11-13-increment4-owner-decisions-o1-o5.md)  
**Plan:** [2026-11-13-increment4-remediation-plan.md](../plans/2026-11-13-increment4-remediation-plan.md)

---

## 1. Executive summary

Increment 4 remediation F13–F18 is **implemented locally** with TDD, full Vitest (49), typecheck, production build, and Playwright e2e (2). Independent code review found three Important issues; all three were fixed and re-tested.

**F13 Critical** integrity bypasses (wipe, hardcoded clock publish, publish without attestation) are closed in application code and tests.

**O1 Shape B** is active on the local PGlite catalog: the five HK curated sources are suspended from public discovery; known detail URLs remain accessible with non-Verified suspension copy.

**PostgreSQL composite-FK probe:** Owner-provided execution evidence (2026-11-13) recorded in §7. Earlier “NOT RUN” wording is **superseded**. Full product schema migration on PostgreSQL remains a separate limitation.

**Experiment 1** remains **0/10 Deferred**. No accounts, MCP, payments, proxy, or unrelated product scope were introduced.

**Git:** work is **uncommitted** on `main` (ahead of origin by 1 prior commit). No commit or push was created under this authorization.

---

## 2. F13–F18 implementation status

| ID | Policy | Status |
|---|---|---|
| F13 | Append-only ledger + O2 A structured attestation + publish gate | **PASS** |
| F16 / O5 | Representative-check-then-drift | **PASS** |
| F18a | Cap `freshUntilOverride` to class TTL | **PASS** |
| F18b / O4 E2 | Ledger-backed Discover chips | **PASS** |
| F15 | Home/shortlist Trust copy consistency | **PASS** |
| F17 / O3 D2 | VERIFIED-only list; STALE detail without Verified badge | **PASS** |
| O1 Shape B | List-hide + explanatory detail; five sources suspended locally | **PASS** (local DB) |

---

## 3. Files changed and important design decisions

### New

| File | Role |
|---|---|
| `web/src/lib/attestation.ts` | Sealed observation schema (`capturedAt === observedAt`) + content digest |
| `web/src/lib/publication.ts` | `ingestSealedObservation`, `requestPublish`, `requestSuspendVerification` |
| `web/src/lib/publication.test.ts` | Publish gate, append-only, suspend, restore, idempotent ingest |
| `web/src/lib/verification-repository.test.ts` | No-delete API surface; TTL override matrix |
| `web/src/lib/trust/representative.ts` | Shared representative selector export |
| `web/drizzle/0003_observation_attestations.sql` | Attestation table + `verification_suspended_at` |
| `web/scripts/suspend-hk-first-slice.ts` | O1 Shape B operator suspend for five HK ids |

### Rewritten / updated (selected)

| File | Change |
|---|---|
| `web/scripts/curate-hk-first-slice.ts` | No deletes; requires `--sealed-dir`; ingest + optional `--publish` |
| `web/src/lib/verification-repository.ts` | Reject override beyond class TTL |
| `web/src/lib/trust/derive.ts` | Representative then snapshot match (O5) |
| `web/src/lib/catalog.ts` / `catalog-service.ts` | D2 detail access; suspension; ledger chip fields |
| `web/src/components/SourceCard.tsx` | Ledger overall / required / format / checked |
| `web/src/components/VerificationPanel.tsx` | Representative snapshots + suspension copy |
| `web/src/app/page.tsx` | Conditional sample vs mixed Trust chrome |
| `web/src/app/sources/[id]/page.tsx` | Suspension notice; never Verified while suspended |
| `web/drizzle/meta/_journal.json` | Entries for `0002` and `0003` (closes F12 journal gap for drizzle-kit) |

### Design decisions

1. **O2 A** = structured `observation_attestations` rows linked by composite `(evaluation_run_id, source_id)`, distinct from admin `attested_at` / `attested_by`.
2. **Publish ≠ ingest.** Publish requires `deriveTrustStatus === VERIFIED` **and** attestation on the representative run.
3. **O1 restore** = per-source fresh sealed ingest + `requestPublish`, which clears `verification_suspended_at` only on success (not a batch restore).
4. **Ingest** prefers a DB transaction; idempotent re-run of the same `observationId` succeeds only when a complete check already exists.

---

## 4. Database schema and migration changes

| Migration | Content |
|---|---|
| `0002_increment4_verification_ledger.sql` | Existing I4 ledger (journal entry added) |
| `0003_observation_attestations.sql` | `sources.verification_suspended_at`; `observation_attestations` + unique indexes + composite FK to `evaluation_runs(id, source_id)` |

Applied locally via `applySqlMigrations` / `npm run db:setup` on PGlite.

---

## 5. Evidence preservation and publication-gate behaviour

| Behaviour | Result |
|---|---|
| Curation deletes history | **Removed** from curate script; verification repo exposes no delete API |
| Publish without VERIFIED | **Rejected** |
| Publish without attestation on representative run | **Rejected** |
| Replay same `observationId` without complete check | **Rejected** (incomplete ingest) |
| Replay same `observationId` with complete check | **Idempotent success** (no new freshness window) |
| Failed publish | Leaves prior evidence; does not set `published` |
| O1 suspend | `published=false` + `verification_suspended_at`; checks retained |
| O1 restore | New sealed obs + `requestPublish` clears suspension |

Local operator action executed: `scripts/suspend-hk-first-slice.ts` suspended all five HK curated sources on the local PGlite DB.

---

## 6. Test results (exact commands)

**Remediation session (historical):**

| Command | Result |
|---|---|
| `npx vitest run` (from `web/`) | **PASS** — 7 files, **49** tests |
| `npm run typecheck` | **PASS** — exit 0 |
| `npm run build` | **PASS** — Next.js 16.4.6 production build |
| `npm run test:e2e` | **PASS** — 2/2 Playwright discovery tests |

**Superseded for current working-tree counts:** Final Acceptance hardening added digest, concurrent, cross-source, and jsonb multi-key tests. Current suite size and latest run evidence live in [hardening completion](./2026-11-13-increment4-final-acceptance-hardening-completion.md) §6 (not 49).

---

## 7. PGlite and PostgreSQL verification (separate)

| Check | Status | Evidence class |
|---|---|---|
| PGlite composite FK (`node scripts/probe-composite-fk.mjs`) | **PASS** | Agent-executed earlier in remediation session |
| PostgreSQL composite FK | **PASS** | **Owner-provided** execution (not reviewer-rerun) |
| Dual-engine composite-FK capability gate | **PASS** | Both engines reported OK with exit 0 |
| Full product schema migrate on PostgreSQL (`0002`/`0003`) | **NOT VERIFIED** | Probe does not run product migrations |

**Owner-provided PostgreSQL probe (2026-11-13).** PostgreSQL **18.7**, host `127.0.0.1`, port `54329`, database `knowtheshape_test`, user `kn_test`. Reported output:

```text
PGlite composite FK: OK
Postgres composite FK: OK
PROBE_EXIT=0
```

**Probe semantics (inspected, not re-executed here).** Temporary `*_fk_probe` tables only; cleanup in `finally`; no product table mutation; no product migrations. Reviewer inspection of `web/scripts/probe-composite-fk.mjs` confirmed that behaviour. Do **not** read this PASS as PostgreSQL full product schema migration verification.

---

## 8. Independent review findings and resolutions

Reviewer: independent `generalPurpose` pass against uncommitted `web/` vs `0db5ce0` (F13 integrity + O1–O5).

| Severity | Finding | Resolution |
|---|---|---|
| Important | Suspended sources could not restore via publish gate | **Fixed** — `requestPublish` clears suspension on successful VERIFIED+attested publish; test added |
| Important | Crashed ingest treated as successful replay | **Fixed** — transaction preferred; “already attested” is success only with complete check; incomplete throws |
| Important | Discover Required/Format/Checked still static under ledger label | **Fixed** — chips driven from latest curated run dimensions / `evaluatedAt` |
| Minor | Empty shortlist said “all sample” | **Fixed** — requires `results.length > 0` |
| Minor | `NOT_TESTED` used success colour | **Fixed** — warn pattern includes `NOT_TESTED` |

**F13 integrity verdict (reviewer):** PASS for wipe / replay-without-attestation / silent wipe / Verified-while-suspended-or-STALE.

---

## 9. Remaining risks, limitations, release blockers

| Item | Status |
|---|---|
| Dual-engine composite-FK **capability** (probe tables) | **PASS** — PGlite agent-run + owner-provided Postgres 18.7 (`PROBE_EXIT=0`); see §7 |
| Full product schema migrate on PostgreSQL (`0002`/`0003`) | **NOT VERIFIED** — probe does not run product migrations (separate from dual-engine FK gate) |
| Historical pre-remediation evidence honesty | Unchanged uncertainty from original I4 audit; O1 suspension mitigates public Verified over-claim |
| Restoration of five sources | Requires per-source sealed files + `--publish`; **not** automatic |
| F3/F4/F10 residuals | Still follow-ups (not in F13–F18 scope) |
| Experiment 1 | **0/10 Deferred** — engineering progress ≠ demand proof |

**Superseded:** Earlier §9 wording that listed “Postgres dual-engine FK + migrate via drizzle journal” as **BLOCKED / NOT RUN** conflated the probe capability gate (now PASS per §7) with full product migrate (still NOT VERIFIED).

---

## 10. Git branch and commit status

**At remediation report close (historical):** HEAD was `0db5ce008f98112bb0752333d103a1084dc3961d`, ahead of `origin/main` by 1.

**Current working tree (hardening era — see hardening completion for authority):**

| Item | Value |
|---|---|
| Branch | `main` |
| HEAD | `7edebc47a7167d3b620e1ba071a8cc32789a4756` |
| Remote | ahead of `origin/main` by 2 (pre-existing; includes unrelated `prototype/index.html` commit on HEAD) |
| Remediaton + hardening | **Uncommitted** |
| Commit / push | **Not performed** under remediation or hardening authorizations |

---

## 11. Experiment 1

**Confirmed: Experiment 1 remains 0/10 Deferred (D-024).** No recruitment. No claim that remediation validates H01/H02.

---

## 12. Scope confirmation

No accounts, MCP runtime, payments, API proxy, credential custody, automated upstream probing in product runtime, or Experiment 1 bar changes were introduced.

---

## Recommended next owner actions

1. ~~Provide `DATABASE_URL` and re-run the composite-FK probe~~ — **Done** (owner-provided `Postgres composite FK: OK`, `PROBE_EXIT=0`, 2026-11-13). Do not re-run unless code/schema for the probe changes.
2. ~~Review hardening completion and decide Final Acceptance~~ — **Done** as Owner Decision **D-026** (2026-11-13): Increment 4 **ACCEPTED** with residuals. Record: [`../../product/increment4-final-acceptance-2026-11-13.md`](../../product/increment4-final-acceptance-2026-11-13.md). Commit remains an owner request (not performed under acceptance alone).
3. For each of the five sources, when restoring: supply a new sealed observation file, run curate ingest, then `requestPublish` / `--publish` **per source** after a **separate** owner authorization (not granted by D-026).
4. Full product schema migrate verification on PostgreSQL (`0002`/`0003`) remains optional/separate — still **NOT VERIFIED**.
