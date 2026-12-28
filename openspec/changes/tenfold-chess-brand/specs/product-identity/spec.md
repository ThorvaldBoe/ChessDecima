# Product identity Specification

## Purpose
Defines the current public name used for the browser game and project materials.

## ADDED Requirements
### Requirement: Consistent public product name
The application and current project materials SHALL identify the product as **Tenfold Chess**.

#### Scenario: Visitor opens the application
- **WHEN** a visitor views the browser game or its document metadata
- **THEN** the product is identified as Tenfold Chess
- **AND** the product is not presented as Chess Decima.

#### Scenario: Contributor reads current project documentation
- **WHEN** a contributor reads the README or current project documentation
- **THEN** the current product name is Tenfold Chess
- **AND** versioned compatibility identifiers may retain their existing names.

### Requirement: Update project hosting identity
The project SHALL use the `TenfoldChess` GitHub repository name and publish GitHub Pages at the matching project path.

#### Scenario: Tenfold Chess Pages URL opens
- **WHEN** a visitor opens the project GitHub Pages URL under `/TenfoldChess/`
- **THEN** the application loads its assets and renders the Tenfold Chess landing page.

#### Scenario: Repository has the new name
- **WHEN** a visitor views the project's GitHub repository
- **THEN** its repository name is `TenfoldChess`.

### Requirement: Preserve local game data contracts
The branding change SHALL preserve versioned ruleset IDs, setup/catalogue identifiers and the local saved-game storage key.

#### Scenario: Existing saved game is reopened
- **WHEN** a browser contains a game saved before the branding change
- **THEN** the application can continue to locate and validate it using the existing storage key and format.
