import { describe, expect, it } from "vitest";
import { applyLegalMove, createGame, getGameOutcome, legalMoves, moveHistory } from "./engine/game";
import type { GameMove } from "./engine/game-model";
import { createSetup, type Color } from "./engine/setup";
import { createSeedShareUrl, parseSharedSeed } from "./game-links";
import { MAX_SAVED_CHARACTERS, parseSavedSession, readStoredSession, SAVE_SCHEMA_VERSION, SAVE_STORAGE_KEY, serializeSavedSession, writeStoredSession } from "./saved-session";
import { CATALOGUE_V1_VERSION, CATALOGUE_VERSION } from "./engine/catalogue";

function repeatedStartPosition() {
  let game = createGame(createSetup(42));
  const sequence: readonly [Color, GameMove["from"], GameMove["to"]][] = [
    ["white", { file: "b", rank: 1 }, { file: "c", rank: 3 }],
    ["black", { file: "b", rank: 10 }, { file: "c", rank: 8 }],
    ["white", { file: "c", rank: 3 }, { file: "b", rank: 1 }],
    ["black", { file: "c", rank: 8 }, { file: "b", rank: 10 }],
  ];
  for (let repetition = 0; repetition < 2; repetition += 1) for (const [color, from, to] of sequence) {
    const move = legalMoves(game).find((candidate) => candidate.from.file === from.file && candidate.from.rank === from.rank && candidate.to.file === to.file && candidate.to.rank === to.rank);
    expect(game.history.at(-1)?.position.sideToMove).toBe(color);
    if (!move) throw new Error("Repetition fixture move was not legal.");
    game = applyLegalMove(game, move);
  }
  return game;
}

