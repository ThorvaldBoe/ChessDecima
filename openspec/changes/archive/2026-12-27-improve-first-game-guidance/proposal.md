## Why

The site already explains Chess Decima, but first-time visitors must infer how an actual turn works. Special-piece descriptions are overly formal and call implemented behavior “intended,” while detail pages lack a visual example. The game setup also gives no plain-language guide to bot strength, its action button is ambiguous after a game starts, and the 10×10 board can be small on phones.

## What Changes

- Add a short, visual rules primer to the landing page that explains choosing a piece, following legal move guides, and winning by checkmate.
- Add plain-language descriptions for all eight special pieces and engine-generated move examples on detail pages.
- Give each of the four bot difficulty choices a concise explanation; label the setup action according to whether a game is running.
- Add an opt-in larger, horizontally scrollable board mode for narrow screens with an accessible toggle and guidance.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `browser-foundation`: add an actionable visual first-game primer to the landing page.
- `browser-game`: clarify bot difficulty, setup action state and touch board sizing.
- `piece-catalogue-experience`: make explanations direct and add legal move examples to detail pages.

## Impact

Landing page and special-piece catalogue components, the game setup and board controls, CSS, focused UI tests, and these OpenSpec requirements. No engine rules, save formats, network behavior or dependencies change. Move diagrams query the existing legal engine for an isolated example position.
