# Tasks

- [ ] Add named, typed opponent presets and a deterministic bounded search module using engine legal move APIs.
- [ ] Add material/positional evaluation, move ordering, alpha-beta budget fallback and fixture tests for tactical choices.
- [ ] Extend the module-worker protocol with preset and search metadata while retaining request/revision checks and legal main-thread revalidation.
- [ ] Add preset selection and active-preset status to the game UI.
- [ ] Test deterministic preset behavior, budget bounds, no-move/terminal states, Black opening response and worker failures/staleness.
- [ ] Update README, architecture, rules and roadmap; state that values and preset strength are provisional and no Elo is claimed.
- [ ] Run strict OpenSpec validation, `npm test`, typecheck, production build and inspect the emitted worker and complete diff.
