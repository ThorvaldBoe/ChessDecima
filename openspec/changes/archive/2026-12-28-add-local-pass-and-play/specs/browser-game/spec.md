## MODIFIED Requirements

### Requirement: Start a human-versus-local-opponent game
The app SHALL start a reproducible game in either computer mode or same-device pass-and-play mode. Computer mode SHALL remain the default and SHALL let the user choose White or Black against a local automated opponent. Pass-and-play SHALL allow the current player of either color to make a legal move on the same device and SHALL NOT request automated opponent moves.

#### Scenario: Start computer mode as either color
- **GIVEN** a valid setup seed and computer mode selected
- **WHEN** the user starts as White or Black
- **THEN** only the selected human color can move directly, and the bot makes an opening White move when the human selected Black.

#### Scenario: Start pass and play
- **GIVEN** a valid setup seed and pass-and-play selected
- **WHEN** the user starts the game
- **THEN** both colors can make legal moves on their respective turns, the board remains White-at-bottom, and no bot reply is requested.

#### Scenario: Alternate local turns
- **GIVEN** an ongoing pass-and-play game
- **WHEN** White makes a legal move
- **THEN** the engine advances one ply, Black becomes the enabled player, and the interface prompts players to pass the device.
- **WHEN** Black makes a legal move
- **THEN** the engine advances one ply and White becomes the enabled player.

#### Scenario: Preserve computer mode behavior
- **GIVEN** computer mode is selected
- **WHEN** a human move is committed and the game remains ongoing
- **THEN** the existing local bot replies under the selected difficulty.

### Requirement: Interactive legal board and move guides
The browser SHALL render all 100 squares as accessible, touch-operable controls and SHALL accept a move only when it is returned by the pure legal engine for the selected current-side piece. Computer mode SHALL accept direct user moves only on the selected human color's turn; pass-and-play SHALL accept direct user moves for either color on its turn.

#### Scenario: Enforce current-side legality in both modes
- **GIVEN** an ongoing game in either mode
- **WHEN** a player selects a piece belonging to the current side
- **THEN** every shown destination is legal and includes supported quiet moves, captures and special moves; selecting an opposing piece or illegal destination does not change game state.
