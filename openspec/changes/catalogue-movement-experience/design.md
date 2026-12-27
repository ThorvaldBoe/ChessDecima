# Design: special-piece movement and catalogue experience

## Engine boundary
Create a pure move-candidate module independent of React, DOM, storage, timers and network. Represent board dimensions and occupied squares explicitly. A candidate contains source, destination and `quiet` or `capture`; generation never returns a friendly-occupied destination. Sliding primitives stop at the first blocker. Leaps ignore intermediate occupancy. Deterministic direction ordering makes fixture output stable. These are pseudo-moves: king safety and legal filtering remain later work.

Support orthogonal/diagonal rays with maximum distance, exact-distance leaps and explicit leap offsets. Encode each catalogue rule declaratively using a small set of typed primitives. Archer has quiet distance 1–2 and capture distance exactly 2; its distance-two move is unavailable through any occupied intermediate square. Lancer has diagonal quiet slides and orthogonal capture rays only. Sentinel leaps exactly two along all eight rays, following the catalogue table despite the conflicting color-bound sentence. Orthodoxy in this change means rook, bishop, queen, knight and king candidates only; pawn rules are deferred.

## Catalogue and artwork
Preserve the stable catalogue IDs/order and selection metadata. Add concise rule text and artwork identity as presentation metadata only where useful; do not put React objects or DOM concepts into the engine. Build one shared piece-mark component that draws seven distinct original inline SVG marks using `currentColor`, with a clear silhouette and a compact label fallback. Use it in board tokens, active-pair cards and the catalogue.

Add a catalogue index and one detail page per piece. Use `#/pieces/:id` navigation with ordinary anchors and a small route resolver; the root remains the setup preview. Detail copy distinguishes the selected proposed rule and implemented candidate generation from absent full-game legality. Keep links operable by keyboard and touch, give artwork an accessible text name, and make controls comfortably targetable at narrow widths.

## Verification
Table-driven fixtures cover empty-board destinations, edges, friendly and enemy endpoints, blockers and quiet/capture asymmetry for each special type plus orthodox non-pawn pieces. Test deterministic ordering and out-of-bounds exclusion. UI tests render the catalogue and each detail route, check accessible names, and verify active-pair links. Existing Pages base-path build remains unchanged; hash routes avoid server-side deep-link dependencies.

## Alternatives
- Waiting to implement movement until legal games: rejected because the user wants informative piece pages and tests now, and pseudo-moves are a useful independently testable engine layer.
- Full legal move generation: deferred because it requires king attack semantics and rule decisions beyond this milestone.
- External image files or icon packages: rejected in favor of original inline SVG with no dependency or license burden.
