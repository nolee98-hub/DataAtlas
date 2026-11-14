# Connect-strip Feature plan

**Date:** 2026-11-15  
**Goal:** Put first-request fields near the top of Source Detail. Discoverability only. Not utility proof.

## Build vs buy

| Option | Fit | Call |
| --- | --- | --- |
| Buy / third-party API browser widget | Conflicts with BYOK, no proxy, would add deps | Reject |
| Markdown-only docs change | Does not fix the live page order | Reject |
| Custom reorder of existing SourceRecord fields | Matches Phase 1 Access-first + thin C (D-014) | **Build** |

Stage gate: Phase 1 approved. D-028 local only. No schema, eval, Trust, publish, or Experiment 1.

## Data shape

`ConnectStripModel` built by pure `buildConnectStrip(source: SourceRecord)`.

| Field | Source | Rule |
| --- | --- | --- |
| method | Prefix on `endpointSample`, or first token GET/POST/… in `accessClarity` / `howToStart` / `connectionGuide` | Omit row if unknown. Never invent |
| exampleUrl | `endpointSample` when http(s) | Else omit example |
| baseUrl | URL origin + pathname of example | Omit if no valid URL |
| queryParams | URL search params; `required` true only if `evalRequiredParams` names that key as required | Else required null / not labelled required |
| auth | `source.auth` | As stored |
| format | `source.format` | As stored |
| coverage | `source.coverage` | Keep UNKNOWN visible when unknown |
| freshness | `source.freshness` and/or `evalFreshnessEvidence` | Keep limitations; do not upgrade |

Organizing structure: typed model + one builder + one presentational component. No second catalog of fields.

## Files expected to change

- `web/src/lib/connect-strip.ts` (new builder)
- `web/src/lib/connect-strip.test.ts` (RED first)
- `web/src/components/ConnectStrip.tsx` (new)
- `web/src/components/ConnectStrip.test.ts` (order + rendering)
- `web/src/app/sources/[id]/page.tsx` (mount strip after identity/notice, before VerificationPanel / long eval)
- `web/src/app/globals.css` (compact strip styles only)
- Optional: keep bottom Publisher endpoint box as duplicate reference or shorten to a pointer. Prefer keep content, do not delete evidence.

## Layout

1. Identity + status + existing notice  
2. **Connect strip**  
3. Decide before you connect  
4. Verification / Access Evaluation  
5. Connection Guidance, Access profile, remaining evidence  
6. Publisher endpoint may remain lower as the full sample, or become a short “same as Connect strip” note. Do not remove the URL from the page.

## Tests first

1. Strip markup appears before VerificationPanel / evaluation heading in page or component composition test.  
2. Example URL comes from `endpointSample`.  
3. Auth and format match source.  
4. Optional query keys are not labelled required.  
5. Unknown coverage stays visible as unknown/warn.  
6. Empty / non-http endpointSample yields no fabricated request.  
7. Sample vs curated notices unchanged.  
8. Suspended notice unchanged.  
9. Non-http docs/licence links stay non-linked per existing rules (no change to those helpers).  
10. Existing decision-profile and VerificationPanel tests still pass.

## Non-goals

Schema, ae-1.0.0, Trust, probes, attestations, publish/restore, search, accounts, deploy, Experiment 1, commit/push without owner ask.

## Design plan (D-017)

- Job: answer “how do I start a request?” for a developer on Source Detail.  
- Color: reuse `--line`, `--green`, `#f4f7f4` code surface. One left-edge accent on the strip only. Avoid purple, cream-serif, or new card shadows.  
- Type: existing UI fonts; monospace for the example URL only.  
- Layout: one compact `detail-box` titled for starting a request. Example URL is the primary visual. Caveats as short rows with warn tone when unknown.  
- Principles: scannable, no invented values, strip must not fill the whole viewport.