describe("versioned saved games", () => {
  it("round trips a legal midgame and its settings", () => {
    const initial = createGame(createSetup(42));
    let game = applyLegalMove(initial, legalMoves(initial)[0]!);
    game = applyLegalMove(game, legalMoves(game)[0]!);
    const restored = parseSavedSession(serializeSavedSession(game, "black", "challenging"));
    expect(restored.game.history).toEqual(game.history);
    expect(moveHistory(restored.game)).toEqual(moveHistory(game));
    expect(restored.humanColor).toBe("black");
    expect(restored.botStrength).toBe("challenging");
    expect(restored.gameMode).toBe("computer");
  });

  it("round trips pass-and-play and restores saves without a mode as computer games", () => {
    const game = createGame(createSetup(42));
    const hotseat = parseSavedSession(serializeSavedSession(game, "white", "casual", "pass-and-play"));
    expect(hotseat.gameMode).toBe("pass-and-play");
    const legacy = JSON.parse(serializeSavedSession(game, "black", "expert")) as Record<string, unknown>;
    delete legacy.gameMode;
    expect(parseSavedSession(JSON.stringify(legacy))).toMatchObject({ gameMode: "computer", humanColor: "black", botStrength: "expert" });
  });

  it("rejects an unknown saved game mode", () => {
    const saved = JSON.parse(serializeSavedSession(createGame(createSetup(42)), "white", "casual")) as Record<string, unknown>;
    expect(() => parseSavedSession(JSON.stringify({ ...saved, gameMode: "online" }))).toThrow("invalid game mode");
  });

  it("replays and preserves a terminal draw", () => {
    const terminal = repeatedStartPosition();
    expect(getGameOutcome(terminal)).toMatchObject({ kind: "draw", reason: "repetition" });
    const restored = parseSavedSession(serializeSavedSession(terminal, "white", "casual"));
    expect(getGameOutcome(restored.game)).toMatchObject({ kind: "draw", reason: "repetition" });
  });

  it("restores a saved catalogue v1 game", () => {
    const legacyGame = createGame(createSetup(1, { catalogueVersion: CATALOGUE_V1_VERSION }));
    const restored = parseSavedSession(serializeSavedSession(legacyGame, "white", "beginner"));
    expect(restored.game.setup.catalogueVersion).toBe(CATALOGUE_V1_VERSION);
    expect(restored.game.setup.activeSpecialTypes).toEqual(["jester", "lancer"]);
  });

  it("saves and restores the Expert opponent preset", () => {
    const game = createGame(createSetup(91));
    const restored = parseSavedSession(serializeSavedSession(game, "black", "expert"));
    expect(restored.botStrength).toBe("expert");
    expect(restored.humanColor).toBe("black");
    expect(restored.game.setup.seed).toBe(91);
  });

  it("rejects unsupported versions, invalid setup and illegal moves", () => {
    const saved = JSON.parse(serializeSavedSession(createGame(createSetup(42)), "white", "casual")) as Record<string, unknown>;
    expect(() => parseSavedSession("not json")).toThrow("valid JSON");
    expect(() => parseSavedSession("x".repeat(MAX_SAVED_CHARACTERS + 1))).toThrow("supported size");
    expect(() => parseSavedSession(JSON.stringify({ ...saved, schemaVersion: SAVE_SCHEMA_VERSION + 1 }))).toThrow("unsupported format");
    expect(() => parseSavedSession(JSON.stringify({ ...saved, setup: { ...(saved.setup as object), seed: -1 } }))).toThrow("could not be restored");
    expect(() => parseSavedSession(JSON.stringify({ ...saved, moves: [{ from: { file: "a", rank: 1 }, to: { file: "a", rank: 10 }, kind: "quiet" }] }))).toThrow("could not be restored");
  });

  it("continues gameplay when browser storage reads or writes fail", () => {
    const failingStorage = {
      getItem: () => { throw new Error("Storage blocked"); },
      setItem: () => { throw new Error("Quota exceeded"); },
    };
    expect(readStoredSession(failingStorage).error).toBe("Storage blocked");
    expect(writeStoredSession(failingStorage, createGame(createSetup(42)), "white", "beginner")).toContain("still playable");
    const memory = new Map<string, string>();
    const workingStorage = { getItem: (key: string) => memory.get(key) ?? null, setItem: (key: string, value: string) => { memory.set(key, value); } };
    expect(writeStoredSession(workingStorage, createGame(createSetup(3)), "black", "casual")).toBeUndefined();
    expect(readStoredSession(workingStorage).session?.game.setup.seed).toBe(3);
    expect(memory.has(SAVE_STORAGE_KEY)).toBe(true);
  });
});

describe("setup seed links", () => {
  it("parses uint32 seed boundaries and leaves absent seeds distinct", () => {
    expect(parseSharedSeed("#/play")).toEqual({ kind: "absent" });
    expect(parseSharedSeed("#/play?seed=0")).toEqual({ kind: "valid", seed: 0, catalogueVersion: "catalogue-v1" });
    expect(parseSharedSeed("#/play?seed=4294967295&catalogue=catalogue-v2")).toEqual({ kind: "valid", seed: 0xffff_ffff, catalogueVersion: CATALOGUE_VERSION });
    expect(parseSharedSeed("#/play?seed=4294967296")).toEqual({ kind: "invalid" });
    expect(parseSharedSeed("#/play?seed=nope")).toEqual({ kind: "invalid" });
    expect(parseSharedSeed("#/play?seed=42&catalogue=catalogue-v3")).toEqual({ kind: "invalid" });
  });

  it("keeps the Pages project path in the shared link", () => {
    expect(createSeedShareUrl("https://example.github.io/TenfoldChess/#/play", 42)).toBe("https://example.github.io/TenfoldChess/#/play?seed=42&catalogue=catalogue-v2");
    expect(createSeedShareUrl("https://example.github.io/TenfoldChess/#/play", 42, "catalogue-v1")).toBe("https://example.github.io/TenfoldChess/#/play?seed=42&catalogue=catalogue-v1");
  });
});
