# Tasks

- [ ] Add versioned ruleset defaults, validation and canonical serialization/keying.
- [ ] Add immutable game/position state, history snapshots and exact undo.
- [ ] Implement pawn pseudo-moves, first-move eligibility and configurable 1/2/3 opening advances.
- [ ] Implement crossed-square en passant, active-special promotion and long castling state updates.
- [ ] Implement capture-based attack detection, including pawn attacks, pinned attackers, special capture patterns and king-square occupancy.
- [ ] Implement legal move filtering, king-capture exclusion and checked immutable move application.
- [ ] Implement check/checkmate/stalemate, threefold, 100-halfmove and bare-kings outcomes with documented precedence.
- [ ] Add focused fixtures for each rule, boundary, self-check, discovered attack, castle transit/final occupancy and draw identity.
- [ ] Update project rules, architecture, roadmap and OpenSpec main specs without claiming the browser is playable.
- [ ] Run strict OpenSpec validation, `npm test`, `npm run typecheck` and `npm run build`; review full diff.
