# Session note

After looking at a shortlist, the user marks Continue or Abandon. The note stays on the page as a toast. Nothing is uploaded.

## Sub-features

- `note-continue` — Continue shows a toast beginning with "Continue".
- `note-abandon` — Abandon shows a toast beginning with "Abandon".
- `note-reason` — optional reason text is appended in the toast.

## How to get to it (user POV)

- On Discover, below the cards, the block "Session note · this browser only" has Continue, Abandon, and a reason field.

## Driving it with the IDE browser

Preconditions: doctor passed. Discover is showing.

- `note-continue`: Click `#noteContinue`. `#toast` is visible and its text starts with "Continue" and includes "kept on this page only".
- `note-reason`: Type `missing coverage` into `#noteReason`. Click `#noteAbandon`. `#toast` includes "Abandon", "missing coverage", and "kept on this page only".

## Gotchas

- The toast hides after about 2.4 seconds. Capture the snapshot as soon as it appears.
- There is no server record. A proof that only checks localStorage fails because this control does not write storage.
- Do not treat the toast as Experiment 1 evidence. It is a prototype control.
