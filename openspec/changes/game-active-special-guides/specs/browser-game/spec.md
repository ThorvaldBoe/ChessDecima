## ADDED Requirements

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
