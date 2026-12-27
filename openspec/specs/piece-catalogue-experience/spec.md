# piece-catalogue-experience Specification

## Purpose
Defines original special-piece visuals and accessible static catalogue information.
## Requirements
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

### Requirement: Accessible responsive navigation and artwork
Catalogue links and piece marks SHALL remain identifiable and operable with keyboard, touch and narrow viewports, and special-piece identity SHALL not depend on color alone.

#### Scenario: Touch and assistive technology
- **GIVEN** a user browsing at a narrow viewport with keyboard or touch
- **WHEN** they navigate from setup to the catalogue and a piece detail
- **THEN** each link has an accessible name, a usable target and a working static-compatible route.

#### Scenario: Active setup pair
- **GIVEN** the setup preview shows its selected special pair
- **WHEN** the user selects either piece card or token link
- **THEN** the matching piece detail view opens and the piece remains identifiable by text and artwork.

### Requirement: Static route compatibility
The catalogue SHALL use static-compatible navigation that works at the root and the GitHub Pages repository subpath without a server rewrite or external runtime service.

#### Scenario: Load detail under Pages path
- **GIVEN** the built app is served under `/ChessDecima/`
- **WHEN** a user opens or reloads a catalogue hash route
- **THEN** the app bundle loads and resolves the matching detail view.

### Requirement: Jester artwork is distinct from the Queen
The Jester SHALL use an original two-horn jester-cap silhouette with asymmetric points and bell details, visually distinct from the Queen's symmetric three-orb crown at board and catalogue sizes.

#### Scenario: Tell Jester and Queen apart
- **GIVEN** the Jester and Queen are rendered in the same color and size
- **WHEN** a player sees them in the board, catalogue or setup preview
- **THEN** the Jester has two asymmetric horn points with bells and the Queen retains a symmetric three-orb crown.

### Requirement: Readable catalogue cards
Catalogue cards SHALL give the piece name and move diagram clear priority. The rule summary SHALL be concise and secondary. Quiet and capture destination coordinates SHALL appear as separate compact, consistently labelled groups. Cards in the same grid row SHALL have equal heights, and content SHALL wrap without clipping at narrow viewports.

#### Scenario: Scan a catalogue row
- **GIVEN** the catalogue overview displays a row of pieces
- **WHEN** a visitor scans the cards
- **THEN** the name and diagram are the strongest anchors, destination groups are easy to distinguish, and card bottoms align

#### Scenario: Read destinations on a phone
- **GIVEN** a catalogue card is displayed in a narrow viewport
- **WHEN** destination coordinates wrap
- **THEN** quiet and capture labels remain attached to their own coordinates and no text is clipped

### Requirement: Coordinate-labelled move guides
Every special-piece move-guide board SHALL show readable file and rank coordinates around the 10×10 grid. Legal quiet and capture markers SHALL appear centered within their destination squares, including edge and corner squares, and the guide's accessible description SHALL identify its source square and marker meanings. Full-size coordinates SHALL remain legible at narrow viewport widths, while compact card coordinates SHALL remain visible without distorting the board.

#### Scenario: Identify a corner destination
- **GIVEN** a special piece has a legal move to a board corner
- **WHEN** the visitor reads its move guide
- **THEN** file and rank labels make the destination square clear and the marker is centered inside that square

#### Scenario: Read coordinates at compact and full size
- **GIVEN** a visitor sees a move guide on a detail page or catalogue card
- **WHEN** the guide is rendered at a narrow viewport
- **THEN** file and rank labels remain visible, readable and aligned to the board squares

### Requirement: Interactive special-piece move guides
The full-size guide on a special-piece detail page SHALL let visitors try the featured piece using legal moves from the game engine. After each move, the guide SHALL show the resulting position and legal destinations for the featured piece. The visitor SHALL be able to reset the example to its documented starting position. The guide SHALL provide one concise tactical tip for every special piece.

#### Scenario: Try a quiet move
- **GIVEN** a visitor opens a special-piece detail page
- **WHEN** they activate one of the currently highlighted quiet destinations
- **THEN** the featured piece moves there and the guide updates to the legal destinations from its new square

#### Scenario: Capture the example target
- **GIVEN** the example target is on a legal capture destination
- **WHEN** the visitor activates that capture destination
- **THEN** the target is removed and the guide shows the resulting legal destinations

#### Scenario: Reject a non-legal square
- **GIVEN** the guide shows only current legal destinations as active controls
- **WHEN** a visitor navigates among other board squares
- **THEN** those squares cannot apply a move

#### Scenario: Reset an explored guide
- **GIVEN** a visitor has moved the featured piece one or more times
- **WHEN** they activate reset
- **THEN** the initial f5 position and its legal destinations are restored

#### Scenario: Read tactical guidance
- **GIVEN** a visitor opens any special-piece detail page
- **WHEN** they read its tactical tip
- **THEN** the tip describes a practical use consistent with that piece's implemented movement rule

#### Scenario: Browse compact cards
- **GIVEN** a visitor sees the compact guide inside a catalogue card
- **WHEN** they activate the card
- **THEN** it navigates to the piece detail page, where the guide is interactive

