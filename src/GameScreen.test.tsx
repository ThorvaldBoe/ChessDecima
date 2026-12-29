import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GameScreen } from "./GameScreen";
import { CATALOGUE_V1_VERSION, SPECIAL_CATALOGUE, findSpecialPiece } from "./engine/catalogue";
import { createSetup } from "./engine/setup";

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

  it.each([
    ["catalogue-v2", "catalogue-v2" as const],
    ["catalogue-v1", CATALOGUE_V1_VERSION],
  ])("explains exactly the active pair for %s", (_label, catalogueVersion) => {
    const seed = 42;
    const setup = createSetup(seed, { catalogueVersion });
    const html = renderToStaticMarkup(<GameScreen initialSeed={seed} initialCatalogueVersion={catalogueVersion} preferSharedSetup />);

    expect((html.match(/class="game-special-item"/g) ?? [])).toHaveLength(2);
    for (const id of setup.activeSpecialTypes) {
      const piece = findSpecialPiece(id);
      expect(html).toContain(`<strong>${piece.name}</strong>`);
      expect(html).toContain(renderToStaticMarkup(createElement("span", null, piece.movementDescription)));
    }
    for (const piece of SPECIAL_CATALOGUE.filter((entry) => !setup.activeSpecialTypes.some((id) => id === entry.id))) {
      expect(html).not.toContain(`<strong>${piece.name}</strong>`);
    }
  });
});
