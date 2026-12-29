# release-foundation Specification

## Purpose
Defines the project's open-source license and the static GitHub Pages deployment foundation used to publish the browser app.
## Requirements
### Requirement: Explicit MIT license
The repository SHALL include the standard MIT License with a copyright notice naming the project owner and year.

#### Scenario: License is present
- **WHEN** a visitor inspects the repository root
- **THEN** `LICENSE` contains the complete MIT terms and the project's copyright notice.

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

### Requirement: Main-branch Pages deployment
The repository SHALL deploy the production Vite application as static files to GitHub Pages through the existing least-privilege Actions workflow on pushes to `main` and manual dispatch.

#### Scenario: Main branch deployment
- **WHEN** the Pages workflow runs for a push to `main`
- **THEN** it builds the locked application dependencies and uploads the production `dist/` artifact
- **AND** it deploys the application to the configured GitHub Pages project URL.

#### Scenario: Repository subpath loads
- **WHEN** a visitor opens `/ChessDecima/` on the Pages host
- **THEN** the application loads its JavaScript and styles from the repository subpath and renders the setup preview.

#### Scenario: Pull request does not deploy
- **WHEN** a pull request branch is pushed
- **THEN** the workflow does not publish that branch to the live Pages site.

### Requirement: LinkedIn share preview metadata
The static Pages entry point SHALL include Open Graph type, title, description, canonical URL and image tags in its initial HTML response so link crawlers can read them without executing JavaScript. The image SHALL be publicly fetchable at the GitHub Pages project subpath as a PNG with dimensions of at least 1200×627 pixels and file size no greater than 5 MB.

#### Scenario: LinkedIn crawler reads the project page
- **WHEN** a crawler requests `https://thorvaldboe.github.io/TenfoldChess/`
- **THEN** the initial HTML response contains Open Graph type, title, description, canonical URL and image metadata
- **AND** the image URL is absolute HTTPS and points to the project's Pages-hosted PNG

#### Scenario: Preview image meets LinkedIn requirements
- **GIVEN** a crawler fetches the Open Graph image URL without authentication
- **WHEN** the image is returned from the Pages project path
- **THEN** it is a PNG at least 1200 pixels wide and 627 pixels high
- **AND** its file size is no greater than 5 MB

### Requirement: Site favicon
The static application SHALL declare a first-party favicon in its initial HTML response. The favicon SHALL use the Tenfold Chess visual identity and SHALL resolve correctly under the GitHub Pages repository subpath.

#### Scenario: Render a browser tab icon
- **GIVEN** a visitor opens the Tenfold Chess site
- **WHEN** a browser reads the site's initial HTML
- **THEN** it finds a favicon link to the project's original knight icon
- **AND** the icon URL resolves under `/TenfoldChess/`

