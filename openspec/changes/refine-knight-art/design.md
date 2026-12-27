# Design: clearer knight illustration

Replace only the orthodox knight's SVG paths. Draw one coherent horse profile on the existing 64×72 viewBox, with a defined upright neck, long muzzle, two ears, jagged mane, one eye and a restrained nostril detail. Keep its lower neck joined visually to the existing shared base. The light and dark palette continues to come from the existing piece illustration classes.

The JSX currently emits `piece-illustration--white` and `piece-illustration--black`, while the palette rules target `.white-piece` and `.black-piece`. Add the matching color class alongside the current modifier class so all existing artwork receives the intended palette.

Add a focused artwork test for the structural cues and verify the same illustration is rendered for both colors. No movement, layout or asset pipeline changes are needed.
