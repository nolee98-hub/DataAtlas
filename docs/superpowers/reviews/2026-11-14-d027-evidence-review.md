# D-027 evidence review — PostgreSQL product migration verification

**Review date:** 2026-11-14  
**Reviewer role:** Independent evidence review (read-only against proof DB where noted)  
**Authorization under review:** D-027  
**Recorded execution outcome:** PASS (`docs/superpowers/reviews/2026-11-14-postgres-product-migrate-verification.md`)  
**This review verdict:** **PASS WITH CONDITIONS**  
**Does this review support the recorded D-027 PASS?** **Yes**, for durable post-migrate schema and constraint state. Conditions below are residual limitations, not a recommendation to downgrade the recorded PASS.

## Repository state (measured this review)

| Item | Value |
|---|---|
| Branch | `main` · tracks `origin/main` · **ahead 1** |
| HEAD | `b90d942c0b15a89dcab48f2e9c16d103027073f1` |
| Working tree | Clean (`git status --porcelain` empty) |
| Ahead commit | Docs update reflecting D-027 PASS (subject of this review trail) |

No commit, push, migrate, or proof-DB mutation was performed by this review. One **read-only** SQL inspection of `knowtheshape_migrate_proof` was run to re-check durable state.

## Scope and methodology

1. Read D-027 authorization, verification report, decision-log, project-status, assessment-and-plan, D-026 acceptance, and migration SQL (`0000`–`0003`).
2. Classify each acceptance claim by evidence strength.
3. Independently re-query the proof database with `SELECT` only. No `INSERT`/`UPDATE`/`DELETE`, no migrate re-run, no negative-test re-run.
4. Compare living docs for consistency with D-027 PASS and D-026 historical wording.
5. Keep technical verification separate from Experiment 1 / H01–H02 demand validation.

## Evidence inspected

| Artifact | Role |
|---|---|
| `docs/product/postgres-product-migrate-authorization-2026-11-14.md` | Authorization (D-027) |
| `docs/superpowers/reviews/2026-11-14-postgres-product-migrate-verification.md` | Execution evidence / PASS record |
| `docs/product/decision-log.md` | D-026, D-027 |
| `docs/product/project-status.md` | Living status |
| `docs/engineering/assessment-and-plan.md` | Living engineering note |
| `docs/product/increment4-final-acceptance-2026-11-13.md` | D-026 historical residuals |
| `web/drizzle/0000_modern_red_wolf.sql` … `0003_observation_attestations.sql` | Intended product schema |
| `web/drizzle/meta/_journal.json` | Expected four journal tags |
| `web/drizzle.config.ts` / `web/package.json` `db:migrate` | Product migrate path |
| Read-only `psql` against `knowtheshape_migrate_proof` (this review) | Independent durable-state check |

## Acceptance-condition matrix

| Condition | Recorded evidence | This review | Classification |
|---|---|---|---|
| Target DB `knowtheshape_migrate_proof` | Report §1 | Re-read `current_database()` | Independently verified |
| Owner `kn_test` | Implied by role; report identity | `pg_database.datdba` → `kn_test` | Independently verified |
| PostgreSQL 18.7 | Report §1 | `version()` starts `PostgreSQL 18.7` | Independently verified |
| Host `127.0.0.1` / port `54329` | Report §1 | Port `54329` re-read; host from prior measured session | Supported by recorded output + re-read port |
| Empty before migrate | Report §2 `table_count=0` | Past event; cannot re-observe | Supported only by the report’s assertion |
| `drizzle-kit migrate` exit 0 | Report §3 | Not re-run | Supported by recorded command output |
| Four migrations applied | Report §3 count 4 | `drizzle.__drizzle_migrations` count **4** | Independently verified (post-state) |
| Tags `0000`–`0003` | Report asserts match journal | Journal has four tags; DB stores hashes not tags | Supported by recorded output + journal structure |
| Table `observation_attestations` | Report §4 | Present in `information_schema` | Independently verified |
| Four named constraints via `pg_constraint` | Report §5 | All four present, `convalidated=true` | Independently verified |
| Constraint defs match product SQL | Report names only | `pg_get_constraintdef` matches `0002`/`0003` composite FK and complete CHECK | Independently verified |
| NEG1 cross-source VC FK reject | Report §6 | Not re-run | Supported by recorded command output |
| NEG2 incomplete `complete` CHECK reject | Report §6 | Not re-run; CHECK def independently matches intent | Supported by recorded output; def independently verified |
| NEG3 cross-source attestation FK reject | Report §6 | Not re-run | Supported by recorded command output |
| Rollback left zero rows | Report §6 | Current row counts all **0** | Independently verified (current emptiness); historical rollback supported by report |
| No use of `knowtheshape_test` for product migrate | Report §3 | Not re-proven by DB alone | Supported by report assertion |
| Does not authorize staging / demand | Report §7–8; D-027 auth | Docs consistent | Independently verified (docs) |

