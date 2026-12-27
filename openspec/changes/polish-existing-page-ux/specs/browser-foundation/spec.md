## ADDED Requirements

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
