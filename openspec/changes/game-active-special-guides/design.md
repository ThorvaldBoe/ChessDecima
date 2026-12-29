# Design: Active-game special-piece explanations

Read `game.setup.activeSpecialTypes` from the `GameState` already rendered by `GameScreen`. Resolve each ID through the existing special-piece catalogue and render its original illustration, name, and `movementDescription` in a small, accessible section of the game controls. This keeps the display correct for newly started, shared, and restored games, including catalogue v1 saves.

Use a two-card layout that collapses to one column on narrow screens. Text remains visible and does not rely on illustration or color. Do not duplicate movement rules or derive the pair from a seed independently; the saved game setup is the source of truth. No engine, persistence, or dependency changes are needed.

## Validation

Render the game page for a known setup and assert that exactly its two names and movement descriptions appear. Check the catalogue-v1 path, then run tests, typecheck, build, and strict OpenSpec validation.
