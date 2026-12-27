## Context

All special pieces already have a detail-page diagram generated from `createGame` and `legalMoves`. The current empty-board examples only display quiet destinations; they do not illustrate capture-specific behavior such as Archer's exact two-square capture or Lancer's orthogonal captures. The overview has no diagrams, so players must open each detail page to compare pieces.

## Decisions

- Put a compact 10×10 legal-move diagram on each of the eight catalogue cards. Keep the cards as links to detail pages.
- Build one safe sample position per piece with the piece at f5, distant kings, and one black pawn on a legal capture destination. Candidate capture squares: Archer h5, Jester g6, Lancer f7, Rider h6, Scout g5, Sentinel h5, Spearman f8 and Acrobat i5.
- Derive all destinations and move kinds from the legal engine. Mark empty destinations with dots and the occupied capture square with a ring. Do not encode movement geometry in UI conditionals; a small fixture map only supplies sample enemy positions.
- Reuse the same guide in detail pages and provide visible legend text for quiet moves and captures. State that diagrams are examples and king safety/occupancy can affect moves in play.

## Trade-offs

Eight miniature boards add visual density and page height, but let players compare the whole catalogue in one scan. The example fixture map is presentation data only; move destinations still come from the engine. Some pieces have many destinations, so compact diagrams must retain enough contrast at mobile sizes.

## Risks

A sample capture square can be blocked or illegal if a future movement rule changes. Tests will assert the expected marked capture and legal destination counts for each current special piece, forcing the guide to be updated alongside rule changes. The diagrams must have a text legend and accessible description so move type is not conveyed by color alone.
