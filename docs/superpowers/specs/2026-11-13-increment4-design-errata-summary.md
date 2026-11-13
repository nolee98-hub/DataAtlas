# Increment 4 — Spec Errata Summary

**Date:** 2026-11-13  
**Applies to:** [2026-11-13-increment4-evidence-backed-curated-sources-design.md](./2026-11-13-increment4-evidence-backed-curated-sources-design.md)  
**From review:** [2026-11-13-increment4-design-review.md](../reviews/2026-11-13-increment4-design-review.md)  
**Kind:** Change summary only. Spec file is authoritative.

| Area | Change |
|---|---|
| A Same-source | Composite FK `(evaluation_run_id, source_id)` → `evaluation_runs(id, source_id)`; DB CHECK for complete rows; app rejects sample runs/sources and invalid runs |
| B Derivation | Prefer still-fresh completes; incomplete/rejected never demote; snapshots for verification UI; tie-break `checked_at` → `created_at` → `id`; OBSERVED = ≥1 valid curated run; `UNPUBLISHED` internal |
| C Freshness | 30/90 accepted; store `freshness_class`; TTL from `checked_at`; UTC; run reuse `evaluated_at >= checked_at - ttl/2`; no auto re-probe |
| D record_kind | `sample \| curated` only; retire trust via `verified`; migrate `canDisplayAsVerified` / `publicLabel` |
| E Slice | HT-13 excluded from first public five; Batch 2 / internal teaching |
| F Publish | First public curated slice = VERIFIED only; OBSERVED not published; key-gated deferred |

**Not changed:** Decision log · application code · schema files · VERIFIED records.
