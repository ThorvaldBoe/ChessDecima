# simulation-lab Specification

## Purpose
TBD - created by archiving change simulation-lab. Update Purpose after archive.
## Requirements
### Requirement: Reproducible paired self-play experiments
The project SHALL provide a local Node command that reads an explicit experiment configuration, runs each configured variant and seed twice with two bot participants assigned opposite colors, and advances games only through the existing legal engine. Results SHALL preserve deterministic config order and distinguish engine terminal outcomes from games stopped at the configured ply cap.

#### Scenario: Run a paired seed
- **GIVEN** a valid experiment with a seed and one variant
- **WHEN** the simulation command runs
- **THEN** it plays exactly two games for that seed and variant, with participants A and B swapping colors, using the versioned setup and validated ruleset configured for the variant.
- **AND** every chosen move is applied through the legal game API.

#### Scenario: Stop at terminal outcome or cap
- **GIVEN** a game reaches checkmate or a draw before the configured maximum plies
- **WHEN** the game ends
- **THEN** its actual terminal outcome and ply count are reported.
- **GIVEN** a game remains ongoing at the configured maximum plies
- **WHEN** the cap is reached
- **THEN** the result is reported as capped and is not counted as a draw or win.

#### Scenario: Reject unsupported experiment input
- **GIVEN** malformed JSON data, duplicate or out-of-range seeds, unknown catalogue/ruleset values, invalid bot strengths or a non-positive cap
- **WHEN** configuration is loaded or validated
- **THEN** the command returns a clear error before running games.

### Requirement: Report paired experiment measurements
The simulation command SHALL emit JSON or CSV with individual game outcomes and aggregate participant counts for wins, draws, losses, points, mean plies and White/Black results. Capped games SHALL be accounted for separately. Reports SHALL identify every variant and seed and SHALL not label bot results as Elo ratings.

#### Scenario: Inspect paired metrics
- **GIVEN** a valid completed experiment with one or more variants
- **WHEN** JSON or CSV output is requested
- **THEN** each participant's aggregate includes total and color-split results, mean completed plies and cap count, with the configured variant identity.

#### Scenario: Repeat the same experiment
- **GIVEN** the same config and software version
- **WHEN** the experiment is executed repeatedly
- **THEN** ordered game and aggregate results are identical.

