# Source profile

The user opens one sample card and reads how to start, access, coverage, and a simulated endpoint. No live request is made.

## Sub-features

- `profile-open` — clicking a card opens the drawer titled with that source.
- `profile-steps` — "View connection steps" shows a toast that no live API call was made.
- `profile-close` — the close control hides the drawer.

## How to get to it (user POV)

- Click a result card on Discover.
- Keyboard: focus a card and press Enter.

## Driving it with the IDE browser

Preconditions: doctor passed. At least one `.api-card` is visible. If a filter hid every card, clear filters first or report that precondition.

- `profile-open`: Click the card `data-id="JP-PUB-014"`. `#drawer` is visible and contains "Regional Population Statistics" and "Illustrative record. Not a live or verified API."
- `profile-steps`: Click `#connectSource`. `#toast` text includes "no live API call made".
- `profile-close`: Click `#closeDrawer`. The drawer is not shown as open.

## Gotchas

- Copy endpoint may toast "Clipboard unavailable". That is not a failed profile open.
- The endpoint host is `api.sample-data.test`. Do not fetch it.
- Opening a card does not change the result count.
