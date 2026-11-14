# i18n four-locale decision

**Date:** 2026-11-15  
**Kind:** Owner language-set decision + architecture comparison  
**Not:** Implemented Feature. Not Experiment 1. Not utility proof.

## Owner lock (overrides prior agent recommendation)

First stage locales are **four**, not two.

| Locale ID | Language | Role |
| --- | --- | --- |
| `en` | English | Default |
| `zh-Hant-HK` | 繁體中文（香港） | Required with the set |
| `ja` | 日本語 | Required with the set |
| `zh-Hans` | 简体中文 | Required with the set |

Prior agent recommendation B (`en` + `zh-Hant-HK` only) is **rejected** by owner instruction「堅持四語」(2026-11-15).

Switcher: top-right of the page chrome. Preference persists for the session (and across visits once a durable store is chosen in the Feature).

## Translate vs keep original

**Translate (UI chrome and product copy):** Discover labels, Source Detail section titles, Connect Strip labels, status tags (Verified / sample / suspended), notices, empty/error/loading copy, topbar crumbs, sidebar chrome that is product UI.

**Keep original (never machine-fake):** HTTP method tokens as stored, endpoint URLs, query parameter **names**, publisher docs/licence URLs, raw catalog field values that are publisher or observation text (`endpointSample`, param values, and any free-text evidence strings) unless a later content-localization pass is explicitly approved.

## Architecture candidates (exhaust before build)

No i18n library is in `web/package.json` today. Routes are `/` and `/sources/[id]` only.

### Shape 1 — App Router `[locale]` segment + message catalogs

Paths become `/en/...`, `/zh-Hant-HK/...`, `/ja/...`, `/zh-Hans/...`. Middleware redirects bare `/` to default `en`. Messages live in typed JSON/TS catalogs. Server Components read locale from the segment.

| | |
| --- | --- |
| Pros | Shareable language URLs. Clear RSC story. Matches “real i18n” for four locales. |
| Cons | Touches every route and Link. Existing e2e and local bookmarks need redirects. |

### Shape 2 — Stable paths + cookie/header locale

Paths stay `/` and `/sources/[id]`. Locale from cookie (set by top-right switcher). Message catalogs same as Shape 1. Optional `Accept-Language` only as first-visit hint, never as the only store.

| | |
| --- | --- |
| Pros | Smaller route diff. Current Playwright paths keep working with a cookie seed. |
| Cons | Shared links do not carry language. Four-locale product is harder to hand to a reviewer in a specific language. |

### Shape 3 — Ad hoc `t()` maps inside components

Per-component dictionaries or `if (locale === …)` branches. No routing change. No shared catalog schema.

| | |
| --- | --- |
| Pros | Looks fast on day one. |
| Cons | Fails the owner’s “not a few translation buttons” bar. Diverges across Connect Strip / status / notices. Reject. |

## Synthesis

**Reject Shape 3.**

Between 1 and 2, pick **Shape 1** for this four-locale lock. The owner asked for a real multi-language architecture. With four locales, shareable `/[locale]/…` URLs are the durable product surface. Shape 2 is the fallback only if route migration blocks a thin first slice.

Library lean: prefer a maintained App Router helper (evaluate `next-intl` against Next 16 in the Feature spike) over a hand-rolled provider. Buy the routing/catalog glue. Keep message content owned in-repo. Do not send UI strings through an external translation SaaS in Phase 1.

## Feature scope when authorized

1. Spike Shape 1 on one page (Discover) with all four catalogs for chrome only.  
2. Extend to Source Detail, Connect Strip labels, status tags, notices.  
3. Top-right switcher that preserves the current path under the new locale.  
4. Tests: locale resolution, missing-key failure mode, untranslated endpoint/params still raw, switcher round-trip.  
5. D-017 frontend skills before chrome UI. D-028 local only. No deploy.

## Non-goals

Translate publisher payloads. Change catalog schema for localized columns. Accounts. Experiment 1 recruitment. Claim i18n proves utility.

## Owner start (2026-11-15)

Owner started the Feature under **Shape 1**. Sequence: Discover spike, then Detail / Connect Strip / status labels.

**Library call for this codebase:** hand-rolled typed `Messages` catalogs + `parseLocale` / `getMessages`, not `next-intl`. Two App Router pages do not earn a framework adapter yet. Shape 1 (URL `[locale]` segment) still holds.

## Next owner action

Implementation in progress under Shape 1. No further language-set decision required.
