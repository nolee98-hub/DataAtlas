# Architecture transfer assessment — public-apis principles → KnowTheShape

**Date:** 2026-11-14  
**Mode:** Explanation (assessment and recommendation only)  
**Method:** Prove It Works against current `web/` code, migrations, tests, and prior evidence audit. Sequence recommendations as independently verifiable units.  
**HEAD inspected:** `48ca72d` (local `main` ahead of `origin/main` by 4)  
**Reference:** `%USERPROFILE%\repo-analyses\public-apis-20261114\ARCHITECTURE_ESSENCE.md`  
**Related audit:** [2026-11-14-source-evidence-quality-audit.md](./2026-11-14-source-evidence-quality-audit.md)

This document does **not** change owner decisions. Recommendations stay recommendations.

Binding constraints preserved: D-026, D-027, D-028, Experiment 1 deferred 0/10, BYOK / no proxy / no key custody, five HK curated sources suspended, no staging or restore without separate authorization.

---

## 1. Executive verdict

**Adopt selectively. Do not copy public-apis.**

KnowTheShape already implements the hard part that public-apis only sketches: closed evaluation vocabulary bound to **observations**, separation of catalog declaration from scored runs, and publish/suspend gates that keep sample fixtures out of curated publication.

The largest transferable gap is not vocabulary. It is **two-speed validation delivery**. Local scripts and Vitest cover L0 and L1 well. The repository has **no project-level GitHub Actions CI** (verified: no `.github/` workflows at repo root). Expensive external publisher probes (L3) correctly do not run automatically. That should stay intentional.

Wording and surface consistency gaps remain (VerificationPanel `evidence-backed` heading; sample card catalog chips vs detail scored runs). The prior evidence audit rated those **PASS WITH CONDITIONS**, not integrity FAIL.

**Keep PostgreSQL + Drizzle as the runtime catalog.** Markdown-as-database is the wrong runtime model for evidence chains, trust derivation, and suspension. Git remains the right home for decisions, schema history, and review records.

---

## 2. Skills actually read

| Skill | Status | How applied |
| --- | --- | --- |
| `principle-prove-it-works` | Read (session attachment) | Claims checked against source files, migrations, tests, `package.json`, and filesystem for CI. Prior evidence audit used as measured input, not as sole authority. |
| `principle-sequence-verifiable-units` | Read (session attachment) | Recommended sequence is ordered so each step ends in a checkable state. |
| `technical-writing` | Read (session attachment) | This report is Diátaxis **explanation**. One mode. Short sentences. Concrete paths. |
| Database / security / architecture skills | Not loaded as separate skill files | Relevant behaviour taken from schema, publication, and trust code instead. |

Unavailable named skills: none of the three required skills were missing from the session attachments.

---

## 3. Current architecture map

```text
Git (decisions, migrations, fixtures, reviews)
  └─ web/
       ├─ Zod + TypeScript enums          (application vocabulary)
       ├─ Drizzle / PostgreSQL or PGlite  (runtime sources, runs, checks, attestations)
       ├─ evaluateFromObservation        (ae-1.0.0 pure rule)
       ├─ publication / suspend gates     (owner-shaped operations)
       ├─ Discover + Detail UI            (labels + scored panels)
       └─ Vitest / typecheck / build      (local verify script; no root CI workflows)
```

Evidence path that the product claims to support:

```text
Source declaration (sources row / sample-sources.ts)
  → Observation (EvaluationObservation / sealed ingest)
  → Evaluation rule ae-1.0.0 (evaluate.ts)
  → Stored run + explanation (evaluation_runs)
  → Optional verification_check + attestation
  → Trust derivation (deriveTrustStatus)
  → UI conclusion (EvaluationPanel / VerificationPanel / publicLabel)
```

Roles (target state, already mostly true in code):

| Layer | Owns |
| --- | --- |
| Git | Decisions, architecture docs, schema history, sample fixtures, review records |
| PostgreSQL | Runtime sources, observations/runs, checks, attestations |
| CI (desired) | Deterministic L0/L1 invariants on every relevant change |
| Human review | Provenance honesty, sealed observation interpretation |
| Product owner | Scope, publish/restore, staging, Experiment 1, excluded capabilities |

