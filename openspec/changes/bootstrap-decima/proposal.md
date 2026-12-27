# Bootstrap Chess Decima

## Why

Before implementing chess legality or a bot, establish an independently testable setup model and static browser project. Confirm the 10×10 visual geometry and randomized symmetric army concept in a read-only preview.

## What Changes

- Create a minimal React + strict TypeScript + Vite app, automated unit tests and static build checks.
- Add pure engine data structures and a deterministic seed-to-setup function for a 10×10 board.
- Add orthodox identifiers and an initial special-piece registry (metadata and intended movement descriptions only at this stage).
- Add a read-only board preview with new seed generation and explicit seed input; show selected special pieces and rules descriptions.
- Verify the static build works under a GitHub Pages repository subpath without a backend.

The following are provisional for this change: Node 24, TypeScript/React/Vite, ten pawns per side, fixed d/g slots, seven-entry initial catalogue, distinct ordered draw, seed/version format. Resolve and document these defaults from the handoff before implementation; preserve uncertainty around later gameplay rules.

## Capabilities

### New Capabilities

- `game-setup`: Pure versioned setup descriptor, symmetric army construction, deterministic selection and validation.
- `browser-foundation`: Static application shell, setup controls and accessible board preview.

### Modified Capabilities

None; this is a greenfield project.

## Impact

New app structure, engine types, tests, CI-ready commands and a proposed initial catalogue; no network service. No gameplay: movement enforcement, king safety, bot search, promotion, castling, save/undo, live publishing, multiplayer and accounts are out of scope. Main specs remain unpopulated until this change is implemented, verified and archived.
