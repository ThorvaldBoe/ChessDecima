import { BOARD_FILES, BOARD_SIZE, type PiecePlacement, type PieceType, type Square } from "./setup";

export type MoveKind = "quiet" | "capture";

export interface MoveCandidate {
  readonly from: Square;
  readonly to: Square;
  readonly pieceType: PieceType;
  readonly kind: MoveKind;
}

interface Offset { readonly file: number; readonly rank: number }
interface RayRule {
  readonly directions: readonly Offset[];
  readonly maxDistance: number;
  readonly quietDistances: readonly number[];
  readonly captureDistances: readonly number[];
}
interface LeapRule { readonly offsets: readonly Offset[] }
type MovementRule = { readonly kind: "rays"; readonly rules: readonly RayRule[] } | { readonly kind: "leaps"; readonly rules: readonly LeapRule[] };

const ORTHOGONAL: readonly Offset[] = [{ file: 0, rank: 1 }, { file: 1, rank: 0 }, { file: 0, rank: -1 }, { file: -1, rank: 0 }];
const DIAGONAL: readonly Offset[] = [{ file: 1, rank: 1 }, { file: 1, rank: -1 }, { file: -1, rank: -1 }, { file: -1, rank: 1 }];
const EIGHT: readonly Offset[] = [...ORTHOGONAL, ...DIAGONAL];
const KNIGHT: readonly Offset[] = [
  { file: 1, rank: 2 }, { file: 2, rank: 1 }, { file: 2, rank: -1 }, { file: 1, rank: -2 },
  { file: -1, rank: -2 }, { file: -2, rank: -1 }, { file: -2, rank: 1 }, { file: -1, rank: 2 },
];
const RIDER: readonly Offset[] = [
  { file: 1, rank: 3 }, { file: 3, rank: 1 }, { file: 3, rank: -1 }, { file: 1, rank: -3 },
  { file: -1, rank: -3 }, { file: -3, rank: -1 }, { file: -3, rank: 1 }, { file: -1, rank: 3 },
];
const SENTINEL: readonly Offset[] = [
  { file: 0, rank: 2 }, { file: 2, rank: 0 }, { file: 0, rank: -2 }, { file: -2, rank: 0 },
  { file: 2, rank: 2 }, { file: 2, rank: -2 }, { file: -2, rank: -2 }, { file: -2, rank: 2 },
];
const ACROBAT: readonly Offset[] = EIGHT.map((direction) => ({ file: direction.file * 3, rank: direction.rank * 3 }));
const ray = (directions: readonly Offset[], maxDistance: number, quietDistances: readonly number[], captureDistances = quietDistances): MovementRule => ({
  kind: "rays", rules: [{ directions, maxDistance, quietDistances, captureDistances }],
});

const LONG_RANGE = Array.from({ length: BOARD_SIZE - 1 }, (_, i) => i + 1);
const MOVEMENT_RULES: Readonly<Record<Exclude<PieceType, "pawn">, MovementRule>> = {
  rook: ray(ORTHOGONAL, BOARD_SIZE - 1, LONG_RANGE),
  bishop: ray(DIAGONAL, BOARD_SIZE - 1, LONG_RANGE),
  queen: ray(EIGHT, BOARD_SIZE - 1, LONG_RANGE),
  king: ray(EIGHT, 1, [1]),
  knight: { kind: "leaps", rules: [{ offsets: KNIGHT }] },
  archer: ray(EIGHT, 2, [1, 2], [2]),
  jester: { kind: "leaps", rules: [{ offsets: [...KNIGHT, ...DIAGONAL] }] },
  lancer: { kind: "rays", rules: [
    { directions: DIAGONAL, maxDistance: BOARD_SIZE - 1, quietDistances: LONG_RANGE, captureDistances: [] },
    { directions: ORTHOGONAL, maxDistance: BOARD_SIZE - 1, quietDistances: [], captureDistances: LONG_RANGE },
  ] },
  rider: { kind: "leaps", rules: [{ offsets: RIDER }] },
  scout: ray(EIGHT, 2, [1, 2]),
  sentinel: { kind: "leaps", rules: [{ offsets: SENTINEL }] },
  spearman: ray(ORTHOGONAL, 3, [1, 2, 3]),
  acrobat: { kind: "leaps", rules: [{ offsets: ACROBAT }] },
};

function coordinates(square: Square): Offset {
  return { file: BOARD_FILES.indexOf(square.file), rank: square.rank - 1 };
}

function squareAt(file: number, rank: number): Square | undefined {
  if (file < 0 || file >= BOARD_SIZE || rank < 0 || rank >= BOARD_SIZE) return undefined;
  const fileName = BOARD_FILES[file];
  return fileName ? { file: fileName, rank: rank + 1 } : undefined;
}

function isInRange(values: readonly number[], distance: number): boolean {
  return values.includes(distance);
}

export function generatePseudoMoves(piece: PiecePlacement, position: readonly PiecePlacement[]): readonly MoveCandidate[] {
  if (piece.type === "pawn") throw new Error("Pawn movement is outside the pseudo-move milestone.");
  const occupied = new Map<string, PiecePlacement>();
  for (const item of position) occupied.set(`${item.square.file}${item.square.rank}`, item);
  const source = coordinates(piece.square);
  const candidates: MoveCandidate[] = [];
  const add = (target: Square, kind: MoveKind) => candidates.push({ from: piece.square, to: target, pieceType: piece.type, kind });
  const rule = MOVEMENT_RULES[piece.type];

  if (rule.kind === "leaps") {
    for (const leapRule of rule.rules) for (const offset of leapRule.offsets) {
      const target = squareAt(source.file + offset.file, source.rank + offset.rank);
      if (!target) continue;
      const occupant = occupied.get(`${target.file}${target.rank}`);
      if (occupant?.color === piece.color) continue;
      add(target, occupant ? "capture" : "quiet");
    }
    return candidates;
  }

  for (const rayRule of rule.rules) for (const direction of rayRule.directions) {
    for (let distance = 1; distance <= rayRule.maxDistance; distance += 1) {
      const target = squareAt(source.file + direction.file * distance, source.rank + direction.rank * distance);
      if (!target) break;
      const occupant = occupied.get(`${target.file}${target.rank}`);
      if (occupant) {
        if (occupant.color !== piece.color && isInRange(rayRule.captureDistances, distance)) add(target, "capture");
        break;
      }
      if (isInRange(rayRule.quietDistances, distance)) add(target, "quiet");
    }
  }
  return candidates;
}
