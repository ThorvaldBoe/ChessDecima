# game-save Specification

## Purpose
Defines versioned local game recovery and shareable deterministic setup-seed links.
## Requirements
### Requirement: Versioned local game recovery
The browser SHALL save the active game and settings in a versioned local format and SHALL restore only after validating setup, ruleset and every move by replay through the legal engine.

#### Scenario: Restore a valid game
- **GIVEN** a saved game with supported versions and a legal move sequence
- **WHEN** the player returns without a seed link
- **THEN** the browser restores the same position, history, side and opponent preset.

#### Scenario: Reject an invalid save
- **GIVEN** malformed, unsupported, illegal or internally inconsistent saved data
- **WHEN** recovery is attempted
- **THEN** no partial game is restored, an understandable status is shown, and the player can start a fresh game.

#### Scenario: Storage is unavailable
- **GIVEN** browser storage is blocked or full
- **WHEN** a game starts or changes
- **THEN** live play continues and the UI reports that recovery could not be saved.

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

