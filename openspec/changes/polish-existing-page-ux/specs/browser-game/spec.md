## ADDED Requirements

### Requirement: Clear setup order and turn guidance
At narrow viewports, game setup controls SHALL appear before the board, with the board before secondary move-history and sharing controls. The game SHALL identify whose turn it is and give a concise next-action cue. Empty move history SHALL explain when moves will appear. Repetitive technical preset notes SHALL not compete with these actions.

#### Scenario: Start on a phone
- **GIVEN** a user opens the game at a narrow viewport
- **WHEN** the game page is read or navigated from the top
- **THEN** setup controls come first, followed by the board, then history and sharing controls.

#### Scenario: Understand the next action
- **GIVEN** setup is not started or a game is in progress
- **WHEN** the user reads game status
- **THEN** the current turn is clear and a short cue tells the user what action to take when appropriate.

#### Scenario: Read history before moves
- **GIVEN** a game has no recorded human/bot turns yet
- **WHEN** the move-history panel is empty
- **THEN** it explains that moves will appear there after play begins.
