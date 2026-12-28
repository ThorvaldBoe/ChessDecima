# Design: Tenfold Chess public identity

## Chosen approach
Use the exact brand spelling **Tenfold Chess** in user-facing headings, navigation, accessibility labels, document titles, metadata, README and current project docs. Keep the existing tagline, “Every game begins differently.” Change the npm package name because it is package metadata rather than a serialized game identifier.

Update `openspec/config.yaml` to describe Tenfold Chess as the current product. Add a `product-identity` main spec so future work can distinguish the public name from compatibility identifiers.

## Compatibility boundary
Do not rename the GitHub repository or change its Pages base path in this change. Preserve `/ChessDecima/` links, `decima-v0` ruleset identity, setup/catalogue identifiers, and `chess-decima.saved-game.v1`. These are operational or versioned identifiers; changing them would require redirects or migration logic unrelated to the public brand.

## Alternatives
- Rename the GitHub repository and Pages path now: deferred because it changes published URLs and requires deployment/domain coordination.
- Rename all internal `decima` identifiers: rejected because ruleset and storage names are part of compatibility contracts.
- Add a new logo or artwork: deferred; the current wordmark can carry the new name without changing the visual identity in this branding-only change.

## Validation
Search active files for old public-facing copy, inspect rendered markup tests, run the full test suite, typecheck and production build, and validate the OpenSpec change strictly before and after implementation.
