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
The engine SHALL select two different eligible special types without replacement using a documented seeded algorithm and stable catalogue order, and SHALL store the seed, setup/catalogue/algorithm versions, active types and positions in a serializable setup descriptor.

#### Scenario: Identical seed and versions
- **GIVEN** an eligible, versioned catalogue containing at least two unique types
- **WHEN** setup is created repeatedly with the same normalized seed and configuration
- **THEN** both selected types and their ordered positions are identical, regardless of caller or UI state.

#### Scenario: Selection validity
- **WHEN** setup is generated for a range of valid test seeds
- **THEN** neither selected type is duplicated or outside the eligible catalogue
- **AND** known-answer test vectors are stable, with more than one pair demonstrated across the test range.

#### Scenario: Reject invalid setup
- **WHEN** a seed is outside the documented domain or a catalogue has duplicate IDs or fewer than two eligible types, or an unsupported version is requested
- **THEN** the engine returns an explicit validation error and does not silently create a substitute configuration.

### Requirement: Pure setup engine and accurate metadata
The setup logic SHALL be callable outside the browser without imports from React, DOM, storage or networking, and catalogue entries SHALL have unique stable IDs, visible names and movement/capture descriptions.

#### Scenario: Node test generation
- **WHEN** unit tests import the engine in a non-browser environment
- **THEN** setup generation succeeds with fixed input and does not modify the supplied catalogue
- **AND** the descriptor can be serialized and restored with matching seed, version, selected types, positions and board contents.
