## ADDED Requirements

### Requirement: Coordinate-labelled move guides
Every special-piece move-guide board SHALL show file and rank coordinates around the 10×10 grid. Legal quiet and capture markers SHALL appear centered within their destination squares, including edge and corner squares, and the guide's accessible description SHALL identify its source square and marker meanings.

#### Scenario: Identify a corner destination
- **GIVEN** a special piece has a legal move to a board corner
- **WHEN** the visitor reads its move guide
- **THEN** the file and rank labels make the destination square clear and the marker is centered inside that square.

#### Scenario: Read guide orientation and markers
- **GIVEN** a visitor uses a move guide with a screen reader
- **WHEN** the board is announced
- **THEN** its description identifies the piece's source square and explains that dots are quiet moves and rings are captures.
