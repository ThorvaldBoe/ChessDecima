# Special-piece movement and catalogue experience

## Why
The setup preview already selects two special types, but their rules exist only as prose and the pieces have letter tokens. This change makes the proposed initial seven-piece pool inspectable through deterministic movement candidates, original artwork and individual information views, while clearly retaining the read-only, not-yet-playable product boundary.

## What Changes
- Add pure, typed pseudo-move generation for the seven initial special types and orthodox non-pawn pieces. A candidate identifies quiet movement or capture; blockers, board edges and occupied destinations are respected.
- Add original inline vector artwork and catalogue overview/detail views for all seven special pieces. Link the active pair and board tokens to the catalogue.
- Keep the setup board read-only. Support narrow screens, touch, keyboard navigation and accessible names.
- Test movement boundaries, occupancy and asymmetry, catalogue rendering and navigation.
- Deployments continue through the existing Pages workflow after each merge to `main`.

## Decisions and assumptions
- Sentinel follows the explicit catalogue table: it leaps exactly two squares in any of eight directions. A later sentence calls it color-bound, which conflicts with that table; this proposal resolves the ambiguity in favor of the table and removes the conflicting note in the catalogue documentation.
- Candidate generation describes pseudo-moves only. It does not enforce check, king safety, turns, pawn rules, check detection, castling, en passant, promotion, outcomes or bot behavior. The app remains a setup preview.
- All seven current catalogue entries remain eligible for deterministic setup because setup eligibility is already implemented; movement candidates do not make the app playable.
- Use hash-based detail routes so static GitHub Pages hosting needs no rewrite configuration.
- Art is authored as original inline SVG geometry with no external assets or runtime services.

## Non-goals
Playable games, legal move filtering, attack detection, pawn movement, bot search, persistent routes or saved games, balance/evaluation tuning, and adding catalogue entries.

## Validation
Strict OpenSpec validation, unit tests, typecheck and production build. Review that generated Pages paths still work under `/ChessDecima/`.
