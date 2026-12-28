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

### Requirement: Preserve existing compatibility identifiers during rebrand
The branding change SHALL preserve the existing repository path, versioned ruleset IDs, saved-game storage key and seed-link formats.

#### Scenario: Existing saved game is reopened
- **WHEN** a browser contains a game saved before the branding change
- **THEN** the application can continue to locate and validate it using the existing storage key and format.

#### Scenario: Existing seed link is opened
- **WHEN** a visitor opens a previously shared Chess Decima Pages seed link
- **THEN** the existing repository path and seed-link parameters remain supported.
