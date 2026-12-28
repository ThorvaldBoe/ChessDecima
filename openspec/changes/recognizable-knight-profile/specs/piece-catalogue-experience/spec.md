## MODIFIED Requirements

### Requirement: Complete special-piece catalogue
The app SHALL provide an overview and detail view for every current special piece. The overview SHALL show each piece's original 2D illustration by itself, without a board or move markers, and pair its name with a short engaging description rather than detailed movement text or coordinate lists. Catalogue overview and detail presentation SHALL omit catalogue-version references. Each detail view SHALL retain an accurate, direct movement explanation and an interactive visual guide generated from legal engine moves, distinguish quiet destinations from captures, and provide a text legend. Orthodox pawn, rook and knight silhouettes SHALL be readily identifiable as classic chess pieces. At board size, the knight SHALL clearly read as a horse in left-facing side profile, with a long tapered face and level muzzle, a distinct jaw, one dominant upright ear with a shorter far ear behind it, and a smooth mane swept down the back of the poll and neck. The face and neck SHALL remain separate in silhouette, and the neck SHALL widen into the shared base. The knight SHALL not resemble a dog or dragon through an upturned blunt muzzle or a spiky crest. The illustration SHALL retain the existing flat fill-and-outline style. The rook SHALL have a vertically centered body and visibly symmetrical crenellations. The bishop, king and queen shall retain their established forms. Special-piece artwork SHALL use consistent proportions, base shape, contour weight, lighting and color treatment while keeping each special identity distinct. V1 entries SHALL remain accessible through compatible game setup and saved links, and Acrobat SHALL remain available in the current catalogue.

#### Scenario: Recognize the horse-shaped knight
- **GIVEN** the knight is displayed at board size in either color
- **WHEN** a player sees its illustration
- **THEN** it reads clearly as a left-facing horse head and neck with a tapered face, level muzzle, defined jaw, one prominent ear, a shorter far ear and a swept mane
- **AND** the mane does not form a row of horn-like spikes
- **AND** the neck flows into the shared base in the existing flat vector style

#### Scenario: Preserve rook symmetry
- **GIVEN** the rook is displayed at board size in either color
- **WHEN** a player sees its illustration
- **THEN** its tower body is centered and its left and right crenellations visibly mirror each other

#### Scenario: Preserve the shared illustration style
- **GIVEN** the refreshed knight is rendered in either color or application surface
- **WHEN** it appears beside other orthodox or special pieces
- **THEN** it retains the common base, contour weight and color treatment used by the existing illustration system
