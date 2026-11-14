# Can KnowTheShape support a real HK connect decision under current governance?

**Date:** 2026-11-15  
**Mode:** Read-only investigation  
**Question:** Without violating existing governance, can KnowTheShape provide enough **real** Hong Kong sources for a developer to complete a genuine **connect decision**?  
**Not:** Restore authorization. Not Experiment 1. Not a code change.

---

## A. Verdict

**No, not on the public Discover path under current governance.**

Local catalog (measured PGlite):

| Kind | HK rows | On Discover as usable real publishers? |
| --- | --- | --- |
| Sample | HK-MOB-002, HK-PUB-001 | Yes as **Sample listing** only. Not real publishers. |
| Curated | Five rows (MTR, Citybus, C&SD, TD CSV, HA A&E) | **No.** All `published=false` and suspended (O1 Shape B). |

A genuine connect decision needs a real publisher path (official docs / endpoint / access shape) the developer can BYOK against. Sample fixtures explicitly deny that. Suspended curated rows hold real URLs and recorded local observations, but governance keeps them off Discover and blocks restore/publish without a separate owner act (D-026, D-027, D-028).

Founder dogfood n=1 already measured the Discover outcome for HK arrivals. Shortlist was sample-only. **Not connect-ready.**

---

## B. What “genuine connect decision” means here

Minimum bar used in this assessment:

1. Developer can find at least one **non-sample** Hong Kong source that matches the need.
2. Source shows enough Access Evaluation / connection guidance to decide whether to register and call the **original publisher** with the developer’s own credentials.
3. Product does not require KnowTheShape to proxy, hold keys, or invent verification (D-008, D-010, D-011).

This is thinner than “successful first BYOK response.” It is the decision to proceed to that attempt. Dogfood used the same connect-ready question and answered no for samples.

---

## C. Governance that binds the answer

| Rule | Effect |
| --- | --- |
| O1 Shape B | Five HK curated sources suspended. Not presented as currently Verified. |
| `isPublicCatalogEntry` | Samples always list. Curated only if not suspended, `published`, and Trust `VERIFIED`. |
| D-026 / D-027 / D-028 | Do **not** authorize restore or publish of suspended HK sources. |
| D-011 | Do not invent live/verified claims. Samples stay labelled. |
| Phase 1 approval | BYOK, no proxy, no key custody. Thin connection guidance allowed. |

Deep-link detail for a suspended id remains technically allowed (`isDetailAccessible`). That path still shows “Verification suspended,” not a current Verified Discover card. Using it as the primary Discover connect path would dodge the governance intent of Shape B. This assessment treats Discover as the intended discovery surface.

---

## D. Measured inventory (local PGlite, 2026-11-15)

**Public / sample (Discover-eligible as samples):**

- HK-MOB-002 Arrival and Departure Board Feed  
- HK-PUB-001 District Statistics Snapshot  

**Curated real publishers (all suspended, unpublished):**

- HK-MTR-NEXTTRAIN  
- HK-CTB-COMPANY  
- HK-CSD-115-01011  
- HK-TD-TRAFFIC-CSV  
- HK-HA-AE-ATTND  

Those five have real publisher target URLs and stored local GET notes from earlier work. They are **supply that exists in the DB**, not **supply the product may currently offer as Verified Discover entries**.

---

## E. Options (governance-safe)

| Option | Can Discover support a real HK connect decision? | Requires owner Level 3? |
| --- | --- | --- |
| A. Keep O1 Shape B as-is | **No** | No |
| B. Owner authorizes restore + publish for one or more curated HK sources after evidence review | **Possibly yes**, for those rows only | **Yes** |
| C. Rely on deep-link to suspended detail | Weak / misleading as a product answer. Still not “currently Verified.” | Policy call; not a silent engineering default |
| D. Add new invented “live” HK listings | Forbidden (D-011) | N/A |
| E. Re-probe publishers in CI or auto-restore | Forbidden without explicit gate | Yes if ever allowed |

Recommendation. **Stay on A until the owner explicitly opens B.** Do not treat dogfood failure as permission to restore. If the owner wants a connect-decision path, the smallest compliant move is a named restore/publish decision for a **single** curated HK source whose evidence still meets publish gates, not a bulk Shape B unwind.

---

## F. Relation to prior work

- Evidence quality audit. Integrity of labels can PASS while Discover still lacks real HK connect targets.  
- Product utility assessment. Utility remains unproven.  
- Founder dogfood n=1. Empirical Discover result for HK arrivals. Sample only. Not connect-ready.

---

## Confirmation

No restore, publish, re-probe, staging, or application code change. Temp inventory script deleted after the SELECT.
