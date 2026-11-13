# Owner Decision — PostgreSQL Product Migration Verification Authorization

**Decision date:** 2026-11-14  
**Decision ID:** D-027  
**Decision:** **APPROVED**  
**Approved milestone:** B — PostgreSQL Product Migration Verification  
**Target database:** `knowtheshape_migrate_proof` only  

## Authorization

The owner formally approved Milestone B on 2026-11-14. Work is limited to creating (if absent) and migrating/inspecting the isolated local database `knowtheshape_migrate_proof`, using the real `drizzle-kit migrate` product path and `pg_constraint` evidence, plus controlled negative constraint tests.

## Explicit non-authorization

This decision does **not** authorize staging or production deploy, cloud provisioning, production database changes, publisher restore/publish, Experiment 1 recruitment, scope changes to D-014/D-024/D-026, BYOK/no-proxy changes, commits, pushes, or the start of Milestone C.

## Relation to D-026

D-026 remains the Increment 4 acceptance record. It is not rewritten. D-027 only authorizes closing the documented residual “full PostgreSQL product migrations `0002`/`0003` **NOT VERIFIED**” via isolated local proof.

## Execution status at record time

See the verification evidence file created for this run. Authorization is granted even if a given operator session is blocked on database credentials or Docker availability.