---

## 4. Six-principle assessment

### A. Closed vocabulary and data semantics

**Classification: Already implemented adequately** (with naming-surface conditions)

| Vocabulary | Authority in code | Meaning |
| --- | --- | --- |
| `recordKind` | `RecordKindSchema` = `sample` \| `curated` (`web/src/lib/types.ts`) | Catalog identity. Sample is not curated. |
| `ae-1.0.0` | `EVALUATION_RULE_VERSION` (`web/src/lib/evaluation/status.ts`) | Named evaluation rule for scored runs. |
| `PASS` / `FAIL` / `PARTIAL` / `UNKNOWN` / `NOT_TESTED` | `EvalStatusSchema` + `evaluate.ts` rollup | Dimension and overall outcomes of a rule applied to an observation. |
| Trust | `TrustStatusSchema` in `web/src/lib/trust/derive.ts` | SAMPLE / OBSERVED / VERIFIED / STALE / UNPUBLISHED. Separate from eval statuses. |
| Suspension | `verificationSuspendedAt` | Not a Trust enum. O1 Shape B flag. |

**Verified separations**

1. Catalog declarations live on `sources` and sample seed fields (`evalAppSuccess`, `accessClarity`, …).  
2. Observations are Zod-shaped (`EvaluationObservationSchema` in `contract.ts`).  
3. Rule results are produced only by `evaluateFromObservation`.  
4. UI scored conclusions read `evaluation_runs` via `EvaluationPanel`. Sample titles use `evaluationSectionTitle` → `Access Evaluation · sample fixture` (`decision-profile.ts`). Tests assert sample titles must not match `/evidence-backed/i` (`decision-profile.test.ts`).

**Residual vocabulary risks (not a second system)**

- DB columns `record_kind` and `overall_status` are `text`, not SQL enums. Application Zod and insert paths are the real enforcement. Migration `0002` remaps legacy kinds. There is a CHECK on complete verification rows (`verification_checks_complete_integrity_chk` in `0002_increment4_verification_ledger.sql`), not a CHECK on eval status vocabulary.  
- Sample Discover chips intentionally show catalog strings (`ledgerAppSuccessChip` sample branch in `catalog.ts`), while Detail shows scored overall. Same words, different objects.  
- Auth dimension `PASS` when `authRequired=false` means “no credentials required,” not a secured-call proof (`evaluate.ts` authDimension).

**Do not invent a second vocabulary.** Extend tests and labels around the existing enums.

### B. Two-speed validation

**Classification: Partially implemented**

| Level | Proposed role | KnowTheShape today | Verdict |
| --- | --- | --- | --- |
| L0 | Schema, enums, integrity | Zod schemas; Drizzle migrations; some SQL CHECKs; `npm run typecheck` | Present locally |
| L1 | Pure eval + fixtures | `evaluation.test.ts`, `decision-profile.test.ts`, publication/catalog tests; `npm test` | Present locally |
| L2 | Evidence provenance / record consistency | Attestation digest checks in `publication.ts`; publication tests; setup preserves curated runs | Present as library tests |
| L3 | External publisher HTTP / app probes | Sealed ingest scripts exist for curation; **no automated daily probe in repo CI** | Correctly absent as automatic gate |

**Measured CI gap**

- `web/package.json` defines `"verify": "npm test && npm run typecheck && npm run build"`.  
- Repo root has **no** `.github` directory. L0/L1 are not automatically enforced on push/PR from this tree.  
- That is weaker than public-apis’ dual-speed Actions design, even though KnowTheShape’s **content model** is stronger.

**L3 stance (intentional)**

Do not add a public-apis-style nightly “GET every docs URL” job as a trust signal. HTTP availability ≠ application success (`evaluate.ts` httpDimension explanation). Rate limits, ToS, and authorization make automatic publisher probing an owner-gated operation, not a default CI habit.

### C. Machine-checkable norms

