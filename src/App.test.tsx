import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("Tenfold Chess landing page", () => {
  it("shows a square 100-cell setup preview and prominent play actions", () => {
    const html = renderToStaticMarkup(createElement(App));
    expect((html.match(/class="preview-square/g) ?? [])).toHaveLength(100);
    expect(html).toContain("aria-rowcount=\"10\"");
    expect(html).toContain("Classic chess.");
    expect(html).toContain("<br/> A bigger board.");
    expect(html.match(/Play now/g)?.length).toBeGreaterThanOrEqual(3);
    expect(html).toContain("href=\"#/play?seed=42&amp;catalogue=catalogue-v2\"");
    expect(html).toContain('class="apply-button" type="submit" disabled="">Show</button>');
    expect(html).toContain('class="landing-hero"');
    expect(html).toContain('class="visitor-count" aria-live="polite">Visitors …</span>');
    expect(html).toContain("aria-label=\"Tenfold Chess home\"");
    expect(html).not.toContain("Chess Decima");
  });

  it("renders the black setup army with the dark piece palette", () => {
    const html = renderToStaticMarkup(createElement(App));
    const blackPieces = html.match(/class="piece-illustration piece-illustration--black black-piece " style="--piece-fill:#26392e;/g) ?? [];
    expect(blackPieces.length).toBeGreaterThanOrEqual(20);
  });

  it("explains the shared special pieces and checkmate goal below the hero", () => {
    const html = renderToStaticMarkup(createElement(App));
    expect(html).toContain("id=\"how-it-works\"");
    expect(html).toContain("Choose a piece");
    expect(html).toContain("Make a move");
    expect(html).toContain("Win by checkmate");
    expect(html).toContain("TRY A MOVE");
    expect(html).toContain("Browse all eight");
  });

  it("keeps setup seed controls beside the board before the lower page sections", () => {
    const html = renderToStaticMarkup(createElement(App));
    const board = html.indexOf("landing-board-panel");
    const seed = html.indexOf("landing-seed-form");
    const howTo = html.indexOf("landing-how");
    expect(board).toBeGreaterThan(-1);
    expect(seed).toBeGreaterThan(board);
    expect(howTo).toBeGreaterThan(seed);
  });
});
