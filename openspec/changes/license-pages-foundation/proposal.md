# Establish license and Pages foundation

## Why

Before the game implementation starts, the public repository needs an explicit open-source license and a working static hosting path under its GitHub Pages project URL.

## What Changes

- Add the MIT License with the repository owner's name and current year.
- Add a small original, responsive holding page under `site/` so the hosting path can be deployed and verified before the game UI exists.
- Add a GitHub Actions workflow that deploys the repository's static site to Pages from `main` and supports manual runs.
- Configure the repository's Pages source to GitHub Actions and verify the deployed URL.
- Update project docs to record the license and Pages foundation.

## Capabilities

### New Capabilities

- `release-foundation`: MIT licensing and static GitHub Pages hosting for the project.

### Modified Capabilities

None. This change does not implement game setup, movement or gameplay.

## Impact

Adds `LICENSE`, `site/index.html`, and a Pages deployment workflow. Updates README, architecture and implementation docs. The deployment intentionally publishes a project holding page at `https://thorvaldboe.github.io/ChessDecima/`; the Vite app will replace the static source in a later OpenSpec change.
