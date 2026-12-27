import { currentPosition, legalMoves } from "./engine/game";
import type { GameMove, GamePosition, GameState } from "./engine/game-model";
import { applyMoveUnchecked, getLegalMoves, hasLegalMove, isKingInCheck } from "./engine/legal";
import type { Color, PiecePlacement, PieceType } from "./engine/setup";
import { BOARD_FILES } from "./engine/setup";

export type BotStrength = "beginner" | "casual" | "challenging" | "expert";
export interface BotSearchResult {
  readonly move?: GameMove;
  readonly nodes: number;
  readonly depth: number;
}

interface Preset { readonly depth: number; readonly nodeBudget: number }
export const BOT_PRESETS: Readonly<Record<BotStrength, Preset>> = {
  beginner: { depth: 0, nodeBudget: 1 },
  casual: { depth: 1, nodeBudget: 120 },
  challenging: { depth: 2, nodeBudget: 360 },
  expert: { depth: 3, nodeBudget: 1_200 },
};

const MATE_SCORE = 100_000;
const MATERIAL: Readonly<Record<PieceType, number>> = {
  pawn: 100, knight: 320, bishop: 330, rook: 500, queen: 900, king: 0,
  archer: 350, jester: 350, lancer: 350, rider: 350, scout: 350, sentinel: 350, spearman: 350, acrobat: 350,
};
const sign = (color: Color) => color === "white" ? 1 : -1;

function isBareKings(position: GamePosition): boolean {
  return position.pieces.length === 2 && position.pieces.every((piece) => piece.type === "king");
}

function positionalBonus(piece: PiecePlacement): number {
  const file = BOARD_FILES.indexOf(piece.square.file);
  const center = 4.5 - Math.abs(file - 4.5) + 4.5 - Math.abs(piece.square.rank - 5.5);
  const centerBonus = Math.round(center * (piece.type === "pawn" ? 1 : 2));
  if (piece.type !== "pawn") return centerBonus;
  const advance = piece.color === "white" ? piece.square.rank - 2 : 9 - piece.square.rank;
  return centerBonus + Math.max(0, advance) * 3;
}

function evaluate(position: GamePosition): number {
  let score = 0;
  for (const piece of position.pieces) score += sign(piece.color) * (MATERIAL[piece.type] + positionalBonus(piece));
  if (isKingInCheck(position, "white")) score -= 35;
  if (isKingInCheck(position, "black")) score += 35;
  return score * sign(position.sideToMove);
}

function moveOrder(position: GamePosition, moves: readonly GameMove[]): GameMove[] {
  const occupied = new Map(position.pieces.map((piece) => [`${piece.square.file}${piece.square.rank}`, piece]));
  return moves.map((move, index) => {
    const target = occupied.get(`${move.to.file}${move.to.rank}`);
    const attacker = occupied.get(`${move.from.file}${move.from.rank}`);
    const captureValue = target ? (MATERIAL[target.type] ?? 0) + 20 : move.special === "en-passant" ? 120 : 0;
    const promotionValue = move.promotion ? (MATERIAL[move.promotion] ?? 0) : 0;
    const attackerCost = attacker ? MATERIAL[attacker.type] ?? 0 : 0;
    return { move, index, score: captureValue * 10 + promotionValue * 8 - attackerCost };
  }).sort((a, b) => b.score - a.score || a.index - b.index).map(({ move }) => move);
}

interface SearchContext {
  readonly activeSpecialTypes: GameState["activeSpecialTypes"];
  readonly ruleset: GameState["ruleset"];
  readonly nodeBudget: number;
  nodes: number;
}

function search(position: GamePosition, depth: number, alphaStart: number, beta: number, ply: number, context: SearchContext): number {
  if (depth <= 0 || context.nodes >= context.nodeBudget) {
    const checked = isKingInCheck(position, position.sideToMove);
    if (position.halfmoveClock >= context.ruleset.halfmoveLimit || isBareKings(position)) return 0;
    if (!hasLegalMove(position, context.activeSpecialTypes, context.ruleset)) return checked ? -MATE_SCORE + ply : 0;
    return evaluate(position);
  }
  const moves = getLegalMoves(position, context.activeSpecialTypes, context.ruleset);
  if (moves.length === 0) return isKingInCheck(position, position.sideToMove) ? -MATE_SCORE + ply : 0;
  if (position.halfmoveClock >= context.ruleset.halfmoveLimit || isBareKings(position)) return 0;

  context.nodes += 1;
  let alpha = alphaStart;
  let best = -Infinity;
  for (const move of moveOrder(position, moves)) {
    if (context.nodes >= context.nodeBudget) break;
    const next = applyMoveUnchecked(position, move, context.ruleset);
    const score = -search(next, depth - 1, -beta, -alpha, ply + 1, context);
    if (score > best) best = score;
    if (score > alpha) alpha = score;
    if (alpha >= beta) break;
  }
  return best === -Infinity ? evaluate(position) : best;
}

export function chooseBotMove(game: GameState, strength: BotStrength): BotSearchResult {
  const rootMoves = legalMoves(game);
  if (rootMoves.length === 0) return { nodes: 0, depth: BOT_PRESETS[strength].depth };
  const preset = BOT_PRESETS[strength];
  if (strength === "beginner") {
    let value = (game.setup.seed ^ Math.imul(game.history.length, 0x9e3779b1) ^ 0xa511e9b3) >>> 0;
    value ^= value << 13; value ^= value >>> 17; value ^= value << 5;
    return { move: rootMoves[(value >>> 0) % rootMoves.length], nodes: 1, depth: 0 };
  }

  const initial = currentPosition(game);
  const context: SearchContext = { activeSpecialTypes: game.activeSpecialTypes, ruleset: game.ruleset, nodeBudget: preset.nodeBudget, nodes: 0 };
  let bestMove = rootMoves[0]!;
  let bestScore = -Infinity;
  let alpha = -Infinity;
  const ordered = moveOrder(initial, rootMoves);
  for (let index = 0; index < ordered.length; index += 1) {
    const move = ordered[index]!;
    const next = applyMoveUnchecked(initial, move, game.ruleset);
    const remainingMoves = ordered.length - index;
    const quota = Math.max(1, Math.ceil((preset.nodeBudget - context.nodes) / remainingMoves));
    const branch: SearchContext = { activeSpecialTypes: context.activeSpecialTypes, ruleset: context.ruleset, nodeBudget: quota, nodes: 0 };
    const score = -search(next, preset.depth - 1, -Infinity, -alpha, 1, branch);
    context.nodes = Math.min(preset.nodeBudget, context.nodes + Math.max(1, branch.nodes));
    if (score > bestScore) { bestScore = score; bestMove = move; }
    if (score > alpha) alpha = score;
  }
  return { move: bestMove, nodes: Math.min(context.nodes, preset.nodeBudget), depth: preset.depth };
}
