# Browser foundation specification delta

## MODIFIED Requirements
### Requirement: Static subpath deployment compatibility
The application SHALL build into static files with no required backend, accounts, external runtime APIs or secrets and SHALL load under the `/TenfoldChess/` GitHub Pages repository path.

#### Scenario: Production preview under subpath
- **GIVEN** the application has been built for the TenfoldChess repository subpath
- **WHEN** its static artifacts are served under `/TenfoldChess/`
- **THEN** the application renders and the seed controls work without missing scripts, styles or required external API calls.
