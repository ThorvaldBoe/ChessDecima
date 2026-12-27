# Proposal: add an offline self-play simulation lab

## Why
Chess Decima has a pure legal engine and deterministic local bot presets, but no repeatable way to evaluate their outcomes across seeds, color assignments or candidate rule configurations. A local Node command can provide useful evidence without adding a backend or changing the browser game.

## What changes
- Add a Node 24 command that loads an explicit JSON experiment, runs local bot matches through the existing legal engine and emits JSON or CSV results.
- Run each seed twice per configured variant, assigning participants A and B opposite colors in the second game.
- Allow each variant to select a supported catalogue version and configurable `decima-v0` ruleset options, so catalogue and rules experiments use the same paired seeds and bot presets.
- Report terminal results and capped games, wins/draws/losses and points for each participant, split by color, plus mean plies.
- Add an example experiment and tests for deterministic output, pairing, result accounting, caps and invalid configuration.

## Assumptions
- Experiments are local and explicit: a checked-in example JSON file documents the shape, while users can create their own configs.
- Each variant is a distinct rules/setup condition; within it, the same two configured bot presets play both color assignments.
- A capped game is reported as capped rather than counted as a draw.
- Results are descriptive measurements of these bot policies and configured game conditions, not Elo ratings or evidence that one catalogue is balanced.
- A small JavaScript CLI uses Vite's existing server-side module loader to run the pure TypeScript simulation module under Node; no new runtime dependency or browser UI is needed.

## Non-goals
Live gameplay changes, bot-strength calibration, statistical significance claims, automated tuning, human-vs-human simulation, parallel execution, persistent databases, web services and UI.

## Validation
Run tiny fixed-seed experiments in paired colors, verify legal transitions and deterministic reports, exercise a move cap and invalid configs, then run the complete test suite, typecheck, build and strict OpenSpec validation.
