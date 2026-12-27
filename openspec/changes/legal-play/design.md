# Design: legal play engine

## Engine model
Keep `setup.ts` and `movement.ts` as pure foundations. Add a pure game module that stores an immutable current position and position snapshots for undo. A position includes pieces, side to move, castling rights, moved-pawn identities, an optional en-passant record and halfmove clock. A game contains the initial position, active special pair, validated ruleset, and ordered position records. No UI, DOM, storage, time, randomness or network enters the engine.

Represent an engine move with `from`, `to`, quiet/capture kind and optional promotion or explicit castle/en-passant special kind. Generate pseudo-legal moves first, simulate each candidate on a fresh position, and retain it only when the moving side's king is not attacked. Move application accepts only a member of the current legal move set and returns a new state; inputs are not mutated. Undo drops the latest position record.

## Attack semantics
Use the existing non-pawn pseudo-move primitives with a synthetic opposing king occupying the queried target square, then keep capture candidates. This makes occupancy-sensitive capture rules authoritative for attacks even when a transit square is otherwise empty. Pawns attack only their two forward diagonals, regardless of occupancy. Never use the opposing side's legal moves to determine attacks: pinned pieces still attack, and kings cannot capture one another.

For castling, require the original king/rook rights and empty between-squares. Test the original king square, each intermediate king square with the king moved there and the rook still on its home square, then the final simultaneous king/rook position. This handles blockers and special attack patterns consistently.

## Pawn and special move rules
White advances toward higher ranks; black toward lower ranks. A pawn may take one empty forward square normally. At its original rank, while its identity retains first-move eligibility, it may also advance by configured distance 2 or 3 if every traversed square is empty. Captures are one diagonal forward. Reaching the opposite back rank requires a choice among queen, rook, bishop, knight and, by default, the active special pair.

A qualifying first move of distance greater than one records the final pawn identity/square and every crossed square. On the immediately following opposing turn, an adjacent pawn may capture to any recorded crossed square that is empty and diagonally forward, removing the advanced pawn from its final square. Ordinary application of any move clears the old right; a new qualifying move replaces it.

Long castling is fixed by v0 geometry: king f1/f10 to c or i, with rook a/j to d/h. Rights are lost permanently when the original king moves, the relevant original rook moves, or that rook is captured on its home square.

## Ruleset, history and outcomes
Validate and canonicalize a plain-data ruleset. Store it in the game and use its stable canonical key for repetition. Position identity sorts piece descriptors and includes side to move, castling flags, still-available first-pawn rights and en passant only if at least one such capture is itself legal (including king safety).

Append an immutable position snapshot after each accepted move. Repetition count is the number of matching canonical keys across the snapshot history. Reset the halfmove clock after pawn moves or captures; otherwise increment. Outcome order: checkmate, stalemate, configured repetition, configured halfmove limit, bare kings, then ongoing/check. Bare kings is the deliberately conservative initial dead-position rule because special-piece material can alter orthodox insufficient-material assumptions.

## Compatibility and boundaries
The setup descriptor and catalogue remain unchanged. Game state includes a ruleset version; no legacy game save format exists to migrate. This work does not update the read-only React board or claim that the browser can play. Bot search, persistence and UI integration will consume the legal engine in later changes.

## Alternatives
- Treat attack as opposing legal moves: rejected because pinned pieces still attack and king safety would become recursive.
- Mutate a board in place: rejected for now because immutable snapshots simplify legality simulation and exact undo; optimize only if profiling requires it.
- Implement every orthodox dead-material combination: deferred because special pieces require variant-specific proofs; bare kings is known and safe.
