## Why

The game setup currently exposes a catalogue-version selector, although the current catalogue should be the standard choice for new games. The extra control adds setup friction and asks players to make a technical choice before they start.

## What Changes

- Remove catalogue selection from the game setup disclosure.
- Keep the seed setting and label the disclosure around seed/link options.
- Use the current latest catalogue for ordinary new games.
- Preserve compatibility for saved games and seed links that already specify an older supported catalogue.

## Assumptions

- "Use only latest" means new setup no longer offers older catalogues; it does not invalidate existing saved games or links.
- Current setup defaults already select the latest catalogue, so no engine or seed algorithm change is needed.

## Impact

- Affected capability: `browser-game` setup presentation.
- Engine catalogue versioning and legacy restore behavior remain unchanged.
