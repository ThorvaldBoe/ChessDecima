## MODIFIED Requirements

### Requirement: Versioned local game recovery
The browser SHALL save the active game and selected settings in a versioned local format and SHALL restore only after validating setup, ruleset and every move by replay through the legal engine. The supported opponent setting SHALL include Expert while retaining all prior preset values.

#### Scenario: Restore a valid Expert game
- **GIVEN** a saved game with the Expert opponent setting and a legal move sequence
- **WHEN** the player returns without a seed link
- **THEN** the browser restores the same position, history, side and Expert setting.

#### Scenario: Restore an older preset
- **GIVEN** a saved game with Beginner, Casual or Challenging
- **WHEN** the player returns
- **THEN** the saved preset remains supported and is restored unchanged.
