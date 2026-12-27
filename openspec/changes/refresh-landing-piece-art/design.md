# Design: landing page, piece illustrations and Expert preset

## Landing page
Keep the setup engine, seed input and hash routes. Use a masthead with navigation and a high-contrast Play now link, then a two-column hero with concise product framing and a square board preview. Below it, add a short three-step explanation, the current shared special pair with catalogue links, and a final Play now action. Keep seed controls available with the starting army. Use a CSS grid for the preview board so the ten board columns and ten ranks remain square while coordinate gutters reserve equal top/left space.

The full site stays a single static React app. At narrow widths, stack the hero and explanatory sections, keep the board within the viewport, and make every call-to-action and catalogue link touch-sized. The same generated setup and existing versioned play URL continue to drive both play actions.

## Piece illustrations
Create one typed `PieceIllustration` SVG system for all six orthodox pieces and eight current specials. Draw recognizable orthodox silhouettes and distinct original special motifs over a shared sculpted base. Use light/dark CSS variables for high contrast, `viewBox` scaling, and `aria-hidden` SVGs; surrounding board cells and catalogue text remain the accessible source of names. Use the same shapes in the preview, live game, catalogue cards and detail views. Remove character discs from piece tokens.

## Difficulty
Add `expert` to `BotStrength` and define it as depth 3 with a 1,200-node budget. The existing deterministic search, node accounting, worker, and legal move application remain authoritative. The UI displays the four short names only under a `Difficulty` label. Extend worker message validation and saved-session parsing so Expert works after reload; the save schema remains version 1 because the envelope shape is unchanged and all older strength IDs remain supported.

## Tradeoffs and checks
Inline SVG adds authored path data but no runtime dependencies or asset loading. Keep special forms distinct without pretending they represent different game rules. A 1,200-node three-ply preset gives a meaningful added search level while retaining a fixed ceiling; actual strength is not guaranteed or rated. Test the node limit, deterministic legal replies, responsive board dimensions, all 14 illustrations, and save recovery. Inspect browser render at desktop and mobile widths.
