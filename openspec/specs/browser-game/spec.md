# browser-game Specification

## Purpose
Defines interactive local computer and same-device pass-and-play browser games and accessible 10×10 board controls.
## Requirements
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

### Requirement: Promotion, status and history controls
The app SHALL display check and terminal outcomes, offer all legal promotion choices, show ordered move history, and provide restart and undo controls that preserve legal engine state.

#### Scenario: Choose promotion
- **GIVEN** a legal pawn move reaches the back rank
- **WHEN** the user selects its destination
- **THEN** an accessible dialog offers exactly the promotion types in the legal move set and the chosen move is applied.

#### Scenario: Undo a human decision
- **GIVEN** the human has moved and the opponent has replied
- **WHEN** the user chooses undo
- **THEN** both plies are undone and the same human decision point is restored.
- **GIVEN** Black has not moved and the opponent has made only its opening move
- **WHEN** the user chooses undo
- **THEN** the initial position is restored.

#### Scenario: Outcome and restart
- **GIVEN** check, checkmate, stalemate or an automatic draw occurs
- **WHEN** the new state is displayed
- **THEN** status text names the condition and no further human or opponent move is requested; restart creates a fresh game from the configured seed.

### Requirement: Responsive keyboard and touch operation
The board SHALL support keyboard navigation and activation, touch targets, visible focus and orientation for either human color at narrow and wide viewports.

#### Scenario: Keyboard and touch navigation
- **GIVEN** a user at a narrow viewport
- **WHEN** they use arrow keys with Enter/Space or tap board squares
- **THEN** focus/selection moves predictably, legal destinations remain visible, and no horizontal page overflow is required.

#### Scenario: Black orientation
- **GIVEN** the user chose Black
- **WHEN** a game starts
- **THEN** the board rotates so Black is nearest the user and displayed coordinates and accessible names match each square.

### Requirement: Clear game action and touch board sizing
The game screen SHALL label its primary action according to whether a game has started and SHALL offer an accessible larger board mode on narrow screens.

#### Scenario: Start or restart
- **GIVEN** no game has started
- **WHEN** the setup action is displayed
- **THEN** its label is “Start game”; after a game starts or a saved game is recovered, its label is “Restart game”.

#### Scenario: Enlarge the board on a phone
- **GIVEN** the game is displayed at a narrow viewport
- **WHEN** the player enables the larger-board control
- **THEN** board squares grow to a more touchable size, the board can be panned horizontally within its frame, and the control reports its expanded state accessibly.
- **WHEN** the player disables the control
- **THEN** the board fits the available width without page-level horizontal overflow.

### Requirement: Clear setup order and turn guidance
At narrow viewports, the game setup controls SHALL appear before the board. Side selection, difficulty and Start game SHALL be immediately visible together. Seed controls SHALL remain available in a compact, keyboard-operable disclosure, and new games started from ordinary setup SHALL use the latest catalogue without offering a catalogue-version selector. Existing saved games and seed links that specify a supported older catalogue version SHALL remain compatible. The interface SHALL present the turn status and next-action cue once, and SHALL give move history a clear visual hierarchy.

#### Scenario: Start a game on a phone
- **GIVEN** a user opens the game at a narrow viewport
- **WHEN** they read the setup card from the top
- **THEN** side choice, difficulty and Start game are grouped before the board, while seed settings remain available by expanding the setup-options disclosure
- **AND** no catalogue-version selector is shown
- **AND** starting a new game uses the latest catalogue

#### Scenario: Restore an existing older setup
- **GIVEN** a saved game or seed link specifies a supported older catalogue version
- **WHEN** the game is restored
- **THEN** its saved version remains intact and can be replayed without exposing catalogue selection in ordinary setup

#### Scenario: Read the current game state
- **GIVEN** a user sees the setup card and board
- **WHEN** turn guidance is displayed
- **THEN** one clear status and next-action cue is present without repeating the same status beside the board title

#### Scenario: Find move history
- **GIVEN** a user opens the game or records moves
- **WHEN** they scan the secondary controls
- **THEN** the move-history panel and ordered moves have stronger visual emphasis than the sharing panel

### Requirement: Random reproducible setup seeds
When a fresh game setup has no explicit seed or saved game, the browser SHALL generate and display a random unsigned 32-bit seed. It SHALL offer an action to generate another random seed. Setup and shared links SHALL remain deterministic for the displayed seed, while an explicit seed link or recovered saved game SHALL retain its supplied seed.

#### Scenario: Open setup without a seed
- **GIVEN** the user opens a fresh game setup without a seed link or saved session
- **WHEN** the setup is shown
- **THEN** it displays a generated uint32 seed instead of a fixed default

#### Scenario: Generate a new random setup
- **GIVEN** a seed is displayed in setup
- **WHEN** the user activates “Generate random seed”
- **THEN** the seed field receives a newly generated uint32 value rather than the previous seed plus one

#### Scenario: Reproduce the selected setup
- **GIVEN** the user keeps a displayed seed
- **WHEN** setup is generated or the seed is shared
- **THEN** the existing deterministic setup and share-link behavior use that exact seed

#### Scenario: Honor existing setup sources
- **GIVEN** a valid seed link or saved game supplies a seed
- **WHEN** game setup opens
- **THEN** the supplied seed is retained instead of generating a replacement

### Requirement: Explain the active game's special pieces
The game page SHALL show the names and accurate movement descriptions for both special piece types in the displayed game's setup. It SHALL source these types from the game state so a saved or shared game, including a supported older catalogue version, describes its own active pair. The text explanations SHALL remain readable without relying on color or artwork.

#### Scenario: Learn the current pair's moves
- **GIVEN** a game page displays a game with two selected special piece types
- **WHEN** the player views the game controls
- **THEN** both pieces' names and movement descriptions are visible on the page
- **AND** no inactive special piece is presented as part of that game's pair

#### Scenario: Explain a restored older setup
- **GIVEN** a supported saved game or shared setup uses catalogue v1
- **WHEN** the game page displays its active setup
- **THEN** the movement explanations match the two special types stored in that game

#### Scenario: Read explanations on a narrow screen
- **GIVEN** the game page is displayed at a narrow viewport
- **WHEN** the player views the special-piece explanations
- **THEN** both names and full descriptions remain readable without horizontal page overflow

