# Roadmap — proposed OpenSpec change sequence

One change at a time. Each item below is a candidate change, not a promise or an already implemented feature. The agent advances each feature through a proposal commit, implementation commit, verification, pull request, merge and post-merge archive under AGENTS.md without routine owner checkpoints.

| Change | Deliverable and acceptance target |
|---|---|
| bootstrap-decima | Scaffold TS/React/Vite, engine-independent types, deterministic symmetric 10×10 setup, initial metadata catalogue, static read-only preview. Seed vectors, mirrored counts, subpath build checks. No moves yet. |
| implement-piece-movement | Orthodox quiet/capture primitives and first special pool, fixtures for edges, blockers, direction symmetry and conditional captures. No gameplay claim without king rules. |
| implement-legal-play | Alternate turns, attack detection, legal move filter, game end, pawn movements, en passant, promotion, castling, draw policy per owner-reviewed v0 rules. Test all edge cases before play. |
| playable-browser-board | Interactive board, legal move hints, selection, orientation, piece guide, outcome, move history, restart/undo and promotion; controller integration and mobile/keyboard tests. No human-human mode required. Use local development harness for tests. |
| local-bot-opponent | Local worker, beginner random and search, strength presets, side selection, safe fallback, cancellation and stale responses. Play complete games against bot with no external calls. |
| share-and-save | Versioned local persistence/recovery and seed-share URL, optional UTC deterministic daily setup if approved. Round-trip tests. |
| deploy-pages | GitHub Actions CI and Pages deployment, subpath and worker smoke, production accessibility/responsive checks. Live deployment requires explicit authorization. Deployment scaffolding may be brought forward to bootstrap if desired. |
| expand-catalogue | Implement additional candidates with new primitives and test-gated eligibility, optional custom/draft and placement modes as separate changes. |
| simulation-lab | Node self-play, seed/color-paired metrics and experimental variant comparison. No UI/backend required. |

## Playable MVP definition

The owner can open a single URL in a modern browser, start a 10×10 game with the same two randomly drawn special types on both sides, choose white or black and a useful bot strength, consult accurate movement rules, complete checkmate or draw, restart/undo and share a setup. The engine prevents illegal moves and game-state corruption. All compute is local, UI remains responsive, and the game works under a GitHub Pages subpath. Local saving is proposed MVP convenience. No backend, human multiplayer, accounts, rankings, dedicated database, native apps, monetization or engine rating service.

## Release gate

Resolve and document the prototype rules and catalogue before they become implemented behavior. Run automated checks plus manual desktop and mobile/touch full-game smoke tests; verify no unintended network dependencies, stale bot move or broken special rules. Measure first-turn and search latency; test at several difficulties. Publishing a live deployment remains separate from merging and requires an explicitly configured destination and authorization.
