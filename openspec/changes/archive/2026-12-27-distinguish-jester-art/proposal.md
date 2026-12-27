# Distinguish Jester artwork

## Why
The current Jester illustration uses a three-pointed, beaded crown silhouette that reads too much like the Queen on the board. The special piece needs an unmistakable visual identity at the small sizes used in board squares.

## What Changes
Replace the Jester's crown-like top with an original two-horn jester cap, using asymmetric curled points and terminal bells. Keep the shared sculpted base, color treatment, catalogue label, movement rule and all other piece artwork unchanged.

## Acceptance
- Jester and Queen render visibly different silhouettes in the same color and viewBox.
- The Jester illustration includes two asymmetric cap points and bell details; it no longer uses the Queen's three-orb crown motif.
- Existing catalogue, preview and game surfaces keep using the same typed illustration component.
- Add a focused artwork regression test and pass strict OpenSpec validation, full tests, typecheck and build.

## Non-goals
No change to piece movement, catalogue IDs, seed selection, setup, accessibility labels or saved games.
