# Tenfold Chess

*Every game begins differently.*

Tenfold Chess is an original chess variant on a 10 × 10 board. Both sides have ten pawns, the familiar chess back-rank pieces, and the same two selected special piece types.

## Current build

The front page explains the variant, shows a square 10×10 setup and links directly into play. Original 2D SVG illustrations show the familiar chess pieces and all eight specials. Play against a local opponent with four difficulty choices. The pure TypeScript engine handles legal play for pawns, all special pieces, orthodox pieces, check, castling, promotion, extended en passant, repetition and draw outcomes. The opponent runs in a module worker, returns only legal moves, and uses deterministic search with a finite node budget.

The setup contract uses a uint32 seed, stable catalogue ordering, and versioned `xorshift32-rejection-v1` selection. Catalogue v1 retains the original seven specials; v2 adds Acrobat and is used for new games by default. Versioned seed links preserve both pools, while older links without a catalogue parameter continue to use v1. Visit the in-app catalogue for all eight movement rules. Engine game creation uses the configurable `decima-v0` defaults documented in the game rules.

Select **Play now** to choose a side, difficulty, catalogue version and seed, make legal moves, inspect move guides and history, undo a turn or restart. The active game auto-saves in this browser and is validated before recovery. Copy a versioned seed link to share the same setup; it starts a fresh game. Difficulty labels are provisional and do not represent Elo ratings.

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Offline simulation lab

Run paired local bot games from an experiment config. Each seed and variant is played twice with the two participants swapping colors. A game stopped at `maxPlies` is reported as capped and does not count as a draw. Results describe the configured bots and rules; they are not Elo ratings.

```sh
npm run simulate -- --config examples/simulations/catalogue-comparison.json
npm run simulate -- --config examples/simulations/catalogue-comparison.json --format csv
```

The JSON config supports catalogue v1/v2 and the existing `decima-v0` ruleset options. JSON output includes individual games and summaries; CSV emits one summary row per participant and variant. The runner uses the same legal engine and bot presets as browser play.

## Verify and build

```sh
npm test
npm run typecheck
npm run build
```

The production app is written to `dist/` with the `/TenfoldChess/` base path. GitHub Actions deploys that artifact to [GitHub Pages](https://thorvaldboe.github.io/TenfoldChess/) from `main`.

## Project direction

- Browser game is single-player against an adjustable local computer opponent; the Node simulation command is development tooling.
- No backend, accounts, human multiplayer, rankings or remote inference.
- A pure TypeScript engine shared by the browser app, local bot and offline simulations.
- Every feature follows the proposal, implementation, verification, pull request, merge and archive process in [AGENTS.md](AGENTS.md).
- Licensed under the MIT License.

See [game rules and decisions](docs/GAME_RULES.md), [piece catalogue](docs/PIECE_CATALOG.md), [architecture](docs/ARCHITECTURE.md), [roadmap](docs/ROADMAP.md) and [OpenSpec](openspec/).
