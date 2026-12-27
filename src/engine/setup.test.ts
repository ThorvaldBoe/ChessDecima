import { describe, expect, it } from "vitest";
import { SPECIAL_CATALOGUE } from "./catalogue";
import { CATALOGUE_V1_VERSION, CATALOGUE_VERSION } from "./catalogue";
import {
  BOARD_FILES,
  BOARD_SIZE,
  SetupValidationError,
  allSquares,
  createSetup,
  parseSetupDescriptor,
  serializeSetup,
  squareName,
  toSquareIndex,
} from "./setup";

describe("createSetup", () => {
  it("builds a symmetric 10×10 starting army with 40 occupied squares", () => {
    const setup = createSetup(42);
    expect(BOARD_FILES).toHaveLength(10);
    expect(BOARD_SIZE).toBe(10);
    expect(allSquares()).toHaveLength(100);
    expect(new Set(allSquares().map(toSquareIndex)).size).toBe(100);
    expect(setup.pieces).toHaveLength(40);
    expect(new Set(setup.pieces.map((piece) => toSquareIndex(piece.square))).size).toBe(40);
    expect(setup.sideToMove).toBe("white");

    const activeSpecials = new Set<string>(setup.activeSpecialTypes);
    for (const color of ["white", "black"] as const) {
      const army = setup.pieces.filter((piece) => piece.color === color);
      expect(army).toHaveLength(20);
      expect(army.filter((piece) => piece.type === "pawn")).toHaveLength(10);
      expect(army.filter((piece) => piece.type === "rook")).toHaveLength(2);
      expect(army.filter((piece) => piece.type === "knight")).toHaveLength(2);
      expect(army.filter((piece) => piece.type === "bishop")).toHaveLength(2);
      expect(army.filter((piece) => piece.type === "queen")).toHaveLength(1);
      expect(army.filter((piece) => piece.type === "king")).toHaveLength(1);
      expect(army.filter((piece) => activeSpecials.has(piece.type))).toHaveLength(2);
    }

    for (const file of BOARD_FILES) {
      const whiteBack = setup.pieces.find((piece) => piece.color === "white" && piece.square.file === file && piece.square.rank === 1);
      const blackBack = setup.pieces.find((piece) => piece.color === "black" && piece.square.file === file && piece.square.rank === 10);
      expect(whiteBack?.type).toBe(blackBack?.type);
      expect(setup.pieces.some((piece) => piece.color === "white" && piece.square.file === file && piece.square.rank === 2 && piece.type === "pawn")).toBe(true);
      expect(setup.pieces.some((piece) => piece.color === "black" && piece.square.file === file && piece.square.rank === 9 && piece.type === "pawn")).toBe(true);
    }
    expect(new Set(setup.pieces.map((piece) => piece.id)).size).toBe(40);
    expect(setup.pieces.map((piece) => piece.square.rank).every((rank) => [1, 2, 9, 10].includes(rank))).toBe(true);
  });

  it("keeps ordered known-answer vectors stable", () => {
    expect(createSetup(0, { catalogueVersion: CATALOGUE_V1_VERSION }).activeSpecialTypes).toEqual(["scout", "archer"]);
    expect(createSetup(1, { catalogueVersion: CATALOGUE_V1_VERSION }).activeSpecialTypes).toEqual(["jester", "lancer"]);
    expect(createSetup(42, { catalogueVersion: CATALOGUE_V1_VERSION }).activeSpecialTypes).toEqual(["lancer", "sentinel"]);
    expect(createSetup(123456789, { catalogueVersion: CATALOGUE_V1_VERSION }).activeSpecialTypes).toEqual(["lancer", "rider"]);
    expect(createSetup(42).catalogueVersion).toBe(CATALOGUE_VERSION);
    expect(createSetup(42).activeSpecialTypes).toEqual(["jester", "archer"]);
    expect(createSetup(1).activeSpecialTypes).toEqual(["archer", "acrobat"]);
  });

  it("returns the same result for an unchanged seed and leaves the catalogue untouched", () => {
    const before = structuredClone(SPECIAL_CATALOGUE);
    expect(createSetup(987654321)).toEqual(createSetup(987654321));
    expect(SPECIAL_CATALOGUE).toEqual(before);
  });

  it("rejects invalid seeds and unsupported versions", () => {
    for (const seed of [-1, 1.5, 0x1_0000_0000, Number.NaN]) {
      expect(() => createSetup(seed)).toThrow(SetupValidationError);
    }
    expect(() => createSetup(1, { setupVersion: "setup-v2" })).toThrow(/Unsupported setup version/);
    expect(() => createSetup(1, { catalogueVersion: "catalogue-v3" })).toThrow(/Unsupported catalogue version/);
    expect(() => createSetup(1, { algorithmVersion: "other" })).toThrow(/Unsupported algorithm version/);
  });

  it("rejects duplicate IDs and catalogues with fewer than two eligible pieces", () => {
    const duplicate = [SPECIAL_CATALOGUE[0]!, SPECIAL_CATALOGUE[0]!];
    expect(() => createSetup(1, { catalogue: duplicate })).toThrow(/Duplicate catalogue ID/);
    const oneEligible = SPECIAL_CATALOGUE.map((piece, index) => ({ ...piece, eligible: index === 0 }));
    expect(() => createSetup(1, { catalogue: oneEligible })).toThrow(/At least two eligible/);
  });

  it("serializes and restores the complete setup descriptor", () => {
    const original = createSetup(8675309);
    expect(parseSetupDescriptor(serializeSetup(original))).toEqual(original);
    expect(() => parseSetupDescriptor("{" )).toThrow(/valid JSON/);
    expect(() => parseSetupDescriptor("null")).toThrow(/must be an object/);
    const altered = JSON.parse(serializeSetup(original)) as { pieces: Array<{ square: unknown }> };
    altered.pieces[0]!.square = null;
    expect(() => parseSetupDescriptor(JSON.stringify(altered))).toThrow(/invalid square/);
  });

  it("parses old catalogue v1 setups without changing their pair", () => {
    const legacy = createSetup(42, { catalogueVersion: CATALOGUE_V1_VERSION });
    expect(parseSetupDescriptor(serializeSetup(legacy))).toEqual(legacy);
    expect(createSetup(42, { catalogueVersion: CATALOGUE_V1_VERSION }).activeSpecialTypes).toEqual(["lancer", "sentinel"]);
  });

  it("validates square names and indices", () => {
    expect(squareName({ file: "a", rank: 1 })).toBe("a1");
    expect(toSquareIndex({ file: "j", rank: 10 })).toBe(99);
    expect(() => toSquareIndex({ file: "k" as "a", rank: 1 })).toThrow(/outside/);
    expect(() => toSquareIndex({ file: "a", rank: 11 })).toThrow(/outside/);
  });
});
