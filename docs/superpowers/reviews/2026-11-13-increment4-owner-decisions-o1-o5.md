# KnowTheShape — Owner Decision Record

## Increment 4 Remediation · O1–O5

**Date:** 2026-11-13  
**Status:** Owner Decisions O1–O5 APPROVED  
**Implementation Authorization:** NOT GRANTED  
**Scope:** F13–F18 Remediation  
**Authority:** Product Owner  
**Related:** [Remediation assessment](./2026-11-13-increment4-remediation-assessment.md) · [Remediation plan](../plans/2026-11-13-increment4-remediation-plan.md) · [Standards audit](./2026-11-13-increment4-implementation-standards-audit.md)

---

## 1. Purpose

This record captures the five owner decisions identified by the Increment 4 Remediation Assessment.

They affect evidence integrity, publication safety, Trust derivation, public Trust visibility, freshness enforcement, and Discover experience.

These decisions must not silently change approved KnowTheShape product scope.

**Important:** Approval of this decision record does **not** authorize code implementation, schema changes, migrations, or publication changes. Implementation requires a separate explicit authorization.

---

## 2. Decision Summary

**Owner Decisions O1–O5: APPROVED**

**Implementation Authorization: NOT GRANTED**

Approval covers product policy and intended behaviour only. It does not authorize code, schema, migrations, tests, evidence changes, publication, unpublication, suspension execution, restoration, or production publication-state changes. A separate explicit owner authorization is required before implementation.

| ID | Approved choice | Decision | Owner status |
|---|---|---|---|
| O1 | Shape B | Suspend public discovery. Hide from Home, search, and shortlist. Keep an explanatory non-Verified detail page for known URLs. | **OWNER APPROVED** 2026-11-13 |
| O2 | A | Structured database attestation for sealed observations | **OWNER APPROVED** 2026-11-13 |
| O3 | D2 | VERIFIED-only public list. STALE detail remains accessible with explicit non-Verified status and historical details. | **OWNER APPROVED** 2026-11-13 |
| O4 | E2 | Discover chips must be ledger-backed | **OWNER APPROVED** 2026-11-13 |
| O5 | A | Representative-check-then-drift for F16 | **OWNER APPROVED** 2026-11-13 |

---

## 3. Individual Decisions

### O1 — Temporary Suspension of Five Published Sources

**Question:** Should the five currently published HK sources be temporarily suspended until F13 is fixed and independently verified?

Affected sources:

1. MTR (`HK-MTR-NEXTTRAIN`)
2. Citybus (`HK-CTB-COMPANY`)
3. C&SD (`HK-CSD-115-01011`)
4. Transport Department CSV (`HK-TD-TRAFFIC-CSV`)
5. Hospital Authority (`HK-HA-AE-ATTND`)

#### Option A — Temporarily suspend public availability

Keep source records and historical evidence intact, but temporarily stop presenting the affected sources as publicly VERIFIED / available.

**Benefits**

- Reduces the risk of communicating an unsupported VERIFIED claim.
- Prevents new users from relying on potentially compromised verification history.
- Provides a clear safety boundary while F13 is unresolved.

**Costs**

- Reduces the usefulness of the first HK curated slice.
- Existing users may temporarily lose access to these published entries.
- Requires a clear temporary-status explanation.

**Implementation implications** (only after separate implementation auth)

- Preserve all five source records.
- Preserve all existing verification checks and evaluation runs.
- Do not delete or rewrite evidence.
- Use a reversible publication control (`published=false` or equivalent visibility gate).
- Record the reason and date of suspension.

**Sub-choice (owner):** Hide entirely from public list/detail, **or** retain with an explicit temporary non-Verified status. Do not implement either before approval.

#### Option B — Keep all five publicly available

Continue publication while F13 is being fixed.

**Benefits**

- No disruption to the current public experience.
- Existing curated slice remains accessible.

**Risks**

- Potentially unreliable evidence may continue to support public VERIFIED claims.
- The product may communicate stronger confidence than the available evidence justifies.
- A later correction may damage user trust.

**Implementation implications**

