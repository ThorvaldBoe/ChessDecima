## MODIFIED Requirements

### Requirement: Complete versioned special-piece catalogue
The app SHALL provide an overview and detail view for every entry in the current catalogue, including its name, distinct original visual identity and accurate movement description. V1 entries SHALL remain accessible, and Acrobat SHALL appear in v2. Details SHALL explain that browser games are playable and the engine filters legal moves.

#### Scenario: Browse current catalogue
- **GIVEN** the user opens the catalogue overview
- **WHEN** the page renders
- **THEN** all eight v2 entries have a visible name, distinct original mark and link to a detail view.

#### Scenario: Read Acrobat movement
- **GIVEN** the user opens Acrobat's detail view
- **WHEN** its information is displayed
- **THEN** the description says it leaps exactly three squares along any orthogonal or diagonal ray and may capture only at the destination, and identifies legal engine filtering and playable browser games.
