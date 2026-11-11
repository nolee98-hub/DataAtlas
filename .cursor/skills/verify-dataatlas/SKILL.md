---
name: verify-dataatlas
description: "Drive the KnowTheShape static discovery prototype in a browser the way a user does. Use when proving search, filters, source profiles, session notes, or the submit dialog on prototype/index.html. Not for production APIs or Experiment 1 interviews."
---

# Verify KnowTheShape

The user-facing surface is the static page `prototype/index.html`. There is no backend, account, or database. Listings are illustrative. A second surface is documentation only; do not treat markdown as the app.

Two verification servers can run at once because each `launch` binds its own port. Do not drive a browser tab whose URL is not the `url` in this run's state file. Do not open `file://` for a proof; that bypasses the server this skill started.

## Launch

From the repository root:

```text
python .cursor/skills/verify-dataatlas/scripts/verify_server.py launch
```

Ready when the printed JSON contains `url` and `pid`. The server serves `prototype/` with Python's `http.server`. No migrations or seed files: the six sample listings are inside `index.html`.

Teardown is `stop` in Cleanup. Do not start a second `launch` while `run/state.json` exists.

## Doctor

```text
python .cursor/skills/verify-dataatlas/scripts/verify_server.py doctor
```

Pass means HTTP 200 from this run's URL and the body contains `Find the data your product needs.`, `id="query"`, and `id="search"`. Fail the run if doctor fails. Do not point the browser at another port.

## Drive

Harness: Cursor IDE browser tools against the doctor URL.

Stable handles:

- Search field `#query`, button `#search`
- Suggestion buttons `.suggestion`
- Result count `#resultCount`, cards `#cards .api-card` with `data-id`
- Sort `#sort`, clear `#clear`, verified `#verified`
- Category nav `[data-category]`
- Drawer `#drawer`, close `#closeDrawer`
- Session buttons `#noteContinue`, `#noteAbandon`, reason `#noteReason`, toast `#toast`
- Submit `#submitSide` or `[data-nav="submit"]`, dialog `#modal`, form `#sourceForm`

Prefer accessible names when a snapshot exposes them: "Search sources", "Discover data", "Continue", "Abandon", "Submit a source".

Lock the browser tab before a sequence and unlock when the proof for that feature is captured.

## Evidence

Write proof under `.cursor/skills/verify-dataatlas/evidence/<feature-id>-<utc-timestamp>/`.

Each proof includes:

- the command or browser action
- the resulting visible state (accessibility snapshot plus screenshot)
- the feature id and entry point

A green doctor check is not a feature proof. Do not call page functions from the console as the only proof. Sample endpoints such as `api.sample-data.test` must not be requested; the prototype never calls them.

## Cleanup

```text
python .cursor/skills/verify-dataatlas/scripts/verify_server.py stop
```

`stop` kills the pid stored in `.cursor/skills/verify-dataatlas/run/state.json` and deletes that state file. It does not delete `.cursor/skills/verify-dataatlas/evidence/`. After stop, confirm the evidence directory still exists.

Never `taskkill` by image name.

## Helpers

`scripts/verify_server.py` commands: `launch`, `doctor`, `stop`. Invocation is the three commands above. There is no browser helper; drive with the IDE browser tools.
