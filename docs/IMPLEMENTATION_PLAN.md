# Implementation plan

Status: bootstrap implementation in progress (27 December 2026). The setup contract is implemented by the current change; gameplay rules remain unimplemented.

## Guiding constraints

- Keep the product browser-only and static, with a local opponent as the target MVP; no backend, accounts, online multiplayer or remote AI.
- Keep game rules in a pure TypeScript engine shared by the UI and future bot. Treat setup, ruleset, catalogue and algorithm versions as explicit data.
- Use OpenSpec proposals and delta specs for each feature. Implement the scoped change, verify it, merge its pull request and archive it without routine owner checkpoints. GitHub Pages hosting is configured and authorized.
- Separate confirmed product direction from prototype defaults. Do not turn proposed pawn, castling, draw or placement rules into binding behavior without review.

## Stage 0 — review and validate the handoff (complete)

1. Review `AGENTS.md`, the product docs, OpenSpec config and `bootstrap-decima` draft.
2. Inspect the installed Node/OpenSpec versions and CLI help. If initialization is needed, initialize for Codex without overwriting the supplied change; validate the draft with the actual CLI.
3. Resolve bootstrap choices from the handoff: proposed stack, ten pawns, seven-piece eligible catalogue, fixed d/g slots, ordered distinct selection, seed domain/algorithm, and preview presentation. Record the selected assumptions in the design and keep gameplay rule questions for later changes.
4. Amend and validate the proposal, design, specs and tasks, then commit the proposal stage. Continue into implementation without waiting for routine owner approval.
5. Establish the MIT license and verify the Pages holding page at `https://thorvaldboe.github.io/ChessDecima/`. Completed in the license-pages-foundation change.

## Stage 1 — `bootstrap-decima` (in progress)

Deliver a static React + strict TypeScript + Vite app, Vitest setup, pure deterministic setup engine, versioned descriptor and read-only 10×10 preview. Keep the scope to setup and metadata; no move legality, interactive play, bot or persistence. The Pages workflow publishes the merged app from `main`.

- Define board coordinates and types without browser dependencies.
- Define a stable, versioned catalogue and deterministic seeded selection with explicit validation and known-answer vectors.
- Construct mirrored armies and verify counts, corresponding files and empty squares.
- Render coordinates, color-distinguishable pieces, the two special-piece descriptions and a clear preview-only status.
- Support valid seed entry and new-seed generation; invalid input must preserve the current preview.
- Configure static output for both root and `/ChessDecima/` paths.
- Verify documented dev, typecheck, unit-test and production-build commands, including a served subpath smoke check. Reconcile OpenSpec tasks and scenarios with evidence.

## Stage 2 — movement primitives

Propose `implement-piece-movement` after bootstrap review. Add ordinary quiet moves and captures plus the first approved special-piece pool. Test boundaries, blockers, capture semantics, symmetry and edge cases. Do not claim playable chess until king safety and legal-turn handling exist.

## Stage 3 — legal game rules

Propose `implement-legal-play` after reviewing the open rules. Resolve and specify pawn opening distance, extended en passant, castling geometry, promotion choices, attack semantics and draw policy. Add turns, king safety, checkmate/stalemate and regression fixtures. Keep ruleset/catalogue versions explicit.

## Stage 4 — browser play

Add board interaction, legal move hints, selection/orientation, movement guide, promotion choice, history, restart and undo. Cover keyboard, touch and narrow screens. The UI dispatches intents; the engine validates and applies moves.

## Stage 5 — local opponent

Add a versioned Web Worker protocol, random beginner and bounded search tiers, safe legal fallback, cancellation and stale-result handling. Calibrate strength and responsiveness locally; make no Elo claims without measurement.

## Stage 6 — save/share and production Pages release

Add versioned local save/recovery and seed links as scoped OpenSpec changes. Verify deployed subpath assets and worker loading when a worker is added, plus no runtime service dependency and accessibility. The Pages destination and MIT license are established.

## Later experiments

Treat randomized piece slots, additional catalogue entries, draft/custom modes, daily seeds and self-play simulation as separate proposals. Keep experimental rules configurable and compare variants with paired seeds/colors before changing defaults.

## Review gates

- Bootstrap proposal: document the selected catalogue, placement, seed and stack choices before implementation. Completed in the proposal commit for `bootstrap-decima`.
- Before legal play: document selected gameplay defaults listed in `docs/GAME_RULES.md` and keep experimental rules configurable where practical.
- Before archiving an OpenSpec change: implementation and verification match its requirements, and its PR has merged.
- Before publishing later product changes: verify the existing Pages destination and public visibility; do not alter repository visibility or license without explicit direction.
