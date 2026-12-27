# Design: editorial special-piece catalogue

## Overview cards

Use the existing `PieceIllustration` SVG directly in a dedicated artwork area. The visual should show only the piece, without board squares, movement dots, labels or destination coordinates. Keep a consistent card grid, give the art a larger clear area, and put the piece name before one short flavor description. Remove the overview move key since no overview diagrams remain.

Store overview descriptions in a UI-owned record keyed by stable special-piece IDs. Keep `movementDescription` in the engine catalogue because detail views and rule explanations still need exact behavior. This avoids mixing presentation copy with engine data.

## Detail views and compatibility

Retain each detail page's exact movement explanation, legal interactive guide, tactical tip and reset behavior. Remove version badges and user-facing version copy from catalogue pages only. Preserve versioned setup selection, saved-game metadata, and share URLs unchanged.

## Responsive layout and accessibility

Use a simple artwork-and-copy card layout with responsive sizing and equal-height rows. The SVG is decorative inside a link whose accessible name comes from its visible piece name and short description. The full card remains a single navigation target. Detail diagrams keep their existing coordinates and accessible move descriptions.

## Trade-offs

The overview provides less rule detail, but gives the artwork and identities room and reduces scanning load. Visitors can open a piece for precise movement, legal examples and tactical guidance. Existing original SVG artwork keeps the page self-contained and consistent with the board pieces.
