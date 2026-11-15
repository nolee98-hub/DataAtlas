# API Starter Feature — 2026-11-15

## Build vs buy

| Option | Fit | Call |
|---|---|---|
| Custom snippet from `ConnectStripModel` | BYOK, no proxy, no invented fields | **Build** |
| Highlight.js / Prism | Extra dependency for one block | Skip; use existing `.code` monospace |
| SaaS snippet / playground | Proxy risk, wrong product | Reject |

## Screen job

Help a developer copy a first publisher request from Source Detail and paste it into their own app.

## Design plan

- **Color:** reuse existing shell tokens (`--green`, ink, `#f4f7f4` code wash). No purple gradient, no cream-serif kit.
- **Type:** existing UI faces; code stays `ui-monospace` at 11px.
- **Layout:** one `detail-box` under Connect Strip. Heading, one line, format control, code block as the focus, copy control, optional auth line. No nested cards.
- **Principles:** code is the hero; Connect Strip stays first; incomplete data shows a plain explanation; never invent headers or keys.

```
[ notice ]
[ Connect Strip — unchanged ]
[ API Starter ]
  Start building with this API
  one line
  [ cURL ] [ JavaScript ]
  +---------------------------+
  | code                      |  [Copy]
  +---------------------------+
  Authentication · stored value
[ Decide … ]
```

## Data shape

`buildApiStarter(model: ConnectStripModel)` returns curl and fetch strings (or null) from `method`, `exampleUrl`, and `auth` only. No second catalog source of truth.

## Non-goals

No runner, no schema change, no publisher call, no commit without owner go.
