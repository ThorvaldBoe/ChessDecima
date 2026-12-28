## MODIFIED Requirements

### Requirement: Versioned local game recovery
The browser SHALL save the active game, selected local game mode, and applicable settings in a versioned local format and SHALL restore only after validating setup, ruleset and every move by replay through the legal engine. The supported opponent setting SHALL include Expert while retaining all prior preset values. Saves without a game-mode field SHALL restore as computer mode for compatibility.

#### Scenario: Restore a pass-and-play game
- **GIVEN** a valid saved game with pass-and-play mode and a legal move sequence
- **WHEN** the player returns without a seed link
- **THEN** the browser restores the same position, history and pass-and-play mode, with the current side to move enabled.

#### Scenario: Restore a legacy game
- **GIVEN** a valid saved game created before game mode was stored
- **WHEN** the player returns
- **THEN** the browser restores it in computer mode and retains its saved player color and difficulty.
