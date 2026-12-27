## MODIFIED Requirements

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
