# Submit a source

The user opens a suggestion dialog, fills it, and is told the preview sent nothing.

## Sub-features

- `submit-open-side` — "Submit a source" in the sidebar opens the dialog.
- `submit-open-nav` — the nav item "Submit a source" opens the same dialog.
- `submit-preview` — submitting the form closes the dialog and toasts that no submission was sent.

## How to get to it (user POV)

- Sidebar button `#submitSide` labelled "Submit a source".
- Workspace nav button `[data-nav="submit"]`.

## Driving it with the IDE browser

Preconditions: doctor passed.

- `submit-open-side`: Click `#submitSide`. `#modal` is visible and `#modalTitle` is "Submit a data source". The intro says the prototype does not send or store submissions.
- `submit-open-nav`: Close the dialog with `#closeModal` if it is open. Click `[data-nav="submit"]`. `#modal` is visible again.
- `submit-preview`: Fill the three required fields with `Sample Transit`, `https://docs.example.com`, and `Singapore`. Submit `#sourceForm`. `#toast` includes "no submission was sent".

## Gotchas

- HTML required fields block submit when empty. An empty submit that stays open is the browser constraint, not a successful no-send proof.
- Do not look for a network POST. None is defined.
- Cancel (`#cancelModal`) closes without the no-send toast. That path is not `submit-preview`.
