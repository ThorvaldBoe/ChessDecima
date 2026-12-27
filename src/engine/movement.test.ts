import { describe, expect, it } from "vitest";
import { generatePseudoMoves } from "./movement";
import type { PiecePlacement, PieceType, Square } from "./setup";

function piece(id: string, type: PieceType, file: Square["file"], rank: number, color: PiecePlacement["color"] = "white"): PiecePlacement {
  return { id, type, color, square: { file, rank } };
}

describe("generatePseudoMoves", () => {
  it("generates stable, bounded central destinations for each special type", () => {
    const sourceByType: readonly [PieceType, number, (all: readonly string[]) => void][] = [
      ["archer", 16, (all) => expect(all).toHaveLength(16)],
      ["jester", 12, (all) => expect(all).toHaveLength(12)],
      ["lancer", 17, (all) => expect(all).toHaveLength(17)],
      ["rider", 8, (all) => expect(all).toHaveLength(8)],
      ["scout", 16, (all) => expect(all).toHaveLength(16)],
      ["sentinel", 8, (all) => expect(all).toHaveLength(8)],
      ["spearman", 12, (all) => expect(all).toHaveLength(12)],
      ["acrobat", 8, (all) => expect(all).toHaveLength(8)],
    ];
    for (const [type, expected, verify] of sourceByType) {
      const position = [piece("source", type, "e", 5)];
      const first = generatePseudoMoves(position[0]!, position);
      const second = generatePseudoMoves(position[0]!, position);
      expect(first).toEqual(second);
      expect(first).toHaveLength(expected);
      verify(first.map((move) => `${move.to.file}${move.to.rank}:${move.kind}`));
      expect(first.every((move) => move.to.file >= "a" && move.to.file <= "j" && move.to.rank >= 1 && move.to.rank <= 10)).toBe(true);
      const edgePiece = piece("edge", type, "a", 1);
      const edgeMoves = generatePseudoMoves(edgePiece, [edgePiece]);
      expect(edgeMoves.every((move) => move.to.file >= "a" && move.to.file <= "j" && move.to.rank >= 1 && move.to.rank <= 10)).toBe(true);
    }
  });

  it("uses the Archer exact-distance capture and quiet rule", () => {
    const archer = piece("source", "archer", "e", 5);
    const blocked = [archer, piece("near-enemy", "pawn", "e", 6, "black")];
    expect(generatePseudoMoves(archer, blocked).some((move) => move.to.file === "e" && move.to.rank === 6)).toBe(false);
    expect(generatePseudoMoves(archer, blocked).some((move) => move.to.file === "e" && move.to.rank === 7)).toBe(false);
    const distantEnemy = [archer, piece("distant-enemy", "pawn", "e", 7, "black")];
    expect(generatePseudoMoves(archer, distantEnemy).find((move) => move.to.file === "e" && move.to.rank === 7)?.kind).toBe("capture");
    expect(generatePseudoMoves(archer, [archer, piece("friend", "pawn", "e", 6)]).some((move) => move.to.rank >= 6 && move.to.file === "e")).toBe(false);
  });

  it("gives Lancer diagonal quiet slides and orthogonal captures only", () => {
    const lancer = piece("source", "lancer", "e", 5);
    const empty = generatePseudoMoves(lancer, [lancer]);
    expect(empty.some((move) => move.to.file === "f" && move.to.rank === 6 && move.kind === "quiet")).toBe(true);
    expect(empty.some((move) => move.to.file === "e" && move.to.rank === 6)).toBe(false);
    const enemy = piece("enemy", "pawn", "e", 7, "black");
    const withEnemy = generatePseudoMoves(lancer, [lancer, enemy]);
    expect(withEnemy.some((move) => move.to.file === "e" && move.to.rank === 7 && move.kind === "capture")).toBe(true);
    expect(withEnemy.some((move) => move.to.file === "e" && move.to.rank === 8)).toBe(false);
  });

  it("stops ordinary rays at blockers while leap pieces ignore intermediates", () => {
    const rook = piece("rook", "rook", "e", 5);
    const screen = piece("screen", "pawn", "e", 6);
    expect(generatePseudoMoves(rook, [rook, screen]).some((move) => move.to.file === "e" && move.to.rank >= 6)).toBe(false);
    const rider = piece("rider", "rider", "e", 5);
    const landing = piece("landing", "pawn", "f", 8, "black");
    const riderMoves = generatePseudoMoves(rider, [rider, screen, landing]);
    expect(riderMoves.find((move) => move.to.file === "f" && move.to.rank === 8)?.kind).toBe("capture");
    const friendLanding = piece("friend", "pawn", "f", 8);
    expect(generatePseudoMoves(rider, [rider, friendLanding]).some((move) => move.to.file === "f" && move.to.rank === 8)).toBe(false);
  });

  it("lets Sentinel jump over an occupied intermediate square", () => {
    const sentinel = piece("sentinel", "sentinel", "e", 5);
    const screen = piece("screen", "pawn", "e", 6);
    const enemy = piece("enemy", "pawn", "e", 7, "black");
    const sentinelMoves = generatePseudoMoves(sentinel, [sentinel, screen, enemy]);
    expect(sentinelMoves.some((move) => move.to.file === "e" && move.to.rank === 7 && move.kind === "capture")).toBe(true);
    expect(sentinelMoves.some((move) => move.to.file === "e" && move.to.rank === 6)).toBe(false);
  });

  it("lets Acrobat jump exactly three squares on any ray", () => {
    const acrobat = piece("acrobat", "acrobat", "e", 5);
    const screen = piece("screen", "pawn", "f", 5);
    const enemy = piece("enemy", "pawn", "h", 5, "black");
    const moves = generatePseudoMoves(acrobat, [acrobat, screen, enemy]);
    expect(moves.find((move) => move.to.file === "h" && move.to.rank === 5)?.kind).toBe("capture");
    expect(moves.some((move) => move.to.file === "f" && move.to.rank === 5)).toBe(false);
    expect(moves.some((move) => move.to.file === "g" && move.to.rank === 5)).toBe(false);
  });

  it("implements orthodox non-pawn movement and rejects pawn requests", () => {
    const knight = piece("knight", "knight", "e", 5);
    expect(generatePseudoMoves(knight, [knight])).toHaveLength(8);
    const king = piece("king", "king", "a", 1);
    expect(generatePseudoMoves(king, [king])).toHaveLength(3);
    const pawn = piece("pawn", "pawn", "e", 5);
    expect(() => generatePseudoMoves(pawn, [pawn])).toThrow(/Pawn movement/);
  });
});
