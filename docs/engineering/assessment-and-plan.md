# Engineering assessment and implementation plan

**Date:** 2026-11-07  
**Owner decision:** 2026-11-07 (D-012–D-014)  
**Role:** Senior Full-Stack Engineer assessment  
**Status:** Assessment **accepted** as the current engineering record. Architecture remains the D-013 direction.  
**Phase 1:** **Approved 2026-11-12** — see [phase1-approval-2026-11-12.md](../product/phase1-approval-2026-11-12.md) and amended D-014. MVP direction: B + thin C, A secondary. Experiment 1 remains deferred (D-024); not a demand gate for this scaffold. Accounts, MCP, payments, and proxy stay out of the current approval.

Related product docs: [product-proposal.md](../product/product-proposal.md) · [mvp-scope.md](../product/mvp-scope.md) · [decision-log.md](../product/decision-log.md)

---

## 1. Project structure (as inspected)

```text
universal-data-marketplace/
├── AGENTS.md
├── README.md
├── START_HERE_CODING_AGENT.md
├── skills-lock.json
├── .cursor/rules/product-engineering.mdc
├── .agents/skills/          # every project skill, one folder each
├── prototype/
│   └── index.html           # only runnable application artifact
└── docs/
    ├── product/             # proposal, MVP, users, competitors, validation, decisions
    ├── research/            # source register
    ├── experiments/         # pointer to validation plan
    └── engineering/         # this file
```

**Missing for a production app (expected at this stage):** `package.json`, TypeScript config, app source tree, database, migrations, tests, CI, env templates, Dockerfile, MCP server, auth, API routes.

---

## 2. Current technology stack

| Layer | What exists |
|---|---|
| UI | One self-contained HTML file (~30 KB), inline CSS, vanilla JS |
| Data | Hardcoded array of **6 sample** source objects in the page script |
| Backend | None |
| Database | None |
| Auth | None |
| Build / package manager | None |
| Tests / CI | None |
| Hosting | Open the HTML file in a browser |

**Prototype behaviour (verified by inspection):** Search, filter, sort, detail drawer, copy sample endpoint, submit modal (local toast only). Collections nav is a stub. All listings and stats are labelled sample / illustrative. No network calls to real APIs.

**Verdict:** The prototype **works** as a clickable concept preview. It is **not** an MVP codebase.

---

## 3. Dependencies and gaps

| Gap | Impact |
|---|---|
| No application framework | Cannot version modular UI, SSR, or API routes cleanly |
| No PostgreSQL / ORM | Cannot persist real catalog or verification records |
| No OpenAPI ingestion path | Specs cannot be imported or stored |
| No typed domain model | Hard to keep UI, API, MCP, and DB consistent |
| No test harness | Regressions will be manual |
| No secrets / env pattern | Risky if credentials are added later without guardrails |
| Sample data only | Cannot claim verified or live sources (D-011) |

---

## 4. Provisional architecture (accepted as direction, not as a build order)

**Label:** Provisional technical direction (D-013). Accepting this section does **not** authorize Next.js, PostgreSQL, migrations, or MCP work.

**Principle:** Smallest stack that could support Verified Catalog v0, OpenAPI-backed metadata, BYOK handoff (no proxy), and a later thin MCP layer — without payments or resale (D-010).

```text
┌─────────────────────────────────────────────────────────┐
│  Web app (Next.js App Router + TypeScript + React)      │
│  Search / filters / source detail / submit (reviewed)   │
└──────────────────────────┬──────────────────────────────┘
                           │ HTTPS JSON API (same app or /api)
┌──────────────────────────▼──────────────────────────────┐
│  Application services                                   │
│  - Catalog search & filters                             │
│  - Source profiles                                      │
│  - OpenAPI import (parse → normalize → store)           │
│  - Verification records (manual ops first)              │
│  - Contribution intake (queue, no auto-publish)         │
└──────────────────────────┬──────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────┐
│  PostgreSQL                                             │
│  providers, sources, source_versions, openapi_docs,     │
│  verification_checks, contributions, (later) users      │
└─────────────────────────────────────────────────────────┘

Later (after catalog schema stable):
┌─────────────────────────────────────────────────────────┐
│  MCP server (Node/TS) — progressive tools only          │
│  search → profile → access → get_schema                 │
│  Reads same PostgreSQL / catalog API — no credential    │
│  proxy, no upstream calls with user keys                │
└─────────────────────────────────────────────────────────┘
```

### Provisional stack (D-013)

| Choice | Why |
|---|---|
| **Next.js + TypeScript** | One repo for UI + API routes; strong fit for catalog pages; modular components |
| **PostgreSQL** | Relational model fits providers/sources/versions/checks |
| **Drizzle** | Typed schema + migrations; SQL stays visible |
| **Zod** | Shared validation for API inputs, OpenAPI import boundaries, forms |
| **Vitest + Playwright** | Unit/integration for domain logic; smoke for search → detail |
| **No Redis / queue initially** | Manual contribution review is enough for v0 |
| **No credential vault** | BYOK means we never store third-party API keys (D-008) |
| **No payment SDK** | Out of MVP (D-010) |

