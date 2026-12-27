## Why

Games opened without a seed currently start at seed 42, so the setup repeats unless the player edits it. The “Next seed” control only increments the number and does not create a fresh random setup.

## What Changes

- Generate a random unsigned 32-bit seed when game setup opens without a seed link or saved game.
- Replace “Next seed” with a “Generate random seed” action.
- Keep manual seed entry and deterministic setup/share behavior for the displayed seed.
- Preserve explicit shared seeds and saved-game seeds.

## Assumptions

- Use the browser's `crypto.getRandomValues` for seed selection; randomness ends once the uint32 seed is chosen, and the setup remains deterministic from then on.
- This affects the game setup route. The landing preview may continue to show its own editable seed.

## Impact

- Affected capability: `browser-game` setup.
- No change to the setup PRNG, catalogue selection algorithm, game rules or bot randomness.
