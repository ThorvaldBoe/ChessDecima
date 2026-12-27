## Why

The catalogue overview currently squeezes a 10×10 board, move markers, long rule text and destination lists into each card. The result is visually busy and makes the original piece illustrations hard to see. Its version callout also adds setup detail before visitors have met the pieces.

## What Changes

- Replace the miniature board in each overview card with a large standalone illustration of that special piece.
- Replace detailed movement text on overview cards with a short, engaging character description and remove coordinate destination lists and version callouts from the overview.
- Keep the interactive legal move guide and accurate movement explanation on each piece detail page.
- Keep catalogue-version compatibility and setup controls unchanged.

## Assumptions

- Existing original SVG piece artwork is the intended image asset; no external image or new art dependency is needed.
- Engaging overview copy can be editorial and evocative while movement accuracy remains available on detail pages.
- "Skip version references" applies to catalogue browsing and piece detail presentation. Technical catalogue selection remains available in game setup because existing games and links depend on it.

## Impact

- Affected capability: `piece-catalogue-experience`.
- No engine rules, catalogue membership, save format or seed-link behavior changes.
- Verification covers catalogue markup and copy, existing interactive guide behavior, typecheck and production build.