| Candidate rule | Enforced? | Where | One authority? | Add CI/test value? |
| --- | --- | --- | --- | --- |
| Sample must not present as live verification | Mostly yes | Detail notice + `evaluationSectionTitle`; tests in `decision-profile.test.ts` | Title helper yes; VerificationPanel still says `evidence-backed` for curated only (`VerificationPanel.tsx`) | Small wording + test if heading changes |
| `UNKNOWN` / `NOT_TESTED` never silent success | Yes in rule | `evaluate.ts` rollup; explain lists untested | Evaluator is authority | Keep L1 tests; no new vocabulary |
| `PASS` refers to a named dimension check | Yes in scored UI | Dimension rows + whyStatus lines | Evaluator + panel | Adequate |
| Evidence retains provenance | Partially | Runs store targetUrl, ruleVersion, evaluatedAt, recordKind; curated sealed ingest + attestation | Publication path | L2 tests exist; no new tables needed for the assessed gap |
| Suspended sources stay off Discover | Yes | `isPublicCatalogEntry` + `catalog.test.ts`; `requestSuspendVerification` | Catalog visibility + publication | Adequate |
| Sample cannot publish as curated | Yes | `publication.ts` throws | Publication module | Adequate |
| BYOK / no proxy | Documented + structural | No request-proxy API in Phase 1 surface; redact on insert; product rules | Policy + absence of proxy routes | CI cannot fully prove absence; architecture review remains human |

Avoid duplicate rule engines. Prefer one assertion next to the existing helper over a parallel lint vocabulary.

### D. Evidence provenance chain

**Classification: Already implemented adequately** for the Phase 1 model, with known UI conditions

The chain is real in storage and pure evaluation:

1. Declaration: `sources` / `SAMPLE_SOURCES`.  
2. Observation: `SAMPLE_EVALUATION_OBSERVATIONS` or sealed curated ingest. Sample targets use `api.sample-data.test`.  
3. Rule: `ae-1.0.0` via `evaluateFromObservation`.  
4. Stored conclusion: `evaluation_runs` with dimensions + explanation JSON.  
5. Trust (curated only): `verification_checks` + `deriveTrustStatus`. Samples always derive `SAMPLE`.

**Answers the product can give today**

- What was declared? Catalog fields.  
- What was observed? Observation fields / responseSummary.  
- Simulated vs recorded? `recordKind` + sample fixture title + sample target host.  
- Which rule? `ruleVersion`.  
- When / against what? `evaluatedAt`, `targetUrl`.  
- What UI may claim? Sample: illustrative. Curated suspended: not currently Verified. Scored dims: only what the observation supports.

**Gaps already measured** (evidence audit, re-confirmed in code)

- VerificationPanel heading `Access Evaluation · evidence-backed` is stronger than EvaluationPanel `recorded evidence`.  
- Commercial samples with no credential correctly FAIL auth without implying a live publisher refusal (notes in fixtures).  
- Card catalog chips can diverge from latest scored overall for samples by design of `ledger*Chip`.

No new table is required to express these distinctions. Existing fields already can. The gap is presentation and CI habit, not missing entities.

### E. Negative space and product boundaries

**Classification: Intentionally different and should remain different** (protected mix of docs + code)

| Boundary | Protection |
| --- | --- |
| No API proxy | Documented in AGENTS / decisions; no proxy execution surface in approved Phase 1 app |
| No credential custody | Redaction on observation insert; BYOK copy in UI |
| No invented verification | D-011; sample labels; evaluator purity (no publisher calls inside `evaluate.ts`) |
| No automatic restore | Publish/restore is explicit `requestPublish`; suspend is explicit; O1 docs |
| No accounts / MCP runtime / payments | AGENTS product shape; D-014 / D-010 / D-015 |

These exclusions should **not** be weakened because public-apis lists MCP servers or because marketplaces proxy calls.

### F. Governance as architecture

**Classification: Partially implemented** (code gates strong; automation weak; owner gates documented)

