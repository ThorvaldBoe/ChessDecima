import { SPECIAL_CATALOGUE, SPECIAL_CATALOGUE_V1, type SpecialPieceId } from "./engine/catalogue";
import { createGame, legalMoves } from "./engine/game";
import { BOARD_FILES, createSetup, squareName, type PiecePlacement, type Square } from "./engine/setup";
import { PieceIllustration } from "./PieceIllustration";

export function PieceMark({ id, label }: { readonly id: SpecialPieceId; readonly label: string }) {
  return <span className="piece-mark" aria-hidden="true"><PieceIllustration type={id} color="white" /><span>{label}</span></span>;
}

export function CatalogueIndex() {
  const markerKey = <p className="move-guide-key"><span className="move-key-dot" aria-hidden="true" /> Quiet move <span className="move-key-ring" aria-hidden="true" /> Capture</p>;
  return <section className="catalogue-page" aria-labelledby="catalogue-title">
    <p className="eyebrow">THE SPECIAL PIECE CATALOGUE</p>
    <h1 id="catalogue-title">Eight ways to change the board.</h1>
    <p className="catalogue-lead">Catalogue v2 adds the Acrobat to the original seven. The engine filters legal moves for king safety, and you can try each piece in a local game.</p>
    {markerKey}
    <div className="catalogue-grid">
      {SPECIAL_CATALOGUE.map((piece) => <a className="catalogue-card" key={piece.id} href={`#/pieces/${piece.id}`}>
        <MoveExample id={piece.id} compact /><span className="catalogue-card-copy"><strong>{piece.name}</strong><small>{piece.movementDescription}</small><small className="catalogue-card-destinations">{formatDestinations(piece.id)}</small></span><span className="card-arrow" aria-hidden="true">↗</span>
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
    <article className="detail-rule"><p className="eyebrow">HOW IT MOVES</p><p>{piece.movementDescription}</p></article>
    <p className="move-guide-key"><span className="move-key-dot" aria-hidden="true" /> Quiet move <span className="move-key-ring" aria-hidden="true" /> Capture</p>
    <MoveExample id={piece.id} />
    <p className="detail-note">The pure engine generates legal moves and enforces king safety. Chess Decima is playable in the browser against a local computer opponent.</p>
    <a className="back-link" href="#/">← Return to setup preview</a>
  </section>;
}

const CAPTURE_EXAMPLES: Readonly<Record<SpecialPieceId, Square>> = {
  archer: { file: "h", rank: 5 },
  jester: { file: "g", rank: 6 },
  lancer: { file: "f", rank: 7 },
  rider: { file: "i", rank: 6 },
  scout: { file: "g", rank: 5 },
  sentinel: { file: "h", rank: 5 },
  spearman: { file: "f", rank: 8 },
  acrobat: { file: "i", rank: 5 },
};

function guideDestinations(id: SpecialPieceId): { readonly quiet: readonly string[]; readonly captures: readonly string[] } {
  const partner = SPECIAL_CATALOGUE.find((piece) => piece.id !== id)!;
  const base = createSetup(0);
  const pieces: readonly PiecePlacement[] = [
    { id: "example-white-king", color: "white", type: "king", square: { file: "a", rank: 1 } },
    { id: "example-black-king", color: "black", type: "king", square: { file: "j", rank: 10 } },
    { id: "example-black-target", color: "black", type: "pawn", square: CAPTURE_EXAMPLES[id] },
    { id: "example-special", color: "white", type: id, square: { file: "f", rank: 5 } },
  ];
  const game = createGame({ ...base, activeSpecialTypes: [id, partner.id], sideToMove: "white", pieces });
  const moves = legalMoves(game).filter((move) => squareName(move.from) === "f5");
  return {
    quiet: moves.filter((move) => move.kind === "quiet").map((move) => squareName(move.to)),
    captures: moves.filter((move) => move.kind === "capture").map((move) => squareName(move.to)),
  };
}

function formatDestinations(id: SpecialPieceId): string {
  const moves = guideDestinations(id);
  return `From f5 · Quiet: ${moves.quiet.join(", ") || "none"} · Capture: ${moves.captures.join(", ") || "none"}`;
}

export function MoveExample({ id, compact = false }: { readonly id: SpecialPieceId; readonly compact?: boolean }) {
  const guideMoves = guideDestinations(id);
  const destinations = new Map([...guideMoves.quiet.map((square) => [square, "quiet"] as const), ...guideMoves.captures.map((square) => [square, "capture"] as const)]);
  const source = "f5";
  const name = SPECIAL_CATALOGUE.find((piece) => piece.id === id)!.name;
  return <figure className={`move-example${compact ? " move-example--compact" : ""}`}>
    {!compact && <figcaption><p className="eyebrow">TRY A MOVE</p><strong>From f5, the {name} can move to the highlighted squares.</strong><span>The ring marks a capture. This example comes from the legal move engine; occupancy and king safety can change moves in play.</span><span className="move-example-coordinates">{formatDestinations(id)}</span></figcaption>}
    <div className="example-board-frame" role="img" aria-label={`10 by 10 board for ${name} from f5. Files a through j run left to right; ranks 10 through 1 run top to bottom. Dots show quiet moves and rings show captures.`}>
      <div className="example-ranks" aria-hidden="true">{Array.from({ length: 10 }, (_, index) => <span key={index}>{10 - index}</span>)}</div>
      <div className="example-board">
      {Array.from({ length: 10 }, (_, row) => Array.from({ length: 10 }, (_, column) => {
        const square = { file: BOARD_FILES[column]!, rank: 10 - row } as Square;
        const name = squareName(square);
        const dark = (column + square.rank - 1) % 2 === 0;
        const isSource = name === source;
        const moveKind = destinations.get(name);
        return <span key={name} data-square={name} data-capture-square={moveKind === "capture" ? name : undefined} className={`example-square ${dark ? "square-dark" : "square-light"}${isSource ? " is-example-source" : ""}${moveKind === "quiet" ? " is-example-target" : ""}${moveKind === "capture" ? " is-example-capture" : ""}`}>
          {isSource && <PieceMark id={id} label={SPECIAL_CATALOGUE.find((piece) => piece.id === id)!.label} />}
          {moveKind === "capture" && <PieceIllustration type="pawn" color="black" />}
          {moveKind === "quiet" && <i className="move-target-dot" aria-hidden="true" />}
          {moveKind === "capture" && <i aria-hidden="true" />}
        </span>;
      }))}
      </div>
      <div className="example-files" aria-hidden="true">{BOARD_FILES.map((file) => <span key={file}>{file}</span>)}</div>
    </div>
  </figure>;
}

export function resolveCatalogueRoute(hash: string): { readonly kind: "home" | "catalogue" | "piece"; readonly id?: SpecialPieceId } {
  const path = hash.replace(/^#/, "").replace(/\/$/, "") || "/";
  if (path === "/pieces") return { kind: "catalogue" };
  const id = path.match(/^\/pieces\/([a-z]+)$/)?.[1];
  if (id && SPECIAL_CATALOGUE.some((piece) => piece.id === id)) return { kind: "piece", id: id as SpecialPieceId };
  return { kind: "home" };
}
