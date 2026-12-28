import { useEffect, useMemo, useState, type FormEvent } from "react";
import { CatalogueIndex, MoveExample, PieceDetail, PieceMark, resolveCatalogueRoute } from "./Catalogue";
import { findSpecialPiece, type SpecialPieceDefinition } from "./engine/catalogue";
import { GameScreen } from "./GameScreen";
import { parseSharedSeed } from "./game-links";
import { BOARD_FILES, createSetup, squareName, type OrthodoxPieceType, type PiecePlacement, type PieceType, type Square } from "./engine/setup";
import { PieceIllustration } from "./PieceIllustration";
import { trackVisitorAndReadCount } from "./page-views";
import "./styles.css";

const DEFAULT_SEED = 42;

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
  const [visitorCount, setVisitorCount] = useState<number | null>(null);
  const [visitorCountUnavailable, setVisitorCountUnavailable] = useState(false);
  useEffect(() => {
    let active = true;
    void trackVisitorAndReadCount().then((count) => {
      if (active) setVisitorCount(count);
    }).catch(() => {
      if (active) setVisitorCountUnavailable(true);
    });
    return () => { active = false; };
  }, []);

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

  if (route.kind === "catalogue") return <main className="page-shell"><header className="masthead"><a className="wordmark" href="#/">TENFOLD <span>CHESS</span></a><a className="masthead-note nav-link" href="#/">SETUP PREVIEW</a></header><CatalogueIndex /></main>;
  if (route.kind === "piece" && route.id) return <main className="page-shell"><header className="masthead"><a className="wordmark" href="#/">TENFOLD <span>CHESS</span></a><a className="masthead-note nav-link" href="#/pieces">ALL PIECES</a></header><PieceDetail id={route.id} /></main>;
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

  const playHref = `#/play?seed=${seed}&catalogue=${setup.catalogueVersion}`;
  return (
    <main className="page-shell landing-page">
      <header className="masthead">
        <a className="wordmark" href="#/" aria-label="Tenfold Chess home">TENFOLD <span>CHESS</span></a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#how-it-works">How it works</a>
          <a href="#/pieces">The pieces</a>
          <a className="nav-play" href={playHref}>Play now <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <section className="landing-hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">A chess variant for the curious</p>
          <h1 id="page-title">Classic chess.<br />{" "}A bigger board.</h1>
          <p className="hero-lede">Ten files, ten ranks, and two new pieces shared by both sides. The goal is still checkmate. The opening is never quite the same.</p>
          <a className="hero-cta" href={playHref}>Play now <span aria-hidden="true">→</span></a>
          <p className="hero-note">Play against a local computer opponent. No account needed.</p>
          <div className="hero-facts" aria-label="Tenfold Chess at a glance">
            <span><strong>10 × 10</strong><small>board</small></span>
            <span><strong>2 shared</strong><small>special pieces</small></span>
            <span><strong>Checkmate</strong><small>still the goal</small></span>
          </div>
        </div>
        <section className="board-panel landing-board-panel" aria-labelledby="board-title">
          <div className="panel-heading"><div><p className="eyebrow">SEED {seed}</p><h2 id="board-title">A shared starting setup</h2></div><span className="turn-pill">White moves first</span></div>
          <SetupBoard seed={seed} piecesBySquare={piecesBySquare} />
          <p className="board-caption">Both sides get the same pair · <a href="#/pieces">Explore the pieces</a></p>
          <form className="seed-form landing-seed-form" onSubmit={submitSeed} noValidate>
            <p className="eyebrow">TRY ANOTHER SETUP</p>
            <label htmlFor="seed-input">Setup number</label>
            <div className="seed-controls">
              <input id="seed-input" name="seed" inputMode="numeric" pattern="[0-9]*" value={seedInput} aria-invalid={Boolean(error)} aria-describedby={error ? "seed-error" : "seed-help"} onChange={(event) => setSeedInput(event.currentTarget.value)} />
              <button className="apply-button" type="submit" disabled={seedInput === String(seed)}>Show</button>
            </div>
            {error ? <p className="form-error" id="seed-error" role="alert">{error}</p> : <p className="field-help" id="seed-help">Enter a number from 0 to 4294967295.</p>}
            <button className="new-setup-button" type="button" onClick={() => showSeed(randomSeed())}><span aria-hidden="true">↻</span> Generate another</button>
          </form>
        </section>
      </section>

      <section className="landing-how" id="how-it-works" aria-labelledby="how-title">
        <div className="section-heading"><p className="eyebrow">EASY TO LEARN, FULL OF SURPRISES</p><h2 id="how-title">How to make a move.</h2></div>
        <div className="how-grid">
          <article><span className="how-number">01</span><h3>Choose a piece</h3><p>Tap one of your pieces. Its legal destinations appear on the board.</p></article>
          <article><span className="how-number">02</span><h3>Make a move</h3><p>Tap a highlighted square. Each turn, both sides can use the same two special pieces.</p></article>
          <article><span className="how-number">03</span><h3>Win by checkmate</h3><p>Protect your king and trap the opposing king so it has no safe move.</p></article>
        </div>
        {activeSpecials[0] && <MoveExample id={activeSpecials[0].id} />}
      </section>

      <section className="landing-specials" aria-labelledby="specials-title">
        <div className="section-heading specials-heading"><div><p className="eyebrow">YOUR CURRENT OPENING</p><h2 id="specials-title">Meet the special pieces.</h2></div><a className="text-link" href="#/pieces">Browse all eight <span aria-hidden="true">↗</span></a></div>
        <div className="specials-layout">
          <div className="landing-special-list">
            {activeSpecials.map((piece: SpecialPieceDefinition, index: number) => (
              <a className="landing-special-card" key={piece.id} href={`#/pieces/${piece.id}`}>
                <span className="special-file">{index === 0 ? "D" : "G"}</span>
                <PieceMark id={piece.id} label={piece.label} />
                <span className="special-copy"><strong>{piece.name}</strong><small>{piece.movementDescription}</small></span>
                <span className="card-arrow" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="landing-final-cta" aria-labelledby="final-cta-title">
        <div><p className="eyebrow">YOUR NEXT GAME IS READY</p><h2 id="final-cta-title">See where the new pieces take you.</h2></div>
        <a className="hero-cta" href={playHref}>Play now <span aria-hidden="true">→</span></a>
      </section>

      <footer className="page-footer">
        <span>Tenfold Chess · Setup {setup.catalogueVersion} · Seed {seed}</span>
        <span className="page-footer-links">
          <span className="visitor-count" aria-live="polite">{visitorCountUnavailable ? "Visitors unavailable" : visitorCount === null ? "Visitors …" : `Visitors ${visitorCount.toLocaleString()}`}</span>
          <a href="#/pieces">Piece catalogue</a>
          <a href="https://github.com/ThorvaldBoe/TenfoldChess">GitHub project</a>
        </span>
      </footer>
    </main>
  );
}

function SetupBoard({ seed, piecesBySquare }: { readonly seed: number; readonly piecesBySquare: ReadonlyMap<string, PiecePlacement> }) {
  return <div className="preview-board" aria-label={`Tenfold Chess setup preview for seed ${seed}`}>
    <div className="preview-files" aria-hidden="true">{BOARD_FILES.map((file) => <span key={file}>{file}</span>)}</div>
    <div className="preview-board-body">
      <div className="preview-ranks" aria-hidden="true">{Array.from({ length: 10 }, (_, row) => <span key={row}>{10 - row}</span>)}</div>
      <div className="setup-grid" role="grid" aria-label={`Starting position for seed ${seed}`} aria-rowcount={10} aria-colcount={10}>
        {Array.from({ length: 10 }, (_, row) => {
          const rank = 10 - row;
          return <div className="setup-grid-row" role="row" key={rank}>
            {BOARD_FILES.map((file, fileIndex) => {
              const square = { file, rank } as Square;
              const piece = piecesBySquare.get(squareName(square));
              const dark = (fileIndex + rank - 1) % 2 === 0;
              const content = piece && <PieceIllustration type={piece.type} color={piece.color} />;
              return <div key={file} role="gridcell" aria-label={`${squareName(square)}${piece ? `, ${describePiece(piece)}` : ", empty"}`} title={piece ? describePiece(piece) : squareName(square)} className={`preview-square ${dark ? "square-dark" : "square-light"}${piece ? ` ${piece.color}-piece` : ""}`}>
                {piece && !isOrthodoxPiece(piece.type) ? <a className="preview-special-link" href={`#/pieces/${piece.type}`} aria-label={`Read about ${findSpecialPiece(piece.type).name}, ${describePiece(piece)}`}>{content}</a> : content}
              </div>;
            })}
          </div>;
        })}
      </div>
    </div>
  </div>;
}
