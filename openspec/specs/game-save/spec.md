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
The browser SHALL create and accept a share URL containing the supported uint32 setup seed, and opening it SHALL show the corresponding reproducible setup under the current app path.

#### Scenario: Open a valid seed link
- **GIVEN** a URL has a valid supported setup seed
- **WHEN** the play route opens
- **THEN** the game screen uses the same setup and gives the shared seed precedence over a locally saved game.

#### Scenario: Invalid seed link
- **GIVEN** the URL seed is malformed or outside the supported uint32 range
- **WHEN** the play route opens
- **THEN** no invalid setup is created and the default setup is shown with an accessible status.

