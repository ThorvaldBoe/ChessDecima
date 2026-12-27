import { useState } from "react";
import { SPECIAL_CATALOGUE, type SpecialPieceId } from "./engine/catalogue";
import { applyLegalMove, createGame, currentPosition, legalMoves } from "./engine/game";
import { BOARD_FILES, createSetup, squareName, type PiecePlacement, type Square } from "./engine/setup";
import { PieceIllustration } from "./PieceIllustration";

export function PieceMark({ id, label }: { readonly id: SpecialPieceId; readonly label: string }) {
  return <span className="piece-mark" aria-hidden="true"><PieceIllustration type={id} color="white" /><span>{label}</span></span>;
}

export function CatalogueIndex() {
  return <section className="catalogue-page" aria-labelledby="catalogue-title">
    <p className="eyebrow">THE SPECIAL PIECE CATALOGUE</p>
    <h1 id="catalogue-title">Meet the pieces that change the game.</h1>
    <p className="catalogue-lead">Eight unusual allies bring fresh character to every setup. Meet each one, then try its moves in a hands-on guide.</p>
    <div className="catalogue-grid">
      {SPECIAL_CATALOGUE.map((piece) => <a className="catalogue-card" key={piece.id} href={`#/pieces/${piece.id}`}>
          <span className="catalogue-card-art" aria-hidden="true"><PieceIllustration type={piece.id} color="white" /></span>
          <span className="catalogue-card-copy">
            <strong>{piece.name}</strong>
            <small className="catalogue-card-story">{PIECE_STORIES[piece.id]}</small>
          </span>
          <span className="card-arrow" aria-hidden="true">↗</span>
        </a>)}
    </div>
    <a className="back-link" href="#/">← Back to setup preview</a>
  </section>;
}

export function PieceDetail({ id }: { readonly id: SpecialPieceId }) {
  const piece = SPECIAL_CATALOGUE.find((entry) => entry.id === id);
  if (!piece) return <CatalogueIndex />;
  return <section className="piece-detail" aria-labelledby="piece-title">
    <a className="back-link" href="#/pieces">← All special pieces</a>
    <div className="detail-hero"><PieceMark id={piece.id} label={piece.label} /><div><p className="eyebrow">SPECIAL PIECE</p><h1 id="piece-title">{piece.name}</h1></div></div>
    <article className="detail-rule"><p className="eyebrow">HOW IT MOVES</p><p>{piece.movementDescription}</p></article>
    <aside className="tactical-tip"><p className="eyebrow">TACTICAL TIP</p><p>{TACTICAL_TIPS[piece.id]}</p></aside>
    <p className="move-guide-key"><span className="move-key-dot" aria-hidden="true" /> Quiet move <span className="move-key-ring" aria-hidden="true" /> Capture</p>
    <MoveExample id={piece.id} />
    <p className="detail-note">The pure engine generates legal moves and enforces king safety. Chess Decima is playable in the browser against a local computer opponent.</p>
    <a className="back-link" href="#/">← Return to setup preview</a>
  </section>;
}

const PIECE_STORIES: Readonly<Record<SpecialPieceId, string>> = {
  archer: "A patient marksman who turns open lanes into threats.",
  jester: "A playful trickster who finds a way through crowded defenses.",
  lancer: "A daring skirmisher, slipping around the flank before striking.",
  rider: "A fearless flanker who arrives from an unexpected angle.",
  scout: "A nimble pathfinder, always probing for the next opening.",
  sentinel: "A watchful guardian, ready to clear the front line in a bound.",
  spearman: "A steady defender who keeps nearby lanes under control.",
  acrobat: "A bold leaper who lands where the battle least expects.",
};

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

const TACTICAL_TIPS: Readonly<Record<SpecialPieceId, string>> = {
  archer: "Use its one-square step to reposition, then keep a clear two-square lane for a capture.",
  jester: "Hop over blockers with the knight leap, or use the diagonal step to press nearby pieces.",
  lancer: "Slide along open diagonals to reposition, then look for the first enemy on a straight line.",
  rider: "Leap across crowded lanes and threaten squares from its unexpected three-by-one angle.",
  scout: "Use its short straight reach to pressure nearby squares, keeping its path clear.",
  sentinel: "Jump exactly two squares to cross blockers and threaten pieces beyond adjacent range.",
  spearman: "Aim along open files and ranks to control up to three squares of straight-line space.",
  acrobat: "Use the fixed three-square leap to cross blockers and reach distant straight or diagonal targets.",
};

