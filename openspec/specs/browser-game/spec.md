# browser-game Specification

## Purpose
Defines interactive human-versus-local-opponent browser games and accessible 10×10 board controls.
## Requirements
### Requirement: Start a human-versus-local-opponent game
The app SHALL start a game from a reproducible setup seed, let the user choose White or Black, and assign the other color to a local automated opponent; it SHALL NOT offer local human-versus-human play.

#### Scenario: Start as either color
- **GIVEN** a valid setup seed and selected human color
- **WHEN** the user starts a game
- **THEN** the board shows the corresponding initial position and only enables human moves for that color.
- **WHEN** Black is selected
- **THEN** the local opponent makes the opening White move before human input is enabled.

### Requirement: Interactive legal board and move guides
The browser SHALL render all 100 squares as accessible, touch-operable controls and SHALL accept a human move only when it is returned by the pure legal engine for the selected current-side piece.

#### Scenario: Select and move a piece
- **GIVEN** it is the human's turn and the user selects one of their pieces
- **WHEN** the board displays movement guides
- **THEN** every shown destination is legal and includes quiet moves, captures and special moves supported in that position.
- **WHEN** the user chooses a legal destination
- **THEN** the engine state advances exactly one ply and the board reflects the resulting position.

#### Scenario: Reject invalid input
- **GIVEN** an opponent piece, empty square, illegal destination or stale selection
- **WHEN** the user attempts to move it
- **THEN** no game state changes and an understandable selection state remains.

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

