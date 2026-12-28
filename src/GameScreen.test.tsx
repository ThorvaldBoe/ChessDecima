import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GameScreen } from "./GameScreen";

describe("game screen setup and turn cues", () => {
  it("places setup before the board and secondary controls in the responsive layout", () => {
    const html = renderToStaticMarkup(createElement(GameScreen));
    expect(html.indexOf("game-setup-card")).toBeLessThan(html.indexOf("game-board-panel"));
    expect(html.indexOf("game-board-panel")).toBeLessThan(html.indexOf("game-controls"));
    expect(html).toContain("Choose a mode and start the game.");
    expect(html).toContain("Start the game to see your moves here.");
    expect(html).toContain("<summary>Setup seed</summary>");
    expect(html).toContain('id="bot-strength"');
    expect(html).toContain('id="game-mode"');
    expect(html).toContain("Pass and play");
    expect(html).toContain('id="game-seed"');
    expect(html).toContain("Generate random seed");
    expect(html).not.toContain("Next seed");
    expect(html).not.toContain("Piece catalogue</label>");
    expect(html).not.toContain('id="catalogue-version"');
    expect(html).not.toContain('class="turn-pill"');
    expect((html.match(/class="turn-guidance"/g) ?? [])).toHaveLength(1);
    expect(html).toContain('class="control-card move-history-card"');
    expect(html).not.toContain("Preset: casual");
    expect(html).not.toContain("Search uses bounded engine-legal moves");
  });
});
