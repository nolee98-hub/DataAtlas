# Founder dogfood 2

**Date:** 2026-11-15
**Kind:** Founder / operator walk on local Discover
**n:** 1
**Not:** Experiment 1. Not demand proof. Not a publisher probe.

**Surface:** local `web/` at `http://localhost:3000/`
**Operator:** agent running the founder protocol on behalf of Lee666. Bias is high.
**Query:** `MTR`

---

## Need

See whether the published MTR record is enough to start a BYOK call with one's own client.

---

## What was measured

| Event | UTC |
| --- | --- |
| Discover already showing `?q=MTR` | `2026-11-14T17:32:56.495Z` |
| Detail URL confirmed | `2026-11-14T17:33:04.450Z` |

The gap between those two reads is 8 seconds. That gap is the card click to the detail URL. It is not a typed-search time. The query was opened directly.

Card click reached `http://localhost:3000/sources/HK-MTR-NEXTTRAIN`. The first accessibility snapshot still showed the search URL. The later DOM read showed the detail URL. No publisher request was sent.

---

## Discover

One public card.

| ID | Name | Label | Card signals |
| --- | --- | --- | --- |
| HK-MTR-NEXTTRAIN | MTR Next Train Schedule | Verified | Hong Kong, Mobility, Open access, eval overall PARTIAL, required PASS `line=AEL&sta=HOK`, format PASS json |

The hero says Verified means recorded docs and a local BYOK observation in the freshness window.

---

## Detail fields that change a connect decision

Opened `http://localhost:3000/sources/HK-MTR-NEXTTRAIN`. Text read from the live page.

| Field | Shown | Effect |
| --- | --- | --- |
| Trust | VERIFIED. Disclaimer says this does not guarantee the publisher will succeed for you. Fresh until `2026-12-12T18:36:18.393Z`. Check `2026-11-12T18:36:18.393Z`. | Keeps the source on the shortlist. Does not prove the endpoint works on 2026-11-15. |
| Auth | No key. Access Open. | Removes a credential step. |
| Params | `line` and `sta`. Example `AEL` and `HOK`. | Enough for that one pair. |
| Endpoint | `GET https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php` and `https://rt.data.gov.hk/v1/transport/mtr/getSchedule.php?line=AEL&sta=HOK` | Enough to type the example call in one's own client. |
| Format | REST JSON. Observed json. Application note `status=1` for AEL-HOK. | Says HTTP 200 alone is not application success. |
| Docs | `https://data.gov.hk/en-data/dataset/mtr-data2-nexttrain-data` | Official page is linked. Reading it is still not a probe. |
| Licence | DATA.GOV.HK terms, allowed with conditions, attribution. Reviewed 2026-11-13. | Attribution is a condition of use. |
| Coverage | UNKNOWN. One line-station pair. | Blocks a multi-stop dashboard. Station codes for other stops are absent. |
| Freshness | PASS `age≈0.0h ≤ 24h` on the 2026-11-12 run. Profile says Near real-time. | The PASS describes that stored run. It does not describe today. |

---

## Connect-ready?

Enough to write one own-client GET for `line=AEL` and `sta=HOK`, with no key.

The page does not prove that URL answers today. This walk did not call it.

The page does not supply a station list. A dashboard for an arbitrary stop still needs codes from the official docs.

---

## Experiment 1

This run is not an Experiment 1 session. Utility for strangers stays unproven.

## Confirmation

Local Discover only. No recruitment. No staging. No probe. The other four Hong Kong curated sources were not opened or published.
