import { applyLegalMove, createGame, moveHistory } from "./engine/game";
import type { GameMove, GameState } from "./engine/game-model";
import { parseSetupDescriptor, BOARD_FILES, type Color, type PieceType, type SetupDescriptor } from "./engine/setup";
import { SPECIAL_CATALOGUE } from "./engine/catalogue";
import { createRuleset, type RulesetOptions } from "./engine/ruleset";
import type { BotStrength } from "./bot-search";

export const SAVE_SCHEMA_VERSION = 1 as const;
export const SAVE_STORAGE_KEY = "chess-decima.saved-game.v1";
export const MAX_SAVED_PLIES = 10_000;
export const MAX_SAVED_CHARACTERS = 2_000_000;
export type GameMode = "computer" | "pass-and-play";

export interface SavedSession {
  readonly game: GameState;
  readonly humanColor: Color;
  readonly botStrength: BotStrength;
  readonly gameMode: GameMode;
}
export interface BrowserStoragePort {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

interface SaveEnvelope {
  readonly schemaVersion: typeof SAVE_SCHEMA_VERSION;
  readonly setup: SetupDescriptor;
  readonly ruleset: GameState["ruleset"];
  readonly moves: readonly GameMove[];
  readonly humanColor: Color;
  readonly botStrength: BotStrength;
  readonly gameMode?: GameMode;
}

export class SavedSessionError extends Error {
  constructor(message: string) { super(message); this.name = "SavedSessionError"; }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPieceType(value: unknown): value is PieceType {
  return value === "pawn" || value === "rook" || value === "knight" || value === "bishop" || value === "queen" || value === "king" || SPECIAL_CATALOGUE.some((item) => item.id === value);
}

function isSquare(value: unknown): value is GameMove["from"] {
  return isRecord(value) && typeof value.file === "string" && BOARD_FILES.includes(value.file as (typeof BOARD_FILES)[number]) && Number.isInteger(value.rank) && (value.rank as number) >= 1 && (value.rank as number) <= 10;
}

function isMove(value: unknown): value is GameMove {
  if (!isRecord(value) || !isSquare(value.from) || !isSquare(value.to) || (value.kind !== "quiet" && value.kind !== "capture")) return false;
  if (value.promotion !== undefined && (!isPieceType(value.promotion) || value.promotion === "pawn" || value.promotion === "king")) return false;
  return value.special === undefined || value.special === "en-passant" || value.special === "castle-queen-side" || value.special === "castle-king-side";
}

export function serializeSavedSession(game: GameState, humanColor: Color, botStrength: BotStrength, gameMode: GameMode = "computer"): string {
  const moves = moveHistory(game);
  if (moves.length > MAX_SAVED_PLIES) throw new SavedSessionError("This game is too long to save in the browser.");
  const envelope: SaveEnvelope = { schemaVersion: SAVE_SCHEMA_VERSION, setup: game.setup, ruleset: game.ruleset, moves, humanColor, botStrength, gameMode };
  return JSON.stringify(envelope);
}

export function parseSavedSession(serialized: string): SavedSession {
  if (serialized.length > MAX_SAVED_CHARACTERS) throw new SavedSessionError("The saved game exceeds the supported size.");
  let value: unknown;
  try { value = JSON.parse(serialized) as unknown; }
  catch { throw new SavedSessionError("The saved game is not valid JSON."); }
  if (!isRecord(value) || value.schemaVersion !== SAVE_SCHEMA_VERSION) throw new SavedSessionError("The saved game uses an unsupported format version.");
  if (value.humanColor !== "white" && value.humanColor !== "black") throw new SavedSessionError("The saved game has an invalid player color.");
  if (value.botStrength !== "beginner" && value.botStrength !== "casual" && value.botStrength !== "challenging" && value.botStrength !== "expert") throw new SavedSessionError("The saved game has an invalid opponent preset.");
  if (value.gameMode !== undefined && value.gameMode !== "computer" && value.gameMode !== "pass-and-play") throw new SavedSessionError("The saved game has an invalid game mode.");
  if (!Array.isArray(value.moves) || value.moves.length > MAX_SAVED_PLIES || !value.moves.every(isMove)) throw new SavedSessionError("The saved game contains an invalid move list.");
  if (!isRecord(value.ruleset)) throw new SavedSessionError("The saved game has an invalid ruleset.");

  let game: GameState;
  try {
    const setup = parseSetupDescriptor(JSON.stringify(value.setup));
    const ruleset = createRuleset(value.ruleset as RulesetOptions);
    game = createGame(setup, ruleset);
    for (const move of value.moves) game = applyLegalMove(game, move);
  } catch (error) {
    throw new SavedSessionError(error instanceof Error ? `The saved game could not be restored: ${error.message}` : "The saved game could not be restored.");
  }
  return { game, humanColor: value.humanColor, botStrength: value.botStrength, gameMode: value.gameMode ?? "computer" };
}

export function readStoredSession(storage: BrowserStoragePort): { readonly session?: SavedSession; readonly error?: string } {
  try {
    const value = storage.getItem(SAVE_STORAGE_KEY);
    return value === null ? {} : { session: parseSavedSession(value) };
  } catch (error) {
    return { error: error instanceof Error ? error.message : "The saved game could not be read." };
  }
}

export function writeStoredSession(storage: BrowserStoragePort, game: GameState, humanColor: Color, botStrength: BotStrength, gameMode: GameMode = "computer"): string | undefined {
  try { storage.setItem(SAVE_STORAGE_KEY, serializeSavedSession(game, humanColor, botStrength, gameMode)); return undefined; }
  catch { return "This game is still playable, but browser storage could not save it."; }
}
