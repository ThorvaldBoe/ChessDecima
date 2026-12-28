# game-save Specification

## Purpose
Defines versioned local game recovery and shareable deterministic setup-seed links.
## Requirements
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

### Requirement: Share deterministic setup seed
The browser SHALL create and accept a share URL containing a supported uint32 setup seed and catalogue version, and opening it SHALL show the same reproducible setup under the current app path. Legacy links without a catalogue parameter SHALL use catalogue v1.

#### Scenario: Open versioned and legacy links
- **GIVEN** a valid seed link with catalogue v1 or v2
- **WHEN** the play route opens
- **THEN** that version produces the same setup and takes precedence over a locally saved game.
- **GIVEN** a valid seed link without catalogue version
- **WHEN** the play route opens
- **THEN** the historical catalogue v1 setup is shown.
- **GIVEN** an unknown catalogue version
- **WHEN** the play route opens
- **THEN** no unsupported setup is created and an accessible status is shown.

