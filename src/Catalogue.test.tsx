import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CatalogueIndex, PieceDetail, resolveCatalogueRoute } from "./Catalogue";

describe("special piece catalogue", () => {
  it("shows each catalogue entry with standalone art and engaging copy", () => {
    const html = renderToStaticMarkup(<CatalogueIndex />);
    expect((html.match(/class="catalogue-card"/g) ?? [])).toHaveLength(8);
    expect((html.match(/class="catalogue-card-art"/g) ?? [])).toHaveLength(8);
    expect((html.match(/class="piece-illustration piece-illustration--white white-piece "/g) ?? [])).toHaveLength(8);
    expect((html.match(/class="catalogue-card-story"/g) ?? [])).toHaveLength(8);
    for (const id of ["archer", "jester", "lancer", "rider", "scout", "sentinel", "spearman", "acrobat"]) {
      expect(html).toContain(`href="#/pieces/${id}"`);
    }
    for (const name of ["Archer", "Jester", "Lancer", "Rider", "Scout", "Sentinel", "Spearman", "Acrobat"]) expect(html).toContain(`<strong>${name}</strong>`);
    for (const story of ["patient marksman", "playful trickster", "daring skirmisher", "fearless flanker", "nimble pathfinder", "watchful guardian", "steady defender", "bold leaper"]) expect(html).toContain(story);
    expect(html).not.toContain("Catalogue v");
    expect(html).not.toContain("move-example");
    expect(html).not.toContain("From f5");
  });

  it("renders a direct rule explanation and engine-generated legal move example", () => {
    const html = renderToStaticMarkup(<PieceDetail id="sentinel" />);
    expect(html).toContain("Sentinel");
    expect(html).toContain('class="eyebrow">SPECIAL PIECE</p>');
    expect(html).not.toContain("CATALOGUE V");
    expect(html).toContain("Leaps exactly two squares in any straight or diagonal direction");
    expect(html).toContain("TRY A MOVE");
    expect(html).toContain("Choose a highlighted square to move the Sentinel.");
    expect(html).toContain("Quiet move");
    expect(html).toContain("Capture</p>");
    expect(html).toContain('class="example-ranks" aria-hidden="true"');
    expect(html).toContain('class="example-files" aria-hidden="true"');
    expect(html).toContain("data-capture-square=\"h5\"");
    expect(html).toContain("is-example-target");
    expect(html).toContain("is-example-capture");
    expect(html).toContain("Quiet:");
    expect(html).toContain("Capture: h5");
    expect(html).toContain('role="group" aria-label="Interactive 10 by 10 Sentinel move guide.');
    expect(html).toContain('aria-label="h5, legal capture"');
    expect(html).toMatch(/aria-label="a10, no legal move"[^>]*disabled=""/);
    expect(html).toContain("Reset example");
    expect(html).toContain("TACTICAL TIP");
    expect(html).toContain("Jump exactly two squares to cross blockers");
    expect(html).not.toContain("Intended rule");
    expect(html).not.toContain("The pure engine generates legal moves");
    expect(html).toContain("← Return to setup preview");
  });

  it("describes Acrobat movement in its detail view", () => {
    const html = renderToStaticMarkup(<PieceDetail id="acrobat" />);
    expect(html).toContain("Acrobat");
    expect(html).toContain("Leaps exactly three squares in a straight or diagonal direction");
    expect(html).toContain("Use the fixed three-square leap to cross blockers");
  });

  it("provides movement-specific tactical tips for every special piece", () => {
    const tips = {
      archer: "keep a clear two-square lane",
      jester: "Hop over blockers",
      lancer: "first enemy on a straight line",
      rider: "three-by-one angle",
      scout: "short straight reach",
      sentinel: "exactly two squares",
      spearman: "open files and ranks",
      acrobat: "fixed three-square leap",
    } as const;
    for (const [id, tip] of Object.entries(tips) as [keyof typeof tips, typeof tips[keyof typeof tips]][]) {
      const html = renderToStaticMarkup(<PieceDetail id={id} />);
      expect(html).toContain("TACTICAL TIP");
      expect(html).toContain(tip);
    }
  });

  it("keeps Lancer's corner destinations inside labelled edge squares", () => {
    const html = renderToStaticMarkup(<PieceDetail id="lancer" />);
    expect(html).toMatch(/data-square="a10"[^>]*class="[^"]*is-example-target/);
    expect(html).toMatch(/data-square="j1"[^>]*class="[^"]*is-example-target/);
    expect(html).toContain("Files a through j run left to right; ranks 10 through 1 run top to bottom.");
  });

  it("resolves home, catalogue and valid detail hash routes", () => {
    expect(resolveCatalogueRoute("")).toEqual({ kind: "home" });
    expect(resolveCatalogueRoute("#/pieces")).toEqual({ kind: "catalogue" });
    expect(resolveCatalogueRoute("#/pieces/archer")).toEqual({ kind: "piece", id: "archer" });
    expect(resolveCatalogueRoute("#/pieces/unknown")).toEqual({ kind: "home" });
  });
});
