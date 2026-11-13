# Increment 4 — Implementation Standards Audit

**Date:** 2026-11-13  
**Subject:** Working tree + untracked files since baseline `0db5ce0` (Phase 1 MVP ship). Increment 4 is **uncommitted**.  
**Mode:** Read-only. No remediation applied.  
**Authority:** D-014 / decision log · Increment 4 Design Spec + Errata · Implementation Plan · final plan delta review (APPROVE).  
**Overall verdict:** **PASS WITH CONDITIONS**

---

## 1. Skills loaded and used

| Skill | Path | Use in this audit |
|---|---|---|
| `using-superpowers` | Cursor superpowers plugin | Skill-first workflow |
| `independent-review` | `~/.agents/skills/independent-review` | Subject computed from git; brief + `--subject-only`; triage rules |
| `code-review-and-quality` | `.agents/skills/code-review-and-quality` | Five-axis review |
| `intended-vs-implemented` | `~/.agents/skills/intended-vs-implemented` | Spec/plan vs code matrix |
| `security-audit-static` | `~/.agents/skills/security-audit-static` | Boundaries, sinks, self-refute |
| `performance-audit-static` | `~/.agents/skills/performance-audit-static` | N+1 / hot paths |
| `derive-tests` | `~/.agents/skills/derive-tests` | Rule → test coverage map |
| `test-harness` | `~/.agents/skills/test-harness` | What green proves; mutation honesty |
| `requesting-code-review` | Superpowers | Parallel review briefs |
| `receiving-code-review` | Superpowers | Triage claims vs code before accepting |
| `verification-before-completion` | Superpowers | Fresh vitest / tsc / e2e / FK probe this session |
| `release-gate` | `~/.agents/skills/release-gate` | Ship blockers vs stage-done |

**Independent-review tooling note.** `review.py --check` reported neither Grok CLI nor `claude` on PATH. Subject and prompt were written with `--subject-only`:

- Subject: `.git/review-subject-104828.diff` (4340 lines)
- Prompt: `.git/review-prompt-104828.md`
- Brief: temp `review-001-brief.md`

A wrapper-driven fresh CLI round did **not** execute. Parallel read-only explore agents covered architecture, security, and testing. Findings below were re-checked against source by the consolidator. The completion report was **not** treated as proof.

---

## 2. Repository baseline

| Item | Value |
|---|---|
| HEAD | `0db5ce0` — *Ship Phase 1 MVP app with Access Evaluation reliability.* |
| Remote | `https://github.com/nolee98-hub/DataAtlas.git` |
| Release tag | None. No production branch found. Round-1 subject = Increment 4 delta since `0db5ce0` + working tree. |
| Changed (tracked) | 18 files, +369 / −140 (approx.) |
| Untracked (Increment 4 core) | Migration `0002`, trust derive, verification repository, setup preserve test, curation scripts/docs, design/plan/reviews |

---

## 3. Audit methodology

1. Load skills; compute git subject; write independent-review brief + subject-only artifacts.  
2. Fan-out three read-only explore passes (architecture/intent, security/integrity, testing/release).  
3. Consolidator inspects schema, migration, derive, repositories, setup, catalog-service, UI, curation script, checklists.  
4. Self-refute each candidate (`receiving-code-review` / security step 4).  
5. Fresh gate commands this session (not inherited counts).  
6. Write this report. **No code changes.**

**Fresh verification (consolidator, 2026-11-13):**

| Command | Result |
|---|---|
| `npx vitest run` | **31 passed** (5 files), exit 0 |
| `npx tsc --noEmit` | exit 0 |
| `npx playwright test` | **2 passed**, exit 0 |
| `node scripts/probe-composite-fk.mjs` | PGlite OK; Postgres **SKIPPED**; process exit **2** |

---

## 4. Findings (ranked)

Severity labels are claims. Each row states **Confirmed defect**, **Potential risk**, or **Optional improvement**. Age: all **INTRODUCED** relative to `0db5ce0` unless noted.

### F1 — Dual-engine composite FK acceptance incomplete

- **Severity:** High (plan acceptance / integrity gate)  
- **Class:** Confirmed defect vs approved plan AC #2  
- **Trigger:** Operator runs `node scripts/probe-composite-fk.mjs` without `DATABASE_URL`.  
- **Evidence:** Probe exits 2 with `Postgres composite FK: SKIPPED`. Plan requires FK verified on **both** PGlite and PostgreSQL; failure ⇒ stop.  
- **Who:** Release / CI claiming Increment 4 done.  
- **Note:** PGlite engine capability OK on **synthetic** tables (see F2). Superseded in severity for Postgres by **F12** (journal gap).

