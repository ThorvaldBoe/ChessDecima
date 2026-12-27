import { BOARD_FILES, SETUP_ALGORITHM_VERSION, SETUP_VERSION, type Color, type PiecePlacement, type SetupDescriptor } from "./setup";
import { catalogueForVersion } from "./catalogue";
import { createRuleset, rulesetKey, type Ruleset, type RulesetOptions } from "./ruleset";
import { currentPosition, type GameMove, type GamePosition, type GameState, type PositionRecord } from "./game-model";
import { applyMoveUnchecked, getLegalMoves, isKingInCheck, legalEnPassantTargets } from "./legal";

export { currentPosition } from "./game-model";

export class GameStateError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GameStateError";
  }
}

function validateSetup(setup: SetupDescriptor): void {
  if (!setup || !Array.isArray(setup.pieces) || !Array.isArray(setup.activeSpecialTypes) || setup.activeSpecialTypes.length !== 2 || setup.activeSpecialTypes[0] === setup.activeSpecialTypes[1]) {
    throw new GameStateError("Game setup is invalid.");
  }
  const versionedCatalogue = catalogueForVersion(setup.catalogueVersion);
  if (setup.setupVersion !== SETUP_VERSION || !versionedCatalogue || setup.algorithmVersion !== SETUP_ALGORITHM_VERSION) {
    throw new GameStateError("Setup descriptor uses an unsupported version.");
  }
  if (setup.sideToMove !== "white" && setup.sideToMove !== "black") throw new GameStateError("Setup side to move is invalid.");
  if (setup.activeSpecialTypes.some((id) => !versionedCatalogue.some((definition) => definition.id === id))) throw new GameStateError("Setup contains a special piece unavailable in its catalogue version.");
  for (const color of ["white", "black"] as const) {
    if (setup.pieces.filter((piece) => piece.color === color && piece.type === "king").length !== 1) {
      throw new GameStateError(`Setup must contain exactly one ${color} king.`);
    }
  }
  const occupied = new Set<string>();
  const ids = new Set<string>();
  for (const piece of setup.pieces) {
    if (!piece || typeof piece.id !== "string" || !piece.id || ids.has(piece.id)) throw new GameStateError("Setup contains an invalid or duplicate piece identity.");
    ids.add(piece.id);
    if ((piece.color !== "white" && piece.color !== "black") || !piece.square || !BOARD_FILES.includes(piece.square.file) || !Number.isInteger(piece.square.rank) || piece.square.rank < 1 || piece.square.rank > 10) {
      throw new GameStateError("Setup contains a piece outside the board.");
    }
    if (piece.type !== "pawn" && piece.type !== "rook" && piece.type !== "knight" && piece.type !== "bishop" && piece.type !== "queen" && piece.type !== "king" && !versionedCatalogue.some((definition) => definition.id === piece.type)) {
      throw new GameStateError("Setup contains an unknown piece type.");
    }
    const key = `${piece.square.file}${piece.square.rank}`;
    if (occupied.has(key)) throw new GameStateError("Setup contains overlapping pieces.");
    occupied.add(key);
  }
}

export function createGame(setup: SetupDescriptor, rulesetOptions: RulesetOptions = {}): GameState {
  validateSetup(setup);
  const ruleset = createRuleset(rulesetOptions);
  const storedSetup: SetupDescriptor = {
    ...setup,
    activeSpecialTypes: [setup.activeSpecialTypes[0], setup.activeSpecialTypes[1]] as const,
    pieces: setup.pieces.map((piece) => ({ ...piece, square: { ...piece.square } })),
  };
  const hasPiece = (color: Color, type: PiecePlacement["type"], file: string, rank: number) => storedSetup.pieces.some((piece) => piece.color === color && piece.type === type && piece.square.file === file && piece.square.rank === rank);
  const initial: GamePosition = {
    pieces: storedSetup.pieces.map((piece) => ({ ...piece, square: { ...piece.square } })),
    sideToMove: storedSetup.sideToMove,
    castlingRights: {
      white: { queenSide: hasPiece("white", "king", "f", 1) && hasPiece("white", "rook", "a", 1), kingSide: hasPiece("white", "king", "f", 1) && hasPiece("white", "rook", "j", 1) },
      black: { queenSide: hasPiece("black", "king", "f", 10) && hasPiece("black", "rook", "a", 10), kingSide: hasPiece("black", "king", "f", 10) && hasPiece("black", "rook", "j", 10) },
    },
    movedPawnIds: [],
    halfmoveClock: 0,
  };
  const state: GameState = {
    setup: storedSetup,
    activeSpecialTypes: storedSetup.activeSpecialTypes,
    ruleset,
    history: [],
  };
  return { ...state, history: [{ position: initial, positionKey: canonicalPositionKey(initial, state.activeSpecialTypes, ruleset) }] };
}

