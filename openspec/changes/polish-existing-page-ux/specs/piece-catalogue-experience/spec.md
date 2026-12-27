## ADDED Requirements

### Requirement: Readable catalogue cards
Catalogue cards SHALL make each piece name and its movement diagram the primary visual anchors. Movement text SHALL remain accurate and concise, and guide copy SHALL identify the source square plus exact quiet and capture destinations.

#### Scenario: Scan the catalogue
- **GIVEN** the catalogue overview displays its compact cards
- **WHEN** a visitor scans a card
- **THEN** the piece name and move diagram are immediately prominent, while the movement description is concise and secondary.

#### Scenario: Interpret a compact movement diagram
- **GIVEN** a compact card displays legal quiet and capture markers
- **WHEN** a visitor reads the card's guide copy
- **THEN** the source and destination square coordinates are available with quiet moves distinguished from captures.
