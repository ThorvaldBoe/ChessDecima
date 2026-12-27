# Tasks

- [x] Add game-flow helpers for deterministic legal reply selection, move formatting and undo-cycle behavior; UI selection and legal destinations derive from the engine.
- [x] Add a typed module-worker message protocol and deterministic baseline legal-move opponent; revisions reject obsolete replies and lifecycle cleanup terminates the worker.
- [x] Add a responsive, keyboard/touch-accessible 10×10 board with legal move guides, focus and special-piece marks.
- [x] Add human-color setup, status/check/terminal display, promotion dialog and move history.
- [x] Add flow and rendered-board tests, including deterministic choice, undo cases, stale worker reply rejection and all 100 square controls.
- [x] Update README, rules and architecture; roadmap sequencing will be updated on archive so it reflects merged features.
- [x] Run strict OpenSpec validation, `npm test` (38 passed), typecheck and production build; confirm Vite emitted the module worker asset under the Pages base path.
