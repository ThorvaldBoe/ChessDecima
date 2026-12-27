# Design: interactive move guides

## Approach
Keep `MoveExample` in the catalogue UI and create the existing f5 sample `GameState` as its local initial state. The full-size guide derives its source piece and destination buttons from `currentPosition(game)` and `legalMoves(game)`. Activating a highlighted destination passes that exact `GameMove` to `applyLegalMove`; the next render derives markers from the returned state. Reset recreates the deterministic sample for the current piece. Compact catalogue cards continue to render the initial static sample and do not add nested buttons inside their catalogue links.

## Accessibility and layout
The interactive board is a labelled group with individually named square buttons, enabled only for current legal destinations. Buttons state whether a move is quiet or a capture, retain visible focus, and expose the current source and piece. An instruction explains activation and reset. File/rank labels and marker legend remain. Static compact boards retain their image description.

## Tactical guidance
Store a short sentence per special id in the catalogue UI and show it in a clearly labelled tip panel on each detail page. Tips must follow the implemented movement rule and avoid implying engine changes.

## Trade-offs
Local component state makes exploration isolated and disposable, with no persistence or impact on live play. Reusing `legalMoves` and `applyLegalMove` avoids duplicating legality. Compact cards stay static because they are links and are intended for scanning; visitors can open a detail page to try the piece.

## Compatibility
No engine, setup, save format, catalogue version, or route changes. Existing root and GitHub Pages hash routes remain unchanged.
