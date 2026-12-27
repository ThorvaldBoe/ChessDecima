# browser-foundation Specification

## Purpose
Defines the static browser shell and accessible read-only setup preview, including seed controls and GitHub Pages subpath behavior.
## Requirements
### Requirement: Browser-only static preview
The app SHALL provide a read-only 10 by 10 board preview from the pure setup engine, with visible file/rank orientation, identifiable light/dark pieces and selected special type descriptions; the preview SHALL identify itself as not yet playable.

#### Scenario: New seed preview
- **GIVEN** the page is open
- **WHEN** the user supplies a valid seed or generates a new seed
- **THEN** the preview displays the corresponding 100 squares and mirrored armies
- **AND** both selected special types and their intended rules are visible
- **AND** controls remain usable at narrow viewport sizes and with a keyboard.

#### Scenario: Invalid seed
- **WHEN** the user submits an invalid seed
- **THEN** an understandable error appears and an existing valid preview is not corrupted.

### Requirement: Static subpath deployment compatibility
The application SHALL build into static files with no required backend, accounts, external runtime APIs or secrets and SHALL load under a GitHub Pages-style repository path.

#### Scenario: Production preview under subpath
- **GIVEN** the application has been built for a repository subpath
- **WHEN** its static artifacts are served under /ChessDecima/
- **THEN** the application renders and the seed controls work without missing scripts, styles or required external API calls.

#### Scenario: Automated verification
- **WHEN** the documented typecheck, unit test and production build commands run on the locked dependency set
- **THEN** they succeed without needing a database or backend.
