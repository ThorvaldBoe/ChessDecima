## ADDED Requirements

### Requirement: Show the visitor count
The landing page SHALL show the aggregate visitor count for the deployed `/TenfoldChess/` entry path, retrieved from Page Views API. The application SHALL make one tracking request per app load and SHALL NOT count client-side hash-route changes as separate visits. If tracking or count retrieval fails, the landing page SHALL show an unavailable state while remaining usable.

#### Scenario: Load the landing page
- **WHEN** the app loads at the Tenfold Chess Pages path
- **THEN** it sends one tracking request for `thorvaldboe.github.io` and `/TenfoldChess/`
- **AND** it retrieves and displays the aggregate view count for that site and path

#### Scenario: Navigate within the single-page app
- **GIVEN** the app has loaded
- **WHEN** the visitor changes between the landing, play and piece routes using hash navigation
- **THEN** the app does not send another tracking request for that load

#### Scenario: Visitor count service is unavailable
- **GIVEN** the tracking or count request fails or returns an invalid response
- **WHEN** the landing page renders its footer
- **THEN** it shows that the visitor count is unavailable
- **AND** the landing page and game remain usable
