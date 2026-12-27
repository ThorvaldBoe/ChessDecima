import { generatePseudoMoves, type MoveKind } from "./movement";
import { BOARD_FILES, BOARD_SIZE, type Color, type PiecePlacement, type PieceType, type Square } from "./setup";
import type { CastlingRights, GameMove, GamePosition, SpecialMove } from "./game-model";
import type { Ruleset } from "./ruleset";

const PROMOTION_ORTHODOX: readonly ("queen" | "rook" | "bishop" | "knight")[] = ["queen", "rook", "bishop", "knight"];

function opposite(color: Color): Color { return color === "white" ? "black" : "white"; }
function startRank(color: Color): number { return color === "white" ? 2 : 9; }
function lastRank(color: Color): number { return color === "white" ? BOARD_SIZE : 1; }
function direction(color: Color): number { return color === "white" ? 1 : -1; }
function homeRank(color: Color): number { return color === "white" ? 1 : BOARD_SIZE; }
function fileIndex(square: Square): number { return BOARD_FILES.indexOf(square.file); }
function sameSquare(a: Square, b: Square): boolean { return a.file === b.file && a.rank === b.rank; }
function at(pieces: readonly PiecePlacement[], square: Square): PiecePlacement | undefined {
  return pieces.find((piece) => sameSquare(piece.square, square));
}
function makeSquare(file: number, rank: number): Square | undefined {
  const name = BOARD_FILES[file];
  if (!name || rank < 1 || rank > BOARD_SIZE) return undefined;
  return { file: name, rank };
}

function allowedPromotions(activeSpecialTypes: readonly string[], ruleset: Ruleset): readonly Exclude<PieceType, "pawn" | "king">[] {
  return ruleset.activeSpecialPromotion
    ? [...PROMOTION_ORTHODOX, ...activeSpecialTypes as Exclude<PieceType, "pawn" | "king">[]]
    : [...PROMOTION_ORTHODOX];
}

function pawnMoves(position: GamePosition, pawn: PiecePlacement, activeSpecialTypes: readonly string[], ruleset: Ruleset): GameMove[] {
  const moves: GameMove[] = [];
  const step = direction(pawn.color);
  const sourceFile = fileIndex(pawn.square);
  const pushMove = (to: Square, kind: MoveKind, special?: SpecialMove) => {
    const promo = pawn.type === "pawn" && to.rank === lastRank(pawn.color);
    if (promo) {
      for (const promotion of allowedPromotions(activeSpecialTypes, ruleset)) {
        moves.push({ from: pawn.square, to, kind, promotion, ...(special ? { special } : {}) });
      }
    } else {
      moves.push({ from: pawn.square, to, kind, ...(special ? { special } : {}) });
    }
  };

  const oneForward = makeSquare(sourceFile, pawn.square.rank + step);
  if (oneForward && !at(position.pieces, oneForward)) {
    pushMove(oneForward, "quiet");
    const canAdvanceFurther = pawn.square.rank === startRank(pawn.color) && !position.movedPawnIds.includes(pawn.id);
    if (canAdvanceFurther) {
      for (const distance of ruleset.pawnFirstMoveDistances) {
        if (distance <= 1) continue;
        const target = makeSquare(sourceFile, pawn.square.rank + step * distance);
        if (!target) continue;
        let clear = true;
        for (let offset = 2; offset <= distance; offset += 1) {
          const traversed = makeSquare(sourceFile, pawn.square.rank + step * offset);
          if (!traversed || at(position.pieces, traversed)) { clear = false; break; }
        }
        if (clear) pushMove(target, "quiet");
      }
    }
  }

  for (const fileDelta of [-1, 1]) {
    const target = makeSquare(sourceFile + fileDelta, pawn.square.rank + step);
    if (!target) continue;
    const occupant = at(position.pieces, target);
    if (occupant && occupant.color !== pawn.color && occupant.type !== "king") pushMove(target, "capture");
  }

  if (ruleset.extendedEnPassant && position.enPassant && position.enPassant.pawnColor !== pawn.color) {
    const advancedPawn = position.pieces.find((piece) => piece.id === position.enPassant?.pawnId);
    if (advancedPawn?.type === "pawn" && sameSquare(advancedPawn.square, position.enPassant.pawnSquare)) {
      for (const target of position.enPassant.crossedSquares) {
        if (at(position.pieces, target)) continue;
        if (Math.abs(fileIndex(target) - sourceFile) === 1 && target.rank === pawn.square.rank + step) {
          pushMove(target, "capture", "en-passant");
        }
      }
    }
  }
  return moves;
}

