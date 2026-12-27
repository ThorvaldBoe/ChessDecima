import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CatalogueIndex, PieceDetail, resolveCatalogueRoute } from "./Catalogue";

describe("special piece catalogue", () => {
  it("shows each catalogue entry with named artwork and a detail link", () => {
    const html = renderToStaticMarkup(<CatalogueIndex />);
    expect((html.match(/class="catalogue-card"/g) ?? [])).toHaveLength(8);
    expect((html.match(/move-example move-example--compact/g) ?? [])).toHaveLength(8);
    expect((html.match(/class="example-ranks" aria-hidden="true"/g) ?? [])).toHaveLength(8);
    expect((html.match(/class="example-files" aria-hidden="true"/g) ?? [])).toHaveLength(8);
    expect((html.match(/data-capture-square=/g) ?? [])).toHaveLength(8);
    expect(html).toContain("Quiet move");
    expect(html).toContain("Capture</p>");
    expect(html).toContain('class="destination-label">QUIET</span>');
    expect(html).toContain('class="destination-label">CAPTURE</span>');
    expect(html).toContain('class="destination-square destination-square--capture">h5</span>');
    expect(html).toContain("catalogue-card-destinations");
    for (const square of ["h5", "g6", "f7", "i6", "g5", "h5", "f8", "i5"]) expect(html).toContain(`data-capture-square="${square}"`);
    for (const id of ["archer", "jester", "lancer", "rider", "scout", "sentinel", "spearman", "acrobat"]) {
      expect(html).toContain(`href="#/pieces/${id}"`);
    }
    expect(html).toContain("Catalogue v2 adds the Acrobat");
    for (const name of ["Archer", "Jester", "Lancer", "Rider", "Scout", "Sentinel", "Spearman", "Acrobat"]) expect(html).toContain(`<strong>${name}</strong>`);
  });

  it("renders a direct rule explanation and engine-generated legal move example", () => {
    const html = renderToStaticMarkup(<PieceDetail id="sentinel" />);
    expect(html).toContain("Sentinel");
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
    expect(html).toContain("playable in the browser against a local computer opponent");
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
