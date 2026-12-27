# piece-movement Specification

## MODIFIED Requirements
### Requirement: Pseudo-moves remain distinct from legal moves
The engine SHALL keep deterministic pseudo-move generation separate from legal-move filtering, and the browser SHALL identify itself as not yet playable until an interactive board is implemented.

#### Scenario: Candidate versus legal move
- **GIVEN** a pseudo-move that exposes its own king
- **WHEN** the legal-play engine filters candidates
- **THEN** the candidate remains available from the pseudo-move API but is absent from the legal move API.

#### Scenario: Engine implementation does not imply playable browser
- **GIVEN** the legal-play engine supports complete state transitions and outcomes
- **WHEN** a user opens the browser app
- **THEN** the board remains a read-only setup preview and says games are not playable in the browser yet.