- Requires explicit risk acceptance.
- Does not resolve F13.
- Must not be represented as a completed integrity remediation.

#### Recommendation

**Option A — Temporarily suspend public VERIFIED claims or availability.** Prefer a reversible mechanism that preserves all historical data.

**Owner decision:** **OWNER APPROVED** 2026-11-13. Option A plus **Shape B** (list-hide + explanatory detail). Shape A (full hide) and Shape C (visible paused listing) were not selected.

#### Approved Shape B policy

**Public discovery.** The five affected HK sources must not appear in Home, search, shortlist, recommendations, or other public discovery surfaces during suspension. No public Verified badge or equivalent claim may be shown for these sources.

**Known detail URLs.** Existing detail URLs remain accessible. Detail pages must say verification is suspended because evidence controls are under review. The source must not be represented as currently VERIFIED. Historical evidence may remain available for explanation and traceability, subject to existing public-data and security constraints. Suspension must not imply the publisher's upstream API is necessarily unavailable.

**Copy baseline (not a new trust enum):**

**Verification suspended — evidence under review**

"This source is currently not Verified. Its previous verification evidence is retained, but it is not being presented as a currently verified source while our evidence controls are under review."

**Restoration.** Fixing F13 and independently verifying that fix does not automatically restore any source. Each source needs a fresh sealed observation and must pass its own publish gate. Restoration is source-specific, not a batch restore of all five.

---

### O2 — Sealed Observation Attestation Format

**Question:** What evidence format should be required before an observation can qualify for publication?

F13 root problem: the curation script can create hardcoded observations using the current clock. A script execution must not be treated as proof that a genuine observation occurred.

#### Option A — Structured database attestation

Each qualifying observation must have a structured record containing, at minimum:

- Source identifier.
- Observation identifier.
- Observation timestamp.
- Observation actor / origin.
- Reference to the actual evaluation run.
- Sanitized observation result.
- Relevant documentation and Terms snapshot references.
- Integrity metadata sufficient to detect later modification.

**Benefits**

- Easy to query and validate.
- Supports same-source database constraints.
- Fits the existing evidence ledger architecture.
- Enables deterministic publication checks.

**Costs**

- Requires a clear schema and validation contract.
- Requires careful distinction between actual observation and administrative metadata.

#### Option B — External sealed evidence artifact

Store a separately sealed observation artifact and reference it from the database.

**Benefits**

- Separates evidence capture from publication.
- Can preserve a self-contained historical evidence package.

**Costs**

- More operational complexity.
- Requires artifact lifecycle and integrity management.
- Introduces another storage and reference boundary.

#### Option C — Structured database record plus sealed artifact

Use the database as the authoritative evidence index and retain a sealed artifact where additional evidence is necessary.

**Benefits**

- Strong traceability.
- More flexible for future audits.
- Separates structured validation from supporting evidence.

**Costs**

- Highest implementation complexity.
- May be unnecessary for the current MVP.

#### Recommendation

**Option A — Structured database attestation**, with append-only history and strict validation.

Use the existing evaluation ledger as the evidence reference. Do not introduce external storage or cryptographic infrastructure unless a demonstrated integrity requirement justifies it.

The implementation must distinguish:

- Actual observation.
- Administrative attestation.
- Publication authorization.

A timestamp generated during a script run is not, by itself, qualifying observation evidence.

Implementation must keep these distinct: actual observation, evaluation run, attestation metadata, and publication authorization. An attestation timestamp or actor field alone is not proof that an observation occurred. Use the approved design and remediation plan for schema and integrity requirements. Do not introduce external evidence storage unless that design requires it.

**Owner decision:** **OWNER APPROVED** 2026-11-13. Option A.

---

### O3 — STALE / T16 Public Policy

**Question:** How should STALE sources and T16 details behave for public users?

Conflict:

- Implementation Plan / first public slice: VERIFIED-only public curated list.
- Design Spec §7 / T16: STALE detail shows expiry messaging.
- Code today: public requires VERIFIED; STALE → filtered / `notFound()`.

#### Verbatim options from remediation plan

Copied from `docs/superpowers/plans/2026-11-13-increment4-remediation-plan.md` Task 5 (not redefined):