function emptyCastlePath(position: GamePosition, king: PiecePlacement, rook: PiecePlacement): boolean {
  const min = Math.min(fileIndex(king.square), fileIndex(rook.square));
  const max = Math.max(fileIndex(king.square), fileIndex(rook.square));
  for (let file = min + 1; file < max; file += 1) {
    const square = makeSquare(file, king.square.rank);
    if (square && at(position.pieces, square)) return false;
  }
  return true;
}

function relocateKing(position: GamePosition, king: PiecePlacement, target: Square): GamePosition {
  return { ...position, pieces: position.pieces.map((piece) => piece.id === king.id ? { ...piece, square: target } : piece) };
}

function castleMoves(position: GamePosition, ruleset: Ruleset): GameMove[] {
  const color = position.sideToMove;
  const rank = homeRank(color);
  const king = position.pieces.find((piece) => piece.color === color && piece.type === "king" && piece.square.file === "f" && piece.square.rank === rank);
  if (!king || isSquareAttacked(position, king.square, opposite(color))) return [];
  const rights = position.castlingRights[color];
  const results: GameMove[] = [];
  const options = [
    { allowed: rights.queenSide, rookFile: "a" as const, targetFile: "c" as const, rookTargetFile: "d" as const, special: "castle-queen-side" as const, path: ["e", "d", "c"] as const },
    { allowed: rights.kingSide, rookFile: "j" as const, targetFile: "i" as const, rookTargetFile: "h" as const, special: "castle-king-side" as const, path: ["g", "h", "i"] as const },
  ];
  for (const option of options) {
    if (!option.allowed) continue;
    const rook = position.pieces.find((piece) => piece.color === color && piece.type === "rook" && piece.square.file === option.rookFile && piece.square.rank === rank);
    if (!rook || !emptyCastlePath(position, king, rook)) continue;
    const target: Square = { file: option.targetFile, rank };
    let safe = true;
    for (const file of option.path.slice(0, -1)) {
      const transit: Square = { file, rank };
      if (isSquareAttacked(relocateKing(position, king, transit), transit, opposite(color))) { safe = false; break; }
    }
    if (!safe) continue;
    const candidate: GameMove = { from: king.square, to: target, kind: "quiet", special: option.special };
    const final = applyMoveUnchecked(position, candidate, ruleset);
    if (!isKingInCheck(final, color)) results.push(candidate);
  }
  return results;
}

export function generatePseudoLegalMoves(position: GamePosition, activeSpecialTypes: readonly string[], ruleset: Ruleset): readonly GameMove[] {
  const result: GameMove[] = [];
  for (const piece of position.pieces) {
    if (piece.color !== position.sideToMove) continue;
    if (piece.type === "pawn") {
      result.push(...pawnMoves(position, piece, activeSpecialTypes, ruleset));
      continue;
    }
    for (const candidate of generatePseudoMoves(piece, position.pieces)) {
      const occupant = at(position.pieces, candidate.to);
      if (occupant?.type === "king") continue;
      result.push({ from: candidate.from, to: candidate.to, kind: candidate.kind });
    }
  }
  if (ruleset.longCastling) result.push(...castleMoves(position, ruleset));
  return result;
}

function cloneRights(rights: CastlingRights): { white: { queenSide: boolean; kingSide: boolean }; black: { queenSide: boolean; kingSide: boolean } } {
  return {
    white: { ...rights.white },
    black: { ...rights.black },
  };
}

function revokeRookRight(rights: ReturnType<typeof cloneRights>, color: Color, square: Square): void {
  if (square.rank !== homeRank(color)) return;
  if (square.file === "a") rights[color].queenSide = false;
  if (square.file === "j") rights[color].kingSide = false;
}

