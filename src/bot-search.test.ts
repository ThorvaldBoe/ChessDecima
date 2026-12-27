import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { GameScreen } from "./GameScreen";
import { BOT_PRESETS, chooseBotMove } from "./bot-search";
import { createGame, legalMoves } from "./engine/game";
import { createSetup, type PiecePlacement } from "./engine/setup";

function fixtureGame(pieces: readonly PiecePlacement[], sideToMove: "white" | "black" = "white") {
  return createGame({ ...createSetup(17), sideToMove, pieces });
}

const kings: readonly PiecePlacement[] = [
  { id: "wk", color: "white", type: "king", square: { file: "f", rank: 1 } },
  { id: "bk", color: "black", type: "king", square: { file: "f", rank: 10 } },
];

describe("local opponent search", () => {
  it("returns deterministic legal moves for every preset", () => {
    const game = createGame(createSetup(42));
    for (const strength of ["beginner", "casual", "challenging", "expert"] as const) {
      const first = chooseBotMove(game, strength);
      expect(first).toEqual(chooseBotMove(game, strength));
      expect(legalMoves(game)).toContainEqual(first.move);
      expect(first.nodes).toBeLessThanOrEqual(BOT_PRESETS[strength].nodeBudget);
    }
    expect(BOT_PRESETS.expert).toEqual({ depth: 3, nodeBudget: 1_200 });
  });

  it("takes an immediate free queen when evaluating root choices", () => {
    const game = fixtureGame([
      ...kings,
      { id: "wq", color: "white", type: "queen", square: { file: "d", rank: 5 } },
      { id: "bq", color: "black", type: "queen", square: { file: "d", rank: 7 } },
    ]);
    const result = chooseBotMove(game, "casual");
    expect(result.move).toMatchObject({ from: { file: "d", rank: 5 }, to: { file: "d", rank: 7 }, kind: "capture" });
  });

  it("returns no move in a checkmated position", () => {
    const game = fixtureGame([
      { id: "wk", color: "white", type: "king", square: { file: "c", rank: 9 } },
      { id: "bk", color: "black", type: "king", square: { file: "a", rank: 10 } },
      { id: "wr", color: "white", type: "rook", square: { file: "a", rank: 1 } },
    ], "black");
    expect(chooseBotMove(game, "challenging").move).toBeUndefined();
  });

  it("exposes strength selection in the game setup", () => {
    const markup = renderToStaticMarkup(createElement(GameScreen));
    expect(markup).toContain("id=\"bot-strength\"");
    expect(markup).toContain("for=\"bot-strength\">Difficulty</label>");
    expect(markup).toContain("Looks one move ahead.");
    expect(markup).toContain("Start game");
    expect(markup).toContain("Larger touch board");
    for (const label of ["Beginner", "Casual", "Challenging", "Expert"]) expect(markup).toContain(`>${label}</option>`);
    expect(markup).not.toContain("two-ply search");
  });
});
