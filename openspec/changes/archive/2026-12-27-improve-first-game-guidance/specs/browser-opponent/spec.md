## MODIFIED Requirements

### Requirement: Adjustable deterministic search presets
The app SHALL offer Beginner, Casual, Challenging and Expert local opponent presets with concise visible labels and plain-language hints about relative play strength. Each preset SHALL use a documented finite search depth and node budget, return only a move from the current legal move set, and use deterministic tie-breaking for a given state and preset.

#### Scenario: Choose a difficulty
- **GIVEN** the player is setting up a game
- **WHEN** the difficulty selector is displayed
- **THEN** it is labelled Difficulty, offers exactly Beginner, Casual, Challenging and Expert, and gives a concise, understandable hint for each choice without presenting technical search terminology.
