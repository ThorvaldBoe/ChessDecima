# Design: Equine head profile

## Chosen approach
Replace only the knight shape and detail paths in `ORTHODOX_ART`, keeping the 64×72 viewBox, class hooks, shared base and palette. Orient the horse facing left. Give it a sloped forehead, long tapering face and muzzle that ends level rather than curling upward. Define the lower jaw and cheek with one broad inner contour. Draw one dominant ear and a shorter far ear close behind it so they read as ears rather than a row of spikes. Shape the poll into a smooth swept mane that descends along the rear of the neck; avoid a spiky crest. Let the neck curve down and widen into the common base.

Keep the existing flat fill and outline, and make face landmarks large enough to read on the setup board. Use one eye and one nostril in positions consistent with the left-facing profile.

## Alternatives
- Add eye, nostril or mane detail to the current silhouette: rejected because the overall outline is what currently reads as another animal.
- Make the art photographic or three-dimensional: rejected because the requested realism is anatomical shape and the rest of the app uses flat SVG art.
- Trace a photographed knight: rejected because this project needs an original illustration.

## Validation
Replace the focused silhouette assertions with landmarks for the tapered face, ear arrangement, swept mane and face details. Run all tests, typecheck, build and strict OpenSpec validation. Inspect the result at board size in both palettes before considering the visual task complete.
