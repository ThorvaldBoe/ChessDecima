import type { ReactNode } from "react";
import { SPECIAL_CATALOGUE, SPECIAL_CATALOGUE_V1, type SpecialPieceId } from "./engine/catalogue";

const ART: Record<SpecialPieceId, ReactNode> = {
  archer: <><path d="M8 3c10 2 10 12 0 14" /><path d="M8 3v14M5 7l11 3-11 3M13 8l3 2-3 2" /></>,
  jester: <><path d="M4 17 8 5l4 12 4-12 4 12" /><circle cx="8" cy="5" r="1.5" /><circle cx="16" cy="5" r="1.5" /><path d="M4 19h16" /></>,
  lancer: <><path d="M12 3 8 10l4-1 4 1-4-7Z" /><path d="M12 9v12M9 18h6" /></>,
  rider: <><path d="M4 18 9 6l3 6 3-6 5 12" /><path d="M8 15h8M10 10h4" /></>,
  scout: <><path d="M12 3 14 9l6 3-6 2-2 6-2-6-6-2 6-3 2-6Z" /><circle cx="12" cy="12" r="2" /></>,
  sentinel: <><path d="M12 3 19 6v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Z" /><path d="m8 12 2.5 2.5L16 9" /></>,
  spearman: <><path d="M12 3 9 8l3-1 3 1-3-5Z" /><path d="M12 7v14M7 11l5 2 5-2M8 18l4-2 4 2" /></>,
  acrobat: <><circle cx="12" cy="4" r="2" /><path d="m10 8 4-1 3 3-2 2-3-2-2 4 4 3-2 4M10 8l-3 4 3 2M6 18h4M15 18h4" /></>,
};

export function PieceMark({ id, label }: { readonly id: SpecialPieceId; readonly label: string }) {
  return <span className="piece-mark" aria-hidden="true"><svg viewBox="0 0 24 24" focusable="false">{ART[id]}</svg><span>{label}</span></span>;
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
