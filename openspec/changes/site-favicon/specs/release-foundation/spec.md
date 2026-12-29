## ADDED Requirements

### Requirement: Site favicon
The static application SHALL declare a first-party favicon in its initial HTML response. The favicon SHALL use the Tenfold Chess visual identity and SHALL resolve correctly under the GitHub Pages repository subpath.

#### Scenario: Render a browser tab icon
- **GIVEN** a visitor opens the Tenfold Chess site
- **WHEN** a browser reads the site's initial HTML
- **THEN** it finds a favicon link to the project's original knight icon
- **AND** the icon URL resolves under `/TenfoldChess/`
