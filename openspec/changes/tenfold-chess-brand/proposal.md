# Proposal: Rebrand as Tenfold Chess

## Why
The owner selected Tenfold Chess as the product name after discovering name collisions around Chess Decima. A consistent public identity will make the browser game, repository presentation and project documentation refer to the same name.

## What Changes
- Replace Chess Decima with Tenfold Chess in current visitor-facing application text, page metadata, README and current project documentation.
- Update OpenSpec project context and add an implemented product-identity requirement.
- Rename the npm package metadata to `tenfold-chess`.
- Update the GitHub repository description to identify Tenfold Chess.

## Product impact
This is a branding change only. Game rules, setup generation, piece artwork, bot behavior and game data formats do not change.

## Compatibility assumptions
Keep the GitHub repository slug and GitHub Pages URL `/ChessDecima/` stable in this change. Keep versioned engine IDs such as `decima-v0`, existing seed links, and the local save storage key stable to avoid breaking stored games or shared links. The repository folder name is also unchanged.

## Risks and trade-offs
The old repository slug remains visible in URLs and technical identifiers. This avoids URL and data migration risk while the displayed product identity changes. A future repository/path migration can be handled separately if desired.
