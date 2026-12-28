# Design: Tenfold Chess public identity

## Chosen approach
Use the exact brand spelling **Tenfold Chess** in user-facing headings, navigation, accessibility labels, document titles, metadata, README and current project docs. Keep the existing tagline, “Every game begins differently.” Change the npm package name because it is package metadata rather than a serialized game identifier.

Update `openspec/config.yaml` to describe Tenfold Chess as the current product. Add a `product-identity` main spec so future work can distinguish the public name from compatibility identifiers.

## Compatibility boundary
Rename the GitHub repository to `TenfoldChess` and change the Vite/Pages base path to `/TenfoldChess/`. No old public links are required. Preserve the `decima-v0` ruleset identity, setup/catalogue identifiers, and `chess-decima.saved-game.v1` storage key because they are embedded in existing locally saved games and do not appear as the public product identity.

## Alternatives
- Keep the repository slug and Pages path: rejected because the owner requested a full rename and confirmed old external links do not need to be preserved.
- Rename all internal `decima` identifiers: rejected because ruleset and storage names are part of compatibility contracts.
- Add a new logo or artwork: deferred; the current wordmark can carry the new name without changing the visual identity in this branding-only change.

## Validation
Search active files for old public-facing copy and stale Pages paths, inspect rendered markup tests, run the full test suite, typecheck and production build, verify the generated artifact uses `/TenfoldChess/`, and validate the OpenSpec change strictly before and after implementation. After the repository rename, verify the live Pages deployment at the new URL.
