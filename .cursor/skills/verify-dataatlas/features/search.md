# Search sources

The user types a data need and sees at most five illustrative matches, with a count that names the query.

## Sub-features

- `search-button` — button "Search sources" runs the query.
- `search-enter` — Enter in the query field runs the same search.
- `search-suggestion` — a suggestion chip fills the field and searches.
- `search-empty` — a query that matches nothing shows "No matching sources".

## How to get to it (user POV)

- Open the prototype URL. The Discover view is the first screen. The field placeholder is "Describe the data you need… e.g. transport data for Singapore".
- There is no other page. Collections is a toast, not a search entry.

## Driving it with the IDE browser

Preconditions: doctor passed. Tab is the doctor URL. Discover is showing.

- `search-button`: Put `Japan` in `#query`. Click `#search`. `#resultCount` reads `1 source` and the only card `data-id` is `JP-PUB-014`.
- `search-enter`: Put `Thailand` in `#query`. Press Enter. `#resultCount` reads `1 source` and the card is `TH-CLI-006`.
- `search-suggestion`: Click the suggestion whose text is `Population data for Japan`. `#query` shows that text and the visible card is `JP-PUB-014`.
- `search-empty`: Put `zzzz-no-such-data` in `#query`. Click `#search`. `#empty` is visible and `#cards` has no `.api-card`.

## Gotchas

- The view never lists more than five cards. A count of "5 of 6" is the cap, not a failed filter.
- Stop words (`in`, `for`, `the`) are ignored. Proof queries should be a country or source word, not only "for".
- Listings are samples. Do not require a live HTTP call to `api.sample-data.test`.
