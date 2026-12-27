## Why

The detail pages currently show one quiet-move diagram per special piece, but visitors cannot compare the full set from the catalogue overview or see a distinct capture example. Pieces with conditional or asymmetric capture rules are harder to distinguish from text alone.

## What Changes

- Show a compact move diagram on every special-piece catalogue card.
- Generate examples from the legal engine with one marked quiet destination and one marked capture destination where the piece supports captures.
- Explain the marker key and label the diagram accessibly; preserve detailed piece descriptions and pages.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `piece-catalogue-experience`: show visual move and capture guides for all special pieces in the catalogue overview and detail pages.

## Impact

Catalogue rendering and styles, focused tests, and the catalogue OpenSpec requirement. No movement rules, save formats, dependencies or network behavior change. Example positions remain illustrative and use the current pure legal engine.
