## MODIFIED Requirements

### Requirement: Initial special movement candidates
The engine SHALL implement catalogue v1 movement for Archer, Jester, Lancer, Rider, Scout, Sentinel and Spearman, and catalogue v2 SHALL append Acrobat, which leaps exactly three squares in any of eight orthogonal or diagonal directions for quiet moves and captures.

#### Scenario: Acrobat leap endpoints
- **GIVEN** an Acrobat on an unobstructed square
- **WHEN** pseudo-moves are generated
- **THEN** only in-bounds destinations exactly three squares along one of the eight rays are returned, with quiet/capture classification determined by the endpoint.

#### Scenario: Acrobat blockers and board edges
- **GIVEN** pieces occupy any intermediate squares on a three-square ray
- **WHEN** Acrobat moves are generated
- **THEN** the leap still reaches the endpoint; a friendly endpoint is excluded, an enemy endpoint is capturable, and off-board endpoints are absent.

#### Scenario: Acrobat legal attacks
- **GIVEN** an Acrobat's endpoint threatens a king or its own king would remain attacked
- **WHEN** legal moves and check are evaluated
- **THEN** capture-pattern attack detection includes Acrobat and king-safety filtering excludes exposing moves.

### Requirement: Pseudo-moves do not claim legal play
The engine SHALL keep deterministic pseudo-move generation separate from legal-move filtering, and the browser SHALL describe itself as playable against a local opponent.

#### Scenario: Candidate versus legal move
- **GIVEN** a pseudo-move that exposes its own king
- **WHEN** the legal-play engine filters candidates
- **THEN** the candidate remains available from the pseudo-move API but is absent from the legal-move API.

#### Scenario: Playable browser status
- **GIVEN** the legal-play engine supports complete state transitions and outcomes
- **WHEN** a user opens the browser app
- **THEN** the interactive board is available and identifies the local computer opponent.
