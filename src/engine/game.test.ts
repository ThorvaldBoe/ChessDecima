import { describe, expect, it } from "vitest";
import { createSetup, type Color, type PiecePlacement, type PieceType, type SetupDescriptor, type Square } from "./setup";
import { CATALOGUE_V1_VERSION } from "./catalogue";
import { createGame, applyLegalMove, canonicalPositionKey, currentPosition, getGameOutcome, isGameInCheck, legalMoves, moveHistory, serializeGameState, undoLastMove, GameStateError } from "./game";
import { generatePseudoLegalMoves, isSquareAttacked } from "./legal";
import { createRuleset, DEFAULT_RULESET, RulesetValidationError } from "./ruleset";
import type { GameMove } from "./game-model";

const catalogueSetup = createSetup(42);

function piece(id: string, type: PieceType, file: Square["file"], rank: number, color: Color): PiecePlacement {
  return { id, type, color, square: { file, rank } };
}

function game(pieces: readonly PiecePlacement[], sideToMove: Color = "white", rules: Parameters<typeof createGame>[1] = {}) {
  const setup: SetupDescriptor = { ...catalogueSetup, pieces, sideToMove };
  return createGame(setup, rules);
}

function findMove(current: ReturnType<typeof game>, from: string, to: string, extra: Partial<GameMove> = {}): GameMove {
  const move = legalMoves(current).find((candidate) => `${candidate.from.file}${candidate.from.rank}` === from && `${candidate.to.file}${candidate.to.rank}` === to &&
    (extra.special === undefined || candidate.special === extra.special) && (extra.promotion === undefined || candidate.promotion === extra.promotion));
  if (!move) throw new Error(`Missing legal move ${from}-${to}${extra.promotion ? `=${extra.promotion}` : ""}.`);
  return move;
}

function play(current: ReturnType<typeof game>, from: string, to: string, extra: Partial<GameMove> = {}) {
  return applyLegalMove(current, findMove(current, from, to, extra));
}

const kingsAndPawn = (pawnAt: Square = { file: "e", rank: 2 }) => [
  piece("white-king", "king", "f", 1, "white"),
  piece("black-king", "king", "f", 10, "black"),
  piece("white-pawn", "pawn", pawnAt.file, pawnAt.rank, "white"),
  piece("white-rook", "rook", "a", 1, "white"),
];

describe("ruleset and game state", () => {
  it("uses documented defaults and validates configurable values", () => {
    expect(createRuleset()).toEqual(DEFAULT_RULESET);
    expect(createRuleset({ pawnFirstMoveDistances: [1, 2] })).toMatchObject({ pawnFirstMoveDistances: [1, 2] });
    expect(createRuleset({ longCastling: false, extendedEnPassant: false, activeSpecialPromotion: false })).toMatchObject({ longCastling: false, extendedEnPassant: false, activeSpecialPromotion: false });
    expect(() => createRuleset({ version: 2 })).toThrow(RulesetValidationError);
    expect(() => createRuleset({ pawnFirstMoveDistances: [0 as 1] })).toThrow(RulesetValidationError);
    expect(() => createRuleset({ repetitionLimit: 1 })).toThrow(RulesetValidationError);
    expect(() => createRuleset(null as never)).toThrow(RulesetValidationError);
  });

  it("creates the initial position deterministically without changing setup data", () => {
    const before = structuredClone(catalogueSetup);
    expect(game(catalogueSetup.pieces)).toEqual(game(catalogueSetup.pieces));
    expect(catalogueSetup).toEqual(before);
    expect(game(catalogueSetup.pieces).history).toHaveLength(1);
    expect(legalMoves(createGame(catalogueSetup))).not.toHaveLength(0);
  });

  it("copies setup input and serializes game state as plain JSON", () => {
    const supplied: SetupDescriptor = { ...catalogueSetup, pieces: structuredClone(catalogueSetup.pieces) };
    const state = createGame(supplied);
    (supplied.pieces[0]!.square as unknown as { file: string }).file = "j";
    expect(currentPosition(state).pieces[0]?.square.file).not.toBe("j");
    expect(JSON.parse(serializeGameState(state))).toEqual(state);
  });

  it("rejects unsupported setup versions", () => {
    const invalid = { ...catalogueSetup, setupVersion: "setup-v2" } as unknown as SetupDescriptor;
    expect(() => createGame(invalid)).toThrow(GameStateError);
  });
});

