# Tasks

- [x] Add named, typed opponent presets and a deterministic bounded search module using engine legal move APIs.
- [x] Add material/positional evaluation, move ordering, alpha-beta budget fallback and a tactical capture fixture.
- [x] Extend the module-worker protocol with preset and search metadata while retaining request/revision checks and legal main-thread revalidation.
- [x] Add preset selection and active-preset status to the game UI.
- [x] Test deterministic preset behavior, budget bounds, checkmate/no-move and obsolete reply handling; verify the UI exposes all presets.
- [x] Update README, architecture, rules and roadmap; state that values and preset strength are provisional and no Elo is claimed.
- [x] Run strict OpenSpec validation, `npm test` (42 passed), typecheck and production build; confirm Vite emitted the module worker asset.
