# PostgreSQL product migrate verification — 2026-11-14

**Overall result:** **PASS**  
**Authorization:** D-027 (APPROVED for Milestone B / `knowtheshape_migrate_proof` only)  
**Product migrate residual (`0002`/`0003`):** **VERIFIED** on isolated proof database  
**Does not authorize:** staging (C), deploy, restore/publish, Experiment 1, commit/push  

## 1. Pre-migrate identity (measured)

| Field | Required | Observed |
|---|---|---|
| `current_database()` | `knowtheshape_migrate_proof` | `knowtheshape_migrate_proof` |
| `current_user` | `kn_test` | `kn_test` |
| Server version | PostgreSQL 18.7 | `PostgreSQL 18.7` |
| Host / port | `127.0.0.1:54329` | `127.0.0.1/32` · `54329` |

## 2. Freshness before migrate (measured)

| Check | Result |
|---|---|
| Public base tables | `table_count=0` |
| `drizzle.__drizzle_migrations` | absent |
| `_kts_migrations` | absent |

Database was empty. Create was performed earlier by the owner as superuser. Operator did not drop or reset.

## 3. Migration command (no secrets)

From `web/`, with process env `DATABASE_URL` bound only to database name `knowtheshape_migrate_proof` on `127.0.0.1:54329` as role `kn_test` (password via local pgpass, never printed):

```text
npm run db:migrate
# -> drizzle-kit migrate
```

| Result | Detail |
|---|---|
| Exit | `0` |
| Tool output | `migrations applied successfully!` |
| Applied rows in `drizzle.__drizzle_migrations` | **4** (matches journal entries `0000`–`0003`) |

`knowtheshape_test` was not used. Default Compose DB `knowtheshape` was not used.

## 4. Schema after migrate (measured)

Public tables present:

`evaluation_runs`, `observation_attestations`, `providers`, `sources`, `verification_checks`

## 5. `pg_constraint` (measured)

| Constraint | Type | `convalidated` |
|---|---|---|
| `verification_checks_run_source_fk` | foreign key (`f`) | true |
| `verification_checks_complete_integrity_chk` | check (`c`) | true |
| `observation_attestations_source_fk` | foreign key (`f`) | true |
| `observation_attestations_run_source_fk` | foreign key (`f`) | true |

All four expected product constraints exist and are validated.

## 6. Controlled negative tests (measured)

All tests ran inside `BEGIN` … `ROLLBACK` on `knowtheshape_migrate_proof` only.

| ID | Intent | Outcome |
|---|---|---|
| NEG1 | Cross-source `verification_checks` row (`SRC-B` + run owned by `SRC-A`) | `foreign_key_violation` · notice `NEG1_FK_REJECTED` |
| NEG2 | `result='complete'` without `fresh_until` / `freshness_class` | `check_violation` · notice `NEG2_CHECK_REJECTED` |
| NEG3 | Cross-source `observation_attestations` row | `foreign_key_violation` · notice `NEG3_FK_REJECTED` |

After `ROLLBACK`:

| Table | Count |
|---|---|
| `sources` | 0 |
| `evaluation_runs` | 0 |
| `verification_checks` | 0 |
| `observation_attestations` | 0 |

No unintended persistent test records remained. Final `current_database()` was still `knowtheshape_migrate_proof`.

## 7. What this does **not** prove

- Staging or production readiness
- Cloud hosting
- Publisher restore / publish
- That Compose Postgres 16 behaves identically (this proof is PostgreSQL **18.7**)
- Demand (Experiment 1 still 0/10 Deferred)

## 8. Boundary confirmation

- No commit / push
- No deploy or cloud provisioning
- No restore / publish
- No Milestone C
- D-026 acceptance text not rewritten
- Credentials and full connection strings not written into this report

## 9. Session history (earlier blockers, superseded)

Earlier same-day attempts were **BLOCKED** first on missing credentials, then on `kn_test` lacking `CREATEDB`. Those blockers were cleared by owner-provided pgpass auth and owner-created `knowtheshape_migrate_proof`. This PASS section is the authoritative outcome.
