## ADDED Requirements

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
