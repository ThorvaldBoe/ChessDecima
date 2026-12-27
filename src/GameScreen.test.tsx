import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GameScreen } from "./GameScreen";

describe("game screen setup and turn cues", () => {
  it("places setup before the board and secondary controls in the responsive layout", () => {
    const html = renderToStaticMarkup(createElement(GameScreen));
    expect(html.indexOf("game-setup-card")).toBeLessThan(html.indexOf("game-board-panel"));
    expect(html.indexOf("game-board-panel")).toBeLessThan(html.indexOf("game-controls"));
    expect(html).toContain("Choose your side and settings, then start the game.");
    expect(html).toContain("Start the game to see your moves here.");
    expect(html).not.toContain("Preset: casual");
    expect(html).not.toContain("Search uses bounded engine-legal moves");
  });
});
