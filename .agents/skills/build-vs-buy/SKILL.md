---
name: build-vs-buy
description: Perform a Build vs Buy analysis for KnowTheShape before any new feature or tool work. Use when the user wants to build, create, implement, or integrate something related to API discovery, comparison, metadata, or agent-friendly features. Always check current validation stage and existing decisions first.
---

# Build vs Buy Entry Skill (KnowTheShape)

## Purpose
Before writing any new code or feature for KnowTheShape, determine whether an existing solution already exists and whether the work is allowed under the current validation-first stage. Avoid unnecessary custom development. After analysis, explicitly recommend the next skill to load.

## When to Use
Activate this skill when the user:
- Says “I want to build…”, “Help me create…”, “Help me implement…”
- Asks about adding features for API discovery, comparison, Access/Coverage/Freshness fields, documentation evaluation, or agent-friendly discovery
- Requests any new tool, automation, or integration related to the marketplace

## KnowTheShape Context (Always Consider)
- **Current stage**: Proposal + interactive HTML prototype. Demand validation (Experiment 1) is the priority. Phase 1 is **not approved**.
- **Core constraints**:
  - Prefer BYOK; no resale or proxying of third-party APIs (D-008, D-010).
  - Catalog must stay machine-readable and agent-friendly (D-015). Depth of automation is still open.
  - Do not implement backend, Next.js app, database, live crawling, or real API connections until Experiment 1 is reviewed and approved.
- **Key unvalidated hypotheses**:
  - Developers struggle to find suitable APIs/data sources (especially in Asia/SEA).
  - Structured comparison of Access, Coverage, Freshness, etc. helps decision-making.
  - Builders may already use AI agents to find APIs (H07 — untested).
- **North-star candidate**: Weekly Successful API Connections.
- **Competitors / substitutes**: RapidAPI, Postman API Network, APIs.io, ApyHub, APILayer, Apify, Google/GitHub search. Note ApyHub’s MCP + single-key model conflicts with BYOK.

## Workflow

### Step 1: Understand the Request
Extract:
- Core problem (e.g. “better API comparison”, “auth clarity”, “agent discovery”)
- How it relates to KnowTheShape goals (discovery, comparison, Asia/SEA focus, agent-friendly)
- Whether it touches production concerns (backend, real keys, live data)

### Step 2: Check Stage Gate
- If the request implies production infrastructure (Next.js, DB, auth system, API proxy, live provider data), flag it immediately.
- Default stance: prefer validation, documentation, or lightweight prototype annotation over new code.

### Step 3: Search for Existing Solutions
Search across:
1. Libraries / packages relevant to API catalogs, OpenAPI parsing, or metadata
2. Open source API directories or discovery tools
3. SaaS / commercial API marketplaces or integration platforms
4. Existing standards (APIs.io, OpenAPI, etc.)

### Step 4: Compare and Recommend
Output a comparison table that includes at least:
- Solution name
- Type (Library / SaaS / OSS / Custom)
- Rough cost / maintenance
- Compatibility with BYOK, no-resale, and current validation stage
- Fit with agent-friendly / machine-readable direction (D-015)
- Recommendation (Use existing / Build custom under validation / Defer)

### Step 5: Recommend Next Skill
Based on the outcome:
- **Use existing solution** → Describe how it could be referenced or lightly integrated in the prototype/docs. Do not start production wiring.
- **Custom implementation needed but controlled** → Recommend loading the `validation-first` skill.
- **Defer or do not build now** → Explain why (usually “not validated yet” or “requires Phase 1 approval”) and do not load an execution skill.

## Output Requirements
1. Short summary of the request + relevant KnowTheShape constraints
2. Stage-gate check result
3. Comparison table
4. Clear recommendation
5. Name of the next skill to load (if any)

## Important Constraints
- Phase 1 is not approved. Do not scaffold production code.
- All sample data and suggestions remain illustrative until Experiment 1 results are reviewed.
- Automation and agent-friendly design can be considered, but implementation depth stays open.
