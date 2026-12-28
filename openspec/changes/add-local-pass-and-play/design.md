# Design: Add local pass and play

## UI and state
Add a `GameMode` (`computer` or `pass-and-play`) to the game screen and saved session. Computer mode remains the default. Show the side and difficulty controls only for computer mode. Pass and play uses a fixed White-at-bottom orientation and enables the current side to move for both players. Its status names the color to move and prompts players to pass the device.

## Turn flow
Keep legal move generation and application unchanged. After committing a human move, request a worker reply only in computer mode and only while the game is ongoing. Starting, changing settings, and restoring sessions must not create a worker for pass and play. Switching modes happens in setup; restarting preserves the selected mode.

## Persistence and compatibility
Add an optional `gameMode` field to schema version 1. Missing fields parse as `computer`, so existing stored games keep their behavior. Validate present values strictly. Continue validating all moves by replay through the engine. Persist mode alongside existing side and difficulty fields; difficulty has no effect in pass and play.

## Trade-offs
Fixed orientation keeps board coordinates and layout stable across turns, but the Black player views the board from the opposite side. Rotating on every ply could disorient players and would disrupt keyboard focus. A privacy screen is outside the initial scope.