function sameMove(a: GameMove, b: GameMove): boolean {
  return a.from.file === b.from.file && a.from.rank === b.from.rank &&
    a.to.file === b.to.file && a.to.rank === b.to.rank && a.kind === b.kind &&
    a.special === b.special && a.promotion === b.promotion;
}

export function legalMoves(game: GameState): readonly GameMove[] {
  return getLegalMoves(currentPosition(game), game.activeSpecialTypes, game.ruleset);
}

export function applyLegalMove(game: GameState, move: GameMove): GameState {
  const outcome = getGameOutcome(game);
  if (outcome.kind !== "ongoing") throw new GameStateError("The game is already over.");
  const legal = legalMoves(game);
  const accepted = legal.find((candidate) => sameMove(candidate, move));
  if (!accepted) throw new GameStateError("Move is not legal in the current position.");
  const nextPosition = applyMoveUnchecked(currentPosition(game), accepted, game.ruleset);
  const record: PositionRecord = { position: nextPosition, positionKey: canonicalPositionKey(nextPosition, game.activeSpecialTypes, game.ruleset), move: accepted };
  return { ...game, history: [...game.history, record] };
}

export function undoLastMove(game: GameState): GameState {
  if (game.history.length <= 1) throw new GameStateError("There is no move to undo.");
  return { ...game, history: game.history.slice(0, -1) };
}

export function moveHistory(game: GameState): readonly GameMove[] {
  return game.history.slice(1).flatMap((record) => record.move ? [record.move] : []);
}

function originalRank(color: Color): number { return color === "white" ? 2 : 9; }

export function canonicalPositionKey(position: GamePosition, activeSpecialTypes: readonly string[], ruleset: Ruleset): string {
  const placement = [...position.pieces]
    .map((piece) => ({ file: piece.square.file, rank: piece.square.rank, color: piece.color, type: piece.type }))
    .sort((a, b) => (a.rank - b.rank) || (BOARD_FILES.indexOf(a.file) - BOARD_FILES.indexOf(b.file)) || a.color.localeCompare(b.color) || a.type.localeCompare(b.type));
  const unmovedStartPawns = position.pieces
    .filter((piece) => piece.type === "pawn" && piece.square.rank === originalRank(piece.color) && !position.movedPawnIds.includes(piece.id))
    .map((piece) => `${piece.color}:${piece.square.file}${piece.square.rank}`)
    .sort();
  const epTargets = legalEnPassantTargets(position, activeSpecialTypes, ruleset)
    .map((square) => `${square.file}${square.rank}`).sort();
  return JSON.stringify({
    activeSpecialTypes,
    placement,
    sideToMove: position.sideToMove,
    castlingRights: position.castlingRights,
    unmovedStartPawns,
    legalEnPassantTargets: epTargets,
    ruleset: rulesetKey(ruleset),
  });
}

export type GameOutcome =
  | { readonly kind: "ongoing"; readonly inCheck: boolean }
  | { readonly kind: "checkmate"; readonly winner: Color; readonly loser: Color }
  | { readonly kind: "draw"; readonly reason: "stalemate" | "repetition" | "halfmove-limit" | "bare-kings" };

function isBareKings(position: GamePosition): boolean {
  return position.pieces.length === 2 && position.pieces.every((piece) => piece.type === "king") &&
    new Set(position.pieces.map((piece) => piece.color)).size === 2;
}

export function getGameOutcome(game: GameState): GameOutcome {
  const position = currentPosition(game);
  const check = isKingInCheck(position, position.sideToMove);
  const available = getLegalMoves(position, game.activeSpecialTypes, game.ruleset);
  if (available.length === 0) {
    return check
      ? { kind: "checkmate", winner: position.sideToMove === "white" ? "black" : "white", loser: position.sideToMove }
      : { kind: "draw", reason: "stalemate" };
  }
  const currentKey = canonicalPositionKey(position, game.activeSpecialTypes, game.ruleset);
  const repetitions = game.history.reduce((count, record) => count + (record.positionKey === currentKey ? 1 : 0), 0);
  if (repetitions >= game.ruleset.repetitionLimit) return { kind: "draw", reason: "repetition" };
  if (position.halfmoveClock >= game.ruleset.halfmoveLimit) return { kind: "draw", reason: "halfmove-limit" };
  if (isBareKings(position)) return { kind: "draw", reason: "bare-kings" };
  return { kind: "ongoing", inCheck: check };
}

export function isGameInCheck(game: GameState, color: Color = currentPosition(game).sideToMove): boolean {
  return isKingInCheck(currentPosition(game), color);
}

export function serializeGameState(game: GameState): string {
  return JSON.stringify(game);
}
