# Proposal: refresh the landing page, piece art and difficulty choices

## Why
The front page currently presents a dense setup preview first, with a board that can appear squeezed by table sizing. Its piece tokens are mostly letters, so the board does not immediately read as chess. The game setup selector also uses long technical labels and has no preset above Challenging.

## What changes
- Rebuild the home route as a responsive, scrollable landing page with a prominent Play now action, a square 10×10 setup preview, clear variant information, selected special pieces, seed controls and a second play action below the explanatory sections.
- Create original inline SVG illustrations for all orthodox and special pieces. Orthodox silhouettes follow familiar chess shapes; the eight special pieces receive distinct related emblems. Use them consistently on the preview board, game board, catalogue and details.
- Simplify the opponent selector to concise difficulty names and add Expert with a finite three-ply search budget.
- Accept and restore Expert as a saved opponent setting while retaining existing saved-session values.

## Assumptions
- The board remains the visual anchor of the landing page and keeps its actual 100-square setup, coordinates, seed behavior and piece links.
- Native SVG is the right asset format: it remains crisp on small board cells, adapts to both piece colors, and matches the project's existing vector icon workflow.
- Expert uses depth 3 and a 1,200-node ceiling. It runs in the existing worker, is bounded, and remains provisional rather than an Elo claim.
- Difficulty labels are Beginner, Casual, Challenging and Expert, with no search jargon in the selector.

## Non-goals
Changing game rules, setup behavior, the bot worker protocol, catalogue membership, gameplay navigation, or adding external image/font services.

## Validation
Test square board rendering and responsive structure, original artwork for every piece type, catalogue names/details, concise four-level selector, deterministic legal Expert moves within budget, and Expert save/restore. Run the full test suite, typecheck, build, strict OpenSpec validation, and desktop/mobile browser review.
