## MODIFIED Requirements

### Requirement: Complete special-piece catalogue
The app SHALL provide an overview and detail view for every current special piece, with accurate, direct movement explanations and original 2D artwork that remains recognizable at catalogue and board sizes. Orthodox pawn, rook and knight silhouettes SHALL be readily identifiable as classic chess pieces; the bishop, king and queen shall retain their established forms. Special-piece artwork SHALL use consistent proportions, base shape, contour weight, lighting and color treatment while keeping each special identity distinct. The overview and each detail view SHALL include a visual move guide generated from legal engine moves, distinguish quiet destinations from captures, and provide a text legend. V1 entries SHALL remain accessible and Acrobat SHALL appear in v2.

#### Scenario: Recognize orthodox pieces
- **GIVEN** the pawn, rook and knight are displayed alongside the bishop, king and queen on a board
- **WHEN** a player sees them at board size in either color
- **THEN** the pawn has a classic headed and tapered form, the rook has clear castle battlements, and the knight reads as a horse head and neck; the other three retain their established silhouettes.

#### Scenario: Compare special pieces as one set
- **GIVEN** a catalogue card, setup preview or live board displays a special piece
- **WHEN** it is shown beside orthodox pieces or another special piece
- **THEN** it shares the same base, figure proportions, outline/detail weight and color treatment while its distinguishing symbol remains recognizable.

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