| Option | Definition (verbatim) |
|---|---|
| **D1** | Keep VERIFIED-only public; document T16 as ops-only; remove or gate STALE panel behind non-public tooling (none today → docs only) |
| **D2** | `listCatalogSources` stays VERIFIED-only; `getCatalogSource` allows `published && trust ∈ {VERIFIED,STALE}`; detail shows STALE copy, never Verified badge |
| **D3** | Extend `isPublicCatalogEntry` to STALE with distinct label — **requires plan amendment acknowledgment** |

#### Comparison against required criteria

| Criterion | D1 | D2 | D3 |
|---|---|---|---|
| Current Trust accuracy | STALE never shown as VERIFIED (row invisible) | STALE labelled expired; never Verified badge | STALE labelled Stale; never Verified if labels correct |
| Historical transparency | Low for public users (404 / absent) | High on direct URL / prior link | High on list + detail |
| Public discoverability | Not discoverable when STALE | Not on shortlist; detail if URL known / published | Discoverable on list |
| Publication semantics | Matches VERIFIED-only list strictly | List stays VERIFIED-only; detail allows published STALE | Expands public slice beyond VERIFIED-only plan |
| Data retention | Evidence kept; UI hides | Evidence kept; UI explains | Evidence kept; UI explains |
| Implementation complexity | Docs + keep filters (smallest code) | Detail allowlist + STALE copy path | List filter + card labels + plan amendment |
| Compatibility | Matches plan list rule; weakens Design T16 for public | Honours both list VERIFIED-only and T16 detail | Needs explicit plan amendment |

#### Exact public behaviour (analysis)

| | D1 | D2 | D3 |
|---|---|---|---|
| Discoverable on Home/shortlist when STALE | No | No | Yes (Stale label) |
| Detail by id when STALE + published | No (404) | Yes — STALE + expiry copy | Yes |
| Historical verification details visible | No (public) | Yes on detail | Yes |
| How STALE is labelled | N/A public | Trust status STALE / expired messaging | Distinct Stale card label |
| `published` flag | Unchanged | Unchanged | Unchanged |
| Extra UI/routes | Docs only | Detail path change | List + detail + labels |
| VERIFIED-only policy | Fully aligned | List aligned; detail exception documented | Not aligned without amendment |

#### Recommendation

**D2** — smallest way to keep VERIFIED-only shortlist and honour Design T16 on detail.

**Owner decision:** **OWNER APPROVED** 2026-11-13. **D2**, using the verbatim definition in this record and in the remediation plan Task 5. STALE sources stay off VERIFIED-only public lists. Known detail URLs may explain STALE. STALE never keeps a Verified badge. Historical evidence stays traceable. O1 suspension and O3 STALE remain different conditions even if both use a strict list and an explanatory detail page.

---

### O4 — Discover Chips Data Source

**Question:** Should Discover Chips become ledger-backed or remain based on static catalog strings?

#### Option E1 — Relabel static catalog strings

Keep current static strings, but change labels so they do not imply live evaluation status.

**Benefits:** Smallest change; minimal query cost.  
**Costs:** Chips stay disconnected from ledger; future inconsistency remains.  
**Best suited for:** Deliberately static navigation chrome.

#### Option E2 — Ledger-backed Discover Chips

Derive chips from evaluation ledger data (not static catalog PASS-like strings).

**Benefits:** Consistency with EvaluationPanel; fewer misleading labels; coherent Discover ↔ cards.  
**Costs:** Query/aggregation; missing-data handling; must not imply real-time availability or upstream probing.  
**Best suited for:** Discovery that communicates evaluation information.

#### Recommendation

**E2 — Ledger-backed.** Derive from ledger records; respect Trust and Evaluation semantics; no new upstream probing.

**Owner decision:** **OWNER APPROVED** 2026-11-13. E2. Public indicators come from the evaluation ledger. Static catalog strings must not be presented as current evaluation outcomes. Chips must not imply real-time monitoring or a fresh upstream probe. Trust and Evaluation stay separate.

---

### O5 — Confirm F16 Alternative A

