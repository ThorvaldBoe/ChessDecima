# Piece catalogue experience specification delta

## MODIFIED Requirements
### Requirement: Static route compatibility
The catalogue SHALL use static-compatible navigation that works at the root and the `/TenfoldChess/` GitHub Pages repository subpath without a server rewrite or external runtime service.

#### Scenario: Load detail under Pages path
- **GIVEN** the built app is served under `/TenfoldChess/`
- **WHEN** a user opens or reloads a catalogue hash route
- **THEN** the app bundle loads and resolves the matching detail view.
