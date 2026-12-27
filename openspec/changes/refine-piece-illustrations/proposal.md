## Why

The current custom SVGs share a palette and base, but the rook, knight and pawn do not read clearly as familiar chess pieces at board size. Special-piece symbols also vary in visual weight and feel less like members of the same set. More recognizable silhouettes will make positions easier to scan.

## What Changes

- Redraw the rook as a clear crenellated castle tower, the knight as a recognizable horse head and neck, and the pawn as a classic headed, collared and tapered pawn.
- Keep the bishop, king and queen silhouettes close to their current forms.
- Refine the eight special-piece illustrations around a consistent chess-piece body, proportions, outline weight, base and color treatment while keeping each symbol distinct.
- Add regression checks for the key orthodox silhouettes, shared visual structure and special-piece distinction.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `piece-catalogue-experience`: strengthen classic-piece recognition and ensure special pieces share a coherent illustration style.

## Impact

The shared SVG illustration component, illustration tests and catalogue artwork requirement. No movement rules, setup/catalogue IDs, external assets, dependencies or page behavior change. The existing SVG/CSS rendering system remains the source for every piece instance.
