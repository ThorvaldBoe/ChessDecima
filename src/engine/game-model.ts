import type { Color, PiecePlacement, SetupDescriptor, Square, PieceType } from "./setup";
import type { Ruleset } from "./ruleset";
import type { MoveKind } from "./movement";

export interface EnPassantRight {
  readonly pawnId: string;
  readonly pawnColor: Color;
  readonly pawnSquare: Square;
  readonly crossedSquares: readonly Square[];
}

export interface CastlingSideRights {
  readonly queenSide: boolean;
  readonly kingSide: boolean;
}

export type CastlingRights = Readonly<Record<Color, CastlingSideRights>>;

export interface GamePosition {
  readonly pieces: readonly PiecePlacement[];
  readonly sideToMove: Color;
  readonly castlingRights: CastlingRights;
  readonly movedPawnIds: readonly string[];
  readonly enPassant?: EnPassantRight;
  readonly halfmoveClock: number;
}

export type SpecialMove = "en-passant" | "castle-queen-side" | "castle-king-side";

export interface GameMove {
  readonly from: Square;
  readonly to: Square;
  readonly kind: MoveKind;
  readonly promotion?: Exclude<PieceType, "pawn" | "king">;
  readonly special?: SpecialMove;
}

export interface PositionRecord {
  readonly position: GamePosition;
  readonly positionKey: string;
  readonly move?: GameMove;
}

export interface GameState {
  readonly setup: SetupDescriptor;
  readonly activeSpecialTypes: SetupDescriptor["activeSpecialTypes"];
  readonly ruleset: Ruleset;
  readonly history: readonly PositionRecord[];
}

export function currentPosition(game: GameState): GamePosition {
  const record = game.history[game.history.length - 1];
  if (!record) throw new Error("Game state has no position history.");
  return record.position;
}
