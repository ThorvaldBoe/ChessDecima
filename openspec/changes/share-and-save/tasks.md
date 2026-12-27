# Tasks

- [x] Add a versioned, pure save codec with structural validation and engine-legal replay for restoration.
- [x] Add guarded local-storage recovery and autosave, retaining gameplay when storage is blocked or full.
- [x] Add seed URL parsing, URL creation and copy/fallback UI that preserves the GitHub Pages subpath.
- [x] Test midgame and terminal repetition-draw round trips, invalid versions/setup/moves, storage failures and uint32 seed boundaries.
- [x] Update README, rules, architecture and roadmap; distinguish fresh setup links from full saved games.
- [x] Run strict OpenSpec validation, `npm test` (48 passed), typecheck and production build; confirm the separate bot worker asset remains emitted.
