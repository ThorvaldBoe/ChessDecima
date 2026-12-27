## MODIFIED Requirements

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