### F2 — FK probe does not exercise migration `0002` on real tables

- **Severity:** Medium  
- **Class:** Potential risk (test gap)  
- **Trigger:** Rely on probe green as proof that `verification_checks_run_source_fk` exists on production schema.  
- **Evidence:** `web/scripts/probe-composite-fk.mjs` builds throwaway tables; does not apply `web/drizzle/0002_increment4_verification_ledger.sql` to `verification_checks` / `evaluation_runs`.  
- **Drizzle schema** (`web/src/db/schema.ts`) declares unique index on `(id, source_id)` but **does not declare** the composite FK in the TypeScript table definition (FK lives only in SQL migration).

### F12 — `0002` missing from Drizzle migrate journal (Postgres path)

- **Severity:** High  
- **Class:** Confirmed defect  
- **Source:** [Inc4 security integrity audit](3bbcd2ca-433a-4a99-aec9-269752e308d9); consolidator re-opened `web/drizzle/meta/_journal.json`.  
- **Trigger:** Follow README Postgres flow: `npm run db:migrate` (`drizzle-kit migrate`) then `db:setup` with `DATABASE_URL` set.  
- **Evidence:** Journal entries stop at `0001_evaluation_runs`. File `0002_increment4_verification_ledger.sql` exists but is **not** a journal entry. With `DATABASE_URL` set, `setup.ts` does **not** call `applySqlMigrations` (PGlite-only path does). Result: documented Postgres setup never installs composite FK / complete CHECK from `0002`.  
- **Impact:** Dual-engine integrity is broken on the documented Postgres path, not merely unprobed.

### F13 — Curation script can refresh VERIFIED from replayed observations

- **Severity:** Critical (evidence integrity / freshness control)  
- **Class:** Confirmed defect vs “actual BYOK observation”, append-only checks, and freshness window intent  
- **Source:** [Inc4 security integrity audit](3bbcd2ca-433a-4a99-aec9-269752e308d9); [Inc4 architecture intent audit](c2f19100-0347-4367-8215-5eb1600f0dca); consolidator re-read `curate-hk-first-slice.ts`.  
- **Trigger:** Run or re-run `npx tsx … scripts/curate-hk-first-slice.ts` without a publisher response in-process.  
- **Evidence:** Hardcoded `httpStatus: 200` / `applicationOk: true`; `NOW` stamps; deletes prior checks/runs (`313-319`); publishes on derive VERIFIED. No outbound fetch. Re-run extends `fresh_until` from wall clock. Also violates design append-only verification history.  
- **Victim:** Catalog reader who treats public VERIFIED as a recent live observation.  
- **Note:** This audit does not prove the original 2026-11-13 GETs never happened. It proves the code path publishes without requiring them.

### F14 — Evaluation redaction gaps on fields shown publicly

- **Severity:** Medium  
- **Class:** Confirmed defect (defense-in-depth / BYOK custody edge)  
- **Source:** [Inc4 security integrity audit](3bbcd2ca-433a-4a99-aec9-269752e308d9); consolidator re-read `redact.ts` + `evaluation-repository.ts`.  
- **Trigger:** Operator records `requestParams: { key: "…" }` or a `targetUrl` / note carrying a token, then the source is public.  
- **Evidence:** `insertFromObservation` redacts `requestParams`, `applicationNote`, `authNote` only; `targetUrl` and dimension notes stay raw. `SENSITIVE_KEY` does not match bare `key`. Inline `Bearer sk_…` without `=`/`:` is not fully stripped. Current Increment 4 fixtures do **not** contain secrets (refuted as present leak).

### F15 — Home / shortlist copy still claims everything is sample

- **Severity:** High  
- **Class:** Confirmed defect vs plan Task 5 copy once curated VERIFIED exists  
- **Source:** [Inc4 architecture intent audit](c2f19100-0347-4367-8215-5eb1600f0dca); consolidator re-read `page.tsx`.  
- **Trigger:** Publish a curated VERIFIED source; open `/`.  
- **Evidence:** Unconditional “All listings marked as sample” (`page.tsx:179`); section “all sample labels” (`104-107`); hero still says catalog does not verify publishers (`56-59`) while cards can show `Verified` via `publicLabel`. Catalog-origin note at line 69 partially corrects (“plus any published VERIFIED”) but results chrome does not.

