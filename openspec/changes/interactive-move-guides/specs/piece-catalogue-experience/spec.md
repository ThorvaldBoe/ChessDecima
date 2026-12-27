## ADDED Requirements

### Requirement: Interactive special-piece move guides
The full-size guide on a special-piece detail page SHALL let visitors try the featured piece using legal moves from the game engine. After each move, the guide SHALL show the resulting position and legal destinations for the featured piece. The visitor SHALL be able to reset the example to its documented starting position. The guide SHALL provide one concise tactical tip for every special piece.

#### Scenario: Try a quiet move
- **GIVEN** a visitor opens a special-piece detail page
- **WHEN** they activate one of the currently highlighted quiet destinations
- **THEN** the featured piece moves there and the guide updates to the legal destinations from its new square

#### Scenario: Capture the example target
- **GIVEN** the example target is on a legal capture destination
- **WHEN** the visitor activates that capture destination
- **THEN** the target is removed and the guide shows the resulting legal destinations

#### Scenario: Reject a non-legal square
- **GIVEN** the guide shows only current legal destinations as active controls
- **WHEN** a visitor navigates among other board squares
- **THEN** those squares cannot apply a move

#### Scenario: Reset an explored guide
- **GIVEN** a visitor has moved the featured piece one or more times
- **WHEN** they activate reset
- **THEN** the initial f5 position and its legal destinations are restored

#### Scenario: Read tactical guidance
- **GIVEN** a visitor opens any special-piece detail page
- **WHEN** they read its tactical tip
- **THEN** the tip describes a practical use consistent with that piece's implemented movement rule

#### Scenario: Browse compact cards
- **GIVEN** a visitor sees the compact guide inside a catalogue card
- **WHEN** they activate the card
- **THEN** it navigates to the piece detail page, where the guide is interactive
