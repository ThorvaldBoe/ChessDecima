## MODIFIED Requirements

### Requirement: Complete special-piece catalogue
The app SHALL provide an overview and detail view for every current special piece, with accurate, direct movement explanations and distinct original 2D artwork that remains recognizable at catalogue and board sizes. The overview and each detail view SHALL include a visual move guide generated from legal engine moves, distinguish quiet destinations from captures, and provide a text legend. Orthodox and special pieces SHALL use one visually consistent illustration system. V1 entries SHALL remain accessible and Acrobat SHALL appear in v2.

#### Scenario: Compare the current catalogue
- **GIVEN** the user opens the catalogue overview
- **WHEN** all eight v2 entries render
- **THEN** each entry includes a compact 10×10 guide with a piece location, legal quiet destinations and a legal capture destination, plus a text key explaining the markers.

#### Scenario: Read a special-piece move guide
- **GIVEN** the user opens a special-piece detail view
- **WHEN** its movement information is displayed
- **THEN** concise text matches the engine's implemented rule and its 10×10 guide highlights destinations and capture targets returned by the legal engine for that piece.
- **WHEN** a guide is viewed outside an active game
- **THEN** its accessible description identifies the special piece and explains that occupancy and king safety can change legal moves in play.