### Data model sketch (supports OpenAPI + MCP later)

Core tables (names indicative):

- `providers` — name, website, country focus, notes  
- `sources` — slug, title, category, regions[], access_model, price_model summary, license_notes, docs_url, status (`draft` \| `published` \| `retired`), `verification_status` (`unverified` \| `verified` \| `stale`), `last_checked_at`  
- `source_coverage` — geography, languages, update_cadence, format notes  
- `openapi_documents` — source_id, version, raw JSON/YAML (or object storage pointer), parsed summary (title, servers, security schemes)  
- `openapi_operations` — optional normalized operations for search (method, path, summary) — **populate from import, not by handcoding every API**  
- `verification_checks` — source_id, checked_at, checked_by, scope (`docs` \| `schema` \| `endpoint_reachability`), result, evidence_notes — **required before any “verified” label**  
- `contributions` — submitter fields, docs_url, review_status  

**Search v0:** Postgres full-text / `ILIKE` over title, description, tags, country, category. Natural-language queries map to tokenized structured search first; embedding search is a later enhancement, not a blocker.

**Dynamic discovery:** Catalog is data-driven. New sources = DB rows (+ optional OpenAPI import). UI never hardcodes the production catalog. Seed fixtures may be labelled `sample` for local demos only.

### Frontend rules

- Modular pages/components: search, filters, source card, detail, contribution form, verification badge.  
- Every non-verified or sample record shows an explicit badge.  
- BYOK CTA = link to official docs/signup + “use your own credentials” copy — never collect upstream keys.  
- Preserve the prototype’s discovery flows; evolve design later without a big-bang rewrite of product intent.

### Environment / deploy (when approved)

- Local: Docker Compose for PostgreSQL only.  
- Hosting: Vercel/Fly/Railway-class host for the Next app + managed Postgres.  
- Secrets: server env only (DB URL, admin tokens). No secrets in client bundles.

---

## 5. Security, licensing, and credential risks

| Risk | Mitigation |
|---|---|
| Exposing third-party API keys in frontend or logs | Never accept/store upstream keys in v0; BYOK handoff only; lint/review for `process.env` leaks to client |
| Claiming APIs are live/verified without evidence | `verification_status` + `verification_checks` gate; UI copy tied to status (D-011) |
| Republishing licensed content or OpenAPI bodies illegally | Store metadata + link to official docs by default; keep full specs only when redistribution rights are clear; attribute providers |
| SSRF via “test endpoint” or OpenAPI `servers` fetch | Disable arbitrary server-side fetch of user URLs in v0, or allowlist + timeout + no private IP ranges if reachability checks are added later |
| Contribution spam / phishing docs URLs | Manual review queue; no auto-publish; sanitize URLs |
| OpenAPI YAML/JSON bombs | Size limits, parser timeouts, schema validation |
| Admin///ops tools without auth | Protect write/import/verify routes with auth before any shared deploy |
| Accidental API proxy (“try it” that relays keys) | Out of scope; reject features that forward user credentials through our servers |
| Scraping behind login/CAPTCHA | Forbidden by product rules |

---

## 6. Implementation roadmap (incremental)

Keep `prototype/index.html` as the reference stimulus. The authorized build surface is now the Phase 1 Next.js app. “Obtain the API through KnowTheShape” stays out of scope (D-008, D-010).

**Background shape:** [discovery-bridge-v0.md](./discovery-bridge-v0.md) — carry Discovery Bridge behaviour into the app; no proxy.

### Phase 0 — Evidence-led research + deferred Experiment 1 (complete as a gate; Experiment 1 still deferred)

- Static prototype and desk research remain on record.  
- Experiment 1 materials stay ready; **0/10 deferred** until the owner resumes (bars unchanged).  
- **Do not invent interview results.** **Do not** auto-recruit.

### Phase 1 — Foundation (scaffold) — **approved 2026-11-12**

- Next.js + TypeScript + ESLint + Vitest (+ Playwright).  
- PostgreSQL + Drizzle migrations for core tables including Access Evaluation fields.  
- Env example (`.env.example`) with no secrets.  
- CI: install, typecheck, unit tests.  
- **Acceptance:** catalog app boots locally against Postgres (or documented local Postgres via Compose).  
- **Out:** accounts, MCP, payments, proxy, invented verification.

### Phase 2 — Catalog API + seed discipline — **Increment 2 done; Increment 3 done 2026-11-13**

