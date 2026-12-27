import { useState } from "react";
import { SPECIAL_CATALOGUE, SPECIAL_CATALOGUE_V1, type SpecialPieceId } from "./engine/catalogue";
import { applyLegalMove, createGame, currentPosition, legalMoves } from "./engine/game";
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
      {SPECIAL_CATALOGUE.map((piece) => {
        const destinations = guideDestinations(piece.id);
        return <a className="catalogue-card" key={piece.id} href={`#/pieces/${piece.id}`}>
          <MoveExample id={piece.id} compact />
          <span className="catalogue-card-copy">
            <strong>{piece.name}</strong>
            <small className="catalogue-card-rule">{piece.movementDescription}</small>
            <span className="catalogue-card-destinations">
              <span className="destination-group"><span className="destination-label">QUIET</span><span className="destination-values">{destinations.quiet.map((square) => <span className="destination-square" key={square}>{square}</span>)}</span></span>
              <span className="destination-group"><span className="destination-label">CAPTURE</span><span className="destination-values">{destinations.captures.map((square) => <span className="destination-square destination-square--capture" key={square}>{square}</span>)}</span></span>
            </span>
          </span>
          <span className="card-arrow" aria-hidden="true">↗</span>
        </a>;
      })}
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
    <aside className="tactical-tip"><p className="eyebrow">TACTICAL TIP</p><p>{TACTICAL_TIPS[piece.id]}</p></aside>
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

function guideDestinations(id: SpecialPieceId): { readonly quiet: readonly string[]; readonly captures: readonly string[] } {
  const game = createGuideGame(id);
  const moves = legalMoves(game).filter((move) => squareName(move.from) === "f5");
  return {
    quiet: moves.filter((move) => move.kind === "quiet").map((move) => squareName(move.to)),
    captures: moves.filter((move) => move.kind === "capture").map((move) => squareName(move.to)),
  };
}

export function MoveExample({ id, compact = false }: { readonly id: SpecialPieceId; readonly compact?: boolean }) {
  if (compact) return <StaticMoveExample id={id} />;
  return <InteractiveMoveExample key={id} id={id} />;
}

function StaticMoveExample({ id }: { readonly id: SpecialPieceId }) {
  const guideMoves = guideDestinations(id);
  const destinations = new Map([...guideMoves.quiet.map((square) => [square, "quiet"] as const), ...guideMoves.captures.map((square) => [square, "capture"] as const)]);
  const source = "f5";
  const name = SPECIAL_CATALOGUE.find((piece) => piece.id === id)!.name;
  return <figure className="move-example move-example--compact">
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
