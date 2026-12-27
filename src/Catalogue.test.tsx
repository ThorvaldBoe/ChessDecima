import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CatalogueIndex, PieceDetail, resolveCatalogueRoute } from "./Catalogue";

describe("special piece catalogue", () => {
  it("shows each catalogue entry with named artwork and a detail link", () => {
    const html = renderToStaticMarkup(<CatalogueIndex />);
    expect((html.match(/class="catalogue-card"/g) ?? [])).toHaveLength(8);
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
    expect(html).toContain("otherwise empty board");
    expect((html.match(/is-example-target/g) ?? [])).toHaveLength(8);
    expect(html).not.toContain("Intended rule");
    expect(html).toContain("playable in the browser against a local computer opponent");
  });

  it("describes Acrobat movement in its detail view", () => {
    const html = renderToStaticMarkup(<PieceDetail id="acrobat" />);
    expect(html).toContain("Acrobat");
    expect(html).toContain("Leaps exactly three squares in a straight or diagonal direction");
  });

  it("resolves home, catalogue and valid detail hash routes", () => {
    expect(resolveCatalogueRoute("")).toEqual({ kind: "home" });
    expect(resolveCatalogueRoute("#/pieces")).toEqual({ kind: "catalogue" });
    expect(resolveCatalogueRoute("#/pieces/archer")).toEqual({ kind: "piece", id: "archer" });
    expect(resolveCatalogueRoute("#/pieces/unknown")).toEqual({ kind: "home" });
  });
});
