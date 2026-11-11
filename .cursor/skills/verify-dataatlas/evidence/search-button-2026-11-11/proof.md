# search-button proof

- Feature: search / search-button
- Entry: Discover, `#query` then `#search`
- URL: http://127.0.0.1:53708/ (this run only; server stopped afterward)
- Action: filled the query with `Japan`, clicked Search sources
- Result: the page showed `1 source for "Japan"` and the only card was Regional Population Statistics, `JP-PUB-014`
- Screenshot: `result.png` in this folder
- Cleanup: `verify_server.py stop` removed `run/state.json`. This folder remained.
