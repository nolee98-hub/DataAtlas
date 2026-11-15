---
name: build-vs-buy
description: Perform a brief Build vs Buy analysis for KnowTheShape before new feature or tool work. Use when the user wants to build, create, implement, or integrate something related to API discovery, comparison, metadata, or agent-friendly features. Check current approval boundaries first. For ordinary approved Phase 1 UI in web/, assess briefly then implement.
---

# Build vs Buy Entry Skill (KnowTheShape)

## Purpose

Before writing new feature or tool code for KnowTheShape, decide whether to buy, reuse, or build custom — and whether the work is inside the current Phase 1 approval. Avoid unnecessary custom development. For ordinary approved UI work in `web/`, keep the assessment brief and then implement. Do not stop at a recommendation when implementation is authorized.

## When to Use

Activate this skill when the user:

- Says “I want to build…”, “Help me create…”, “Help me implement…”
- Asks about adding features for API discovery, comparison, Access/Coverage/Freshness fields, documentation evaluation, or agent-friendly discovery
- Requests any new tool, automation, or integration related to the marketplace

## KnowTheShape Context (Always Consider)

- **Current stage**: Phase 1 MVP engineering is **approved** (amended D-014, 2026-11-12). Primary build surface: `web/` (Next.js App Router, D-013). Keep `prototype/index.html` as reference.
- **Still out of approval** (Level 3 / separate owner authorization): accounts, payments, MCP runtime, API proxy/resale, credential custody, invented verification, cloud provisioning and deploy (D-028), source probes/ingest/restore/publish, destructive database operations beyond already-authorized local work.
- **Core constraints**:
  - Prefer BYOK; no resale or proxying of third-party APIs (D-008, D-010).
  - Catalog must stay machine-readable and agent-friendly (D-015). Depth of automation (MCP runtime) is still open and not approved for implementation.
  - Sample and curated records stay truthfully labelled (D-011).
- **Experiment 1**: Deferred (D-024). Not a prerequisite for approved Phase 1 frontend work in `web/`.
- **North-star candidate**: Weekly Successful API Connections.
- **Competitors / substitutes**: RapidAPI, Postman API Network, APIs.io, ApyHub, APILayer, Apify, Google/GitHub search. Note ApyHub’s MCP + single-key model conflicts with BYOK.

## Workflow

### Step 1: Understand the Request

Extract:

- Core problem (e.g. “better API comparison”, “auth clarity”, “agent discovery”)
- How it relates to KnowTheShape goals (discovery, comparison, Asia/SEA focus, agent-friendly)
- Whether it is ordinary approved Phase 1 work in `web/`, or touches an out-of-approval boundary

### Step 2: Check Approval Boundary

Classify the request:

1. **Approved Phase 1 UI / frontend in `web/`** (layouts, components, copy, i18n, client UX, tests for those surfaces) → brief buy/reuse/custom check, then **implement**. Default loop: Understand → Design → Implement → Test → Verify → Report. Do **not** route to Defer or `validation-first`.
2. **Approved Phase 1 engineering inside existing `web/` / local catalog constraints** (bug fixes, Access Evaluation UX, Connection Guidance, directory behaviour within D-014) → same: assess briefly, then implement.
3. **Out of approval** (accounts, MCP runtime, payments, proxy, deploy/cloud, source ingest/publish/probes, credential custody, invented verification, Experiment 1 bar changes) → do not implement. Explain the Level 3 boundary. Load `validation-first` only when the useful next work is validation, interview, or documentation — not as a substitute for blocking unauthorized build.

### Step 3: Search for Existing Solutions

For non-trivial custom work, search across:

1. Libraries / packages relevant to API catalogs, OpenAPI parsing, or metadata
2. Open source API directories or discovery tools
3. SaaS / commercial API marketplaces or integration platforms
4. Existing standards (APIs.io, OpenAPI, etc.)
5. Code already in this repository that can be reused

For small UI iterations in an existing screen, a one-paragraph reuse check is enough.

### Step 4: Compare and Recommend

For substantial new capabilities, output a short comparison that includes:

- Solution name
- Type (Library / SaaS / OSS / Custom / Reuse in-repo)
- Rough cost / maintenance
- Compatibility with BYOK, no-resale, and Phase 1 approval boundaries
- Fit with agent-friendly / machine-readable direction (D-015)
- Recommendation (Use existing / Build custom now / Defer — out of approval)

For ordinary approved UI, keep this to a few sentences and proceed to implementation in the same turn unless a genuine blocker exists.

### Step 5: Next Action

Based on the outcome:

- **Use existing / reuse in-repo** → Integrate or reference it inside the approved `web/` surface. Implement.
- **Custom implementation inside Phase 1 approval** → Implement in `web/`. Use `frontend-design` and `frontend-ui-engineering` for user-facing screens (proportionate to change size). Do **not** load `validation-first` by default.
- **Out of approval / Defer** → Explain why. Do not scaffold unauthorized systems. Load `validation-first` only for validation-stage documentation or Experiment 1 materials.

## Output Requirements

1. Short summary of the request + relevant approval boundary
2. Buy / reuse / custom recommendation (brief for ordinary UI)
3. Clear next action: **implement**, **reuse**, or **stop at Level 3 / validation work**
4. Name of any next skill to load (frontend skills for UI; `validation-first` only for unapproved-scope validation work)

## Important Constraints

- Phase 1 MVP work in `web/` is approved. Ordinary frontend implementation is the default expected outcome.
- Do not treat Experiment 1 as a gate for approved Phase 1 UI.
- Do not expand into accounts, MCP runtime, payments, proxy, deploy, or source publication without owner authorization.
- All sample data and suggestions remain illustrative unless evidence supports a stronger claim.
- Automation and agent-friendly design can be considered in schema and UX, but MCP runtime implementation stays out of approval.
