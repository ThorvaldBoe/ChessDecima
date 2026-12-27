import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CatalogueIndex, PieceDetail, resolveCatalogueRoute } from "./Catalogue";

describe("special piece catalogue", () => {
  it("shows each catalogue entry with named artwork and a detail link", () => {
    const html = renderToStaticMarkup(<CatalogueIndex />);
    expect((html.match(/class="catalogue-card"/g) ?? [])).toHaveLength(7);
    for (const id of ["archer", "jester", "lancer", "rider", "scout", "sentinel", "spearman"]) {
      expect(html).toContain(`href="#/pieces/${id}"`);
    }
    expect(html).toContain("Candidate generation is implemented");
    for (const name of ["Archer", "Jester", "Lancer", "Rider", "Scout", "Sentinel", "Spearman"]) expect(html).toContain(`<strong>${name}</strong>`);
  });

  it("renders the matching detail rule with a gameplay status note", () => {
    const html = renderToStaticMarkup(<PieceDetail id="sentinel" />);
    expect(html).toContain("Sentinel");
    expect(html).toContain("exactly two squares in any of the eight directions");
    expect(html).toContain("browser is still a read-only setup preview");
  });

  it("resolves home, catalogue and valid detail hash routes", () => {
    expect(resolveCatalogueRoute("")).toEqual({ kind: "home" });
    expect(resolveCatalogueRoute("#/pieces")).toEqual({ kind: "catalogue" });
    expect(resolveCatalogueRoute("#/pieces/archer")).toEqual({ kind: "piece", id: "archer" });
    expect(resolveCatalogueRoute("#/pieces/unknown")).toEqual({ kind: "home" });
  });
});
