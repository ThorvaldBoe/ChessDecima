# Design: add Acrobat to catalogue v2

## Catalogue versions
Define supported IDs `catalogue-v1` and `catalogue-v2`. Keep the existing first seven definitions and order in an immutable v1 list; v2 appends Acrobat. Default `createSetup` uses v2. Explicit v1 uses the original eligible pool and produces equivalent setup fields to the old implementation for the same seed. Setup descriptor parsing selects the expected pool by its stored catalogue version. `createGame` validates active specials against that version.

Saved sessions already serialize a setup descriptor, so replay keeps v1 setups intact. Share URLs use `#/play?seed=<n>&catalogue=<catalogue-vN>`. Missing catalogue in an older URL means v1; unknown catalogue versions are invalid. The new-game panel selects a version and defaults to v2.

## Movement and attack behavior
Add a declarative leap-offset set formed from the eight orthogonal/diagonal unit directions multiplied by three. The existing pseudo-move, capture attack and legal filtering pipeline handles landing occupancy, blockers between leap endpoints, check, castling safety and promotion. No per-piece-name control flow is added to move generation.

## UI and information
Append Acrobat to the catalogue overview, provide an original inline SVG mark and an accurate description: leaps exactly three squares along any of the eight rays, moving/capturing on the endpoint and jumping intermediate pieces. Game board labels and active special promotion already use catalogue definitions. Explain v1/v2 and legacy link behavior in setup/docs.

## Compatibility tests
Keep v1 known-answer tests and add v2 known answers. Parse a stored v1 descriptor and saved game, and show a legacy unversioned seed link uses v1. New v2 saves and explicit v2 links use the eight-piece pool. Verify unsupported versions fail clearly.
