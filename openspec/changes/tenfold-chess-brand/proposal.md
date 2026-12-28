# Proposal: Rebrand as Tenfold Chess

## Why
The owner selected Tenfold Chess as the product name after discovering name collisions around Chess Decima. A consistent public identity will make the browser game, repository presentation and project documentation refer to the same name.

## What Changes
- Replace Chess Decima with Tenfold Chess in current visitor-facing application text, page metadata, README and current project documentation.
- Update OpenSpec project context and add an implemented product-identity requirement.
- Rename the npm package metadata to `tenfold-chess`.
- Rename the GitHub repository to `TenfoldChess`, update its description, and move GitHub Pages to the new repository path.

## Product impact
This is a branding change only. Game rules, setup generation, piece artwork, bot behavior and game data formats do not change.

## Compatibility assumptions
The owner confirmed there are no external links to preserve, so rename the GitHub repository to `TenfoldChess` and publish at `/TenfoldChess/`. Keep versioned engine IDs such as `decima-v0` and the local save storage key stable because they are internal data contracts; preserving them avoids invalidating saved browser games. The local checkout folder name is unchanged.

## Risks and trade-offs
The new repository slug changes the public Pages URL. Old external links will not be maintained, per the owner's direction. Existing locally saved games remain readable through their stable internal storage and ruleset identifiers.
