# Roadmap — proposed OpenSpec change sequence

One change at a time. Each item below is a candidate change, not a promise or an already implemented feature. The agent advances each feature through a proposal commit, implementation commit, verification, pull request, merge and post-merge archive under AGENTS.md without routine owner checkpoints.

| Change | Deliverable and acceptance target |
|---|---|
| bootstrap-decima | Complete: scaffold TS/React/Vite, engine-independent types, deterministic symmetric 10×10 setup, initial metadata catalogue, static read-only preview. Seed vectors, mirrored counts, subpath build checks. No moves. |
| implement-piece-movement | Complete: orthodox non-pawn quiet/capture primitives and initial special pool with fixtures for edges, blockers and conditional captures. Catalogue visuals and information pages are included. No gameplay claim without king rules. |
| implement-legal-play | Complete: pure versioned legal engine with alternating turns, capture-based attacks, king-safety filtering, pawns, extended en passant, promotion, long castling, undoable history, repetition and draw outcomes. |
| playable-browser-board | Complete (PR #6): accessible responsive interactive board, engine-legal hints, orientation, promotion, outcome, move history, restart and turn-level undo. Includes a deterministic local worker baseline so MVP remains single-player. |
| local-bot-opponent | Complete (PR #7): Beginner deterministic baseline, Casual one-ply evaluation, Challenging bounded two-ply alpha-beta search; legal fallback, stale-response handling and complete games remain worker-local. Preset values are provisional and not Elo-rated. |
| share-and-save | Complete (PR #8): versioned single-slot local recovery with legal replay validation and a `#/play?seed=` URL. Shared links reproduce setup only; daily challenges remain a separate future proposal. |
| deploy-pages | Complete: Pages publishes the production Vite build on main. Verify the worker and app under the project subpath in each relevant feature. |
| expand-catalogue | Complete (PR #9): versioned catalogue v2 adds Acrobat with setup, movement, promotion, UI, save and share compatibility. |
| simulation-lab | Complete (PR #10): local Node self-play, paired seed/color metrics and configurable catalogue/ruleset variants. No UI/backend required. |
| refresh-landing-piece-art | Complete (PR #11): scrollable landing page, square board, original 2D piece illustrations and concise four-level difficulty selector. |
| distinguish-jester-art | Complete (PR #12): asymmetric two-horn Jester cap with bells, visually distinct from the Queen's crown. |
| mobile-headline-spacing | Complete (PR #13): preserve the space between the landing headline phrases when the desktop line break collapses on mobile. |

## Playable MVP definition

The owner can open a single URL in a modern browser, understand the 10×10 variant from the landing page, start a game with the same two randomly drawn special types on both sides, choose white or black and a bot difficulty, consult accurate movement rules, complete checkmate or draw, restart/undo and share a setup. The board, four local bot presets, local recovery and seed sharing are implemented. The engine prevents illegal moves and game-state corruption. All compute is local, UI remains responsive, and the game works under a GitHub Pages subpath. No backend, human multiplayer, accounts, rankings, dedicated database, native apps, monetization or engine rating service.

## Release gate

Resolve and document prototype rules before they become implemented behavior. Run automated checks plus manual desktop and mobile/touch full-game smoke tests; verify no unintended network dependencies, stale bot move or broken special rules. Measure first-turn and search latency; test at several difficulties. The existing Pages destination is authorized for merged application changes.
