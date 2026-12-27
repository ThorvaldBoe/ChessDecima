## Context

Each guide currently renders a 10×10 grid and places quiet dots or capture rings in the marked squares. Coordinate lists exist in copy, but the board itself has no coordinate axes. Edge destinations therefore have no visible square reference.

## Decisions

- Wrap the example grid in a square frame with a narrow rank-label column and file-label row. Keep all 100 board cells square within the remaining inner area.
- Mark guide boards as one accessible image with a description that identifies orientation and the source square; keep the exact destination list in the adjacent guide copy or catalogue card.
- Explicitly center destination markers and capture artwork in their cells. Labels sit outside the grid so they do not overlap indicators.
- Keep the existing legal move calculation and source-square examples unchanged.

## Trade-offs

Axes reduce the diagram's board area slightly, especially on compact catalogue cards. Labels remain small but readable, and the coordinate list remains available in the card text.

## Risks

Extra labels may distort the grid if the wrapper's aspect ratio is not maintained. Use a square outer frame with a fixed label gutter and a square 10×10 inner grid; cover all files and ranks in a focused render regression.