function createGuideGame(id: SpecialPieceId) {
  const partner = SPECIAL_CATALOGUE.find((piece) => piece.id !== id)!;
  const base = createSetup(0);
  const pieces: readonly PiecePlacement[] = [
    { id: "example-white-king", color: "white", type: "king", square: { file: "a", rank: 1 } },
    { id: "example-black-king", color: "black", type: "king", square: { file: "j", rank: 10 } },
    { id: "example-black-target", color: "black", type: "pawn", square: CAPTURE_EXAMPLES[id] },
    { id: "example-special", color: "white", type: id, square: { file: "f", rank: 5 } },
  ];
  return createGame({ ...base, activeSpecialTypes: [id, partner.id], sideToMove: "white", pieces });
}

export function MoveExample({ id }: { readonly id: SpecialPieceId }) {
  return <InteractiveMoveExample key={id} id={id} />;
}

function InteractiveMoveExample({ id }: { readonly id: SpecialPieceId }) {
  const [game, setGame] = useState(() => createGuideGame(id));
  const position = currentPosition(game);
  const sourcePiece = position.pieces.find((piece) => piece.id === "example-special");
  const source = sourcePiece ? squareName(sourcePiece.square) : "";
  const moves = legalMoves(game).filter((move) => move.from.file === sourcePiece?.square.file && move.from.rank === sourcePiece?.square.rank);
  const destinations = new Map(moves.map((move) => [squareName(move.to), move] as const));
  const name = SPECIAL_CATALOGUE.find((piece) => piece.id === id)!.name;
  const currentTargets = position.pieces.filter((piece) => piece.id === "example-black-target");
  const quietTargets = moves.filter((move) => move.kind === "quiet").map((move) => squareName(move.to));
  const captureTargets = moves.filter((move) => move.kind === "capture").map((move) => squareName(move.to));

  function tryMove(square: Square) {
    const move = destinations.get(squareName(square));
    if (!move) return;
    const next = applyLegalMove(game, move);
    // The guide is a solo sandbox: keep the featured piece ready for another engine-validated move.
    setGame(createGame({ ...next.setup, pieces: currentPosition(next).pieces, sideToMove: "white" }));
  }

  return <figure className="move-example move-example--interactive">
    <figcaption>
      <p className="eyebrow">TRY A MOVE</p>
      <strong>Choose a highlighted square to move the {name}.</strong>
      <span>The example uses legal moves. After each move, try another destination or reset the board.</span>
      <span className="move-example-coordinates" aria-live="polite">From {source} · Quiet: {quietTargets.join(", ") || "none"} · Capture: {captureTargets.join(", ") || "none"}</span>
      <button className="guide-reset-button" type="button" onClick={() => setGame(createGuideGame(id))}>Reset example</button>
    </figcaption>
    <div className="example-board-frame" role="group" aria-label={`Interactive 10 by 10 ${name} move guide. Choose an enabled square to move the piece. Files a through j run left to right; ranks 10 through 1 run top to bottom.`}>
      <div className="example-ranks" aria-hidden="true">{Array.from({ length: 10 }, (_, index) => <span key={index}>{10 - index}</span>)}</div>
      <div className="example-board">
      {Array.from({ length: 10 }, (_, row) => Array.from({ length: 10 }, (_, column) => {
        const square = { file: BOARD_FILES[column]!, rank: 10 - row } as Square;
        const squareLabel = squareName(square);
        const dark = (column + square.rank - 1) % 2 === 0;
        const isSource = squareLabel === source;
        const move = destinations.get(squareLabel);
        const isTarget = currentTargets.some((piece) => squareName(piece.square) === squareLabel);
        const squareDescription = isSource ? `${squareLabel}, ${name}, current square` : move ? `${squareLabel}, legal ${move.kind === "capture" ? "capture" : "quiet move"}` : isTarget ? `${squareLabel}, example black pawn` : `${squareLabel}, no legal move`;
        return <button key={squareLabel} type="button" data-square={squareLabel} data-capture-square={move?.kind === "capture" ? squareLabel : undefined} aria-label={squareDescription} disabled={!move} onClick={() => tryMove(square)} className={`example-square ${dark ? "square-dark" : "square-light"}${isSource ? " is-example-source" : ""}${move?.kind === "quiet" ? " is-example-target" : ""}${move?.kind === "capture" ? " is-example-capture" : ""}`}>
          {isSource && <PieceMark id={id} label={SPECIAL_CATALOGUE.find((piece) => piece.id === id)!.label} />}
          {isTarget && <PieceIllustration type="pawn" color="black" />}
          {move?.kind === "quiet" && <i className="move-target-dot" aria-hidden="true" />}
          {move?.kind === "capture" && <i aria-hidden="true" />}
        </button>;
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
