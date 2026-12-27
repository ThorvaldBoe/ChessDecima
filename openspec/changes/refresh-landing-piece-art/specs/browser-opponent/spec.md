## MODIFIED Requirements

### Requirement: Adjustable deterministic search presets
The app SHALL offer Beginner, Casual, Challenging and Expert local opponent presets with concise visible labels. Each preset SHALL use a documented finite search depth and node budget, return only a move from the current legal move set, and use deterministic tie-breaking for a given state and preset.

#### Scenario: Choose a difficulty
- **GIVEN** the player is setting up a game
- **WHEN** the difficulty selector is displayed
- **THEN** it is labelled Difficulty and offers exactly Beginner, Casual, Challenging and Expert without technical search descriptions.

#### Scenario: Expert search
- **GIVEN** Expert is selected for a live game
- **WHEN** the local opponent is asked to move
- **THEN** it uses depth 3 and no more than 1,200 search nodes, returns a legal move and remains deterministic for the same game state.

#### Scenario: Search budget ends
- **GIVEN** the search reaches its depth or node ceiling before examining all candidates
- **WHEN** it returns a reply
- **THEN** it returns the best evaluated legal candidate so far or a legal root fallback within the finite budget.
