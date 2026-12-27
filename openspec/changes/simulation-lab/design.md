# Design: offline paired self-play

## Experiment input
Use a JSON config with a non-empty ordered list of unique uint32 seeds, two named participants with existing bot strengths, a positive `maxPlies`, and one or more named variants. Each variant can choose `catalogue-v1` or `catalogue-v2` and validated existing ruleset options. Omitted catalogue and ruleset options use the current defaults. Reject unknown fields or malformed values with actionable errors; do not coerce numbers or versions.

## Execution
The TypeScript simulation module stays outside React and browser workers. For each variant and seed, create the versioned deterministic setup and run two games. First participant A plays White in game one; participant A plays Black in game two. Both bots use `chooseBotMove`; every transition goes through `applyLegalMove`. Check outcomes before every move. Stop on a terminal engine outcome or the explicit ply cap. Treat an unexpectedly absent bot move in an ongoing position as an internal error.

The simulation runner is synchronous and sequential for reproducibility and implementation simplicity. The Node CLI starts Vite in middleware mode and uses `ssrLoadModule` to import the project's TypeScript modules. It reads the named config file and writes only the requested JSON or CSV report to stdout; no output file or network access is needed.

## Results
Preserve source order: variants in config order, seeds in config order, and A-white then A-black. Provide per-game seed, variant, color assignment, plies and terminal/capped result. Aggregate each participant's wins, draws, losses, points, average plies and results split by White/Black. Include the catalogue version and normalized ruleset options on each variant summary. CSV contains one row per participant and variant; JSON includes config identity and individual games. Capped games count separately and award no points.

## Limits and tradeoffs
The CLI makes controlled small experiments easy but a sequence of games is CPU-bound. Keep it sequential, document the cap, and avoid claims about statistical confidence or competitive rating. The existing bot evaluator and engine remain the only gameplay implementations.

## Compatibility
No browser code, saved-game format, game rules or existing bot presets change. Validate catalogue and ruleset options through the same functions used by regular game creation.