**Question:** Should remediation implement Alt A for F16 (representative-check-then-drift) without a new Trust policy?

#### Option A — Confirm Alt A

Follow approved Design Spec §3 and Errata:

1. Select the deterministic representative verification check (in-window, order key).
2. Evaluate completeness / acceptance for that representative.
3. Apply approved freshness rules.
4. Evaluate documentation and Terms snapshot drift against the representative.
5. Derive Trust from that result.
6. Preserve historical checks (append-only; no delete/rewrite).

**Benefits:** Aligns code with approved design; deterministic; no new policy.  
**Costs:** Multi-check sources need regression coverage; may expose hidden inconsistencies. Current five sources have one check each (no multi-check conflict today).

#### Option B — Do not confirm Alt A

Pause F16 until further policy clarification.

**Benefits:** Avoids changing derive before owner comfort.  
**Costs:** F16 remains open; design/implementation mismatch continues.

#### Recommendation

**Option A — Confirm Alt A.** Implementation alignment, not a new product policy.

**Owner decision:** **OWNER APPROVED** 2026-11-13. Option A. Use representative-check-then-drift from the approved design. Do not keep VERIFIED merely because any historical fresh matching check exists. Apply documented completeness, freshness, and docs/Terms drift rules. Keep deterministic tie-breaking and non-demotion of incomplete or rejected re-checks as specified in the design and errata.

---

## 4. Recommended Decision Package

| ID | Recommended choice |
|---|---|
| O1 | Option A — Temporarily suspend public VERIFIED claims / availability |
| O2 | Option A — Structured database attestation |
| O3 | **D2** (after verbatim comparison) |
| O4 | E2 — Ledger-backed Discover Chips |
| O5 | Option A — Confirm F16 Alt A |

This package was the recommendation before approval. The owner approved it on 2026-11-13, with O1 specified as Shape B. See §6. Approval is policy only. Implementation authorization is not granted.

---

## 5. Implementation Dependencies

Remediation sequence remains:

1. F13 — Evidence integrity and publication gate (O2 A approved; O1 Shape B approved; execution still needs implementation authorization).
2. F16 — Representative-check Trust derivation (O5 A approved).
3. F18 — Freshness override / TTL; then Discover chips (O4 E2 approved).
4. F15 — Home / Shortlist / Source Card consistency.
5. F17 — STALE public behaviour (O3 D2 approved).
6. Full regression verification.
7. Independent engineering review.
8. PostgreSQL composite FK verification (F12 follow-up).

Some tasks may need to be combined if separating them would leave an unsafe intermediate state.

---

## 6. Formal Approval Record

**Owner Decisions O1–O5: APPROVED**

**Implementation Authorization: NOT GRANTED**

| ID | Selected option | Owner approval | Date |
|---|---|---|---|
| O1 | Shape B — list-hide + explanatory non-Verified detail | **OWNER APPROVED** | 2026-11-13 |
| O2 | A — Structured database attestation | **OWNER APPROVED** | 2026-11-13 |
| O3 | D2 — VERIFIED-only list; STALE detail accessible | **OWNER APPROVED** | 2026-11-13 |
| O4 | E2 — Ledger-backed Discover chips | **OWNER APPROVED** | 2026-11-13 |
| O5 | A — Representative-check-then-drift | **OWNER APPROVED** | 2026-11-13 |

### Authorization Boundary

These approvals authorize the selected **product behaviour** only.

They do **not** authorize implementation. A separate explicit owner instruction is required before modifying application code, schema, migrations, tests, evidence, or published source records, and before executing suspension or restoration.

Unchanged governance:

- F13 remains a Critical release blocker until independently verified.
- No new formal VERIFIED publication should be performed until implementation is separately authorized and the publish gate exists.
- Existing evidence must remain preserved.
- No source should be automatically unpublished or restored by this record.
- Experiment 1 remains 0/10 Deferred.
- BYOK, no credential custody, no proxy, no accounts, no MCP, no payments.
- D-014 and Phase 1 governance remain unchanged.

**Record status: Owner Decisions O1–O5 APPROVED. Implementation Authorization NOT GRANTED.**
