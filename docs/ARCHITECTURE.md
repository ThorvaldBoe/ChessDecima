# Architecture — proposed initial approach

## Decisions

Confirmed: static browser app, local bot with variable strength, no backend, deploy to GitHub Pages, OpenSpec changes. Selected: TypeScript + React + Vite; Node 24, strict TS, Vitest. Setup, pseudo-move and versioned legal-play modules are pure engine code. The browser has a responsive 100-square game board, four worker search presets, a scrollable product landing page and versioned local game recovery. The owner has strong .NET experience; Blazor WASM was considered, but TS naturally supports workers and lightweight static hosting. Revisit if the owner prefers sharing a .NET engine.

## Modules

```text
src/
  engine/           pure TS rules, board, setup, piece registry, state, moves
  bot/              search/evaluation, worker protocol and worker entry
  game/             controller, turn flow, history, input coordination
  ui/               React view, board, setup options, movement guide
  saved-session.ts  versioned local save codec with legal replay validation
  game-links.ts     seed URL parse/create helpers
  main.tsx
tests/              unit, integration, fixture tests
openspec/           proposal/delta/design/tasks and archived main specs
```

Start simple, one package with clear modules. No runtime dependency on React or DOM in engine or search. Node-based simulations can import the same engine. UI renders state and dispatches intents, neither invents moves nor applies unvalidated bot results.

Proposed types: Color, Square (file/rank or index with explicit conversion), PieceTypeId, Piece (color, type, identity where needed), Board, Ruleset, SetupDescriptor, Position, Move (from/to, optional promotion, special metadata), GameState (position, history/outcome). Coordinates a–j / 1–10 at IO boundary; a 100-element array is sufficient initially. No bitboards or engine-specific 64-square assumptions. Document serialization version and canonical orientation. Include castling/en-passant, side to move, pawn eligibility and draw state when rules arrive.

Implemented engine responsibilities: deterministic setup creation, data-driven non-pawn pseudo-moves, versioned `decima-v0` game creation, legal move filtering, capture-pattern attack detection, checked immutable application, undoable position snapshots, and outcome adjudication. Attacks count pinned pieces and use pawn diagonals plus each special piece's capture rules. Cannon and other future catalogue types are not implemented. Avoid expensive copies only when profiling warrants; engine operations do not mutate input states.

Seeded setup: use the fixed PRNG and stable order recorded by each catalogue version. Store active type IDs and positions plus version IDs even though the seed can reproduce them. New links include seed and catalogue version; old links without the version resolve to v1. A link reproduces setup, not a game sequence. Validate untrusted inputs; don't silently remap old versions to new pieces.

## Bot (current baseline and next milestone)

The worker offers Beginner (deterministic seed/ply-derived legal choice), Casual (one-ply material/position evaluation), Challenging (two-ply alpha-beta, 360-node ceiling), and Expert (three-ply alpha-beta, 1,200-node ceiling). Search calls the engine legal generator and unchecked immutable position transition; the UI revalidates every returned move. It does not call `Math.random` or mutate live game state. The shared provisional value for specials is 350 centipawns; centrality, pawn advancement and check add small bonuses. These are playtest heuristics, not calibrated strength or Elo. No ML, external LLM or server. Deeper iterative search, mobility evaluation, transposition tables and repetition-aware search remain future work.

Current budgets bound expanded work by node count and depth, not time. Hardware changes latency. Calibrate strength and latency using paired self-play and actual devices before changing labels or claiming Elo.

Run all expensive search in a dedicated Web Worker. Version worker message inputs and include request ID, serialized state, settings and state revision; return best legal move and diagnostic stats (optional). Cancel obsolete searches on new game, undo, settings changes, terminal states or disposal. Because long synchronous workers cannot react to new messages until yielding, use termination/restart or cooperative iteration, not only a cancel message. Ignore stale responses and validate every returned move against current position. Respect deadline and always return best from last completed search, or legal fallback. Test worker failure/timeout, rapid resets, castling/promotion, no-legal-move position, bot playing white and orientation.

