# Tasks

- [x] Add selectable computer and pass-and-play modes to setup; keep computer as default.
- [x] Enable legal moves for either color in pass-and-play and suppress bot worker activity.
- [x] Present mode-appropriate setup controls and turn guidance; preserve mode on restart.
- [x] Persist mode in local saves and default legacy saves to computer mode.
- [x] Add focused tests for mode selection, alternating turns, worker behavior, and saved-session compatibility.
- [x] Run relevant tests, typecheck, production build, and strict OpenSpec validation.

Verification: `npm test` passed (78 tests), `npm run typecheck` passed, `npm run build` passed, `openspec validate add-local-pass-and-play --strict` passed, and `git diff --check` passed. Save tests cover pass-and-play round trips, legacy saves, and invalid modes. Setup markup tests cover both selectable options. Turn-policy tests cover pass-and-play input for either side and bot reply suppression.
