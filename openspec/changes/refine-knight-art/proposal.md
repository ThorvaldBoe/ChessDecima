## Why

The current knight illustration has an awkward angular profile and two facial marks that make the horse silhouette hard to read, especially on the board. The orthodox pieces need to remain recognizable at small sizes, with the knight receiving the clearest improvement.

## What Changes

- Redraw the original inline SVG knight as a cleaner horse head and neck in profile.
- Use a clear muzzle, ears, mane and one visible eye; remove the ambiguous extra facial dot.
- Connect SVG color variants to their existing light and dark palettes so each side renders with the intended contrast.
- Keep the shared base, outline weight, palettes and rendering across board, preview and catalogue.

## Assumptions

- Preserve the current 2D line-art style and existing piece scale; make the silhouette more recognizable without introducing realistic shading or external assets.
- The knight faces right as in the current art.

## Impact

- Affected capability: `piece-catalogue-experience` artwork.
- No changes to piece movement, notation or game state.
