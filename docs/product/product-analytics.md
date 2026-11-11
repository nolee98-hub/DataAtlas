# Product analytics — KnowTheShape

**Updated:** 2026-11-07  
**Skill:** product-analytics  
**Stage check:** Proposal + static prototype. Experiment 1 not run. Phase 1 not approved (D-014).  
**Decision:** **Defer.** Do not add Microsoft Clarity, PostHog, or any other analytics script to `prototype/index.html` or a future app until the gates below are met.

## Request

Set up product analytics so later sessions can see what people did (clicks, stops, missed pages) without analytics cookies.

## Stage gate

| Gate from the skill | KnowTheShape today |
|---|---|
| A real landing page exists | No. Only a local sample prototype. |
| A privacy page can name the tool | No privacy page. |
| Owner decides consent before the tag | Not decided. Not treated as settled. |
| Project id present | None. Empty id means the script must not load. |
| After first release | No release. |

Experiment 1 already records behaviour by hand (`docs/experiments/experiment-1-kit.md`). The validation plan’s event names are a **note-taking list**, not a tracking implementation.

## Comparison

| Option | Type | Cost | Fits this stage? | Recommendation |
|---|---|---|---|---|
| Session notes in the Experiment 1 kit | Manual | Free | Yes | **Use now** |
| Microsoft Clarity, cookies denied in the page | SaaS | Free | No landing or privacy page | **Defer** |
| PostHog cookieless events | SaaS | Free tier, usage later | Needs a named event question and a landing page | **Defer** |
| Custom analytics backend | Custom | High | Conflicts with D-014 | **Do not build** |

Clarity, if used later, is the default: session recordings and heatmaps, with `analytics_Storage` and `ad_Storage` denied before the tag, cookies off in the Clarity project, and the tag only on a landing page that is its own full document. That removes Clarity’s cookie. It does **not** settle whether a consent banner is required. The EDPB reads ePrivacy Article 5(3) as covering scripts that have the browser send information (Guidelines 2/2023, § 33; product-analytics skill, vendor facts read 2026-10-29). Counsel decides that for the places the product is offered.

PostHog is only for a named event question (funnels, counts). An id that lasts (`identify` or a stored id) is a separate owner decision and ends cookieless mode.

## When this can be revisited

All of these, not one of them:

1. Experiment 1 has been reviewed.  
2. A public landing page exists, and a privacy page can state the tool only when a project id is set.  
3. The owner answers the consent question below.  
4. The owner creates the Clarity project, turns **Cookies** off, screenshots that setting, and supplies a project id. Development stays empty.  
5. The owner has Clarity mask campaign parameters (`gclid`, `fbclid`, and the rest named in the skill) or decides with counsel to record them.

Until then, no tag, no CSP change, and no MCP token in the repo.

## Next skill

None. Do not load an implementation skill. Validation-stage measurement stays the interview kit.