describe("pawns and special moves", () => {
  it("allows 1, 2 and 3 square first advances, then only one after moving", () => {
    const start = game(kingsAndPawn());
    expect(legalMoves(start).filter((move) => move.from.file === "e" && move.from.rank === 2).map((move) => move.to.rank)).toEqual([3, 4, 5]);
    const after = play(start, "e2", "e4");
    const afterBlack = play(after, "f10", "f9");
    expect(legalMoves(afterBlack).filter((move) => move.from.file === "e" && move.from.rank === 4).map((move) => move.to.rank)).toEqual([5]);
    expect(after.history[0]?.position.pieces.find((item) => item.id === "white-pawn")?.square.rank).toBe(2);
    expect(after.history[1]?.position.movedPawnIds).toContain("white-pawn");
    const returnedPawnFixture = game(kingsAndPawn());
    const record = returnedPawnFixture.history[0]!;
    const returnedPawn = { ...returnedPawnFixture, history: [{ ...record, position: { ...record.position, movedPawnIds: ["white-pawn"] } }] };
    expect(legalMoves(returnedPawn).filter((move) => move.from.file === "e" && move.from.rank === 2).map((move) => move.to.rank)).toEqual([3]);
  });

  it("blocks longer pawn advances through occupied squares and honors configurable distances", () => {
    const blocked = game([...kingsAndPawn(), piece("blocker", "rook", "e", 4, "white")]);
    expect(legalMoves(blocked).filter((move) => move.from.file === "e" && move.from.rank === 2).map((move) => move.to.rank)).toEqual([3]);
    const twoSquareOnly = game(kingsAndPawn(), "white", { pawnFirstMoveDistances: [1, 2] });
    expect(legalMoves(twoSquareOnly).filter((move) => move.from.file === "e" && move.from.rank === 2).map((move) => move.to.rank)).toEqual([3, 4]);
  });

  it("generates pawn captures but excludes friendly pieces and king capture", () => {
    const position = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "j", 10, "black"),
      piece("white-pawn", "pawn", "e", 5, "white"), piece("black-rook", "rook", "f", 6, "black"),
      piece("white-knight", "knight", "d", 6, "white"),
    ]);
    const captures = legalMoves(position).filter((move) => move.from.file === "e" && move.from.rank === 5 && move.kind === "capture");
    expect(captures.map((move) => `${move.to.file}${move.to.rank}`)).toEqual(["f6"]);
  });

  it("offers all active and orthodox promotions and applies the selected type", () => {
    const position = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "j", 10, "black"),
      piece("white-pawn", "pawn", "e", 9, "white"),
    ]);
    const promotions = legalMoves(position).filter((move) => move.from.file === "e" && move.from.rank === 9 && move.to.rank === 10);
    expect(promotions.map((move) => move.promotion)).toEqual(["queen", "rook", "bishop", "knight", ...catalogueSetup.activeSpecialTypes]);
    const promoted = play(position, "e9", "e10", { promotion: catalogueSetup.activeSpecialTypes[0] });
    expect(promoted.history.at(-1)?.position.pieces.find((item) => item.id === "white-pawn")?.type).toBe(catalogueSetup.activeSpecialTypes[0]);
    expect(undoLastMove(promoted)).toEqual(position);
    const orthodoxOnly = game(position.history[0]!.position.pieces, "white", { activeSpecialPromotion: false });
    expect(legalMoves(orthodoxOnly).filter((move) => move.to.rank === 10 && move.from.rank === 9)).toHaveLength(4);

    const acrobatSetup = createSetup(1);
    expect(acrobatSetup.activeSpecialTypes).toContain("acrobat");
    const acrobatGame = createGame(acrobatSetup);
    expect(legalMoves(acrobatGame).length).toBeGreaterThan(0);
    const legacySetup = createSetup(1, { catalogueVersion: CATALOGUE_V1_VERSION });
    expect(legacySetup.activeSpecialTypes).not.toContain("acrobat");
    expect(() => createGame({ ...legacySetup, activeSpecialTypes: ["acrobat", "lancer"] })).toThrow(/unavailable in its catalogue version/);
    const acrobatPromotion = createGame({
      ...acrobatSetup,
      pieces: [piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "j", 10, "black"), piece("white-pawn", "pawn", "e", 9, "white")],
    });
    expect(legalMoves(acrobatPromotion).some((move) => move.promotion === "acrobat")).toBe(true);
  });

  it("supports each crossed-square en-passant target and removes the advanced pawn", () => {
    const position = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "j", 10, "black"),
      piece("white-pawn", "pawn", "e", 2, "white"), piece("black-left-pawn", "pawn", "d", 4, "black"),
      piece("black-right-pawn", "pawn", "f", 5, "black"),
    ]);
    const advanced = play(position, "e2", "e5");
    const enPassantMoves = legalMoves(advanced).filter((move) => move.special === "en-passant");
    expect(enPassantMoves.map((move) => `${move.from.file}${move.from.rank}-${move.to.file}${move.to.rank}`).sort()).toEqual(["d4-e3", "f5-e4"]);
    const captured = applyLegalMove(advanced, findMove(advanced, "d4", "e3", { special: "en-passant" }));
    expect(captured.history.at(-1)?.position.pieces.some((item) => item.id === "white-pawn")).toBe(false);
    expect(captured.history.at(-1)?.position.pieces.some((item) => item.id === "black-left-pawn" && item.square.file === "e" && item.square.rank === 3)).toBe(true);
    expect(captured.history.at(-1)?.position.enPassant).toBeUndefined();
    expect(undoLastMove(captured)).toEqual(advanced);
  });

  it("expires en passant after the immediate reply and filters pinned en-passant captures", () => {
    const expiring = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "j", 10, "black"),
      piece("white-pawn", "pawn", "e", 2, "white"), piece("black-pawn", "pawn", "d", 4, "black"),
    ]);
    const afterAdvance = play(expiring, "e2", "e5");
    const afterOtherMove = play(afterAdvance, "j10", "j9");
    expect(afterOtherMove.history.at(-1)?.position.enPassant).toBeUndefined();

    const pinned = game([
      piece("white-king", "king", "e", 1, "white"), piece("black-king", "king", "j", 10, "black"),
      piece("white-pawn", "pawn", "e", 7, "white"), piece("black-pawn", "pawn", "d", 9, "black"),
      piece("black-rook", "rook", "e", 10, "black"),
    ], "black");
    const multiAdvance = findMove(pinned, "d9", "d6");
    const afterBlack = applyLegalMove(pinned, multiAdvance);
    expect(legalMoves(afterBlack).some((move) => move.special === "en-passant")).toBe(false);
    expect(canonicalPositionKey(currentPosition(afterBlack), afterBlack.activeSpecialTypes, afterBlack.ruleset)).toBe(
      canonicalPositionKey({ ...currentPosition(afterBlack), enPassant: undefined }, afterBlack.activeSpecialTypes, afterBlack.ruleset),
    );

    const disabled = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "j", 10, "black"),
      piece("white-pawn", "pawn", "e", 2, "white"), piece("black-pawn", "pawn", "d", 4, "black"),
    ], "white", { extendedEnPassant: false });
    const noEpRight = play(disabled, "e2", "e5");
    expect(currentPosition(noEpRight).enPassant).toBeUndefined();
    expect(legalMoves(noEpRight).some((move) => move.special === "en-passant")).toBe(false);
  });
});

