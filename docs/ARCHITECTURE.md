# Architecture — proposed initial approach

## Decisions

Confirmed: static browser app, local bot with variable strength, no backend, deploy to GitHub Pages, OpenSpec changes. Selected: TypeScript + React + Vite; Node 24, strict TS, Vitest. Setup, pseudo-move and versioned legal-play modules are pure engine code. The browser has a responsive 100-square game board and a deterministic baseline opponent in a module worker; adjustable search is the next bot change. The owner has strong .NET experience; Blazor WASM was considered, but TS naturally supports workers and lightweight static hosting. Revisit if the owner prefers sharing a .NET engine.

## Modules

```text
src/
  engine/           pure TS rules, board, setup, piece registry, state, moves
  bot/              search/evaluation, worker protocol and worker entry
  game/             controller, turn flow, history, input coordination
  ui/               React view, board, setup options, movement guide
  persistence/      versioned local save/share serialization (browser only)
  main.tsx
tests/              unit, integration, fixture tests
openspec/           proposal/delta/design/tasks and archived main specs
```

Start simple, one package with clear modules. No runtime dependency on React or DOM in engine or search. Node-based simulations can import the same engine. UI renders state and dispatches intents, neither invents moves nor applies unvalidated bot results.

Proposed types: Color, Square (file/rank or index with explicit conversion), PieceTypeId, Piece (color, type, identity where needed), Board, Ruleset, SetupDescriptor, Position, Move (from/to, optional promotion, special metadata), GameState (position, history/outcome). Coordinates a–j / 1–10 at IO boundary; a 100-element array is sufficient initially. No bitboards or engine-specific 64-square assumptions. Document serialization version and canonical orientation. Include castling/en-passant, side to move, pawn eligibility and draw state when rules arrive.

Implemented engine responsibilities: deterministic setup creation, data-driven non-pawn pseudo-moves, versioned `decima-v0` game creation, legal move filtering, capture-pattern attack detection, checked immutable application, undoable position snapshots, and outcome adjudication. Attacks count pinned pieces and use pawn diagonals plus each special piece's capture rules. Cannon and other future catalogue types are not implemented. Avoid expensive copies only when profiling warrants; engine operations do not mutate input states.

Seeded setup: specify a fixed PRNG algorithm, input normalization, deterministic stable catalogue ordering, unbiased selection where practical, and known-answer test vectors. Store both active type IDs and positions plus version IDs even if seed available. A URL query (e.g. ?seed=48291&v=1) is configuration data, not a guarantee of repeated play. Validate untrusted inputs; don't silently remap old versions to new pieces.

## Bot (current baseline and next milestone)

The current worker uses the shared legal move engine and a deterministic seed/ply-derived legal-move selection. It does not call `Math.random` and cannot mutate game state. The next bot milestone adds adjustable strength/search. No ML, external LLM or server. Planned search: negamax/minimax with alpha-beta pruning; use iterative deepening, move ordering and evaluation with material, mobility, king safety, pawn structure and phase. Add a transposition table only after correctness and profiling; include relevant rule state in keys and handle repetition/history-dependent outcomes. Optional quiescence/noisy move search later. Evaluate special pieces from definitions and versioned weights, not orthodox tables alone.

Proposed strength ladder (time caps are illustrative, not Elo):
- Beginner: uniform random legal move.
- Casual: shallow search/limited top moves with deliberate errors; about 100 ms.
- Intermediate: tactical search/basic positional evaluation; about 500 ms.
- Advanced: ordering/deeper search; about 2 s.
- Expert: iterative deepening and larger budget; about 5 s.
Use device-adaptive bounded budgets, finite nodes/depth and a legal fallback. Time budget varies by hardware, so seed alone does not guarantee exact bot play; use fixed nodes/depth and explicit seed for reproducible analysis. Calibrate strength and latency using self-play and actual devices. Never advertise Elo without measurement.

Run all expensive search in a dedicated Web Worker. Version worker message inputs and include request ID, serialized state, settings and state revision; return best legal move and diagnostic stats (optional). Cancel obsolete searches on new game, undo, settings changes, terminal states or disposal. Because long synchronous workers cannot react to new messages until yielding, use termination/restart or cooperative iteration, not only a cancel message. Ignore stale responses and validate every returned move against current position. Respect deadline and always return best from last completed search, or legal fallback. Test worker failure/timeout, rapid resets, castling/promotion, no-legal-move position, bot playing white and orientation.

## Browser experience (implemented board, proposed remaining MVP)

- Implemented: chosen color and seed, random pair, legal moves and guides, accessible 100-square controls, promotion dialog, move history, check/outcome, restart and turn-level undo. The baseline opponent replies in a module worker. Next: difficulty/search and a clearer in-game special-piece guide.
- Original board visual style, responsive touch and keyboard; accessible square coordinates, legal destinations, selected square, last move, check indicator; side-to-move and terminal result. Different visual identities for special pieces of each color and an always-available movement/capture guide.
- Click/tap source then destination (drag optional), promotion choice dialog, move list, undo to the human's previous decision, restart. Black opening move and bot-pending input lock are implemented. Games are not persisted yet.
- LocalStorage only for versioned save/options/preferences; tolerate denied access/quota/corrupt or outdated save; no tracking by default. Store enough history or reconstruction data for repetition and undo; validate restored game. Share seed link, no account or server. Daily UTC challenge optional after MVP.
- Keep rendering fast on smaller screens; no remote font/image dependency required; original SVG or other clearly licensed assets (actual file/art creation is a later decision).

## Static deployment

Target typical URL https://<owner>.github.io/ChessDecima/ and optional future custom domain. Vite base must support repo-subpath (can use relative base './' for a single page or explicit build-time base); avoid absolute asset references and history-router deep links. Bundle worker using Vite's module worker syntax (new Worker(new URL(..., import.meta.url), { type: 'module' })); test built worker at subpath. All files static and client-local after initial load; no server routing, secrets or external inference. Use query params for seed/version and hash navigation if necessary.

The repository uses the MIT License. A GitHub Actions workflow builds and publishes the production Vite `dist/` artifact at https://thorvaldboe.github.io/ChessDecima/. Vite uses `/ChessDecima/` in production and `/` in development. Keep the deployment environment and least-privilege Pages/id-token permissions. Verify current official workflow versions and Pages requirements when changing the workflow. Repository visibility is public and should not be changed without explicit direction; free Pages for a public repo is the default assumption, plan limits may apply.

## Verification and simulations

- Unit: boundary/coordinates, deterministic setup, piece primitives, blocking, attacks, king safety, state updates, special moves, draws. Include classical 8×8 fixtures where possible as regression (not a promised game mode).
- Property tests: legal move never leaves own king in check; setup mirrored; no duplicate occupancy; serialize/deserialize equivalent; replay/undo exact; no randomized behavior after setup. Use perft-like fixture counts for known positions, not invented targets.
- Integration: controller and worker lifecycle, async staleness, saved games, promotion, undo, win/draw, play both colors. Browser smoke at root and repo base. No external server dependencies.
- Research after MVP: Node batch self-play with paired colors, seeds, versions, matched bot settings; track win/draw/length, piece value/use, first-player advantage, mobility and search cost. Compare variants statistically and supplement with human playtests. No automatic rules mutation in production.
