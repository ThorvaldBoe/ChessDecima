# Design: Upright knight and symmetrical rook

## Chosen approach
Keep the current 64×72 SVG coordinate system, common two-tier base, outline weight, and per-piece palette. Replace only the knight body path and its detail paths. Orient the horse head in a nearly upright side profile: short forward muzzle, jaw, tall neck, two separated ears, three restrained mane cuts, and one eye. Avoid diagonal neck and body lines that make the piece appear to lunge.

For the rook, draw the crenellated crown around the vertical centerline at x=32. Pair equal outer towers and gaps around a centered middle tower. Keep the shoulders, shaft, and base centered.

## Alternatives
- Trace a photographed Staunton piece: rejected because it would add licensed asset dependence and clash with the established flat illustration style.
- Keep the existing diagonal knight and only adjust its eye: rejected because the slant is a silhouette problem.
- Reuse the rook by mirroring half its path in runtime: unnecessary complexity for one static illustration; encode a symmetric path directly.

## Validation
Add SVG structure assertions for the new knight silhouette/features and centered rook crenellations. Run the full suite, typecheck, production build, and strict OpenSpec checks. Inspect both pieces at board size in light and dark palettes before delivery.
