## ADDED Requirements

### Requirement: Adjustable deterministic search presets
The app SHALL offer at least Beginner, Casual and Challenging local opponent presets. Each preset SHALL use a documented finite search depth and node budget, return only a move from the current engine legal move set, and use deterministic tie-breaking for a given state and preset.

#### Scenario: Choose a preset
- **GIVEN** a player selects an opponent preset before starting a game
- **WHEN** the opponent is asked to move
- **THEN** the worker uses that preset and the UI identifies the active preset.
- **GIVEN** the same game state and preset are evaluated repeatedly
- **WHEN** the worker chooses a reply
- **THEN** it returns the same legal move.

#### Scenario: Search budget ends
- **GIVEN** the search reaches its depth or node ceiling before examining all candidates
- **WHEN** it returns a reply
- **THEN** it returns the best fully evaluated legal candidate so far, or a legal root fallback, within the finite budget.

#### Scenario: Terminal game
- **GIVEN** the current position has no legal move
- **WHEN** the worker receives it
- **THEN** it returns no move and the UI leaves the terminal outcome authoritative.
