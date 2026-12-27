## Context

This milestone creates the setup model and a read-only preview. Product direction is confirmed; detailed movement remains out of scope. The published site is already configured for GitHub Pages, so the app must replace the holding page artifact without changing its public route.

## Goals and non-goals

Goals: deterministic versioned setup, exact symmetric armies, data-only initial special catalogue, pure testable engine, accessible responsive preview, reproducible npm install and subpath-safe production artifact.

Non-goals: legal moves, attack detection, gameplay state, bot search, persistence, URL sharing, artwork, or resolving later movement-rule alternatives.

## Decisions

1. Use one npm package with React, TypeScript strict mode, Vite and Vitest. Node 24 is the declared engine; the package lock fixes the dependency graph. Scripts are `dev`, `test`, `typecheck` and `build`. The engine imports only local engine modules and remains runnable in Node tests.
2. Model files a–j, ranks 1–10, white advancing toward higher ranks. White starts on ranks 1 and 2; black on 10 and 9. Back rank by file is R, N, B, special X, Q, K, special Y, B, N, R. Each side has ten pawns and receives the same type at each special slot. The position starts with White to move. Use a 100-square representation with explicit index/coordinate conversion and no 64-square assumptions.
3. Catalogue v1 is the stable ordered IDs `archer`, `jester`, `lancer`, `rider`, `scout`, `sentinel`, `spearman`. Store human-readable names, distinct display labels, intended move/capture descriptions, and `eligible: true` for setup selection. Descriptions are explanatory metadata only. Movement is not implemented or enforced. Keep definitions as typed data, not executable callbacks or a new DSL.
4. Setup algorithm `xorshift32-rejection-v1` accepts integer seed 0 through 4,294,967,295. Initialize a uint32 state as `seed XOR 0x9e3779b9`; if this is zero, replace it with `0x6d2b79f5`. Each next state applies xorshift left 13, right 17, left 5 with uint32 truncation. For a bound n, reject outputs at or above `floor(2^32 / n) × n`, then return output modulo n. Select an index from the stable eligible list, remove it, and select the second index from the remainder; order maps to d then g. Record seed, setup/ruleset version, catalogue version, algorithm version, ordered special IDs, side to move and complete placements in the setup descriptor. Reject malformed seeds, duplicate catalogue IDs, fewer than two eligible entries and unknown versions.
5. Generate a fresh seed using `crypto.getRandomValues` in the UI; never use `Math.random` for engine setup. The input accepts only decimal uint32 values. Invalid submission shows a visible error while retaining the last valid board. Do not modify the URL.
6. Render ranks 10 down to 1 and files a through j. Each square exposes a coordinate and piece/color accessible name; pieces have stable text labels so special types are distinguishable without artwork. Keyboard users can focus and edit controls; the board itself is not a move grid. Show both selected pieces and their intended movement descriptions. State plainly that the preview is not playable.
7. Set Vite `base` to `/ChessDecima/` for production and `/` in development. Keep Pages artifact upload on `dist/`; build via npm ci and npm run build. Test the built app under `/ChessDecima/` using a local static server or equivalent browser smoke. No history routing, external runtime calls or root-relative asset paths.

## Trade-offs and risks

- The seed algorithm is now part of reproducibility contract; its version and known-answer vectors must not change silently.
- Rejection sampling is slightly more code than modulo selection but avoids selection bias and is straightforward to test.
- Special-piece descriptions are not authoritative move implementations. The preview labels that boundary to avoid implying playability.
- Fixed d/g slots simplify symmetric positions and preserve the agreed v0 layout; alternate placements remain a later experiment.
- Pinning versions and committing the npm lockfile supports repeatable installs; dependency upgrades can be separate maintenance changes.

## Verification approach

Use unit tests for board dimensions, piece counts, mirror symmetry, all catalogue entries, version and seed validation, known-answer outputs, serialization and non-mutation. Check the board visually and by accessibility tree at desktop and narrow width. Run npm ci, tests, TypeScript checking, Vite build and a production browser smoke under `/ChessDecima/`. Run strict OpenSpec validation before and after implementation.
