# Discover UI baseline (2026-11-15 build)

**Kind:** Functional + visual baseline for the Discover full-page UI upgrade.  
**Surface:** `http://localhost:3000/en` after successful `npm run build` on `feat/api-starter` (uncommitted API Starter may exist; Discover contracts below are independent).  
**Measured:** Browser snapshot of Discover `/en` on the running `next dev` server.

## Job

Help an Asia-data builder go from a plain-language need to a trusted shortlist (Access-first Evaluation), then open a source detail page.

## Behavioral freeze (must not regress)

1. Locale routes under `/[locale]` with language switcher.
2. GET search via `q`, `region`, `category`, `access` query params (forms, no client search store).
3. Shortlist hard-capped at **5** with capped copy when `total > 5`.
4. `SourceCard` shows Access Evaluation strip (app success / required / format / checked + decision fields) and truth labels (`Sample` / `Verified` / suspended messaging via `publicLabel`).
5. Catalog origin line distinguishes `database` vs `sample-fallback`.
6. Empty state when filters/search return no rows.
7. Card click navigates to `/[locale]/sources/[id]`.
8. BYOK / no-proxy footer note remains honest. No invented live/verified claims.

## Current first-viewport composition (baseline UX debt)

- Dark left sidebar + top crumb/pill chrome (dashboard-like).
- Eyebrow + hero H1 + body + catalog origin before search.
- Search sits in a white card with suggestion chips.
- Filters aside + card list below the fold for many viewports.
- Source cards are dense eval grids; Access Evaluation competes with meta tags and duplicate sample labels.

## Upgrade goal

One composition for Discover. Search and shortlist read as the primary path. Access Evaluation stays scannable. Keep freeze list intact. CSS/markup-first; do not change `searchSources` semantics or catalog truth rules.

## How-pass freeze (authoritative for implementer)

From the Discover subsystem how-pass:

1. Routes: `/{locale}` Discover; cards → `/{locale}/sources/{id}`; language switch preserves path + query.
2. URL params: `q`, `region`, `category`, `access` (repeatable); GET is source of truth.
3. Shortlist cap 5 with uncapped `total` when `total > 5`.
4. Public list gate: samples + published VERIFIED only; never list suspended curated; never label suspended/sample as Verified.
5. Access Evaluation strip on every card; Trust/status chip separate from eval chips.
6. D-011 sample/mixed copy honesty.
7. BYOK / no proxy footer honesty.
8. No invented health; curated chips from ledger or explicit “No ledger evaluation”.
9. Empty, origin, and cap strings remain honest.
10. e2e path: `/en` → “Hong Kong transport arrivals” → card → detail still works.

**Gotcha for redesign:** Search and filters are two GET forms today. Unifying into one form is allowed; dropping param names is not.
