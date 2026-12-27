## MODIFIED Requirements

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
