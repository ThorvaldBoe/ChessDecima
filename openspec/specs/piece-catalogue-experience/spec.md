# piece-catalogue-experience Specification

## Purpose
Defines original special-piece visuals and accessible static catalogue information.
## Requirements
### Requirement: Complete special-piece catalogue
The app SHALL provide an overview and a detail view for every current special catalogue entry, including its name, distinct visual identity and movement description; each detail view SHALL accurately say the pure engine supports legal move filtering while browser gameplay remains unimplemented.

#### Scenario: Browse all pieces
- **GIVEN** the user opens the catalogue overview
- **WHEN** the page renders
- **THEN** all seven stable catalogue entries have a visible name, distinct original mark and link to a detail view.

#### Scenario: Read an individual rule
- **GIVEN** the user opens a detail view for a catalogue entry
- **WHEN** its information is displayed
- **THEN** the movement description matches catalogue v1, identifies legal move filtering in the engine, and says the browser is not yet playable.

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
