# KnowTheShape prototype verification map

Read this index before driving the page, then use one feature file as the recipe.

## Baseline preconditions

- Start the server with `python .cursor/skills/verify-dataatlas/scripts/verify_server.py launch` from the repository root.
- Run `doctor` and use only the `url` it prints.
- The page loads six illustrative listings. No login and no network data.
- Never drive a tab that this run did not open on that URL.

## Driving conventions

- Start from a fresh load of the doctor URL unless the feature says otherwise.
- Prefer `#query`, `#search`, `.api-card`, `#drawer`, `#noteContinue`, `#noteAbandon`, `#modal`.
- Treat sample copy as illustrative. A proof fails if the UI claims a listing is a live verified API.

## Proof and skip reporting

- Capture the action and the resulting state.
- UI proof is an accessibility snapshot and a screenshot that shows the prototype heading or the control that changed.
- Record the feature id and the entry point.
- If an entry point cannot be reached, report the attempt and the missing precondition. Do not mark another entry point as covering it.

## Features

- [Search sources](./search.md) covers the search button, Enter, and suggestion chips.
- [Filter and sort](./filters.md) covers category, verified-only, sort, and clear.
- [Source profile](./source-profile.md) covers opening a card and the connection-steps toast.
- [Session note](./session-note.md) covers Continue and Abandon.
- [Submit a source](./submit-source.md) covers the dialog and the no-send confirmation.
