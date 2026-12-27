import { describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { GameScreen } from "./GameScreen";
import { applyLegalMove, createGame, legalMoves, moveHistory } from "./engine/game";
import { createSetup } from "./engine/setup";
import { applyBaselineReply, chooseBaselineMove, formatMove, isCurrentBotReply, undoHumanDecision } from "./game-flow";

describe("baseline browser game flow", () => {
  it("chooses a deterministic legal move", () => {
    const game = createGame(createSetup(42));
    expect(chooseBaselineMove(game)).toEqual(chooseBaselineMove(game));
    expect(legalMoves(game)).toContainEqual(chooseBaselineMove(game));
  });

  it("undoes a human move and its opponent reply together", () => {
    const initial = createGame(createSetup(42));
    const humanMove = legalMoves(initial)[0]!;
    const afterHuman = applyLegalMove(initial, humanMove);
    const afterReply = applyBaselineReply(afterHuman);
    expect(moveHistory(undoHumanDecision(afterReply, "white"))).toHaveLength(0);
  });

  it("undoes an opening opponent move when the human is black", () => {
    const initial = createGame(createSetup(42));
    const afterOpening = applyBaselineReply(initial);
    expect(moveHistory(undoHumanDecision(afterOpening, "black"))).toHaveLength(0);
  });

  it("formats coordinate moves", () => {
    expect(formatMove({ from: { file: "e", rank: 2 }, to: { file: "e", rank: 5 }, kind: "quiet" })).toBe("e2-e5");
  });

  it("rejects obsolete worker replies", () => {
    expect(isCurrentBotReply({ id: 4, revision: 8 }, { id: 4, revision: 8 })).toBe(true);
    expect(isCurrentBotReply({ id: 3, revision: 8 }, { id: 4, revision: 8 })).toBe(false);
    expect(isCurrentBotReply({ id: 4, revision: 7 }, { id: 4, revision: 8 })).toBe(false);
  });

  it("renders one accessible control for every board square", () => {
    const markup = renderToStaticMarkup(createElement(GameScreen));
    expect(markup.match(/role="gridcell"/g)).toHaveLength(100);
    expect(markup).toContain("aria-label=\"Chess Decima game board\"");
    expect(markup).toContain("Choose a side to begin");
  });
});
