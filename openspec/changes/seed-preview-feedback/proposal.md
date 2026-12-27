# Seed preview feedback

## Why
The landing page's Show action can be submitted even when the input still contains the displayed seed. Disabling it until the visitor edits the seed makes clear when there is a new setup to apply.

## What Changes
- Disable Show while the seed input exactly matches the currently displayed seed.
- Enable Show after any manual edit so valid values can be applied and invalid values can still receive validation feedback.
- After a successful submission, normalize the input to the applied seed so Show becomes disabled again.

## Assumptions and non-goals
- Show continues to apply a seed; it does not navigate or start a game.
- Setup generation and seed validation remain unchanged.
- No changes to setup sharing, catalogue rules or game behavior.

## Impact
- `browser-foundation`: accessible, visible feedback when applying the landing-page setup seed.
