# piece-catalogue-experience Specification

## MODIFIED Requirements
### Requirement: Complete special-piece catalogue
The app SHALL provide an overview and a detail view for every current special catalogue entry, including its name, distinct visual identity and movement description; each detail view SHALL accurately say the pure engine supports legal move filtering while browser gameplay remains unimplemented.

#### Scenario: Browse all pieces
- **GIVEN** the user opens the catalogue overview
- **WHEN** the page renders
- **THEN** all seven stable catalogue entries have a visible name, distinct original mark and link to a detail view.

#### Scenario: Read an individual rule
- **GIVEN** the user opens a detail view for a catalogue entry
- **WHEN** its information is displayed
- **THEN** the movement description matches catalogue v1, identifies legal move filtering in the engine, and says the browser is not yet playable.
