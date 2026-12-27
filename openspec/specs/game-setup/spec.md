# game-setup Specification

## Purpose
Defines the deterministic, versioned initial army setup and the descriptor used to reproduce it from a seed.
## Requirements
### Requirement: Symmetric 10 by 10 setup
The setup engine SHALL produce a 10 by 10 board with 20 pieces of each color, including ten pawns, two rooks, two knights, two bishops, one queen, one king and two distinct active special types per side.

#### Scenario: Standard prototype configuration
- **WHEN** a valid v1 setup is generated
- **THEN** white occupies ranks 1 and 2 and black occupies ranks 10 and 9
- **AND** the back ranks have R N B X Q K Y B N R in file order a through j with corresponding special types at d and g
- **AND** both pawn ranks contain ten pawns, the remaining 60 squares are vacant, and every square holds at most one piece
- **AND** each army has the same type on each corresponding starting file and white is designated first to move.

### Requirement: Versioned deterministic random setup
The engine SHALL select two different eligible special types without replacement using a documented seeded algorithm and a stable catalogue order. It SHALL support catalogue v1 and v2 setup descriptors; v1 SHALL retain its exact original seven-entry selection results, and new default setups SHALL use v2. The descriptor SHALL store seed, setup/catalogue/algorithm versions, active types and positions.

#### Scenario: Preserve v1 and generate v2
- **GIVEN** the same seed is requested with catalogue v1 or v2
- **WHEN** setups are generated repeatedly
- **THEN** each version reproduces its own stable ordered pair, v1 matches its historical known-answer vectors, and v2 may select Acrobat.

#### Scenario: Restore by stored catalogue version
- **GIVEN** a valid serialized v1 or v2 setup descriptor
- **WHEN** it is parsed and restored
- **THEN** the matching versioned catalogue and seed reproduce the complete setup.
- **GIVEN** an unsupported catalogue version or a special type unavailable in the stated version
- **WHEN** setup is parsed or game creation is attempted
- **THEN** an explicit validation error is returned.

### Requirement: Pure setup engine and accurate metadata
The setup logic SHALL be callable outside the browser without imports from React, DOM, storage or networking, and catalogue entries SHALL have unique stable IDs, visible names and movement/capture descriptions.

#### Scenario: Node test generation
- **WHEN** unit tests import the engine in a non-browser environment
- **THEN** setup generation succeeds with fixed input and does not modify the supplied catalogue
- **AND** the descriptor can be serialized and restored with matching seed, version, selected types, positions and board contents.

