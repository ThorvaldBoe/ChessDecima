## Context

The repository is public and currently has no license, application code or Pages workflow. The owner selected the MIT License and asked to establish GitHub Pages before game implementation. The user's authorization includes publishing this holding page.

## Goals / Non-Goals

Goals: make license terms explicit, publish a small first-party project page, and use GitHub's maintained Pages artifact deployment model.

Non-goals: implement the React application, enable game interactions, add dependencies, add a custom domain, or change repository visibility.

## Decisions

1. Use the standard MIT License, with copyright notice `Copyright (c) 2026 Thorvald Bøe`.
2. Use a plain semantic HTML page in `site/` with inline CSS, no external fonts, images, scripts or services. Describe the game as in development and point visitors to the repository.
3. Use a GitHub Actions workflow triggered on pushes to `main` and manual dispatch. Upload only `site/` as the Pages artifact so project source and OpenSpec docs are not copied to the public site; deploy using `actions/checkout@v7`, `actions/configure-pages@v6`, `actions/upload-pages-artifact@v5` and `actions/deploy-pages@v5`.
4. Grant only `contents: read` to the build job, then `pages: write` and `id-token: write` to the deploy job. Restrict deployment to the default branch and `github-pages` environment.
5. Configure Pages source as GitHub Actions in repository settings. Verify the real URL after the workflow completes.
6. The root HTML page is temporary release scaffolding; a later Vite change replaces the artifact path with `dist/` and keeps the `/ChessDecima/` base.

## Risks / Trade-offs

- A holding page is public as soon as Pages deploys. It contains only project information intended for the public repository.
- Repository settings or Actions policy may prevent deployment; do not weaken security settings to work around a block.
- Action major tags can move as upstream projects publish compatible releases; use current major versions and check official guidance when updating.

## Open Questions

None block this change. Custom domain, analytics and final visual design are deferred.
