# Design: latest catalogue in new-game setup

Remove the catalogue `<select>` from the advanced setup disclosure and rename the disclosure to describe the seed and setup link. New games continue to use `CATALOGUE_VERSION` through the existing default. Keep the version in internal game state and generated share URLs so old supported seed links and saved games can still restore consistently. No engine migration or saved-session rewrite is required.

Update responsive setup coverage to assert that seed controls remain available and the catalogue selector is absent. Existing deterministic setup tests already establish that an unqualified setup uses the current catalogue.