### F16 — Drift demotion does not use the representative check

- **Severity:** Medium  
- **Class:** Confirmed defect vs Design Spec §3  
- **Source:** [Inc4 architecture intent audit](c2f19100-0347-4367-8215-5eb1600f0dca); consolidator re-read `derive.ts` vs spec.  
- **Trigger:** Two in-window completes; newer (representative) snapshots drift; older fresh snapshots still match live URLs.  
- **Evidence:** Spec: if representative snapshots differ, must not stay VERIFIED. Code filters every complete by `snapshotsMatchLiveSource` then VERIFIED if any remain (`derive.ts:133-138`). Older matching row keeps VERIFIED despite representative drift.

### F17 — Public users never see STALE detail (T16 unreachable)

- **Severity:** Medium  
- **Class:** Confirmed defect vs Design T16 / §7; intentional under plan “first public = VERIFIED only”  
- **Source:** [Inc4 architecture intent audit](c2f19100-0347-4367-8215-5eb1600f0dca).  
- **Trigger:** Previously published VERIFIED source expires (`now > fresh_until`); user opens list or detail.  
- **Evidence:** `isPublicCatalogEntry` requires VERIFIED; `getCatalogSource` returns undefined → `notFound()`. `VerificationPanel` STALE copy never renders for public. Design expects STALE messaging; plan list rule hides the row. Owner must choose which wins.

### F18 — `freshUntilOverride` can exceed class TTL; Discover chips ignore evaluation ledger

- **Severity:** Medium (bundled)  
- **Class:** Confirmed gaps  
- **Source:** [Inc4 architecture intent audit](c2f19100-0347-4367-8215-5eb1600f0dca).  
- **Evidence:** `verification-repository.ts` accepts any `freshUntilOverride` after `checked_at` with no 30/90 cap. `SourceCard` renders static `evalAppSuccess` strings; curation observations leave coverage unknown → stored overall often PARTIAL while card text says PASS.

### F3 — Evidence-preservation test does not run `setup.ts`

- **Severity:** High (integrity regression coverage)  
- **Class:** Confirmed defect vs plan Task 6 acceptance (“run setup twice”)  
- **Trigger:** Mutate `web/src/db/setup.ts` to `delete` all `evaluation_runs` / `verification_checks`.  
- **Evidence:** `web/src/db/setup-curated-preserve.test.ts` only hand-deletes `record_kind=sample` runs and asserts curated rows remain. It never imports or executes `setup.ts`. A truncated setup would still leave this test green.  
- **Product impact:** The exact Incremental-3 class of wipe bug is not pinned to the real setup entrypoint.

### F4 — No automated tests for verification-repository fail-closed paths

- **Severity:** High  
- **Class:** Confirmed defect (missing tests) / code itself looks correct  
- **Trigger:** Regress `insertCompleteCheck` cross-source, sample-run, Bar B, or ttl/2 guards.  
- **Evidence:** `web/src/lib/verification-repository.ts` implements rejects; **no** `verification-repository.test.ts`. Plan Task 3 / T5–T7 / T20 insert / T22 / E-pub lack automated coverage.

### F5 — DB column default `published=true` footgun for curated inserts

- **Severity:** Medium  
- **Class:** Potential risk (intent mismatch at schema default)  
- **Trigger:** Insert curated source omitting `published` (raw SQL / partial insert bypassing `sourceToInsert`).  
- **Evidence:** `web/src/db/schema.ts` `published: boolean(...).notNull().default(true)`. Mapper `sourceToInsert` defaults curated to false (`mappers.ts`). Curate script sets `published: false` then flips after VERIFIED. Public filter also requires `trustStatus === "VERIFIED"`, so accidental `published=true` alone does not badge Verified — but it violates “new curated unpublished until step 11” at the flag level and can surface once a complete check exists.  
- **E-pub test:** Missing as a dedicated assertion.

### F6 — Verification UI does not use representative-check selection

- **Severity:** Medium  
- **Class:** Confirmed defect vs Design Spec representative-check / Task 5 intent  
- **Trigger:** Two complete checks: older still fresh, newer expired (T19 shape). Detail page shows newest-by-`checkedAt` snapshots.  
- **Evidence:** `derive.ts` `selectRepresentativeCheck` / derive fresh-complete ordering prefer in-window checks. `VerificationPanel.tsx` sorts complete checks by `checkedAt` only and displays `complete[0]` — can show expired snapshot while trust remains VERIFIED from an older fresh check.

