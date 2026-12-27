# Design: distinct Jester silhouette

Redraw only the Jester's SVG top as a compact two-horn cap. Use unequal curved horns that turn outward, with a bell at each tip and a small central seam or diamond detail. This gives the icon the familiar fool's cap profile while keeping a strong silhouette at board scale. Keep the existing shared pedestal, strokes, palette and `viewBox` so white and black rendering stays consistent with the current art system.

The Queen remains the only piece with the symmetric three-orb crown. Avoid adding text badges or color-only distinctions. A focused component test will assert the Jester's unique path and bell geometry and confirm its rendered SVG differs from the Queen's; existing shared-component coverage verifies the artwork is used across all current surfaces.

This is a visual-only, reversible update. It does not alter the catalogue version, gameplay rules, routes, seed setup or save format.
