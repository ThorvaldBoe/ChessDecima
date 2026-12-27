# piece-catalogue-experience Specification

## Purpose
Defines original special-piece visuals and accessible static catalogue information.
## Requirements
### Requirement: Complete special-piece catalogue
The app SHALL provide an overview and detail view for every entry in the current catalogue, including its name, distinct original visual identity and accurate movement description. V1 entries SHALL remain accessible, and Acrobat SHALL appear in v2. Details SHALL explain that browser games are playable and the engine filters legal moves.

#### Scenario: Browse current catalogue
- **GIVEN** the user opens the catalogue overview
- **WHEN** the page renders
- **THEN** all eight v2 entries have a visible name, distinct original mark and link to a detail view.

#### Scenario: Read Acrobat movement
- **GIVEN** the user opens Acrobat's detail view
- **WHEN** its information is displayed
- **THEN** the description says it leaps exactly three squares along any orthogonal or diagonal ray and may capture only at the destination, and identifies legal engine filtering and playable browser games.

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