### F7 — VerificationPanel heading conflates Trust with Access Evaluation

- **Severity:** Low–Medium  
- **Class:** Confirmed defect (product clarity / Experience)  
- **Evidence:** `VerificationPanel.tsx` h4 = `Access Evaluation · evidence-backed` while `EvaluationPanel.tsx` uses the same title for evaluation runs. Spec keeps Trust Status independent of Evaluation Status.

### F8 — T11 unit test second assertion is a tautology

- **Severity:** Low  
- **Class:** Confirmed weak test  
- **Evidence:** `derive.test.ts` asserts `validRun({ overallStatus: "FAIL" }).overallStatus === "FAIL"` — fixture property, not independence of EvaluationPanel vs trust badge.

### F9 — Setup preserve / catalog N+1 / T23 gaps (bundled)

- **Severity:** Low–Medium  
- **Class:** Mixed  
  - **T23:** Covered only by pure helper `isPublicCatalogEntry` (`catalog.test.ts`); no DB-backed list or e2e curated path. HT-13 id not used in the test fixture name.  
  - **N+1:** `catalog-service.ts` `attachTrust` runs 2 queries per non-sample source in `listCatalogSources` (plan asked to batch-load). Fine for ~5 curated rows; scales poorly.  
  - **Drift test:** docs URL drift covered; licence URL drift not separately asserted.  
  - **Post-migration validate:** Implemented; no unit test; does not assert “zero public VERIFIED after migrate alone.”

### F10 — Independent-review CLI round not completed

- **Severity:** Medium (process / release-gate)  
- **Class:** Confirmed process gap  
- **Evidence:** No Grok/`claude` on PATH; subject-only artifacts exist; no fresh CLI session answered the prompt. Release-gate treats an independent round as mandatory before push to a deploying branch.

### F11 — Uncommitted Increment 4 tree

- **Severity:** Medium (release hygiene)  
- **Class:** Potential risk  
- **Evidence:** Entire Increment 4 implementation + docs remain dirty/untracked. Not a logic bug; blocks reproducible review snapshots and any remote deploy of this work.

---

## 5. Intended-vs-implemented compliance matrix

| Rule (intent) | Status | Evidence |
|---|---|---|
| Trust independent of Evaluation (T11) | **IMPLEMENTED** (logic) / **WEAK TEST** | `derive.ts` ignores `overallStatus` for VERIFIED; test tautology F8 |
| `record_kind` sample \| curated only | **IMPLEMENTED** | Zod + migration remap unverified/verified → curated |
| No silent VERIFIED from migration | **IMPLEMENTED** | Trust derived; migration adds columns/FK only |
| Composite FK same-source | **IMPLEMENTED** (SQL on PGlite apply path) / **BROKEN on documented Postgres migrate** | `0002` SQL OK; journal omits `0002` (F12); probe gaps F1/F2 |
| App reject cross-source / sample runs | **IMPLEMENTED** / **UNTESTED** | `verification-repository.ts` |
| `db:setup` preserves curated evidence | **IMPLEMENTED** (code) / **WEAK TEST** | `setup.ts` sample-scoped deletes; test does not call setup (F3) |
| New curated `published=false` until checklist 11 | **PARTIAL** | Curate + mapper OK; schema default `true` (F5); E-pub test missing |
| Public = sample + published VERIFIED | **IMPLEMENTED** | `isPublicCatalogEntry` + catalog-service filter |
| Docs/Terms drift demotes VERIFIED | **PARTIAL** | Any matching fresh check keeps VERIFIED; representative-only drift unmet (F16) |
| STALE from expiry without rewriting history | **IMPLEMENTED** | Derive uses `freshUntil` vs `now` |
| Retire `canDisplayAsVerified` / verified enum | **IMPLEMENTED** | `trustAllowsVerifiedBadge` only |
| BYOK / no keys in DB | **PARTIAL** | No keys in current fixtures; redaction incomplete (F14); curate does not perform GETs (F13) |
| No proxy / accounts / MCP / payments | **HELD** | No new surfaces found in Increment 4 delta |
| Verification UI shows snapshots + non-guarantee | **PARTIAL** | Snapshots + copy present; wrong representative selection (F6); heading collision (F7) |
| Design Spec §3 drift sync (Task 9) | **IMPLEMENTED** (docs) | Spec documents drift → not VERIFIED |
| First five HK curated + checklists | **OPS CLAIM** with freshness caveat | Checklists under `docs/curation/hk/`; re-run of curate script can mint fresh VERIFIED without new GET (F13); HT-13 excluded |
| Experiment 1 remains deferred | **HELD** | `project-status.md` still 0/10 deferred |

