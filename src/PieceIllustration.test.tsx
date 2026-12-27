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
    expect(renderToStaticMarkup(createElement(PieceIllustration, { type: "king", color: "white" }))).toContain("piece-illustration--white");
    expect(renderToStaticMarkup(createElement(PieceIllustration, { type: "king", color: "black" }))).toContain("piece-illustration--black");
  });

  it("distinguishes the Jester's two-bell fool's cap from the Queen's crown", () => {
    const jester = renderToStaticMarkup(createElement(PieceIllustration, { type: "jester", color: "white" }));
    const queen = renderToStaticMarkup(createElement(PieceIllustration, { type: "queen", color: "white" }));
    expect((jester.match(/piece-art-bell/g) ?? [])).toHaveLength(2);
    expect(jester).toContain('cx="18" cy="16"');
    expect(jester).toContain('cx="47" cy="6"');
    expect((queen.match(/class="piece-art-shape" cx=/g) ?? [])).toHaveLength(3);
    expect(jester).not.toBe(queen);
  });
});
