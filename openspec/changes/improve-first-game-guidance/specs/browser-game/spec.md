## MODIFIED Requirements

### Requirement: Adjustable deterministic search presets
The app SHALL offer Beginner, Casual, Challenging and Expert local opponent presets with concise visible labels and plain-language hints about relative play strength. Each preset SHALL use a documented finite search depth and node budget, return only a move from the current legal move set, and use deterministic tie-breaking for a given state and preset.

#### Scenario: Choose a difficulty
- **GIVEN** the player is setting up a game
- **WHEN** the difficulty selector is displayed
- **THEN** it is labelled Difficulty, offers exactly Beginner, Casual, Challenging and Expert, and gives a concise, understandable hint for each choice without presenting technical search terminology.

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
