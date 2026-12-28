import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { PieceIllustration } from "./PieceIllustration";
import type { PieceType } from "./engine/setup";

const PIECES: readonly PieceType[] = ["pawn", "rook", "knight", "bishop", "queen", "king", "archer", "jester", "lancer", "rider", "scout", "sentinel", "spearman", "acrobat"];

describe("original 2D piece illustrations", () => {
  it("renders a distinct scalable silhouette for all orthodox and special pieces", () => {
    const shapes = PIECES.map((type) => {
      const html = renderToStaticMarkup(createElement(PieceIllustration, { type, color: "white" }));
      expect(html).toContain("viewBox=\"0 0 64 72\"");
      expect(html).toContain("piece-art-base");
      expect(html).toContain("aria-hidden=\"true\"");
      return html;
    });
    expect(new Set(shapes).size).toBe(PIECES.length);
  });

  it("uses contrasting light and dark piece palettes", () => {
    const white = renderToStaticMarkup(createElement(PieceIllustration, { type: "king", color: "white" }));
    const black = renderToStaticMarkup(createElement(PieceIllustration, { type: "king", color: "black" }));
    expect(white).toContain("piece-illustration piece-illustration--white white-piece");
    expect(white).toContain('style="--piece-fill:#f5f0de;--piece-edge:#293c31;--piece-detail:#53685a;--piece-eye:#293c31"');
    expect(black).toContain("piece-illustration piece-illustration--black black-piece");
    expect(black).toContain('style="--piece-fill:#26392e;--piece-edge:#f3efdc;--piece-detail:#ddcfaa;--piece-eye:#f3efdc"');
    expect(black).not.toContain("--piece-fill:#f5f0de");
  });

  it("distinguishes the Jester's two-bell fool's cap from the Queen's crown", () => {
    const jester = renderToStaticMarkup(createElement(PieceIllustration, { type: "jester", color: "white" }));
    const queen = renderToStaticMarkup(createElement(PieceIllustration, { type: "queen", color: "white" }));
    expect((jester.match(/piece-art-bell/g) ?? [])).toHaveLength(2);
    expect(jester).toContain('cx="17" cy="16"');
    expect(jester).toContain('cx="47" cy="5"');
    expect((queen.match(/class="piece-art-shape" cx=/g) ?? [])).toHaveLength(3);
    expect(jester).not.toBe(queen);
  });

  it("uses a classic pawn and a symmetrical rook", () => {
    const pawn = renderToStaticMarkup(createElement(PieceIllustration, { type: "pawn", color: "white" }));
    const rook = renderToStaticMarkup(createElement(PieceIllustration, { type: "rook", color: "white" }));
    expect(pawn).toContain('cx="32" cy="16" r="6.5"');
    expect(pawn).toContain("M28 24h8l2 4v5l7 14");
    expect(rook).toContain("M14 11h10v8h5v-8h6v8h5v-8h10v16l-5 5v20H19V32l-5-5V11Z");
  });

  it("renders the same one-piece knight silhouette and shared base in both palettes", () => {
    const white = renderToStaticMarkup(createElement(PieceIllustration, { type: "knight", color: "white" }));
    const black = renderToStaticMarkup(createElement(PieceIllustration, { type: "knight", color: "black" }));
    const horse = white.match(/<g class="piece-art">(.*?)<\/g>/s)?.[1];
    expect(horse).toBeDefined();
    expect(horse?.match(/class="piece-art-shape"/g)).toHaveLength(1);
    expect(horse?.match(/class="piece-art-eye"/g)).toHaveLength(1);
    expect(horse).toContain('class="piece-art-nostril"');
    expect(black).toContain(`<g class="piece-art">${horse}</g>`);
    expect(white).toContain('class="piece-art-shape piece-art-base"');
    expect(black).toContain('class="piece-art-shape piece-art-base"');
  });

  it("keeps every special in the same base, palette and outline system", () => {
    const marks = PIECES.filter((type) => type !== "pawn" && type !== "rook" && type !== "knight" && type !== "bishop" && type !== "queen" && type !== "king")
      .map((type) => renderToStaticMarkup(createElement(PieceIllustration, { type, color: "black" })));
    for (const mark of marks) {
      expect(mark).toContain("piece-illustration--black");
      expect(mark).toContain('class="piece-art-shape piece-art-base" d="M12 64h40l-3-6H15zM18 56h28l-3-6H21z"');
      expect(mark).toContain("piece-art-detail");
    }
    expect(new Set(marks).size).toBe(8);
  });
});
