# Interactive move guides and tactical tips

## Why
The catalogue's diagrams explain legal destinations but are static. Visitors cannot test how a special piece moves, and the pages do not offer practical guidance for using each piece.

## What Changes
- Turn the full-size special-piece move guide into a small playable example.
- Let a visitor move the featured piece only to a destination accepted by the existing legal move engine, then show the updated legal destinations.
- Preserve the example's capture target until it is captured and allow visitors to reset the example.
- Add one concise, movement-specific tactical tip to each special-piece detail page.
- Keep compact catalogue cards static and navigational.

## Assumptions and non-goals
- These guides are isolated demonstrations, not saved games and not an alternate game mode.
- The existing deterministic f5 example remains the initial position. A capture removes its target pawn; reset restores the original position.
- The engine remains the sole authority for legal moves. No new movement rules or engine changes are needed.
- Tips describe practical use without making balance or win-rate claims.
- No backend, persistence, bot integration, or new catalogue entries are included.

## Impact
- `piece-catalogue-experience`: interactive legal-move demonstration, reset, and tactical guidance.
- UI tests cover the initial accessible controls, legal destination exposure, tips and reset affordance. Project tests, typecheck and production build verify implementation.
