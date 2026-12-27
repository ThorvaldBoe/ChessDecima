# Tasks

- [x] Add versioned ruleset defaults, validation and canonical serialization/keying.
- [x] Add immutable game/position state, history snapshots and exact undo.
- [x] Implement pawn pseudo-moves, first-move eligibility and configurable 1/2/3 opening advances.
- [x] Implement crossed-square en passant, active-special promotion and long castling state updates.
- [x] Implement capture-based attack detection, including pawn attacks, pinned attackers, special capture patterns and king-square occupancy.
- [x] Implement legal move filtering, king-capture exclusion and checked immutable move application.
- [x] Implement check/checkmate/stalemate, threefold, 100-halfmove and bare-kings outcomes with documented precedence.
- [x] Add focused fixtures for each rule, boundary, self-check, discovered attack, castle transit/final occupancy and draw identity.
- [x] Update project rules, architecture, roadmap and OpenSpec main specs without claiming the browser is playable.
- [x] Run strict OpenSpec validation, `npm test`, `npm run typecheck` and `npm run build`; review full diff.
