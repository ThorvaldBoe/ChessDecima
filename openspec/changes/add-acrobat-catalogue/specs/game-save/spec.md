## MODIFIED Requirements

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
