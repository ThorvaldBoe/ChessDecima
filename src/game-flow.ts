import { applyLegalMove, currentPosition, legalMoves, undoLastMove } from "./engine/game";
import type { GameMove, GameState } from "./engine/game-model";
import { squareName, type Color } from "./engine/setup";
import type { GameMode } from "./saved-session";

export function isDirectPlayerTurn(mode: GameMode, human: Color, sideToMove: Color): boolean {
  return mode === "pass-and-play" || human === sideToMove;
}

export function shouldRequestBotReply(mode: GameMode, gameOngoing: boolean): boolean {
  return mode === "computer" && gameOngoing;
}

export function chooseBaselineMove(game: GameState): GameMove | undefined {
  const moves = legalMoves(game);
  if (moves.length === 0) return undefined;
  // Stable and reproducible for a given setup and ply. This stream is bot-local;
  // it does not participate in setup generation.
  let state = (game.setup.seed ^ Math.imul(game.history.length, 0x9e3779b1) ^ 0xa511e9b3) >>> 0;
  state ^= state << 13;
  state ^= state >>> 17;
  state ^= state << 5;
  return moves[(state >>> 0) % moves.length];
}

export function applyBaselineReply(game: GameState): GameState {
  const move = chooseBaselineMove(game);
  return move ? applyLegalMove(game, move) : game;
}

export function undoHumanDecision(game: GameState, human: Color): GameState {
  let result = game;
  if (result.history.length <= 1) return result;
  if (currentPosition(result).sideToMove === human) result = undoLastMove(result);
  if (result.history.length > 1 && currentPosition(result).sideToMove !== human) result = undoLastMove(result);
  return result;
}

export function formatMove(move: GameMove): string {
  const special = move.special === "castle-queen-side" ? "O-O-O" : move.special === "castle-king-side" ? "O-O" : "";
  if (special) return special;
  const suffix = move.promotion ? `=${move.promotion}` : "";
  return `${squareName(move.from)}-${squareName(move.to)}${suffix}`;
}

export function isCurrentBotReply(reply: { readonly id: number; readonly revision: number }, current: { readonly id: number; readonly revision: number }): boolean {
  return reply.id === current.id && reply.revision === current.revision;
}
