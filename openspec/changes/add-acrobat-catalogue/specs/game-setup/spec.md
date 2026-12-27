## MODIFIED Requirements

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
