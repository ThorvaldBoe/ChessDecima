# Chess Decima

*Every game begins differently.*

Chess Decima is an original chess variant on a 10 × 10 board. Both sides have ten pawns, the familiar chess back-rank pieces, and the same two selected special piece types.

## Current build

The app provides deterministic starting army generation, a read-only browser preview, original marks and information pages for all seven special pieces, and pure pseudo-move candidate generation for those pieces and orthodox non-pawn pieces. Candidates are not filtered for king safety; gameplay is not implemented.

The setup contract uses a uint32 seed, stable catalogue v1 order, and versioned `xorshift32-rejection-v1` selection. White starts at the bottom, special pieces occupy d/g, and White moves first. The preview and engine use seven catalogue entries: Archer, Jester, Lancer, Rider, Scout, Sentinel and Spearman. Visit the in-app catalogue for each proposed movement rule and its current implementation status.

## Run locally

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

## Verify and build

```sh
npm test
npm run typecheck
npm run build
```

The production app is written to `dist/` with the `/ChessDecima/` base path. GitHub Actions deploys that artifact to [GitHub Pages](https://thorvaldboe.github.io/ChessDecima/) from `main`.

## Project direction

- Browser-only, single-player against a local adjustable computer opponent when gameplay is implemented.
- No backend, accounts, human multiplayer, rankings or remote inference.
- A pure TypeScript engine shared by the browser app, future bot and simulations.
- Every feature follows the proposal, implementation, verification, pull request, merge and archive process in [AGENTS.md](AGENTS.md).
- Licensed under the MIT License.

See [game rules and decisions](docs/GAME_RULES.md), [piece catalogue](docs/PIECE_CATALOG.md), [architecture](docs/ARCHITECTURE.md), [roadmap](docs/ROADMAP.md) and [OpenSpec](openspec/).
