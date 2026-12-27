# Interactive browser board

## Why
The rules engine can now play complete games, but the live app still shows only the starting position. The owner asked to continue through the browser-board, bot and save/share milestones. The browser needs a touch-friendly interactive board before those games can be used.

## What Changes
- Add a playable 10×10 browser board backed by the legal engine: selection, legal destination guides, move application, promotion choice, check/outcome status, move history, restart and undo.
- Let a user choose White or Black. To preserve the single-player product boundary, include a minimal deterministic legal-move opponent in a module worker. The next bot milestone can add adjustable strength and search.
- Add board orientation, keyboard grid navigation and touch-friendly targets. Keep the existing setup and piece catalogue available.
- Verify controller transitions, promotion and terminal display, worker replies and stale-response rejection, accessibility labels and the static Pages worker build.

## Decisions and assumptions
- The user controls one color only; the other color always belongs to the local worker. No pass-and-play or human-versus-human mode.
- The baseline opponent chooses one legal move deterministically from setup seed and ply. This is a temporary playable baseline, not an adjustable-strength claim. Search tiers and strength controls remain in the next bot milestone.
- Worker requests carry request ID and game revision. Replacing a game, undoing or unmounting cancels/terminates obsolete work; stale replies are ignored, and returned moves are checked through the legal engine before applying.
- White remains at the bottom when White is selected; the board rotates 180 degrees for Black. File/rank labels and square accessible names follow the displayed orientation.
- Undo returns to the human's previous decision point, removing the latest human move and its bot reply when present. If the human is Black and only the opening bot move exists, undo restores the initial position.
- Use ordinary buttons within an ARIA grid; arrow keys move focus, Enter/Space select a piece or destination, and all actions also work by touch. Promotion is an accessible dialog with one button per legal choice.
- Games remain in memory for this milestone. Local recovery and seed-share links are the following save/share milestone.

## Non-goals
Search-based or adjustable bot strength, game persistence, seed URL sharing, additional piece types, networked play, accounts, multiplayer, notation import/export, clocks, drag-and-drop, sounds or animation dependencies.

## Validation
Strict OpenSpec validation, controller and game-flow tests, worker protocol tests, UI rendering/accessibility checks, `npm test`, typecheck and production build. Confirm the bundled worker uses the GitHub Pages project path.
