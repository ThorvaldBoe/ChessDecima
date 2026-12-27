# Design: seed preview feedback

Derive the button's disabled state directly from whether `seedInput` exactly equals the currently displayed seed string. Any edit enables the button, including malformed input, so users can submit it and receive the existing validation error. On success, the existing `showSeed` handler normalizes the input to the applied decimal seed, which disables the button again. Generate another also normalizes the input and leaves the button disabled.

This is a small landing-page interaction. It does not change deterministic setup generation, validation, game links or saved state.
