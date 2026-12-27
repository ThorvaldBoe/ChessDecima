# Design: random game setup seeds

Create a small seed helper that fills one `Uint32Array` value using `crypto.getRandomValues` and returns that value. Use it as the initial seed only when no saved or shared setup supplies one. Add a button next to the seed field that replaces its value with another generated uint32. Remove numeric increment behavior.

Pass the displayed seed through the existing deterministic setup and share-link code. Explicit seed links and recovered sessions keep their current seeds. This keeps setup replay stable while making fresh setup varied.

Test the helper with a controlled Web Crypto source, and assert the setup renders the random-seed action without the old increment label. Existing setup and seed-link tests cover deterministic replay and explicit seeds.
