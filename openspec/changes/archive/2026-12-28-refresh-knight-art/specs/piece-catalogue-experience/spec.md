## MODIFIED Requirements

### Requirement: Complete special-piece catalogue
The app SHALL provide an overview and detail view for every current special piece. The overview SHALL show each piece's original 2D illustration by itself, without a board or move markers, and pair its name with a short engaging description rather than detailed movement text or coordinate lists. Catalogue overview and detail presentation SHALL omit catalogue-version references. Each detail view SHALL retain an accurate, direct movement explanation and an interactive visual guide generated from legal engine moves, distinguish quiet destinations from captures, and provide a text legend. Orthodox pawn, rook and knight silhouettes SHALL be readily identifiable as classic chess pieces. The knight SHALL read as an upright horse head and neck in side profile with natural equine proportions: a distinct forehead, short projecting muzzle, clear jaw and cheek, two separated ears, a shaped mane, and one visible eye. The neck SHALL widen into the shared base, and the profile SHALL remain legible at board size without appearing to lean or lunge. The illustration SHALL use the existing flat fill-and-outline style, not photorealistic rendering. The rook SHALL have a vertically centered body and visibly symmetrical crenellations. The bishop, king and queen shall retain their established forms. Special-piece artwork SHALL use consistent proportions, base shape, contour weight, lighting and color treatment while keeping each special identity distinct. V1 entries SHALL remain accessible through compatible game setup and saved links, and Acrobat SHALL remain available in the current catalogue.

#### Scenario: Recognize the natural knight profile
- **GIVEN** the knight is displayed at board size in either color
- **WHEN** a player sees its illustration
- **THEN** it reads as an upright horse head and neck with natural equine proportions, a distinct forehead, short muzzle, jaw and cheek, two ears, shaped mane and one visible eye
- **AND** the neck flows into the shared base without a strong diagonal lean
- **AND** the artwork retains the existing flat vector treatment

#### Scenario: Recognize a symmetrical rook
- **GIVEN** the rook is displayed at board size in either color
- **WHEN** a player sees its illustration
- **THEN** its tower body is centered and its left and right crenellations visibly mirror each other

#### Scenario: Preserve the shared illustration style
- **GIVEN** the refreshed knight is rendered in either color or application surface
- **WHEN** it appears beside other orthodox or special pieces
- **THEN** it retains the common base, contour weight and color treatment used by the existing illustration system