| Decision class | Who | Automation risk |
| --- | --- | --- |
| Eval status math | Automated (`evaluate.ts`) | Low if L1 stays green |
| Sample vs curated publish | Code gate (`publication.ts`) | Low |
| Suspend / restore / publish | Operator scripts + publication API; owner policy | Medium if scripts run without owner intent |
| Schema / migrations | Engineer + review; D-027 already proved migrate on isolated DB | Medium if applied to non-approved hosts |
| Staging / deploy | Owner (D-028 deferred) | High if CI later auto-deploys |
| Experiment 1 | Owner (D-024) | High if recruitment automation appears |
| Decision log changes | Owner Level 3 | Must stay human |

**Demonstrable gap:** without CI, regressions in gates rely on humans remembering `npm run verify`. That does not bypass owner authority, but it weakens automated defense of vocabulary and visibility rules.

Do not add automation that publishes, restores, deploys, or probes publishers without an explicit owner gate.

---

## 5. Public-apis transferability matrix

| Transferable idea from ARCHITECTURE_ESSENCE | KnowTheShape stance |
| --- | --- |
| 1. Closed vocabulary before storage | **Already deeper.** Eval + recordKind + trust. Keep. Do not add Auth/HTTPS/CORS-only schema as the product core. |
| 2. Machine-checkable contribution/data rules | **Partial.** Strong unit tests; missing root CI. |
| 3. Cheap every change / expensive selective | **Partial / intentional.** L0–L1 local; L3 must stay selective and authorized. |
| 4. Catalog declaration ≠ observation | **Already implemented.** Keep Postgres evidence chain. |
| 5. Explicit governance rights | **Documented + publish/suspend code.** Keep owner Level 3. |
| 6. `UNKNOWN` / `NOT_TESTED` as valid | **Already implemented** in `ae-1.0.0`. Keep. |

### Why not Markdown as runtime database

public-apis uses README as the database because its product is a **browseable free-API list** with shallow fields. KnowTheShape’s product is **access-first evaluation with provenance**:

- Multiple runs per source, comparisons, attestations, freshness windows, suspension without deletion.  
- Trust derivation over checks and snapshots (`deriveTrustStatus`).  
- Sample reseeding that must preserve curated evidence (`db/setup.ts`).  

Git cannot efficiently or safely be that runtime. PostgreSQL + Drizzle already matches D-013 and D-027 evidence.

### Layer roles (keep distinct)

| Layer | public-apis analogue | KnowTheShape |
| --- | --- | --- |
| Git | README commits | Decisions, migrations, fixtures, reviews |
| Runtime DB | README itself | PostgreSQL / PGlite |
| CI | format + links Actions | Should be `verify` on PR; not L3 probes |
| Human review | Marketing rejection | Provenance and sealed observation honesty |
| Owner | Org permissions (contested there) | D-log / publish / staging / Experiment 1 |

---

## 6. Evidence-backed findings

### Confirmed defects

None graded as integrity FAIL against D-011 in this pass. Prior evidence audit remains **PASS WITH CONDITIONS**.

### Potential weaknesses

| ID | Evidence | Current behaviour | Risk | Recommended action | Priority | Owner decision? |
| --- | --- | --- | --- | --- | --- | --- |
| F-AT-01 | No repo-root `.github/`; `web/package.json` `verify` script only | L0/L1 not auto-run on remote PR/push | Regressions in eval vocabulary or visibility can land unnoticed | Add a minimal CI job that runs `npm run verify` in `web/` on PR/push. No deploy. No L3 probes. | **P1** | No for local-only workflow file; yes if it implies hosted secrets or auto-deploy |
| F-AT-02 | `VerificationPanel.tsx` h4 `Access Evaluation · evidence-backed`; `evaluationSectionTitle` uses `recorded evidence` | Curated detail heading can skim stronger than EvaluationPanel | Reader may over-read recorded local BYOK as stronger claim | Align heading with `evaluationSectionTitle` / recorded-evidence language; add one UI or unit assertion | **P1** | No |
| F-AT-03 | `catalog.ts` sample `ledger*Chip` vs Detail scored runs | Sample card App success can disagree with Detail overall | Confusion, not false Verified badge | Optional later: label chips as catalog labels, or document as intentional. Do not silently merge vocabularies. | **P2** | No |
| F-AT-04 | `evaluation_runs.overall_status` / `record_kind` are unconstrained `text` in SQL | App Zod/tests enforce; raw SQL could insert junk | Low while only app writes | Optional DB CHECK when next migration is otherwise authorized. Do not open a migrate-only project for this. | **P2** | Yes before any new migration on shared DBs |

