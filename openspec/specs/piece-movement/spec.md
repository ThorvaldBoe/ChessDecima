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
The engine SHALL implement the catalogue v1 pseudo-movement patterns for Archer, Jester, Lancer, Rider, Scout, Sentinel and Spearman using shared movement primitives.

#### Scenario: Asymmetric special rules
- **GIVEN** an unobstructed position
- **WHEN** Archer or Lancer candidates are generated
- **THEN** Archer has quiet ray destinations at distance one or two and capture destinations only at distance two, while Lancer has diagonal quiet slides and orthogonal capture rays only.

#### Scenario: Leaps and bounded rays
- **GIVEN** an unobstructed position
- **WHEN** candidates are generated for Jester, Rider, Sentinel, Scout or Spearman
- **THEN** destinations follow the catalogue v1 knight-plus-diagonal-step, (3,1), exact-two-in-eight-directions, one-or-two-in-eight-directions and up-to-three-orthogonal rules respectively.

#### Scenario: Blockers and leap intermediates
- **GIVEN** a piece whose rule is a non-leaping ray and an occupied intermediate square
- **WHEN** its candidates are generated
- **THEN** it cannot move beyond that blocker; a leap piece may land on its destination despite occupied intermediate squares but cannot land on a friendly piece.

### Requirement: Orthodox non-pawn movement candidates
The engine SHALL generate standard rook, bishop, queen, knight and king pseudo-moves within the 10 by 10 board using the same occupancy and candidate classification rules.

#### Scenario: Orthodox candidates
- **GIVEN** each supported orthodox non-pawn piece on an otherwise empty central square
- **WHEN** candidates are generated
- **THEN** its destinations match rook, bishop, queen, knight or one-square king movement within board bounds.

### Requirement: Pseudo-moves do not claim legal play
The engine SHALL keep deterministic pseudo-move generation separate from legal-move filtering, and the browser SHALL identify itself as not yet playable until an interactive board is implemented.

#### Scenario: Candidate versus legal move
- **GIVEN** a pseudo-move that exposes its own king
- **WHEN** the legal-play engine filters candidates
- **THEN** the candidate remains available from the pseudo-move API but is absent from the legal move API.

#### Scenario: Engine implementation does not imply playable browser
- **GIVEN** the legal-play engine supports complete state transitions and outcomes
- **WHEN** a user opens the browser app
- **THEN** the board remains a read-only setup preview and says games are not playable in the browser yet.
