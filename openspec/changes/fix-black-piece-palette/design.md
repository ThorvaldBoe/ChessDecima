# Design: Explicit piece palettes

## Chosen approach
Assign the four artwork custom properties (`fill`, `edge`, `detail`, `eye`) directly to the root SVG from its `color` prop. Keep color classes for existing board and coordinate styling. White uses a warm pale fill, dark green outline and muted green detail. Black uses a deep green fill, pale outline, warm light detail and pale eye.

## Alternatives
- Rely on `.white-piece` and `.black-piece` selectors: this is the current approach, but the shipped board does not reliably show the black values.
- Set fill/stroke on every SVG child: this repeats values across the 14 piece silhouettes and makes palette changes harder to maintain.

## Boundaries
The component remains presentation-only. The engine color is still passed by board renderers, and no setup or move behavior changes. Static HTML tests assert that both colors emit their expected custom properties; a board render regression ensures black pieces pass their engine color through.

## Verification
Run focused component and board tests, then the full test suite, typecheck, build and strict OpenSpec validation. Inspect the rendered board at the published Pages URL after merge/deploy.