describe("attacks, legality and castling", () => {
  it("counts pinned attackers and applies special capture patterns for attacks", () => {
    const pinnedAttacker = game([
      piece("white-king", "king", "f", 6, "white"), piece("white-rook", "rook", "e", 1, "white"),
      piece("black-king", "king", "e", 8, "black"), piece("black-bishop", "bishop", "e", 7, "black"),
    ]);
    expect(isSquareAttacked(pinnedAttacker.history[0]!.position, { file: "f", rank: 6 }, "black")).toBe(true);

    const lancerQuietDiagonal = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "f", 6, "black"),
      piece("white-lancer", "lancer", "e", 5, "white"),
    ]);
    expect(isGameInCheck(lancerQuietDiagonal, "black")).toBe(false);
    const lancerCaptureRay = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "e", 7, "black"),
      piece("white-lancer", "lancer", "e", 5, "white"),
    ]);
    expect(isGameInCheck(lancerCaptureRay, "black")).toBe(true);

    const screenedArcher = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "e", 7, "black"),
      piece("white-archer", "archer", "e", 5, "white"), piece("screen", "pawn", "e", 6, "white"),
    ]);
    expect(isGameInCheck(screenedArcher, "black")).toBe(false);
    const openArcher = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "e", 7, "black"),
      piece("white-archer", "archer", "e", 5, "white"),
    ]);
    expect(isGameInCheck(openArcher, "black")).toBe(true);

    const specialAttacks: readonly [PieceType, Square, Square][] = [
      ["archer", { file: "e", rank: 5 }, { file: "e", rank: 7 }],
      ["jester", { file: "e", rank: 5 }, { file: "f", rank: 6 }],
      ["lancer", { file: "e", rank: 5 }, { file: "e", rank: 7 }],
      ["rider", { file: "e", rank: 5 }, { file: "f", rank: 8 }],
      ["scout", { file: "e", rank: 5 }, { file: "g", rank: 5 }],
      ["sentinel", { file: "e", rank: 5 }, { file: "e", rank: 7 }],
      ["spearman", { file: "e", rank: 5 }, { file: "e", rank: 8 }],
      ["acrobat", { file: "e", rank: 5 }, { file: "h", rank: 5 }],
    ];
    for (const [type, source, kingAt] of specialAttacks) {
      const special = game([
        piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", kingAt.file, kingAt.rank, "black"),
        piece("white-special", type, source.file, source.rank, "white"),
      ]);
      expect(isGameInCheck(special, "black"), `${type} capture pattern should attack its target`).toBe(true);
    }

    const pawnAttack = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "e", 3, "black"),
      piece("white-pawn", "pawn", "d", 2, "white"),
    ]);
    expect(isGameInCheck(pawnAttack, "black")).toBe(true);
  });

  it("rejects a move that exposes its king and never returns king capture", () => {
    const pinned = game([
      piece("white-king", "king", "e", 1, "white"), piece("white-rook", "rook", "e", 2, "white"),
      piece("black-king", "king", "j", 10, "black"), piece("black-rook", "rook", "e", 10, "black"),
    ]);
    expect(generatePseudoLegalMoves(currentPosition(pinned), pinned.activeSpecialTypes, pinned.ruleset).some((move) => move.from.file === "e" && move.from.rank === 2 && move.to.file === "f" && move.to.rank === 2)).toBe(true);
    expect(legalMoves(pinned).some((move) => move.from.file === "e" && move.from.rank === 2 && move.to.file === "f" && move.to.rank === 2)).toBe(false);
    const kingCapture = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "a", 3, "black"),
      piece("white-queen", "queen", "b", 2, "white"),
    ]);
    expect(legalMoves(kingCapture).some((move) => move.to.file === "a" && move.to.rank === 3)).toBe(false);
  });

  it("allows clear long castling and moves both pieces atomically", () => {
    const clear = game([
      piece("white-king", "king", "f", 1, "white"), piece("white-left-rook", "rook", "a", 1, "white"),
      piece("white-right-rook", "rook", "j", 1, "white"), piece("black-king", "king", "f", 10, "black"),
    ]);
    const castles = legalMoves(clear).filter((move) => move.special?.startsWith("castle"));
    expect(castles.map((move) => move.special)).toEqual(["castle-queen-side", "castle-king-side"]);
    const castled = applyLegalMove(clear, castles[0]!);
    expect(castled.history.at(-1)?.position.pieces.find((item) => item.type === "king" && item.color === "white")?.square).toEqual({ file: "c", rank: 1 });
    expect(castled.history.at(-1)?.position.pieces.find((item) => item.id === "white-left-rook")?.square).toEqual({ file: "d", rank: 1 });
    expect(castled.history.at(-1)?.position.castlingRights.white).toEqual({ queenSide: false, kingSide: false });
    expect(undoLastMove(castled)).toEqual(clear);
  });

  it("rejects castling through attack and permanently revokes rook rights", () => {
    const attackedTransit = game([
      piece("white-king", "king", "f", 1, "white"), piece("white-left-rook", "rook", "a", 1, "white"),
      piece("white-right-rook", "rook", "j", 1, "white"), piece("black-king", "king", "f", 10, "black"),
      piece("black-rook", "rook", "e", 10, "black"),
    ]);
    expect(legalMoves(attackedTransit).some((move) => move.special === "castle-queen-side")).toBe(false);
    expect(legalMoves(attackedTransit).some((move) => move.special === "castle-king-side")).toBe(true);

    const attackedStart = game([
      piece("white-king", "king", "f", 1, "white"), piece("white-left-rook", "rook", "a", 1, "white"),
      piece("white-right-rook", "rook", "j", 1, "white"), piece("black-king", "king", "e", 10, "black"),
      piece("black-rook", "rook", "f", 10, "black"),
    ]);
    expect(isGameInCheck(attackedStart, "white")).toBe(true);
    expect(legalMoves(attackedStart).some((move) => move.special?.startsWith("castle"))).toBe(false);

    const attackedDestination = game([
      piece("white-king", "king", "f", 1, "white"), piece("white-left-rook", "rook", "a", 1, "white"),
      piece("white-right-rook", "rook", "j", 1, "white"), piece("black-king", "king", "e", 10, "black"),
      piece("black-rook", "rook", "i", 10, "black"),
    ]);
    expect(legalMoves(attackedDestination).some((move) => move.special === "castle-king-side")).toBe(false);

    const start = game([
      piece("white-king", "king", "f", 1, "white"), piece("white-left-rook", "rook", "a", 1, "white"),
      piece("white-right-rook", "rook", "j", 1, "white"), piece("black-king", "king", "f", 10, "black"),
    ]);
    const movedRook = play(start, "a1", "a2");
    const blackWait = play(movedRook, "f10", "f9");
    const returnedRook = play(blackWait, "a2", "a1");
    expect(legalMoves(returnedRook).some((move) => move.special === "castle-queen-side")).toBe(false);

    const blackCastle = game([
      piece("white-king", "king", "f", 1, "white"), piece("black-king", "king", "f", 10, "black"),
      piece("black-left-rook", "rook", "a", 10, "black"), piece("black-right-rook", "rook", "j", 10, "black"),
    ], "black");
    expect(legalMoves(blackCastle).filter((move) => move.special?.startsWith("castle")).map((move) => move.to.file)).toEqual(["c", "i"]);
    const disabledCastle = game([
      piece("white-king", "king", "f", 1, "white"), piece("white-left-rook", "rook", "a", 1, "white"),
      piece("white-right-rook", "rook", "j", 1, "white"), piece("black-king", "king", "f", 10, "black"),
    ], "white", { longCastling: false });
    expect(legalMoves(disabledCastle).some((move) => move.special?.startsWith("castle"))).toBe(false);

    const capturedHomeRook = game([
      piece("white-king", "king", "f", 1, "white"), piece("white-left-rook", "rook", "a", 1, "white"),
      piece("black-king", "king", "j", 10, "black"),
      piece("black-rook", "rook", "a", 10, "black"),
    ], "black");
    const afterCapture = play(capturedHomeRook, "a10", "a1");
    expect(currentPosition(afterCapture).castlingRights.white.queenSide).toBe(false);
  });
});

