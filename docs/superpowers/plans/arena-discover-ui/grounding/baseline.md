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