---

## 6. Security findings

Surviving after self-refute:

| ID | Severity | Finding |
|---|---|---|
| S1 | Low (defense in depth) | Schema `published` default true (F5). Public path still needs VERIFIED. |
| S2 | Info / well-built | No API keys in current fixtures or schema columns. BYOK messaging on detail page. |
| S3 | High | Freshness replay via curate re-run (F13). Script does **not** fetch publishers. |
| S4 | High | Postgres migrate path skips `0002` (F12). |
| S5 | Medium | Redaction gaps before public EvaluationPanel render (F14). |
| S6 | Low | React text interpolation of snapshot URLs/notes — no `dangerouslySetInnerHTML` found in new panels. |

**OWASP Top 10 coverage note (static, changes-only):**

| Category | Coverage |
|---|---|
| A01 Broken Access Control | Public filter reviewed; no accounts yet — N/A multi-tenant |
| A02 Cryptographic failures | No credential-at-rest path found in Increment 4 |
| A03 Injection | Drizzle parameterized; no raw string SQL for user input in new repos |
| A04 Insecure design | Freshness replay on curate re-run (F13); published default footgun (F5) |
| A05 Security misconfiguration | `0002` absent from Drizzle journal (F12) |
| A06 Vulnerable components | Not run (`npm audit` not executed this pass) |
| A07 Identification failures | No auth product |
| A08 Software/data integrity | F12/F13; setup wipe mitigated in code with test gap F3 |
| A09 Logging/monitoring | Catalog fallbacks `console.warn`; no secret logging spotted |
| A10 SSRF | No user-controlled server fetch in app routes; ops script only |

**Well-built:** Same-source FK in SQL + app guards; sample-run reject; public requires derived VERIFIED; setup no longer deletes by all runs.

---

## 7. Architecture and maintainability

- **Strength:** Pure `deriveTrustStatus` as domain model; repositories at write boundary; SQL migration for ledger integrity.  
- **Smell:** Trust UI panel titled as Access Evaluation (F7).  
- **Smell:** Representative-check helper unused by UI (F6) — two sources of truth for “which check matters.”  
- **Smell:** Drizzle schema omits composite FK declaration while SQL has it — drift risk for future `drizzle-kit push`.  
- **Size:** Increment 4 change is large and still uncommitted (F11); acceptable as one authorized increment, poor for review snapshots until committed.

---

## 8. Database and evidence integrity

| Check | Result |
|---|---|
| Migration `0002` columns + unique index + composite FK + complete CHECK | Present in SQL file |
| Post-migration validate sample-complete + null integrity | Present; untested |
| Setup sample-scoped deletes | Present in `setup.ts` |
| Preserve regression pins real setup | **No** (F3) |
| PGlite FK capability | OK (synthetic) |
| Postgres FK | **Not verified** (F1) |
| Real-schema FK probe | **Missing** (F2) |

---

## 9. Missing and weak tests

See testing explore pass (triaged). Highest-value gaps:

1. `verification-repository` fail-closed suite (cross-source, sample run, Bar B, ttl/2, E-pub).  
2. Preserve test that **invokes** `setup.ts` / `npm run db:setup` twice against curated rows.  
3. FK probe against applied `0002` + Postgres when available.  
4. Representative-check UI or shared selector test (T19 product path).  
5. Licence-url drift unit; UNPUBLISHED (no runs) unit.  
6. Optional curated VERIFIED e2e; T23 with HT-13 id if that row exists unpublished.  
7. Fix T11 tautology to assert evaluation overallStatus separately from trust.

**Existing solid coverage:** derive T8/T9/T18/T19(partial)/drift(docs)/OBSERVED; catalog T23 helper; AE evaluation tests (pre-I4); sample e2e discovery.

---

## 10. Performance and frontend

| Finding | Priority | Evidence |
|---|---|---|
| N+1 trust attach on list | Low now / Medium later | `catalog-service.ts` 2 queries × curated sources |
| VerificationPanel representative mismatch | Medium | F6 |
| Heading collision Trust vs Evaluation | Low–Medium | F7 |
| Accessibility | Not deeply audited | Cards remain links; trust as text tags |

