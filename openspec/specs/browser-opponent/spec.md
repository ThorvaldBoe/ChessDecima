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
The app SHALL offer at least Beginner, Casual and Challenging local opponent presets. Each preset SHALL use a documented finite search depth and node budget, return only a move from the current engine legal move set, and use deterministic tie-breaking for a given state and preset.

#### Scenario: Choose a preset
- **GIVEN** a player selects an opponent preset before starting a game
- **WHEN** the opponent is asked to move
- **THEN** the worker uses that preset and the UI identifies the active preset.
- **GIVEN** the same game state and preset are evaluated repeatedly
- **WHEN** the worker chooses a reply
- **THEN** it returns the same legal move.

#### Scenario: Search budget ends
- **GIVEN** the search reaches its depth or node ceiling before examining all candidates
- **WHEN** it returns a reply
- **THEN** it returns the best fully evaluated legal candidate so far, or a legal root fallback, within the finite budget.

#### Scenario: Terminal game
- **GIVEN** the current position has no legal move
- **WHEN** the worker receives it
- **THEN** it returns no move and the UI leaves the terminal outcome authoritative.

