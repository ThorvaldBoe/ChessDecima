## MODIFIED Requirements

### Requirement: Complete special-piece catalogue
The app SHALL provide an overview and detail view for every current special piece, with accurate movement text and distinct original 2D artwork that remains recognizable at catalogue and board sizes. Orthodox and special pieces SHALL use one visually consistent illustration system. V1 entries SHALL remain accessible and Acrobat SHALL appear in v2.

#### Scenario: Browse current catalogue
- **GIVEN** the user opens the catalogue overview
- **WHEN** the page renders
- **THEN** all eight v2 entries show their names, original illustrations and detail links.

#### Scenario: Identify pieces on both boards
- **GIVEN** a preview or live game displays either color
- **WHEN** any orthodox or active special piece is rendered
- **THEN** it uses an original 2D chess-piece illustration, stays legible against its square, and has an accessible text name on the square.

#### Scenario: Read special movement
- **GIVEN** the user opens a special-piece detail view
- **WHEN** the movement rule is displayed
- **THEN** its text matches the engine's implemented rule and the same original icon is shown.
