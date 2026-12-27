# Legal play engine

## Why
The engine currently generates pseudo-moves but cannot say whether a move is legal, update game state, or recognize checkmate and draws. A complete pure rules layer is needed before the browser board can accept moves or a local bot can play.

## What Changes
- Add a versioned, configurable ruleset with documented v0 defaults for pawn first moves, extended en passant, promotion, long castling and automatic draws.
- Add immutable game state, pawn movement, special move generation, capture-based attack detection, king-safe legal move filtering, checked move application, undo/history and terminal outcomes.
- Keep the React setup preview read-only. Interactive play, move UI, worker bot and persistence remain later changes.
- Add fixture-driven tests for move legality, attacks, every special rule, history and draw precedence.

## Decisions and assumptions
- `decima-v0` defaults to first pawn advances of 1, 2 or 3 squares, extended en passant to every crossed empty square after a multi-square first advance, promotion to Q/R/B/N or either active special, long castling from f1/f10 to c or i, automatic threefold repetition, 100 halfmoves, and bare-kings dead-position detection.
- The ruleset exposes first-move pawn distances, en-passant enablement, castling enablement, active-special promotion enablement, repetition threshold and halfmove threshold as validated settings. It is serialized into each game state and included in repetition identity.
- Attack detection is based on capture patterns and occupancy, and counts attacks from pinned pieces. King capture is excluded from legal move results. Castling checks each king transit square with temporary king occupancy plus the simultaneous final board.
- Repetition identity includes side to move, piece placement and type/color, castling rights, legal en-passant availability, unmoved pawns still on their original rank, and ruleset settings. Draw adjudication checks checkmate/stalemate before repetition, halfmove and bare-kings draws.
- This milestone provides engine capabilities only; the browser does not yet become playable.

## Non-goals
Interactive board, controller/UI turn flow, bot/worker, undo controls, notation, saved games, claim-based draws, generalized fairy-chess attack DSL, analysis of all dead-material combinations, or changing setup/catalogue versions.

## Validation
Strict OpenSpec validation, focused engine fixtures, full unit suite, TypeScript check, production build, and a self-review of rule boundaries and terminal precedence.
