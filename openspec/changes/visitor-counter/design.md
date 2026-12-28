# Design: One visit request and one visible total

## Chosen approach
At the app root, send one GET request to `https://page-views-api.ratneshc.com/api/v1/track` with `site=thorvaldboe.github.io` and `path=/TenfoldChess/`. After it succeeds, fetch `/api/v1/views` for the same site and path. This orders the read after the attempted increment and keeps route changes from generating additional tracking requests. The API's own 30-minute visitor deduplication applies across reloads.

Render the current total in the landing footer with a compact `Visitors` label. Render a brief loading value while requests run. On HTTP, parsing or network failure, show `Visitor count unavailable` and leave game interactions unaffected. Do not retry automatically because the service documents a 60-request-per-minute limit.

The view count is a finite, nonnegative integer returned as `{ "views": number }`. Treat any other response as unavailable. Use the existing system monospace footer styling and accessible text.

## Alternatives
- The drop-in tracking script does not provide completion for its track request, so reading the count immediately after loading it can race the increment. Perform the documented track and views requests sequentially from the app instead.
- Counting every client-side hash route would inflate visits while the API's path matching is based on `window.location.pathname`. Track the single deployed site entry path only, once per app load.

## Validation
Test successful tracking followed by count retrieval, invalid responses, and unavailable service. Run tests, typecheck, build and strict OpenSpec validation. Check the live API before release and document if it remains unavailable.
