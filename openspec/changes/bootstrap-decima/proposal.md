# Bootstrap Chess Decima

## Why

Before implementing legal play or a bot, establish an independently testable setup model and static browser project. A read-only preview will prove the 10×10 geometry and the shared random-special-piece concept.

## Confirmed direction and selected prototype defaults

- The product is a recognizable 10×10 chess variant with standard chess piece types, ten pawns and two special pieces per side. Both armies share the same special pair at corresponding files; checkmate is the eventual goal.
- The first milestone is deterministic setup generation and a read-only browser preview. It does not implement movement or claim that a game can be played.
- Use TypeScript, React, Vite, Vitest and Node 24. Keep the engine independent of React, DOM, storage, time and network.
- Use ranks 1/2 for White and 10/9 for Black, standard back-rank pieces plus special slots on d/g, and white to move.
- Use the distinct ordered pair from the seven-entry catalogue, in stable ID order: archer, jester, lancer, rider, scout, sentinel, spearman. The metadata records intended movement only; no piece is movement-enabled in this change.
- Use an explicit uint32 seed and versioned xorshift32 with rejection sampling, a versioned catalogue, a serializable descriptor, fixed vectors and explicit rejection of invalid or unsupported inputs.
- Keep the preview read-only; provide decimal seed input and a browser-crypto generated seed. Do not add URL sharing in this milestone.
- Use original text labels, high contrast color/square distinctions, keyboard-operable controls and coordinate labels. No external assets are needed.
- The existing Pages workflow will publish the Vite production `dist/` output from `main`; publishing is already authorized as part of the hosting setup.

## What Changes

- Scaffold a minimal React + strict TypeScript + Vite app, Vitest tests, npm scripts and lockfile.
- Add pure setup types, catalogue metadata and deterministic seed-to-setup generation.
- Add a responsive read-only board with new-seed and explicit-seed controls plus a special-piece guide.
- Update the Pages workflow and project docs to build and publish the static app under the repository subpath.

## Non-Goals

No movement, king safety, game state, bot, backend, accounts, networked play, persistence, URL sharing, custom art or gameplay rules are implemented. Proposed pawn, castling, en-passant, promotion and draw defaults remain configurable design direction for later changes, not implemented behavior.

## Capabilities

### New Capabilities

- `game-setup`: Pure versioned setup descriptor, symmetric army construction, deterministic selection and validation.
- `browser-foundation`: Static application shell, setup controls and accessible read-only board preview.

### Modified Capabilities

- `release-foundation`: Publish the production Vite artifact from the existing GitHub Pages workflow.

## Impact

Adds the app, engine, tests and package configuration. Changes the Pages workflow from the `site/` holding page to the built `dist/` artifact. No backend or external runtime service is introduced.
