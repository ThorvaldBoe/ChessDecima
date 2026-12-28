# Design: More natural equine profile

## Chosen approach
Edit only the knight entries in `ORTHODOX_ART`. Keep the existing 64×72 SVG coordinate system and shared base. Draw a side profile whose anatomy reads naturally: a compact skull with a gently sloped forehead, projecting short muzzle, distinct jaw and cheek, two separated ears, and a strong neck that widens and joins the base. Use a swept, stepped mane along the back of the poll and neck to make the silhouette recognizably equine. Curved contour transitions should carry the shape; use one clearly placed eye, one small nostril, and a few broad internal lines to define cheek, jaw and mane. Avoid a rigid stack of geometric corners or a lunge-like diagonal. Keep each cue large enough to survive board rendering.

Retain the current CSS class hooks (`piece-art-shape`, `piece-art-detail`, `piece-art-eye`, `piece-art-nostril`) so both color palettes and all application surfaces continue to work. Keep the fill-and-outline rendering flat and consistent with other pieces. No external image, font, or dependency is needed.

## Alternatives
- Trace or closely match one photographed piece: rejected because the references show varied designs and the project needs an original silhouette.
- Add photographic texture, gradients or a 3D asset pipeline: rejected because realism here is anatomical shape and those treatments would break the established flat SVG style.
- Change the shared base or all classic pieces: rejected because the request targets the knight and the current base is already consistent.

## Validation
Update the focused SVG structure test to check the new anatomical landmarks and face details. Run the test suite, typecheck, production build and strict OpenSpec validation. Inspect the SVG at board scale in both palettes.
