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
The repository SHALL provide a responsive, first-party static application that loads at the `/TenfoldChess/` GitHub Pages project subpath without required runtime network dependencies.

#### Scenario: Project URL opens
- **WHEN** a visitor opens `https://thorvaldboe.github.io/TenfoldChess/`
- **THEN** the page renders the Tenfold Chess setup preview
- **AND** the layout is readable on mobile and desktop without required external requests.

#### Scenario: Repository subpath loads
- **WHEN** a visitor opens `/TenfoldChess/` on the Pages host
- **THEN** the application loads its JavaScript and styles from the repository subpath and renders the setup preview.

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

