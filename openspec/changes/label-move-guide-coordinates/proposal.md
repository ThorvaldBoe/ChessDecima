## Why

Move-guide diagrams can show valid destinations at the board edges. The Lancer's long diagonal moves can reach corner squares, but the miniature board has no file or rank labels, so those markers can look detached or mistaken for off-board moves.

## What Changes

- Add file and rank labels around each special-piece move-guide board.
- Keep quiet dots and capture rings centered inside their destination squares, including edge and corner squares.
- Add regressions for coordinate labels and edge destinations.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `piece-catalogue-experience`: make the guide board's coordinates and edge destinations visually clear.

## Impact

Only the shared move-example markup, styling and tests change. Engine legal moves and catalogue explanations remain unchanged.