## Independent findings

1. **Durable schema state matches a successful product migrate.** Four drizzle migration rows, five expected public tables, and all four named product constraints exist and are validated on `knowtheshape_migrate_proof` as `kn_test` on PostgreSQL 18.7 port 54329. Measured this review.
2. **Constraint definitions enforce the intended integrity rules.** Composite FKs reference `evaluation_runs(id, source_id)`. The complete-row CHECK requires `evaluation_run_id`, `fresh_until`, `freshness_class`, and `fresh_until > checked_at`. Measured this review.
3. **Negative-test behaviour was not re-executed.** The original report’s NOTICE lines and transaction structure are the evidence for rejection behaviour. This review treats that as recorded-output support, not a fresh independent run.
4. **Pre-migrate emptiness is historical.** It cannot be re-proven after migrate without a backup of the empty state. Post-migrate application tables are empty of rows, which supports that negative-test data did not persist, but does not re-prove the empty-before-migrate claim.
5. **D-026 historical residual text remains intact.** The acceptance record still says product migrate was **NOT VERIFIED** at acceptance time. That is correct history. Living status and D-027 correctly record the later PASS. Measured in docs.
6. **Living docs do not claim staging authorization.** project-status, D-027 authorization, and the verification report all state C is not authorized. Experiment 1 remains 0/10 Deferred. BYOK / no-proxy language is unchanged.
7. **Proof limits remain.** This is local PostgreSQL 18.7 only. It does not prove Compose Postgres 16, staging, production, restore/publish, or H01/H02 demand.

## Residual risks and limitations

- Negative FK/CHECK tests were not re-run in this review.
- Full migrate stdout is narrated in the verification report, not stored as a separate immutable log artifact in-repo.
- Drizzle stores migration hashes, not human-readable tags, in `__drizzle_migrations`. Tag mapping relies on journal cardinality (4) plus schema shape.
- A later operator could still alter the proof DB. This review’s read-only snapshot is point-in-time.

## Documentation corrections

| Item | Action |
|---|---|
| D-026 historical “NOT VERIFIED” | **Keep.** Do not rewrite. |
| Living status / D-027 PASS | **Consistent.** No forced outcome change. |
| Pointers to this review | Add in project-status (this task). |
| `product-proposal.md` §C still says Phase 1 not approved | Stale relative to D-014. Out of this review’s mandatory fix set; flag only. |

## Overall review verdict

**PASS WITH CONDITIONS.**

The recorded D-027 **PASS** is **supported** for post-migrate product schema and validated constraints on the authorized isolated database. Conditions are (1) negative tests not independently re-executed here, (2) pre-migrate emptiness is historical assertion, (3) local 18.7 proof is not staging or demand proof.

**Recommendation to the owner.** Leave the recorded D-027 PASS in place. Treat this review as the independent confirmation layer. Do not treat PASS as authorization for Milestone C.

## Explicit non-claims

This review does **not** prove market demand, willingness to pay, or Experiment 1 success. Technical migrate verification and product validation remain separate layers.
