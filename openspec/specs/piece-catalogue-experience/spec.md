# piece-catalogue-experience Specification

## Purpose
Defines original special-piece visuals and accessible static catalogue information.
## Requirements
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

