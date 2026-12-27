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
The repository SHALL provide a responsive, first-party static holding page that loads at the GitHub Pages project subpath without runtime network dependencies.

#### Scenario: Project URL opens
- **WHEN** a visitor opens `https://thorvaldboe.github.io/ChessDecima/`
- **THEN** the page identifies Chess Decima as an in-development 10×10 chess variant
- **AND** the layout is readable on mobile and desktop without required external requests.

### Requirement: Main-branch Pages deployment
The repository SHALL deploy its static root page to GitHub Pages through a least-privilege GitHub Actions workflow on pushes to `main` and manual dispatch.

#### Scenario: Main push deployment
- **WHEN** the workflow runs for a push to `main`
- **THEN** it uploads the static page artifact and deploys it to the `github-pages` environment
- **AND** the deployed project URL returns the page.

#### Scenario: No deployment from feature branch
- **WHEN** a pull request branch is pushed
- **THEN** the deployment workflow does not publish that branch to the live Pages site.

