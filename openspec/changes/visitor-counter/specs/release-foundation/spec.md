## MODIFIED Requirements

### Requirement: Static Pages holding page
The repository SHALL provide a responsive, first-party static application that loads at the `/TenfoldChess/` GitHub Pages project subpath. The app may make the owner-requested Page Views API requests for the site visitor counter; failure of those requests SHALL NOT prevent the chess application from loading or working.

#### Scenario: Project URL opens
- **WHEN** a visitor opens `https://thorvaldboe.github.io/TenfoldChess/`
- **THEN** the page renders the Tenfold Chess setup preview
- **AND** the layout is readable on mobile and desktop
- **AND** failure of the Page Views API does not block the page

#### Scenario: Repository subpath loads
- **WHEN** a visitor opens `/TenfoldChess/` on the Pages host
- **THEN** the application loads its JavaScript and styles from the repository subpath and renders the setup preview
