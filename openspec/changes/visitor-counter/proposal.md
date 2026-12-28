# Proposal: Show the Tenfold Chess visitor count

## Why
The owner wants a visible visitor counter on the Tenfold Chess landing page, using the same Page Views API as the midterms dashboard.

## What changes
Use Page Views API to record the site's home-page visit and read its total. Display the total in the landing-page footer. Use the existing GitHub Pages domain as the site identifier and `/TenfoldChess/` as the tracked path. One app load makes one tracking request, independent of hash-route navigation. The API's deduplication window prevents the same visitor from increasing the count more than once per 30 minutes.

## Product impact and exception
This adds an explicit, narrow external runtime request to Page Views API, overriding the current no-runtime-service default for this owner-requested visitor counter. If the API is unavailable, the chess app remains usable and the footer says the count is unavailable.

## Assumptions
Count visits to the Tenfold Chess site entry path and display that aggregate on the landing page. Use `thorvaldboe.github.io` as the API's site identifier.

## Risks
The counter depends on a third-party API. Its documentation describes a 30-minute deduplication period and hashing IP address plus User-Agent without storing the IP. On 2026-12-29, the live API endpoint returned HTTP 503 with `DEPLOYMENT_PAUSED`, so live tracking and count retrieval cannot be confirmed until the service responds.
