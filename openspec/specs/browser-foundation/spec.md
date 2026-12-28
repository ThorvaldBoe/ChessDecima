# browser-foundation Specification

## Purpose
Defines the static browser shell and accessible read-only setup preview, including seed controls and GitHub Pages subpath behavior.
## Requirements
### Requirement: Browser-only static preview
The app SHALL provide a scrollable product landing page with a prominent Play now action, a reproducible 10 by 10 setup preview, visible coordinates and the current shared special pair. The preview SHALL keep every board square square at supported viewport sizes and the page SHALL remain keyboard- and touch-usable.

#### Scenario: Start from the landing page
- **GIVEN** the home route is open
- **WHEN** the user activates either prominent Play now action
- **THEN** the play route opens with the same seed and catalogue version shown by the preview.

#### Scenario: Read the page while scrolling
- **GIVEN** the user scrolls below the hero
- **WHEN** the page presents game information
- **THEN** it explains the 10 by 10 board, shared special pieces and checkmate goal, links to piece details, and includes another clear play action.

#### Scenario: Board shape at wide and narrow viewports
- **GIVEN** the setup preview is rendered on desktop or mobile
- **WHEN** the board is displayed
- **THEN** all 100 squares have equal width and height, coordinates remain legible, and the board causes no horizontal page overflow.

#### Scenario: Seed setup remains usable
- **GIVEN** the user enters a valid seed or generates a new one
- **WHEN** the preview updates
- **THEN** its armies and linked play URL use the new reproducible setup; invalid input displays an error without changing the current preview.

#### Scenario: Headline spacing on narrow viewports
- **GIVEN** the landing hero is displayed below the desktop line-break breakpoint
- **WHEN** CSS hides the line break between the two headline phrases
- **THEN** a normal visible word space separates `chess.` and `A`.

### Requirement: Static subpath deployment compatibility
The application SHALL build into static files with no required backend, accounts, external runtime APIs or secrets and SHALL load under the `/TenfoldChess/` GitHub Pages repository path.

#### Scenario: Production preview under subpath
- **GIVEN** the application has been built for the TenfoldChess repository subpath
- **WHEN** its static artifacts are served under `/TenfoldChess/`
- **THEN** the application renders and the seed controls work without missing scripts, styles or required external API calls.

### Requirement: First-game visual primer
The landing page SHALL explain the basic turn flow with concise instructions and a visual example of a legal move, while keeping a prominent path into play.

#### Scenario: Learn the first turn
- **GIVEN** a visitor scrolls to the landing page guidance
- **WHEN** they read the primer
- **THEN** it explains selecting a piece, following legal move guides and checkmate, and shows an illustrative board move with an accessible explanation.

### Requirement: Compact landing flow and readable move examples
The landing page SHALL keep its headline and primary play action visually connected to the setup preview. The gap between copy and preview SHALL be compact on wide layouts, and the stacked mobile layout SHALL avoid excessive vertical spacing. Existing seed controls SHALL remain adjacent to the setup preview, and move-guide copy SHALL retain its source and exact legal destination coordinates.

#### Scenario: Read the desktop landing hero
- **GIVEN** a visitor opens the landing page at a wide viewport
- **WHEN** they scan the hero
- **THEN** the headline, Play now action, board and seed controls read as one connected section

#### Scenario: Read the mobile landing hero
- **GIVEN** a visitor opens the landing page at a narrow viewport
- **WHEN** the hero stacks vertically
- **THEN** copy and setup preview remain close enough to read as one section without crowding

### Requirement: Show setup only after a seed edit
The landing-page seed form SHALL disable Show while the input matches the currently displayed seed. Any manual edit SHALL enable Show so validation remains available for malformed values. A successful submission SHALL update the setup and normalize the input to the displayed seed, disabling Show again.

#### Scenario: Start with the displayed seed
- **GIVEN** the seed input matches the currently displayed setup
- **WHEN** the landing page is ready
- **THEN** Show is disabled

#### Scenario: Edit the seed
- **GIVEN** Show is disabled because the input matches the displayed seed
- **WHEN** the visitor edits the input
- **THEN** Show becomes enabled

#### Scenario: Apply a different valid seed
- **GIVEN** the visitor changes the input to a valid seed
- **WHEN** they activate Show
- **THEN** the setup preview updates and the normalized input matches the displayed seed, disabling Show again

#### Scenario: Submit invalid input
- **GIVEN** a visitor enters a value outside the accepted decimal uint32 range
- **WHEN** they activate Show
- **THEN** the existing validation error appears and the shown setup remains unchanged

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

