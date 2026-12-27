## MODIFIED Requirements

### Requirement: Complete special-piece catalogue
The app SHALL provide an overview and detail view for every current special piece, with accurate, direct movement explanations and distinct original 2D artwork that remains recognizable at catalogue and board sizes. Each detail view SHALL include a visual move example generated from legal engine moves. Orthodox and special pieces SHALL use one visually consistent illustration system. V1 entries SHALL remain accessible and Acrobat SHALL appear in v2.

#### Scenario: Browse current catalogue
- **GIVEN** the user opens the catalogue overview
- **WHEN** the page renders
- **THEN** all eight v2 entries show their names, original illustrations, direct movement descriptions and detail links without calling implemented behavior “intended”.

#### Scenario: Read special movement and see an example
- **GIVEN** the user opens a special-piece detail view
- **WHEN** its movement information is displayed
- **THEN** concise text matches the engine's implemented rule and a 10×10 example highlights legal destinations computed by the engine for that piece.
- **WHEN** an example position has no enemy piece on a capture destination
- **THEN** the caption explains that occupancy can change available captures.
