# Founder dogfood n=1

**Date:** 2026-11-15 (session UTC 2026-11-14 evening)  
**Kind:** Founder / operator timed dogfood on local Discover  
**n:** 1  
**Not:** Experiment 1. Not demand proof. Not a substitute for 8–10 target-user sessions.

**Surface:** local `web/` at `http://localhost:3000/` (Next.js `npm run dev`)  
**Operator:** agent running the founder protocol on behalf of Lee666 (product owner). Bias is high. Treat as warm-up evidence only.

---

## Real development need

Build a **personal Hong Kong next-stop dashboard** that shows next arrivals at a selected stop. Prefer a source I can call with my own credentials (BYOK). Need enough clarity on access, required params, and freshness to decide whether to start integration.

This matches a typical S1-shaped mobility task for Hong Kong. It is not a made-up keyword-only query without a product intent.

---

## Protocol used

1. Use existing local Discover only. No Google, no LLM research for the shortlist step.
2. Enter the need. Run search.
3. Time from search start to a written shortlist.
4. Open detail for candidates. Note which access / coverage / freshness fields changed the choice.
5. Answer whether any shortlisted source is enough to continue a real publisher connection.

---

## Timing (measured)

| Event | UTC |
| --- | --- |
| Search start (filled need into Discover) | `2026-11-14T16:49:52.422Z` |
| Shortlist + primary detail reviewed | `2026-11-14T16:50:31.714Z` |
| Elapsed | **39 seconds** |

Query used (measured on page / URL): `Hong Kong transport arrivals for a personal next-stop dashboard` (URL settled on `?q=Hong%20Kong%20transport%20arrivals`).

Caveat. 39 seconds is wall-clock for an operator who already knows the catalog. It is not an Experiment 1 participant time.

---

## Discover results (measured)

Search returned **one** public card:

| ID | Name | Label | Card signals noticed |
| --- | --- | --- | --- |
| HK-MOB-002 | Arrival and Departure Board Feed | Sample listing | Mobility · API key · App success **Fail without required route/stop params** (HTTP 200 still possible) · Required route/stop |

No other Discover matches for this need. Suspended curated HK mobility sources (for example HK-MTR-NEXTTRAIN) did **not** appear on Discover. That matches O1 Shape B / unpublished rules. This dogfood did not deep-link curated ids as part of the Discover shortlist step.

---

## Shortlist

1. **HK-MOB-002** — only Discover hit that matches next-arrival intent.

No second candidate on Discover for this query.

---

## Access / coverage / freshness influence (measured on Detail)

Opened `http://localhost:3000/sources/HK-MOB-002`.

| Field | What was shown | Did it change the choice? |
| --- | --- | --- |
| Access (auth / params) | Card. Fail without route/stop. Detail. Authentication PASS (BYOK sample note). Required parameters PASS on latest run. Prior run FAIL → PASS when params supplied. | **Yes.** Kept HK-MOB-002 as the only plausible shortlist item for “arrivals,” but treated required route/stop as a real integration risk. Would not assume a bare GET works. |
| Coverage | Detail. Coverage **not tested**. Overall **PARTIAL** because of that. | **Yes.** Downgraded confidence. Cannot claim route/stop coverage for a dashboard. |
| Freshness | Detail. Freshness PASS on latest sample run. Decide box still warns the near-real-time claim is a label (catalog copy). | **Partial influence.** Sample freshness PASS did not make me trust a live feed. The sample notice and simulated endpoint outweighed the PASS chip. |
| Sample / integrity labels | “Sample listing,” “Access Evaluation · sample fixture,” `api.sample-data.test`, notice that sample evidence does not prove a live publisher. | **Yes. Decisive.** These stopped me from treating the source as a real operator feed. |

Card vs Detail split (observed). Card App success emphasizes fail-without-params. Detail latest overall is PARTIAL with application PASS. Both stayed sample-labelled. The split did not invent a second publisher. It did force a second look at the scored run.

---

## Connect-ready?

**No.**

HK-MOB-002 is an illustrative sample fixture. The endpoint is simulated (`api.sample-data.test`). Connection guidance registers a sample key with a fictional provider. That is not enough to continue a real BYOK integration against a Hong Kong operator.

For this need, local Discover did **not** surface a published curated publisher (MTR / Citybus class sources remain suspended and unpublished). So the dogfood ends with a sample shortlist and no connect-ready publisher from Discover alone.

---

## Other observations (not bars)

- React hydration error overlay appeared on Discover (`SourceCard.tsx`). Did not block search or detail.
- Suggestion chip “Hong Kong transport arrivals” did not navigate by itself in this run. Typing / filling the need and searching did.
- Catalog blurb correctly said sample fixtures plus any published VERIFIED curated sources. No curated VERIFIED rows appeared in this search.

---

## Mapping to Experiment 1 bars (informal only)

| Bar | This n=1 | Valid for Exp 1? |
| --- | --- | --- |
| Shortlist in &lt;5 minutes | Yes (39s) | **No.** Founder/agent proxy, n=1 |
| Access / coverage / freshness changed choice | Yes (params + coverage + sample labels) | **No.** Same limits |
| Want a second search | Weak. Only one hit. Would search outside KnowTheShape for a real operator next. | **No.** |

Product utility remains **unproven**. This run shows the Access-first surface can change a founder shortlist decision on a sample catalog. It does **not** show that a stranger gets to a real Asia publisher faster.

---

## Recommended use of this record

1. Keep labelled **n=1 dogfood**. Do not add to Experiment 1 score sheets.
2. Utility assessment stays UNKNOWN for target users.
3. If the owner wants a connect-ready Discover path for this need, that requires a separate decision about restoring or publishing curated HK sources. This dogfood does not authorize restore.
4. Optional clarity follow-up (card vs Detail) remains polish. Integrity remediation is still not required by this run.

## Confirmation

Local Discover only. No recruitment. No staging. No HK restore. No application code change for this record.
