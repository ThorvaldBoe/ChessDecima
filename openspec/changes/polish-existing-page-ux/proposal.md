## Why

The landing page and catalogue already explain the game, but useful controls and movement details are spread across long sections and compact layouts. On phones, players also see the board before setup controls. Small layout and copy changes can make the existing paths easier to scan without adding game features.

## What Changes

- Move seed controls beside the landing setup preview and tighten section spacing.
- Make move examples easier to interpret by showing exact quiet and capture destination squares.
- Give catalogue piece names and diagrams visual priority over compact movement descriptions.
- Put game setup before the board on narrow screens while keeping secondary history and sharing controls below the board.
- Clarify the current game turn and give the empty move history a useful prompt; remove repetitive technical preset copy.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `browser-foundation`: refine the landing flow and move-primer readability.
- `piece-catalogue-experience`: improve compact card hierarchy and move destinations.
- `browser-game`: clarify mobile setup order, current turn and empty history.

## Impact

Landing and catalogue React markup, game-screen layout and copy, responsive CSS, and focused UI regression tests. No movement rules, routes, seed behavior, game state or dependencies change.
