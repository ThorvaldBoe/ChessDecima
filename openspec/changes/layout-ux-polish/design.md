# Design: layout and UX polish

## Catalogue and move guides
Retain existing coordinate axes on compact and interactive guide boards, increase their legibility on full-size guides and preserve a smaller but readable scale on compact cards. Give each catalogue card a larger square diagram and use one text column with the piece name first, a short rule second, then distinct quiet and capture coordinate groups. Use grid rows that stretch uniformly so each row of cards aligns.

## Landing hero
Reduce the desktop hero column gap and the narrow viewport gap while preserving the existing stacked layout. Keep the board, seed controls and hero action in the same section.

## Game setup and status
Keep side selection and difficulty visible with the primary Start game action. Move catalogue version and seed into a native, keyboard-operable disclosure with a short label. Preserve their current values, validation and disabled-during-game behavior. Keep one turn/status and next-action block in the setup card; remove the repeated status pill beside the board title. Emphasize move history through its heading, accent and move rows without changing move notation or ordering.

## Responsive behavior and trade-offs
The compact setup disclosure reduces the initial phone page height while exposing advanced options with one clear action. Desktop uses the same accessible disclosure to avoid separate content paths. Catalogue card coordinate groups wrap rather than clipping at narrow widths. No dependencies or engine changes are needed.
