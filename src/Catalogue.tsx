import { SPECIAL_CATALOGUE, SPECIAL_CATALOGUE_V1, type SpecialPieceId } from "./engine/catalogue";
import { PieceIllustration } from "./PieceIllustration";

export function PieceMark({ id, label }: { readonly id: SpecialPieceId; readonly label: string }) {
  return <span className="piece-mark" aria-hidden="true"><PieceIllustration type={id} color="white" /><span>{label}</span></span>;
}

export function CatalogueIndex() {
  return <section className="catalogue-page" aria-labelledby="catalogue-title">
    <p className="eyebrow">THE SPECIAL PIECE CATALOGUE</p>
    <h1 id="catalogue-title">Eight ways to change the board.</h1>
    <p className="catalogue-lead">Catalogue v2 adds the Acrobat to the original seven. The engine filters legal moves for king safety, and you can try each piece in a local game.</p>
    <div className="catalogue-grid">
      {SPECIAL_CATALOGUE.map((piece) => <a className="catalogue-card" key={piece.id} href={`#/pieces/${piece.id}`}>
        <PieceMark id={piece.id} label={piece.label} /><span><strong>{piece.name}</strong><small>{piece.movementDescription}</small></span><span className="card-arrow" aria-hidden="true">↗</span>
      </a>)}
    </div>
    <a className="back-link" href="#/">← Back to setup preview</a>
  </section>;
}

export function PieceDetail({ id }: { readonly id: SpecialPieceId }) {
  const piece = SPECIAL_CATALOGUE.find((entry) => entry.id === id);
  if (!piece) return <CatalogueIndex />;
  const versionNote = SPECIAL_CATALOGUE_V1.some((entry) => entry.id === piece.id) ? "CATALOGUE V1 + V2" : "CATALOGUE V2";
  return <section className="piece-detail" aria-labelledby="piece-title">
    <a className="back-link" href="#/pieces">← All special pieces</a>
    <div className="detail-hero"><PieceMark id={piece.id} label={piece.label} /><div><p className="eyebrow">SPECIAL PIECE · {versionNote}</p><h1 id="piece-title">{piece.name}</h1></div></div>
    <article className="detail-rule"><p className="eyebrow">MOVEMENT RULE</p><p>{piece.movementDescription}</p></article>
    <p className="detail-note">The pure engine generates legal moves and enforces king safety. Chess Decima is playable in the browser against a local computer opponent.</p>
    <a className="back-link" href="#/">← Return to setup preview</a>
  </section>;
}

export function resolveCatalogueRoute(hash: string): { readonly kind: "home" | "catalogue" | "piece"; readonly id?: SpecialPieceId } {
  const path = hash.replace(/^#/, "").replace(/\/$/, "") || "/";
  if (path === "/pieces") return { kind: "catalogue" };
  const id = path.match(/^\/pieces\/([a-z]+)$/)?.[1];
  if (id && SPECIAL_CATALOGUE.some((piece) => piece.id === id)) return { kind: "piece", id: id as SpecialPieceId };
  return { kind: "home" };
}
