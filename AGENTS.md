# Tenfold Chess — agent instructions

## Product boundaries

- Tenfold Chess is an original 10 × 10 chess variant; preserve regular chess pieces and play, add two shared randomly selected special pieces per side; deterministic play after setup.
- Browser-only, human versus local bot; no backend or human-human modes for the MVP. GitHub Pages is the deployment target.
- Preserve the distinction between confirmed product constraints, proposed prototype defaults and possible future features in docs/GAME_RULES.md. Resolve open product and technical choices autonomously from project context, prefer reversible defaults, and record the chosen assumption in the relevant OpenSpec design and docs. Do not represent a proposal as an existing implemented rule.
- Proposed stack: TypeScript, React, Vite, Vitest, Web Workers, Node 24 LTS. Prefer this unless the owner chooses differently. The repository uses the MIT License; use original or properly licensed assets and identify third-party asset licenses.

## OpenSpec workflow

- Read README, the relevant docs, openspec/config.yaml, existing specs and the active change before editing.
- Use spec-driven OpenSpec changes for every feature, rule change and cross-cutting decision. Start a feature branch from current main. Create proposal, delta requirements/scenarios, design and tasks; validate strictly and commit these artifacts separately before implementation.
- Treat current main specs as implemented contract; unarchived changes and exploratory docs are not evidence of implemented features.
- Do not wait for routine owner approval. Use confirmed product direction, existing specs and reasonable defaults to resolve choices; state assumptions and trade-offs in the proposal/design. Keep behavior that remains uncertain configurable when practical.
- Validate the selected change with the installed OpenSpec CLI before implementation and again after implementation. Implement only the stated change scope. Mark tasks done only after checking evidence. Run the relevant tests, type checks and build for code changes; report what was actually run.
- Keep proposal and implementation in distinct commits. Push the feature branch, self-review the whole diff and commit sequence, open a pull request, resolve in-scope review/CI findings and merge when required checks pass. Do not wait for a human review under the owner's standing authorization.
- After merge, archive the completed OpenSpec change and commit the archive to main. If branch protection blocks a direct post-merge archive commit, use a small follow-up pull request and merge it under the same authorization. Never bypass branch protection or fabricate credentials.
- This authorization covers commits, pushes, pull request creation/merging and OpenSpec archiving. The owner separately authorized the MIT license and initial GitHub Pages setup; deployments of the project app to the existing Pages URL are in scope. Do not change repository visibility, publish elsewhere, or change security/access policy without separate direction. Ask only when a concrete blocker requires an action outside this scope.
- Use the installed integration and check CLI help rather than guessing slash commands, APIs or file paths. Do not overwrite tool-generated skills manually.

## Engineering

- Keep the engine independent of React, DOM, storage, timing and network. Search code uses the same move rules, not a second implementation.
- Model dimensions, ruleset/version, catalogue/version, active special types and setup independently. Prefer declarative piece primitives over per-name conditionals. Keep representations simple until benchmarks justify optimization.
- Separate pseudo moves, capture/attack detection, legal moves, move application and outcome. King capture is never a legal move.
- Deterministic seeded setup using a documented algorithm and stable catalogue order; no implicit Math.random in deterministic code. Keep bot difficulty randomness separate.
- Use strict TypeScript, small modules, explicit state transitions, focused unit tests and fixture-based regressions. Prove unsupported rules are not treated as implemented.
- Keep bot search off the UI thread; bound search with a deadline, cancel obsolete work, test race conditions.
- Maintain keyboard/accessibility and touch usability, visible piece movement guides, responsive 10×10 board, and readable special-piece identities for both colors.
- Make build output work under a GitHub Pages project path and at a domain root. No secrets or runtime external services.
- Make incremental, reviewable changes; avoid speculative abstractions and unnecessary dependencies. Report what you actually tested, any assumptions, and remaining gaps.