No load-test numbers claimed.

---

## 11. Release blockers

Per **release-gate** + approved plan acceptance, treat as **blocking a claim that Increment 4 is fully accepted / ready to push to a deploying branch**:

1. **F12** — Add `0002` to Drizzle journal (or otherwise apply it on Postgres); then verify FK on Postgres.  
2. **F1** — Postgres composite FK probe still required after F12.  
3. **F13** — Close freshness-replay hole on curation / publish path (or document one-shot attestation and refuse silent re-stamp).  
4. **F3** — Evidence-preservation acceptance not honestly tested against `setup.ts`.  
5. **F4** — Fail-closed write-path untested.  
6. **F10** — Independent-review CLI round still open (subject written; not answered).  
7. **F11** — Work uncommitted; no reviewed snapshot SHA.

**Not blockers for continued local MVP engineering** (stage work), but must be cleared or owner-waived before “Increment 4 complete / ship”:

- F2, F5, F6, F14–F18 (display, drift, STALE/T16 policy, redaction, Discover chips).

Experiment 1, H01/H02, payments, MCP, accounts remain out of scope — no release claim of demand validation.

---

## 12. Overall verdict

### **PASS WITH CONDITIONS**

Increment 4’s **core architecture largely matches** the approved design on the default PGlite path: derived trust, sample/curated kinds, SQL composite FK when `applySqlMigrations` runs, setup preservation intent, publication filter, and useful unit coverage of derive. Fresh vitest / typecheck / sample e2e are green on this machine.

It does **not** yet meet the plan’s integrity bar as a closed increment. Documented Postgres migrate never installs `0002` (F12). The only curation path can publish VERIFIED from hardcoded observations and wipe history (F13, Critical). Home copy still says everything is sample while cards can say Verified (F15). Derive drift, representative UI, STALE/T16 reachability, tests, redaction, and the independent CLI round remain open.

**Conditions to clear (owner decides priority):**

1. Register/apply `0002` on the Postgres migrate path; verify composite FK there.  
2. Fix or formally constrain curation so publish cannot invent/replay freshness (F13).  
3. Fix home/shortlist sample-only copy once curated VERIFIED exists (F15).  
4. Replace or extend preserve test to execute real setup.  
5. Add verification-repository fail-closed tests.  
6. Align derive drift + VerificationPanel with representative-check rules (F6, F16).  
7. Decide STALE public detail policy (F17) vs VERIFIED-only list.  
8. Harden redaction (F14); cap `freshUntilOverride`; wire Discover chips to ledger if required (F18).  
9. Complete a fresh independent-review CLI/session against the subject files.  
10. Commit a reviewable snapshot before any deploy push.

**Do not remediate in this audit.** Await owner review of findings.

---

## Appendix A — Parallel pass status

| Pass | Agent | Outcome used |
|---|---|---|
| Testing / release readiness | [Inc4 testing release readiness](a8036004-23e1-4218-b6b3-d39d6d15546d) | Merged. Gate commands run by consolidator. |
| Architecture / intent | [Inc4 architecture intent audit](c2f19100-0347-4367-8215-5eb1600f0dca) | Merged. Elevated F13 to Critical; added F15–F18. |
| Security / integrity | [Inc4 security integrity audit](3bbcd2ca-433a-4a99-aec9-269752e308d9) | Merged. F12–F14. |

### Amendment — 2026-11-13 security pass

Accepted after code check: F12 (journal), F13 (curate freshness replay), F14 (redaction). Refuted as current exploit: secrets already in fixtures; cross-source VERIFIED via public attachTrust; XSS; SSRF from scripts; setup wipe of curated ids.

### Amendment — 2026-11-13 architecture pass

Accepted after code check: F15 (sample-only home copy), F16 (representative drift), F17 (STALE/T16 vs VERIFIED-only public), F18 (TTL override + Discover chips). Reconfirmed F6/F13. Refuted or deferred: treating plan VERIFIED-only list as accidental (it is intentional; conflict with T16 is a product choice). Do not silently drop F12–F18 without code evidence. Verdict remains **PASS WITH CONDITIONS**.

## Appendix B — What this audit is not

- Not Experiment 1 validation.  
- Not proof of H01/H02 or willingness to pay.  
- Not a production go-live.  
- Not remediation authorization.
