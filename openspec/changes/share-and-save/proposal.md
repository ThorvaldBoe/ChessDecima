# Proposal: save and share games

## Why
Games currently exist only in React memory, so a refresh loses play. The setup seed is reproducible but is not part of a one-click share link. Local recovery and shareable setup links complete the agreed browser MVP without introducing a server.

## What changes
- Store an automatically updated, versioned single-game snapshot in browser local storage, including setup, ruleset, move sequence, human color and bot preset.
- On a later visit, validate and replay the saved sequence through the engine before restoring it; safely report invalid, obsolete or unavailable storage and allow a fresh game.
- Add a copyable `#/play?seed=<uint32>` URL that opens a new game with the same deterministic setup.
- Keep the link limited to setup seed and current setup version. It does not expose moves, personal data or depend on the local save.

## Assumptions and trade-offs
- One active saved game per browser profile is enough for MVP; starting a new game replaces it.
- `localStorage` can be denied, full or cleared. Gameplay remains usable and the UI reports save failure.
- Restored games are reconstructed by replaying legal moves from a validated setup and versioned ruleset. Stored position snapshots are not trusted.
- A shared seed opens a fresh setup. Move-by-move game sharing is out of scope.
- No daily challenge is added; it can be a separate feature once date/time-zone policy is chosen.

## Non-goals
Accounts, cloud sync, backend, human multiplayer, importing arbitrary positions, multiple save slots, PGN, clocks, and daily challenges.

## Validation
Round-trip saves at initial, midgame and terminal states; reject malformed versions, setup, moves and settings; verify local-storage failure recovery, URL parsing/encoding, and GitHub Pages subpath behavior. Run the full suite, typecheck, build and strict OpenSpec validation.
