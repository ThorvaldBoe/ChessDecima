## MODIFIED Requirements

### Requirement: Static Pages application deployment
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