export function applyMoveUnchecked(position: GamePosition, move: GameMove, ruleset: Ruleset): GamePosition {
  const moving = at(position.pieces, move.from);
  if (!moving || moving.color !== position.sideToMove) throw new Error("Move source does not contain a piece of the moving side.");
  const castle = move.special === "castle-queen-side" || move.special === "castle-king-side";
  let captured = move.special === "en-passant"
    ? position.pieces.find((piece) => piece.id === position.enPassant?.pawnId)
    : at(position.pieces, move.to);
  if (castle) captured = undefined;
  const removedIds = new Set([moving.id, ...(captured ? [captured.id] : [])]);
  let pieces: PiecePlacement[] = position.pieces.filter((piece) => !removedIds.has(piece.id)).map((piece) => ({ ...piece, square: { ...piece.square } }));
  pieces.push({ ...moving, type: move.promotion ?? moving.type, square: { ...move.to } });

  if (castle) {
    const color = moving.color;
    const rank = homeRank(color);
    const queenSide = move.special === "castle-queen-side";
    const rookFrom: Square = { file: queenSide ? "a" : "j", rank };
    const rookTo: Square = { file: queenSide ? "d" : "h", rank };
    const rook = position.pieces.find((piece) => piece.color === color && piece.type === "rook" && sameSquare(piece.square, rookFrom));
    if (!rook) throw new Error("Castling rook is unavailable.");
    pieces = pieces.filter((piece) => piece.id !== rook.id);
    pieces.push({ ...rook, square: rookTo });
  }

  const rights = cloneRights(position.castlingRights);
  if (moving.type === "king") rights[moving.color] = { queenSide: false, kingSide: false };
  if (moving.type === "rook") revokeRookRight(rights, moving.color, moving.square);
  if (captured?.type === "rook") revokeRookRight(rights, captured.color, captured.square);

  const movedPawnIds = new Set(position.movedPawnIds);
  let enPassant: GamePosition["enPassant"];
  if (moving.type === "pawn") {
    movedPawnIds.add(moving.id);
    const distance = Math.abs(move.to.rank - move.from.rank);
    const firstMove = moving.square.rank === startRank(moving.color) && !position.movedPawnIds.includes(moving.id);
    if (ruleset.extendedEnPassant && firstMove && distance > 1) {
      const crossedSquares: Square[] = [];
      for (let offset = 1; offset < distance; offset += 1) crossedSquares.push({ file: moving.square.file, rank: moving.square.rank + direction(moving.color) * offset });
      enPassant = { pawnId: moving.id, pawnColor: moving.color, pawnSquare: { ...move.to }, crossedSquares };
    }
  }
  return {
    pieces,
    sideToMove: opposite(position.sideToMove),
    castlingRights: rights,
    movedPawnIds: [...movedPawnIds].sort(),
    ...(enPassant ? { enPassant } : {}),
    halfmoveClock: moving.type === "pawn" || captured ? 0 : position.halfmoveClock + 1,
  };
}

export function isSquareAttacked(position: GamePosition, target: Square, byColor: Color): boolean {
  const defender = opposite(byColor);
  const occupants = position.pieces.filter((piece) => !sameSquare(piece.square, target));
  const targetKing: PiecePlacement = { id: "__attack_target__", color: defender, type: "king", square: target };
  const attackPosition = [...occupants, targetKing];
  for (const piece of occupants) {
    if (piece.color !== byColor) continue;
    if (piece.type === "pawn") {
      const attackRank = piece.square.rank + direction(piece.color);
      if (target.rank === attackRank && Math.abs(fileIndex(target) - fileIndex(piece.square)) === 1) return true;
      continue;
    }
    if (generatePseudoMoves(piece, attackPosition).some((move) => move.kind === "capture" && sameSquare(move.to, target))) return true;
  }
  return false;
}

export function kingSquare(position: GamePosition, color: Color): Square {
  const king = position.pieces.find((piece) => piece.color === color && piece.type === "king");
  if (!king) throw new Error(`Position has no ${color} king.`);
  return king.square;
}

export function isKingInCheck(position: GamePosition, color: Color): boolean {
  return isSquareAttacked(position, kingSquare(position, color), opposite(color));
}

export function getLegalMoves(position: GamePosition, activeSpecialTypes: readonly string[], ruleset: Ruleset): readonly GameMove[] {
  const mover = position.sideToMove;
  const legal: GameMove[] = [];
  for (const move of generatePseudoLegalMoves(position, activeSpecialTypes, ruleset)) {
    const next = applyMoveUnchecked(position, move, ruleset);
    if (!isKingInCheck(next, mover)) legal.push(move);
  }
  return legal;
}

export function hasLegalMove(position: GamePosition, activeSpecialTypes: readonly string[], ruleset: Ruleset): boolean {
  const mover = position.sideToMove;
  for (const move of generatePseudoLegalMoves(position, activeSpecialTypes, ruleset)) {
    const next = applyMoveUnchecked(position, move, ruleset);
    if (!isKingInCheck(next, mover)) return true;
  }
  return false;
}

export function legalEnPassantTargets(position: GamePosition, activeSpecialTypes: readonly string[], ruleset: Ruleset): readonly Square[] {
  if (!ruleset.extendedEnPassant || !position.enPassant) return [];
  const candidates = position.pieces
    .filter((piece) => piece.color === position.sideToMove && piece.type === "pawn")
    .flatMap((pawn) => pawnMoves(position, pawn, activeSpecialTypes, ruleset))
    .filter((move) => move.special === "en-passant");
  return candidates.filter((move) => !isKingInCheck(applyMoveUnchecked(position, move, ruleset), position.sideToMove)).map((move) => move.to);
}
