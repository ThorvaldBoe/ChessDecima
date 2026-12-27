# Design: interactive browser board

## Component boundaries
Keep the engine pure. Add a UI controller module that receives intents and returns immutable game/UI state. It owns the selected square, keyboard focus, pending promotion and human color; legal moves always come from `engine/game.ts`. Board rendering receives the controller's current game, selected square, legal destinations, last move, check state and orientation. The view never implements movement rules.

Use a single board component with 100 square buttons in an ARIA grid. Roving tab focus plus arrow-key movement avoids tabbing through all 100 squares. Selecting a current human piece shows every legal destination, including castle and capture squares. Clicking a destination with multiple promotion moves opens a dialog; otherwise the selected move is submitted immediately. Every square label includes its displayed coordinate, occupant/color and selected/legal/last-move/check context where relevant.

## Human versus local opponent
Create a module worker with a narrow typed request/response protocol: request ID, game revision, serializable game state and baseline bot seed. The worker calls `legalMoves`, selects a deterministic index using a bot-local xorshift stream derived from setup seed and ply, and returns a move or terminal result. The UI never blocks on opponent move generation. Maintain one worker instance during a game, terminate it on new game/unmount, and ignore any response not matching the current request and revision. `applyLegalMove` remains the final authority on every reply.

White or Black is chosen before starting. If Black is chosen, request the opening White move immediately. Disable human input while the opponent is thinking or after an outcome. After a human move, evaluate outcome first; only request the worker reply when the game remains ongoing and it is the computer's turn.

Undo stores ordinary game snapshots from the engine. Undo removes the current human decision and its subsequent computer reply as a unit. At the opening before the human has moved, undo removes only the computer's opening move. Restart creates a fresh game from the displayed seed and ruleset.

## Layout and accessibility
At desktop widths, keep a readable board and compact status/history column. At narrow widths, stack the board and controls; square buttons scale to viewport width while maintaining square aspect ratio. Rotate file/rank coordinate presentation and piece orientation for Black. The pointer target is the whole square. Use visible focus, selected, check and legal-destination styles with shapes/labels in addition to color. Promotion dialog traps focus, returns focus after closing and exposes each piece name.

## Compatibility and lifecycle
Use `new Worker(new URL(..., import.meta.url), { type: "module" })` for Vite bundling. No remote service, persistent browser storage or route change is added. Hash-based catalogue routes remain. The current Pages workflow builds `dist` at `/ChessDecima/`; the production artifact must load the worker from the project subpath. Games disappear on reload until the later save/share milestone.

## Verification
Pure controller tests cover source/destination selection, invalid actions, promotion choice, orientation, undo pair semantics and terminal states. Worker tests cover deterministic choice, no legal moves, errors and request metadata. Render tests cover 100 accessible square buttons, current turn, hints, promotion options and outcome. Engine rules remain covered by the legal-play fixtures.

## Alternatives
- Human pass-and-play until the bot milestone: rejected because the product excludes human-versus-human modes.
- A main-thread baseline opponent: rejected because legal move generation can block touch/UI input and the project instructions require bot work off the UI thread.
- A search bot here: deferred so board controls and controller behavior stay reviewable; the next milestone adds difficulty/search to the same worker boundary.
