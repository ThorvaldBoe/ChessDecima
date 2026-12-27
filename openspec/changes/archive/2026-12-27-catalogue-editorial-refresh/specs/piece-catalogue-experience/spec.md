## MODIFIED Requirements

### Requirement: Complete special-piece catalogue
The app SHALL provide an overview and detail view for every current special piece. The overview SHALL show each piece's original 2D illustration by itself, without a board or move markers, and pair its name with a short engaging description rather than detailed movement text or coordinate lists. Catalogue overview and detail presentation SHALL omit catalogue-version references. Each detail view SHALL retain an accurate, direct movement explanation and an interactive visual guide generated from legal engine moves, distinguish quiet destinations from captures, and provide a text legend. Orthodox pawn, rook and knight silhouettes SHALL be readily identifiable as classic chess pieces; the bishop, king and queen shall retain their established forms. Special-piece artwork SHALL use consistent proportions, base shape, contour weight, lighting and color treatment while keeping each special identity distinct. V1 entries SHALL remain accessible through compatible game setup and saved links, and Acrobat SHALL remain available in the current catalogue.

#### Scenario: Browse the overview
- **GIVEN** the visitor opens the special-piece catalogue
- **WHEN** all current special pieces are shown
- **THEN** each card pairs the piece name and a concise engaging description with a large standalone piece illustration, without a miniature board, move markers, destination coordinates or catalogue-version label

#### Scenario: Read exact movement on a detail page
- **GIVEN** the visitor opens a special-piece detail view
- **WHEN** its movement information is displayed
- **THEN** concise text matches the engine's implemented rule and its 10×10 guide highlights destinations and capture targets returned by the legal engine for that piece
- **AND** the catalogue page contains no user-facing catalogue-version reference

#### Scenario: Preserve versioned game compatibility
- **GIVEN** a saved game or seed link refers to a supported catalogue version
- **WHEN** the visitor browses the refreshed catalogue or opens that game
- **THEN** the existing catalogue version remains available to game setup and compatibility behavior is unchanged
