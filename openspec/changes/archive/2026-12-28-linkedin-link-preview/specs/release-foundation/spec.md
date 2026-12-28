## ADDED Requirements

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
