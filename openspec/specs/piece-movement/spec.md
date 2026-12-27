# piece-movement Specification

## Purpose
Defines deterministic pseudo-move candidates for orthodox non-pawn and initial special pieces.
## Requirements
### Requirement: Pure deterministic candidate generation
The engine SHALL generate in-bounds pseudo-move candidates for supported non-pawn piece types from a 10 by 10 position, classify each as quiet or capture, reject friendly-occupied destinations and stop sliding rays at the first occupied square.

#### Scenario: Repeatable generation
- **GIVEN** the same piece, source square and occupied-square map
- **WHEN** candidates are generated more than once
- **THEN** they have identical contents and order and contain no out-of-bounds destination.

#### Scenario: Occupied destinations
- **GIVEN** a ray-moving piece with a friendly piece on its ray
- **WHEN** candidates are generated
- **THEN** neither that square nor squares beyond it are returned.
- **GIVEN** an enemy piece on a ray
- **WHEN** candidates are generated
- **THEN** that square is returned as a capture and squares beyond it are omitted.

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

### Requirement: Orthodox non-pawn movement candidates
The engine SHALL generate standard rook, bishop, queen, knight and king pseudo-moves within the 10 by 10 board using the same occupancy and candidate classification rules.

#### Scenario: Orthodox candidates
- **GIVEN** each supported orthodox non-pawn piece on an otherwise empty central square
- **WHEN** candidates are generated
- **THEN** its destinations match rook, bishop, queen, knight or one-square king movement within board bounds.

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