describe("history, repetition and outcomes", () => {
  it("applies only legal moves immutably and undoes exactly one ply", () => {
    const start = game(kingsAndPawn());
    const originalPieces = structuredClone(start.history[0]?.position.pieces);
    const moved = play(start, "e2", "e4");
    expect(start.history).toHaveLength(1);
    expect(start.history[0]?.position.pieces).toEqual(originalPieces);
    expect(moveHistory(moved)).toHaveLength(1);
    expect(undoLastMove(moved)).toEqual(start);
    expect(() => undoLastMove(start)).toThrow(GameStateError);
    expect(() => applyLegalMove(start, { from: { file: "e", rank: 2 }, to: { file: "e", rank: 8 }, kind: "quiet" })).toThrow(GameStateError);
  });

  it("keeps a deterministic legal playout king-safe and within board bounds", () => {
    let state = createGame(catalogueSetup);
    for (let ply = 0; ply < 40 && getGameOutcome(state).kind === "ongoing"; ply += 1) {
      const moves = legalMoves(state);
      const move = moves[ply % moves.length];
      if (!move) break;
      const mover = currentPosition(state).sideToMove;
      state = applyLegalMove(state, move);
      expect(isGameInCheck(state, mover)).toBe(false);
      const squares = currentPosition(state).pieces.map((item) => `${item.square.file}${item.square.rank}`);
      expect(new Set(squares).size).toBe(squares.length);
      expect(currentPosition(state).pieces.every((item) => item.square.rank >= 1 && item.square.rank <= 10)).toBe(true);
    }
    expect(moveHistory(state).length).toBeGreaterThan(0);
  });

  it("recognizes checkmate before draw rules and recognizes stalemate", () => {
    const mateInOne = game([
      piece("white-king", "king", "c", 2, "white"), piece("white-queen", "queen", "b", 3, "white"),
      piece("black-king", "king", "a", 1, "black"),
    ], "white", { halfmoveLimit: 1 });
    const mate = play(mateInOne, "b3", "b2");
    expect(getGameOutcome(mate)).toEqual({ kind: "checkmate", winner: "white", loser: "black" });

    const stalemate = game([
      piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "c", 2, "black"),
      piece("black-queen", "queen", "b", 3, "black"),
    ]);
    expect(isGameInCheck(stalemate, "white")).toBe(false);
    expect(getGameOutcome(stalemate)).toEqual({ kind: "draw", reason: "stalemate" });
  });

  it("recognizes threefold repetition, the halfmove threshold and bare kings", () => {
    let current = game([
      piece("white-king", "king", "f", 1, "white"), piece("white-knight", "knight", "b", 1, "white"),
      piece("black-king", "king", "f", 10, "black"), piece("black-knight", "knight", "i", 10, "black"),
    ]);
    const cycle = () => {
      current = play(current, "b1", "c3");
      current = play(current, "i10", "h8");
      current = play(current, "c3", "b1");
      current = play(current, "h8", "i10");
    };
    cycle();
    expect(getGameOutcome(current)).toMatchObject({ kind: "ongoing" });
    cycle();
    expect(getGameOutcome(current)).toEqual({ kind: "draw", reason: "repetition" });

    const shortLimit = game([
      piece("white-king", "king", "f", 1, "white"), piece("white-rook", "rook", "a", 1, "white"),
      piece("black-king", "king", "j", 10, "black"),
    ], "white", { halfmoveLimit: 1 });
    expect(getGameOutcome(play(shortLimit, "a1", "a2"))).toEqual({ kind: "draw", reason: "halfmove-limit" });

    const bareKings = game([piece("white-king", "king", "a", 1, "white"), piece("black-king", "king", "j", 10, "black")]);
    expect(getGameOutcome(bareKings)).toEqual({ kind: "draw", reason: "bare-kings" });
  });

  it("includes turn, rights, pawn eligibility, legal en passant and rules in repetition identity", () => {
    const start = game(kingsAndPawn());
    const initial = start.history[0]!.position;
    const key = canonicalPositionKey(initial, start.activeSpecialTypes, start.ruleset);
    const otherTurn = { ...initial, sideToMove: "black" as const };
    expect(canonicalPositionKey(otherTurn, start.activeSpecialTypes, start.ruleset)).not.toBe(key);
    const noCastle = { ...initial, castlingRights: { white: { queenSide: false, kingSide: true }, black: initial.castlingRights.black } };
    expect(canonicalPositionKey(noCastle, start.activeSpecialTypes, start.ruleset)).not.toBe(key);
    const movedPawn = { ...initial, movedPawnIds: ["white-pawn"] };
    expect(canonicalPositionKey(movedPawn, start.activeSpecialTypes, start.ruleset)).not.toBe(key);
    expect(canonicalPositionKey(initial, start.activeSpecialTypes, createRuleset({ halfmoveLimit: 99 }))).not.toBe(key);

    const epStart = game([
      piece("white-king", "king", "f", 1, "white"), piece("black-king", "king", "f", 10, "black"),
      piece("white-pawn", "pawn", "e", 2, "white"), piece("black-pawn", "pawn", "d", 4, "black"),
    ]);
    const afterMultiAdvance = currentPosition(play(epStart, "e2", "e5"));
    const withoutEp = { ...afterMultiAdvance, enPassant: undefined };
    expect(canonicalPositionKey(afterMultiAdvance, epStart.activeSpecialTypes, epStart.ruleset)).not.toBe(
      canonicalPositionKey(withoutEp, epStart.activeSpecialTypes, epStart.ruleset),
    );
  });
});
