import { useEffect, useMemo, useState, type FormEvent } from "react";
import { CatalogueIndex, PieceDetail, PieceMark, resolveCatalogueRoute } from "./Catalogue";
import { findSpecialPiece } from "./engine/catalogue";
import { GameScreen } from "./GameScreen";
import { parseSharedSeed } from "./game-links";
import { BOARD_FILES, createSetup, squareName, type OrthodoxPieceType, type PiecePlacement, type PieceType, type Square } from "./engine/setup";
import "./styles.css";

const DEFAULT_SEED = 42;
const ORTHODOX_LABELS: Record<OrthodoxPieceType, string> = {
  pawn: "P",
  rook: "R",
  knight: "N",
  bishop: "B",
  queen: "Q",
  king: "K",
};

function squareKey(square: Square): string {
  return squareName(square);
}

function isOrthodoxPiece(type: PieceType): type is OrthodoxPieceType {
  switch (type) {
    case "pawn":
    case "rook":
    case "knight":
    case "bishop":
    case "queen":
    case "king":
      return true;
    default:
      return false;
  }
}

function pieceName(piece: PiecePlacement): string {
  if (isOrthodoxPiece(piece.type)) return ORTHODOX_LABELS[piece.type];
  return findSpecialPiece(piece.type).label;
}

function describePiece(piece: PiecePlacement): string {
  const name = piece.type.charAt(0).toUpperCase() + piece.type.slice(1);
  return `${piece.color} ${name} on ${squareName(piece.square)}`;
}

function randomSeed(): number {
  const values = new Uint32Array(1);
  globalThis.crypto.getRandomValues(values);
  return values[0] ?? DEFAULT_SEED;
}

