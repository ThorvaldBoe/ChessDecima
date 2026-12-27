## Context

`PieceIllustration` renders original inline SVG paths in one 64×72 viewBox. The same marks appear on both boards, setup preview, catalogue cards and detail pages. A common two-tier base and CSS palette already unify colors, while each figure path currently uses a different motif and proportion. Bishop, king and queen already match the requested style and need only small tuning if required to maintain consistency.

## Decisions

- Draw the pawn with a compact round head, visible collar, sloped shoulders and tapered body above the existing stepped base.
- Draw the rook with broad vertical tower walls and unmistakable alternating battlements, leaving clear negative space between merlons at small sizes.
- Draw the knight as a horse head and curved neck facing right, with a readable muzzle, ears, mane and eye; avoid the current generic animal profile.
- Retain the existing bishop, king and queen silhouettes and palette.
- Rework special motifs as chess statuettes with shared shoulder/waist proportions, stepped bases and matching contour/inner-detail weights. Keep their signature objects or symbols (bow, fool's cap, lance, rider/horse, scout mark, shield, spear, Acrobat pose) distinct.
- Keep the SVG viewBox and semantic piece IDs stable. Adjust paths and detail lines only, so board, catalogue and promotion rendering pick up the artwork together.

## Trade-offs

At board size, strong silhouette and clear negative space matter more than decorative detail. The horse head and body outlines will be bold; small harness or feather marks will stay sparse. The specials need recognizable cues, but adding a literal horse body to Rider must not make it look like the orthodox Knight.

## Risks

The knight and Rider both use horse imagery. Distinguish them through pose and symbol: Knight is a classic horse bust/profile; Rider keeps its acrobatic/riding motif. Test shape structure and view both colors at small board size through the existing shared renderer. Existing role, move and catalogue behavior must not change.
