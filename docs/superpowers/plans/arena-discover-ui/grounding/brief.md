# Discover full-page UI upgrade — architect grounding

## Goal

Upgrade Discover’s full-page UI/UX. Keep today’s build behavior as the regression baseline (`grounding/baseline.md`).

## Freeze list

See baseline.md behavioral freeze. No catalog/search semantics changes. No inventing verification. No accounts/MCP/payments/proxy/deploy.

## Current composition problems

- Dashboard shell (sidebar + crumb + MVP focus) competes with the discovery job.
- Hero copy and catalog origin push search below the fold on shorter viewports.
- Filters + dense cards make Access Evaluation hard to scan.
- Duplicate sample labels on cards.

## Required output from each candidate

A design package for **presentation composition only** (markup/CSS + thin presentational components if needed):

1. Usage sketch: how `page.tsx` composes sections after the change (README style + 2–3 call sites).
2. Named data/view shape for the Discover page presentation (typed props / section model). Prefer a single `DiscoverPageModel` or section registry over more conditionals in JSX.
3. Module map (which files change; what stays frozen).
4. Visual composition ASCII wireframe for desktop first viewport and shortlist.
5. Rationale: alternatives considered and rejected.
6. Explicit non-goals.

## Design axes (must differ between candidates)

Produce **structurally distinct** compositions, not palette tweaks of the same layout:

- Candidate A should explore **search-primary** composition (need → search → shortlist).
- Candidate B should explore **access-eval-primary** composition (shortlist/eval as hero, search as instrument).

Avoid AI defaults: purple gradients, cream+terracotta, broadsheet, identical SaaS card kits, ALL-CAPS eyebrow spam. Stay compatible with existing KnowTheShape tokens (forest nav, lime mark, green action) unless a candidate justifies a deliberate evolution of those tokens.

## Constraints

- Keep `searchSources` / URL params / 5-cap / SourceCard evaluation fields / truth labels.
- Detail pages and API Starter work on the same branch must keep working (do not break SourceDetail).
- i18n: reuse existing `messages.discover` keys; add keys only if copy structure requires it.
- Proportionate: CSS + section components preferred over new state libraries.
