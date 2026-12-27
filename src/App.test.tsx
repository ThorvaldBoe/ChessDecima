import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { App } from "./App";

describe("Chess Decima landing page", () => {
  it("shows a square 100-cell setup preview and prominent play actions", () => {
    const html = renderToStaticMarkup(createElement(App));
    expect((html.match(/class="preview-square/g) ?? [])).toHaveLength(100);
    expect(html).toContain("aria-rowcount=\"10\"");
    expect(html).toContain("Classic chess.");
    expect(html).toContain("<br/> A bigger board.");
    expect(html.match(/Play now/g)?.length).toBeGreaterThanOrEqual(3);
    expect(html).toContain("href=\"#/play?seed=42&amp;catalogue=catalogue-v2\"");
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
});
