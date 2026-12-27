# Design: save and share games

## Versioned session codec
Add a pure persistence codec with envelope `{ schemaVersion, setup, ruleset, moves, humanColor, botStrength }`. Serialize only the canonical setup, ruleset and move list instead of trusting a serialized `GameState` history. Validate primitive shapes and supported version, validate setup with the existing versioned setup parser, create the game with validated rules, and replay every move using `applyLegalMove`. Cap the replay count to avoid unbounded input work. Any invalid field or illegal continuation returns a clear codec error; no partial state is returned.

## Browser storage lifecycle
Use one documented local-storage key. On initial browser mount, read and decode the snapshot inside guarded storage/parse handling. When a game starts or changes, encode and replace the previous snapshot. If storage access or quota fails, preserve live gameplay and announce that the current game could not be saved. A seed URL takes precedence over an existing local snapshot so opening a shared setup starts from the shared seed; local recovery applies when no seed is present.

The codec contains no DOM or storage calls and can be unit-tested in Node. `GameScreen` owns browser storage effects. Restore state includes the selected side and opponent preset; a restored started game resumes with normal legal input. The local engine still adjudicates outcomes after replay.

## Seed share URL
Parse the hash route as `#/play?seed=<uint32>`. Hash routing remains compatible with the existing GitHub Pages path and catalogue. Build the copy URL from the current `location.href`, replacing only the hash, so origin, project subpath and any base path stay correct. Copy via Clipboard API when available; always show a selectable read-only link as fallback. Parsing invalid, missing or out-of-range seeds falls back to the ordinary default setup with an accessible status.

## Safety and compatibility
No arbitrary functions or code are stored. JSON input is version-checked and every move is revalidated against the current rules. A future incompatible schema is reported and not silently rewritten. Storage contains only chess state and chosen game settings. No remote service or new dependency is needed.

## Risks
Browser storage quotas vary and long games increase snapshot size. A single save is simpler but replaces a previous game when a new one starts. Setup links reproduce starting army, not play sequence. Ruleset and catalogue changes require an explicit version migration or a clear incompatible-save message.
