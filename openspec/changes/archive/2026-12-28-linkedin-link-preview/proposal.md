# Proposal: Add a LinkedIn link preview

## Why
Sharing the Tenfold Chess Pages URL on LinkedIn currently has no designated preview image. The HTML provides a page title and description, but lacks Open Graph metadata and a social preview asset.

## What Changes
Add first-party Open Graph title, description, canonical page URL and image metadata to the static HTML entry point. Add an original 1200×627 PNG preview image in the Pages output.

## Product impact
This improves how the existing site appears when shared on LinkedIn and other Open Graph consumers. It does not change gameplay or add a runtime service.

## Assumptions
Use the existing Tenfold Chess colors and the 10×10 chessboard as the image's subject. Use an absolute HTTPS image URL under the existing GitHub Pages project path so social crawlers can fetch it directly. Keep the image below LinkedIn's 5 MB limit.

## Risks and trade-offs
Social platforms cache link metadata, so a new preview may require a cache refresh and applies to new shares. The static tags must be in the original HTML response, not inserted after React starts.