export function App() {
  const [route, setRoute] = useState(() => resolveCatalogueRoute(typeof window === "undefined" ? "" : window.location.hash));
  useEffect(() => {
    const updateRoute = () => setRoute(resolveCatalogueRoute(window.location.hash));
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);
  const [seedInput, setSeedInput] = useState(String(DEFAULT_SEED));
  const [seed, setSeed] = useState(DEFAULT_SEED);
  const [error, setError] = useState("");
  const setup = useMemo(() => createSetup(seed), [seed]);
  const piecesBySquare = useMemo(() => {
    const map = new Map<string, PiecePlacement>();
    for (const piece of setup.pieces) map.set(squareKey(piece.square), piece);
    return map;
  }, [setup]);
  const activeSpecials = setup.activeSpecialTypes.map(findSpecialPiece);

  if (route.kind === "catalogue") return <main className="page-shell"><header className="masthead"><a className="wordmark" href="#/">CHESS <span>DECIMA</span></a><a className="masthead-note nav-link" href="#/">SETUP PREVIEW</a></header><CatalogueIndex /></main>;
  if (route.kind === "piece" && route.id) return <main className="page-shell"><header className="masthead"><a className="wordmark" href="#/">CHESS <span>DECIMA</span></a><a className="masthead-note nav-link" href="#/pieces">ALL PIECES</a></header><PieceDetail id={route.id} /></main>;
  if (typeof window !== "undefined" && (window.location.hash === "#/play" || window.location.hash.startsWith("#/play?"))) {
    const sharedSeed = parseSharedSeed(window.location.hash);
    return <GameScreen key={sharedSeed.kind === "valid" ? `seed-${sharedSeed.seed}-${sharedSeed.catalogueVersion}` : sharedSeed.kind} initialSeed={sharedSeed.kind === "valid" ? sharedSeed.seed : undefined} initialCatalogueVersion={sharedSeed.kind === "valid" ? sharedSeed.catalogueVersion : undefined} preferSharedSetup={sharedSeed.kind !== "absent"} invalidSharedSeed={sharedSeed.kind === "invalid"} />;
  }

  function showSeed(nextSeed: number) {
    setSeed(nextSeed);
    setSeedInput(String(nextSeed));
    setError("");
  }

  function submitSeed(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d+$/.test(seedInput)) {
      setError("Enter a whole decimal number from 0 to 4294967295.");
      return;
    }
    const parsed = Number(seedInput);
    if (!Number.isSafeInteger(parsed) || parsed > 0xffff_ffff) {
      setError("Enter a whole decimal number from 0 to 4294967295.");
      return;
    }
    showSeed(parsed);
  }

  return (
    <main className="page-shell">
      <header className="masthead">
        <a className="wordmark" href="https://github.com/ThorvaldBoe/ChessDecima" aria-label="Chess Decima project on GitHub">
          CHESS <span>DECIMA</span>
        </a>
        <span className="masthead-note">AN EXPANDED CHESS VARIANT</span>
      </header>

      <section className="intro" aria-labelledby="page-title">
        <p className="eyebrow">A new board. A different opening.</p>
        <h1 id="page-title">Every game begins differently.</h1>
        <p className="intro-copy">Ten files. Ten ranks. The familiar army, joined by the same two unfamiliar pieces on both sides.</p>
        <p className="prototype-note">Setup preview · <a href={`#/play?seed=${seed}&catalogue=${setup.catalogueVersion}`}>Play this setup</a></p>
      </section>

      <div className="workspace">
        <section className="board-panel" aria-labelledby="board-title">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">THE STARTING POSITION</p>
              <h2 id="board-title">Shared setup</h2>
            </div>
            <span className="turn-pill">White moves first</span>
          </div>
          <div className="board-frame">
            <table className="board" aria-label={`Chess Decima setup for seed ${seed}`}>
              <thead>
                <tr>
                  <th className="coordinate-corner" aria-hidden="true"></th>
                  {BOARD_FILES.map((file) => <th key={file} scope="col" className="file-coordinate">{file}</th>)}
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: 10 }, (_, row) => {
                  const rank = 10 - row;
                  return (
                    <tr key={rank}>
                      <th scope="row" className="rank-coordinate">{rank}</th>
                      {BOARD_FILES.map((file, fileIndex) => {
                        const square = { file, rank } as Square;
                        const piece = piecesBySquare.get(squareKey(square));
                        const dark = (fileIndex + rank - 1) % 2 === 0;
                        return (
                          <td
                            key={file}
                            className={`square ${dark ? "square-dark" : "square-light"}${piece ? ` ${piece.color}-piece` : ""}`}
                            aria-label={`${squareName(square)}${piece ? `, ${describePiece(piece)}` : ", empty"}`}
                            title={piece ? describePiece(piece) : squareName(square)}
                          >
                            {piece ? (isOrthodoxPiece(piece.type)
                              ? <span className={`piece-token ${piece.type === "pawn" ? "pawn-token" : ""}`} aria-hidden="true">{pieceName(piece)}</span>
                              : <a className="piece-token special-token" href={`#/pieces/${piece.type}`} aria-label={`Read about ${findSpecialPiece(piece.type).name}, ${describePiece(piece)}`}><PieceMark id={piece.type} label={findSpecialPiece(piece.type).label} /></a>) : null}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="board-caption">White at the bottom · Special pieces share the d and g files</p>
        </section>

        <aside className="setup-panel" aria-labelledby="setup-title">
          <p className="eyebrow">YOUR CONFIGURATION</p>
          <h2 id="setup-title">Starting pair</h2>
          <p className="setup-summary">Both sides receive these two pieces in matching positions.</p>

          <div className="special-list">
            {activeSpecials.map((piece, index) => (
              <article className="special-card" key={piece.id}>
                <span className="special-file">{index === 0 ? "d" : "g"}</span>
                <a className="special-label-link" href={`#/pieces/${piece.id}`} aria-label={`Read about ${piece.name}`}><PieceMark id={piece.id} label={piece.label} /></a>
                <div className="special-copy">
                  <h3><a href={`#/pieces/${piece.id}`}>{piece.name}</a></h3>
                  <p>{piece.movementDescription}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="rules-note">The engine checks legal moves and king safety. <a href="#/play">Play a game</a> · <a href="#/pieces">Browse all eight pieces →</a></p>

          <form className="seed-form" onSubmit={submitSeed} noValidate>
            <label htmlFor="seed-input">Setup seed</label>
            <div className="seed-controls">
              <input
                id="seed-input"
                name="seed"
                inputMode="numeric"
                pattern="[0-9]*"
                value={seedInput}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "seed-error" : "seed-help"}
                onChange={(event) => setSeedInput(event.currentTarget.value)}
              />
              <button className="apply-button" type="submit">Show seed</button>
            </div>
            {error ? <p className="form-error" id="seed-error" role="alert">{error}</p> : <p className="field-help" id="seed-help">A number from 0 to 4294967295</p>}
            <button className="new-setup-button" type="button" onClick={() => showSeed(randomSeed())}>
              <span aria-hidden="true">↻</span> Generate another setup
            </button>
          </form>
        </aside>
      </div>

      <footer className="page-footer">
        <span>Seed {seed} · Setup v1 · {setup.catalogueVersion}</span>
        <span><a href="#/pieces">Special piece catalogue</a> · Designed for the browser.</span>
      </footer>
    </main>
  );
}
