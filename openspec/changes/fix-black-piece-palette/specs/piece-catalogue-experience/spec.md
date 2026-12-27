## ADDED Requirements

### Requirement: Render contrasting piece colors
Every piece illustration SHALL render a palette that matches its piece color on the board, setup preview, move guide and catalogue. White pieces SHALL have a pale fill with dark outlines and details. Black pieces SHALL have a dark fill with pale outlines and details. The palette SHALL be set on the illustration itself so an ancestor class or stylesheet selector order cannot make black pieces use the white palette.

#### Scenario: Render both armies on a game board
- **GIVEN** a position contains white and black pieces
- **WHEN** the board renders those pieces
- **THEN** white pieces use the pale palette and black pieces use the dark palette with light outlines and details.

#### Scenario: Render artwork outside the game board
- **GIVEN** a piece illustration appears in a setup preview, guide or catalogue
- **WHEN** it is rendered for either color
- **THEN** it uses the palette for that color regardless of its surrounding element classes.
