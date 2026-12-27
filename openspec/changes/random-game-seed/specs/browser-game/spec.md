## ADDED Requirements

### Requirement: Random reproducible setup seeds
When a fresh game setup has no explicit seed or saved game, the browser SHALL generate and display a random unsigned 32-bit seed. It SHALL offer an action to generate another random seed. Setup and shared links SHALL remain deterministic for the displayed seed, while an explicit seed link or recovered saved game SHALL retain its supplied seed.

#### Scenario: Open setup without a seed
- **GIVEN** the user opens a fresh game setup without a seed link or saved session
- **WHEN** the setup is shown
- **THEN** it displays a generated uint32 seed instead of a fixed default

#### Scenario: Generate a new random setup
- **GIVEN** a seed is displayed in setup
- **WHEN** the user activates “Generate random seed”
- **THEN** the seed field receives a newly generated uint32 value rather than the previous seed plus one

#### Scenario: Reproduce the selected setup
- **GIVEN** the user keeps a displayed seed
- **WHEN** setup is generated or the seed is shared
- **THEN** the existing deterministic setup and share-link behavior use that exact seed

#### Scenario: Honor existing setup sources
- **GIVEN** a valid seed link or saved game supplies a seed
- **WHEN** game setup opens
- **THEN** the supplied seed is retained instead of generating a replacement
