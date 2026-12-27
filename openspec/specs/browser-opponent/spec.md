# browser-opponent Specification

## Purpose
Defines worker-backed opponent strength presets, bounded search and safe asynchronous move replies.
## Requirements
### Requirement: Worker-based legal opponent
The app SHALL request a deterministic baseline opponent move from a module worker, and the worker SHALL choose only from legal engine moves without blocking the UI thread.

#### Scenario: Computer move
- **GIVEN** a live non-terminal game with the computer to move
- **WHEN** the worker receives the current game state and request metadata
- **THEN** it returns a legal move or a terminal/no-move result and the UI stays responsive.

#### Scenario: No human move during response
- **GIVEN** a worker request is pending
- **WHEN** the user attempts another board move
- **THEN** the input is unavailable until a current worker response or terminal result is handled.

### Requirement: Ignore obsolete worker replies
Each worker request SHALL carry a request ID and game revision; the app SHALL terminate obsolete work where possible and SHALL ignore responses for a replaced game, undone revision or disposed view.

#### Scenario: Replace game or undo while work is pending
- **GIVEN** an opponent request exists for an earlier game revision
- **WHEN** the game is restarted, undone or the view is unmounted
- **THEN** the old worker is terminated or its reply is ignored and cannot mutate the current game.

#### Scenario: Revalidate the returned move
- **GIVEN** the worker returns a move
- **WHEN** the response is current
- **THEN** the main thread applies it through the legal engine and rejects it if it is no longer legal.

### Requirement: Adjustable deterministic search presets
The app SHALL offer Beginner, Casual, Challenging and Expert local opponent presets with concise visible labels. Each preset SHALL use a documented finite search depth and node budget, return only a move from the current legal move set, and use deterministic tie-breaking for a given state and preset.

#### Scenario: Choose a difficulty
- **GIVEN** the player is setting up a game
- **WHEN** the difficulty selector is displayed
- **THEN** it is labelled Difficulty and offers exactly Beginner, Casual, Challenging and Expert without technical search descriptions.

#### Scenario: Expert search
- **GIVEN** Expert is selected for a live game
- **WHEN** the local opponent is asked to move
- **THEN** it uses depth 3 and no more than 1,200 search nodes, returns a legal move and remains deterministic for the same game state.

#### Scenario: Search budget ends
- **GIVEN** the search reaches its depth or node ceiling before examining all candidates
- **WHEN** it returns a reply
- **THEN** it returns the best evaluated legal candidate so far or a legal root fallback within the finite budget.

