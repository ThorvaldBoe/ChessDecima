## MODIFIED Requirements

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
