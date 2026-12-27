# Proposal: add the Acrobat catalogue entry

## Why
The current seven specials use simple movement primitives and the catalogue is ready for a first tested extension. Acrobat offers a distinct long leap that the existing engine can already express. Adding it changes the deterministic eligible pool, so catalogue versioning must keep old games and seed links reproducible.

## What changes
- Add Acrobat (`acrobat`, `Ac`) as a symmetric leap exactly three squares along any orthogonal or diagonal ray, using the existing leap primitive.
- Add an original inline vector mark and a movement-rule overview/detail page; include it in catalogue v2 setup eligibility and promotion choices.
- Preserve the exact seven-entry catalogue v1 and its seed/setup vectors. Make catalogue v2 the default for new setups.
- Keep v1 game descriptors and saved games playable. New seed links carry the catalogue version; legacy unversioned seed links resolve to v1.
- Let a new game choose v1 or v2, defaulting to v2.

## Assumptions
- Acrobat is the smallest balanced-scope catalogue addition because it requires no new movement primitive or conditional attack rule.
- Its provisional bot material value is 350, matching other current specials. This is a heuristic, not a measured value.
- Setup version and PRNG algorithm remain unchanged; the catalogue version distinguishes the eligible pool and preserves ordered deterministic selection.
- Additional candidates, custom pairs, drafts and placement modes remain separate changes.

## Non-goals
New movement interpreter, piece value calibration, other catalogue candidates, setup-position randomization, daily challenges and network features.

## Validation
Preserve v1 known answers; verify v2 selection/round-trip, Acrobat edge/blocker/attack/promotion legality, visual and information routes, and old save/share compatibility. Run the full suite, typecheck, build, and strict OpenSpec validation.