## Browser experience (implemented MVP foundations)

- Implemented: chosen color and seed, random pair, legal moves and guides, accessible 100-square controls, promotion dialog, move history, check/outcome, restart and turn-level undo. Four worker presets provide deterministic legal replies and bounded search.
- Original board visual style, responsive touch and keyboard; accessible square coordinates, legal destinations, selected square, last move, check indicator; side-to-move and terminal result. Different visual identities for special pieces of each color and an always-available movement/capture guide.
- Click/tap source then destination (drag optional), promotion choice dialog, move list, undo to the human's previous decision, restart. Black opening move and bot-pending input lock are implemented. Games are not persisted yet.
- The active game and selected side/preset auto-save in one versioned local-storage slot. Restore validates setup and rules, then replays every move through the legal engine; invalid data or unavailable storage leaves the app usable with a status message. Seed links use `#/play?seed=...&catalogue=...` and start a fresh game. No account or server. Daily UTC challenge remains optional future work.
- The landing page visitor counter records one `/TenfoldChess/` visit per app load through Page Views API, then displays that path's aggregate count. The API deduplicates visitors for 30 minutes. If its tracking or count request fails, the footer reports the count as unavailable and the chess app continues to work.
- Keep rendering fast on smaller screens; no remote font/image dependency required; original SVG or other clearly licensed assets (actual file/art creation is a later decision).

## Static deployment

Target URL https://thorvaldboe.github.io/TenfoldChess/ and optional future custom domain. Vite base must support repo-subpath (can use relative base './' for a single page or explicit build-time base); avoid absolute asset references and history-router deep links. Bundle worker using Vite's module worker syntax (new Worker(new URL(..., import.meta.url), { type: 'module' })); test built worker at subpath. All files static and client-local after initial load; no server routing, secrets or external inference. Use query params for seed/version and hash navigation if necessary.

The repository uses the MIT License. A GitHub Actions workflow builds and publishes the production Vite `dist/` artifact at https://thorvaldboe.github.io/TenfoldChess/. Vite uses `/TenfoldChess/` in production and `/` in development. Keep the deployment environment and least-privilege Pages/id-token permissions. Verify current official workflow versions and Pages requirements when changing the workflow. Repository visibility is public and should not be changed without explicit direction; free Pages for a public repo is the default assumption, plan limits may apply.

## Offline simulation lab

`src/simulation-lab.ts` validates explicit JSON experiment data, executes deterministic sequential self-play and aggregates variant/participant results. `scripts/simulate.mjs` runs it under Node 24 with the installed Vite SSR loader; no browser worker, backend or added runtime package is involved. Paired games use the same seed and variant with participant colors swapped. Every turn calls the existing bot search and legal game transition APIs. Ply-capped games remain a separate result category.

The example config compares catalogue v1, v2 and v2 without long castling using the same seed and bot settings. Results report wins, draws, losses, points, color-split outcomes, mean plies and cap count. They are descriptive measurements and do not establish Elo or balance.

## Verification and simulations

- Unit: boundary/coordinates, deterministic setup, piece primitives, blocking, attacks, king safety, state updates, special moves, draws. Include classical 8×8 fixtures where possible as regression (not a promised game mode).
- Property tests: legal move never leaves own king in check; setup mirrored; no duplicate occupancy; serialize/deserialize equivalent; replay/undo exact; no randomized behavior after setup. Use perft-like fixture counts for known positions, not invented targets.
- Integration: controller and worker lifecycle, async staleness, saved games, promotion, undo, win/draw, play both colors. Browser smoke at root and repo base. No external server dependencies.
- Research beyond the current lab: mobility, special-piece use and search-cost analysis; statistical methods and human playtests. No automatic rules mutation in production.
