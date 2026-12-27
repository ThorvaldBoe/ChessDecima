## Context

The landing page currently places its seed form after the how-to section, while the setup preview is in the hero. Move guides render exact legal destinations but only describe dots and rings. Catalogue cards place a miniature board beside a full movement paragraph. The game screen renders its board before setup and bundles setup, history and sharing in one sidebar.

## Decisions

- Move the existing seed form directly below the setup preview in the hero board panel. Reduce vertical section padding modestly and let the featured cards use the space previously shared with the seed form.
- Derive human-readable quiet and capture destination lists from the same legal move map that paints each guide. Keep the source square in the copy and label each group; do not hard-code destinations.
- In catalogue cards, present the piece name and diagram as the first visual anchors and shorten/de-emphasize the movement sentence. Keep exact destination lists available in the catalogue card guide.
- Split the game setup card from secondary history/share controls in the markup. At desktop widths, preserve the board-left/setup-right composition with CSS grid areas. At narrow widths, order setup first, board second and secondary controls after it.
- Keep the live turn status visible near the board and add a short actionable cue to the setup/control area. Show useful empty-history text before the first move. Remove the low-value preset implementation note while retaining difficulty hints where users choose a level.
- Preserve keyboard order matching the visual phone order and retain existing accessible board and button labels.

## Trade-offs

Destination text can be long for pieces with many moves. Keep it compact, use abbreviated square notation, and allow wrapping. At card size, the board remains small; the displayed destinations provide precise reading.

## Risks

CSS grid order can diverge from keyboard order. The setup card is moved in the DOM before the board rather than visually reordered alone. Desktop layout may use grid placement around that DOM order, and mobile order remains setup, board, then secondary controls.
