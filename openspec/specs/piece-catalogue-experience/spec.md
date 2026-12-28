# piece-catalogue-experience Specification

## Purpose
Defines original special-piece visuals and accessible static catalogue information.
## Requirements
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
The catalogue SHALL use static-compatible navigation that works at the root and the `/TenfoldChess/` GitHub Pages repository subpath without a server rewrite or external runtime service.

#### Scenario: Load detail under Pages path
- **GIVEN** the built app is served under `/TenfoldChess/`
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

### Requirement: Focused piece detail content
Piece detail pages SHALL focus on the featured piece's identity, movement, tactical use and interactive guide. They SHALL omit generic implementation or product-capability statements that do not help visitors understand or use the piece.

#### Scenario: Read a piece detail
- **GIVEN** a visitor opens a special-piece detail page
- **WHEN** they finish the interactive move guide
- **THEN** the page proceeds to its return navigation without a generic engine or product-capability note
- **AND** the movement explanation, tactical tip and interactive legal guide remain available

### Requirement: Render contrasting piece colors
Every piece illustration SHALL render a palette that matches its piece color on the board, setup preview, move guide and catalogue. White pieces SHALL have a pale fill with dark outlines and details. Black pieces SHALL have a dark fill with pale outlines and details. The palette SHALL be set on the illustration itself so an ancestor class or stylesheet selector order cannot make black pieces use the white palette.

#### Scenario: Render both armies on a game board
- **GIVEN** a position contains white and black pieces
- **WHEN** the board renders those pieces
- **THEN** white pieces use the pale palette and black pieces use the dark palette with light outlines and details.

#### Scenario: Render artwork outside the game board
- **GIVEN** a piece illustration appears in a setup preview, guide or catalogue
- **WHEN** it is rendered for either color
- **THEN** it uses the palette for that color regardless of its surrounding element classes.