- DB-backed catalog reads via repository (PGlite default; Postgres when `DATABASE_URL` set).  
- Seed path for labelled `sample` rows only; no invented verification.  
- Discover/detail pages read from DB; Playwright smoke covers search → Access Evaluation.  
- **Increment 3:** evaluation contract (`ae-1.0.0`), `evaluation_runs` evidence, compare runs, explainability panel.  
- **Increment 4 (2026-11-13):** Evidence ledger + first curated HK slice implemented in `web/` (migrations `0002`/`0003`, attestation + publish gate, O1–O5 policies). Remediation F13–F18 complete; initial local verification green (Vitest/typecheck/build/e2e). Owner-provided PostgreSQL 18.7 composite FK probe: `Postgres composite FK: OK`, `PROBE_EXIT=0` on isolated `knowtheshape_test` (probe tables only; not full product schema migrate). Final Acceptance hardening follow-up (publish-time digest integrity, adversarial cross-source/concurrent ingest tests, doc sync, recursive digest key-sort for jsonb round-trip) is implemented in the working tree; see [hardening completion](../superpowers/reviews/2026-11-13-increment4-final-acceptance-hardening-completion.md). **Owner accepted Increment 4 on 2026-11-13 (D-026)** with documented residuals at that time (Postgres product migrate `0002`/`0003` **NOT VERIFIED**; Experiment 1 0/10 Deferred; no production deploy). Record: [increment4-final-acceptance-2026-11-13.md](../product/increment4-final-acceptance-2026-11-13.md). **D-027 (2026-11-14):** isolated product migrate on `knowtheshape_migrate_proof` (PostgreSQL 18.7) **PASS** via `drizzle-kit migrate` + `pg_constraint` + negative FK/CHECK tests. Evidence: [../superpowers/reviews/2026-11-14-postgres-product-migrate-verification.md](../superpowers/reviews/2026-11-14-postgres-product-migrate-verification.md). D-027 does not authorize staging deploy or restore/publish. Historical reviews stay immutable. See also [remediation completion](../superpowers/reviews/2026-11-13-increment4-remediation-completion.md).  
- Still deferred: admin write API, OpenAPI import UI, live publisher probes from KnowTheShape servers.  
- **Acceptance (met for Increment 2–3):** typed profiles from DB; sample labels preserved; evaluation evidence explainable; E2E green.

### Phase 3 — Web MVP parity

- Port discovery UX: search, filters, detail, contribution form.  
- Verification badge + last-checked display.  
- BYOK handoff links only.  
- Playwright smoke: search → open source → see access block.  
- **Acceptance:** Matches prototype flows on real DB data (still may be sparse).

### Phase 4 — OpenAPI import

- Upload/URL import (URL fetch only if SSRF controls ready; else file upload first).  
- Parse OpenAPI 3.x → `openapi_documents` + optional operations.  
- Mark incomplete parses as uncertain — never invent missing auth/servers.  
- **Acceptance:** Importing a fixture OpenAPI attaches schema summary to a source.

### Phase 5 — Verification workflow

- Admin (or scripted) checklist to record checks.  
- “Verified” label only when a passing check exists and is not stale.  
- **Acceptance:** Cannot set verified without a `verification_checks` row.

### Phase 6 — First real content (ops, not features)

- Manually curate initial Asia/SEA sources with official docs URLs.  
- No invented endpoints.  
- **Acceptance:** N real published sources (owner sets N; product doc suggests 50–100 over time — start with a smaller shippable slice, e.g. 10–20).

### Phase 7 — MCP (after schema stable)

- Separate small MCP server reading the same catalog.  
- Tools: search → profile → access → schema.  
- **Acceptance:** Agent can search and fetch one schema without loading all tools.

### Explicitly deferred

Payments, proxy/resale, credential vault, enterprise SSO, broad crawling, embedding search, provider self-serve portal.

---

## 7. Testing strategy

| Level | What |
|---|---|
| Unit | Search tokenisation, verification status rules, OpenAPI normaliser edge cases |
| Integration | DB + API for list/filter/detail/import |
| E2E smoke | Search → detail → contribution submit (no network to third parties) |
| Policy tests | Assert responses never include fields meant for secrets; verified requires checks |

---

## 8. Decisions recorded (2026-11-07)

1. This assessment is the current engineering record (D-012).  
2. Next.js, TypeScript, PostgreSQL, Drizzle, Zod, Vitest, and Playwright are a **provisional** direction (D-013), not a build authorization.  
3. **Phase 1 is not approved** until Experiment 1 is completed and reviewed (D-014).  
4. Keep `prototype/index.html`. Do not rewrite it as part of this gate.  
5. No upstream credential storage in any later phase of this plan.  
6. MCP stays after a stable catalog schema and a thin real content set — and is not authorized now.  
7. File-upload OpenAPI first remains the intended later approach; remote URL fetch only with SSRF protections.

---

## 9. What happens after Experiment 1

Use only the thresholds already in [validation-plan.md](../product/validation-plan.md). Do not add new numeric bars.

| Experiment 1 result | Next engineering step |
|---|---|
| Existing **success** threshold met | Prepare Phase 1 specifications. Still do not scaffold until the owner explicitly approves Phase 1. |
| **Mixed** (above the revisit bar, below the success bar) | Refine segment or problem. Consider another validation experiment. No scaffold. |
| Existing **revisit** bar hit | Revisit product positioning before engineering investment. |
