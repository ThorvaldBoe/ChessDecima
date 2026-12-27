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
The application SHALL build into static files with no required backend, accounts, external runtime APIs or secrets and SHALL load under a GitHub Pages-style repository path.

#### Scenario: Production preview under subpath
- **GIVEN** the application has been built for a repository subpath
- **WHEN** its static artifacts are served under /ChessDecima/
- **THEN** the application renders and the seed controls work without missing scripts, styles or required external API calls.

#### Scenario: Automated verification
- **WHEN** the documented typecheck, unit test and production build commands run on the locked dependency set
- **THEN** they succeed without needing a database or backend.

### Requirement: First-game visual primer
The landing page SHALL explain the basic turn flow with concise instructions and a visual example of a legal move, while keeping a prominent path into play.

#### Scenario: Learn the first turn
- **GIVEN** a visitor scrolls to the landing page guidance
- **WHEN** they read the primer
- **THEN** it explains selecting a piece, following legal move guides and checkmate, and shows an illustrative board move with an accessible explanation.

### Requirement: Compact landing flow and readable move examples
The landing page SHALL keep the setup seed controls adjacent to the setup preview and use section spacing that supports a concise scroll through its existing information. Landing and catalogue move guides SHALL identify their source square and provide readable coordinate notation for quiet and capture destinations generated from legal moves.

#### Scenario: Change setup beside the preview
- **GIVEN** a visitor views the setup preview
- **WHEN** they change or generate a seed
- **THEN** the seed controls appear directly beside or below that preview and the board and Play now link update together.

#### Scenario: Read exact guide destinations
- **GIVEN** a move guide shows quiet destinations and a capture marker
- **WHEN** a visitor reads its guide copy
- **THEN** the source and exact destination squares are stated, with quiet moves and captures identified separately and derived from the displayed legal moves.

#### Scenario: Scroll the landing page
- **GIVEN** a visitor moves from the hero through the existing primer, featured pieces and final action
- **WHEN** they scroll the page
- **THEN** section spacing is compact and the existing information remains separated and readable.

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