### Improvements

| ID | Evidence | Action | Priority | Owner decision? |
| --- | --- | --- | --- | --- |
| F-AT-05 | `npm run verify` exists | Treat `verify` as the L0/L1 contract in contributor docs when CI is added | P1 with F-AT-01 | No |
| F-AT-06 | Evidence audit auth PASS skim risk | Keep explanation text; optional clearer observed string later | P2 | No |

### Intentional design choices (No action)

| ID | Choice | Why keep |
| --- | --- | --- |
| F-AT-07 | No automatic L3 publisher probing in CI | HTTP ≠ application success; ToS/rate limits; D-011 |
| F-AT-08 | Postgres runtime, not Markdown catalog | Evidence chain and trust require structured storage |
| F-AT-09 | Five HK sources remain suspended | O1 Shape B; D-026 residuals; no restore without Level 3 |
| F-AT-10 | No accounts / MCP runtime / payments / proxy | D-014 / D-010 / D-015 |
| F-AT-11 | Staging deferred | D-028 |
| F-AT-12 | Sample card chips from catalog strings | Avoid implying ledger-scored sample cards (`catalog.ts`) |

---

## 7. Recommended implementation sequence

Ordered for independently verifiable units. **Do not implement in this assessment.**

1. **Unit A — CI contract (addresses F-AT-01 / F-AT-05)**  
   - Add root GitHub Action: checkout, `npm ci` / `npm run verify` in `web/`.  
   - Check: PR cannot merge red `verify`.  
   - Out of scope: deploy, secrets for publishers, L3 probes.

2. **Unit B — VerificationPanel heading (F-AT-02)**  
   - One heading change + one failing-then-passing test.  
   - Check: curated detail no longer says `evidence-backed` unless owner later redefines that term.  
   - Prefer reuse of `evaluationSectionTitle`.

3. **Unit C — optional sample chip clarity (F-AT-03)**  
   - Only if Unit B is done and owner still wants card clarity.  
   - Check: browser or component test shows catalog-label affordance, or documented intentional divergence remains.

4. **Stop.** Do not open Experiment 1, restore, staging, or schema-only migrate waves from this list.

This sequence does **not** create a new roadmap or change Increment / D-027 / D-028 status.

---

## 8. Explicit non-recommendations

- Do not replace PostgreSQL with a Markdown runtime catalog.  
- Do not adopt public-apis Auth/HTTPS/CORS as the primary product schema.  
- Do not add nightly automatic publisher HTTP sweeps as a trust signal.  
- Do not build RapidAPI-style proxy or unified billing.  
- Do not restore or publish suspended HK sources from this assessment.  
- Do not invent a parallel status vocabulary.  
- Do not treat engineering CI progress as Experiment 1 demand proof.

---

## 9. Owner decisions required

| Topic | Needed now? | Notes |
| --- | --- | --- |
| Accept this assessment as a recommendation record | Optional | Filing the report does not require a new D-number. |
| Authorize GitHub Actions `verify` only | Only if owner wants remote enforcement | Local `npm run verify` already exists. No staging implied. |
| Authorize VerificationPanel wording fix | No | Fits ordinary Phase 1 UI honesty work under D-011. |
| Authorize L3 probe playbook | Yes, separately, before any live publisher automation | Not recommended as default CI. |
| Change D-026 / D-027 / D-028 / Experiment 1 | No | Out of scope. |

---

## Completion checklist

- [x] Findings tied to current repository evidence  
- [x] Existing implementation distinguished from proposals  
- [x] Sample evidence not confused with live publisher verification  
- [x] No new vocabulary proposed without demonstrated need  
- [x] D-026 / D-027 / D-028 respected  
- [x] No code, schema, fixture, DB write, probe, deploy, commit, or PR performed for remediation  

**Stop.** Await owner direction before any Unit A/B implementation.
