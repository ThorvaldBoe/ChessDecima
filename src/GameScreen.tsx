import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { PieceIllustration } from "./PieceIllustration";
import { findSpecialPiece, SPECIAL_CATALOGUE } from "./engine/catalogue";
import { applyLegalMove, createGame, currentPosition, getGameOutcome, legalMoves, moveHistory, undoLastMove } from "./engine/game";
import type { GameMove, GameState } from "./engine/game-model";
import { BOARD_FILES, createSetup, squareName, type Color, type PiecePlacement, type PieceType, type Square } from "./engine/setup";
import { formatMove, isCurrentBotReply, isDirectPlayerTurn, shouldRequestBotReply, undoHumanDecision } from "./game-flow";
import type { BotStrength } from "./bot-search";
import { CATALOGUE_VERSION, type SupportedCatalogueVersion } from "./engine/catalogue";
import { createSeedShareUrl } from "./game-links";
import { readStoredSession, writeStoredSession, type GameMode, type SavedSession } from "./saved-session";
import { createRandomSeed } from "./random-seed";
const LABEL: Partial<Record<PieceType, string>> = { pawn: "P", rook: "R", knight: "N", bishop: "B", queen: "Q", king: "K" };
const STRENGTH_HINT: Readonly<Record<BotStrength, string>> = {
  beginner: "Chooses a legal move without looking ahead.",
  casual: "Looks one move ahead.",
  challenging: "Looks two moves ahead.",
  expert: "Searches deeper with a firm limit.",
};

interface GameScreenProps { readonly initialSeed?: number; readonly initialCatalogueVersion?: SupportedCatalogueVersion; readonly preferSharedSetup?: boolean; readonly invalidSharedSeed?: boolean }

function restoreStartup(props: GameScreenProps): { readonly session?: SavedSession; readonly seed: number; readonly catalogueVersion: SupportedCatalogueVersion; readonly notice: string; readonly error: string } {
  const fallback = props.initialSeed ?? createRandomSeed();
  const defaultVersion = props.initialCatalogueVersion ?? CATALOGUE_VERSION;
  if (props.preferSharedSetup) return props.invalidSharedSeed
    ? { seed: fallback, catalogueVersion: CATALOGUE_VERSION, notice: "", error: "That seed link is invalid; showing a random setup." }
    : { seed: fallback, catalogueVersion: defaultVersion, notice: "Shared setup seed loaded.", error: "" };
  if (typeof window === "undefined") return { seed: fallback, catalogueVersion: defaultVersion, notice: "", error: "" };
  try {
    const stored = readStoredSession(window.localStorage);
    return stored.session ? { session: stored.session, seed: fallback, catalogueVersion: stored.session.game.setup.catalogueVersion, notice: "Recovered your saved game on this device.", error: "" } : { seed: fallback, catalogueVersion: defaultVersion, notice: "", error: stored.error ? `${stored.error} Start a fresh game to continue.` : "" };
  } catch (error) {
    return { seed: fallback, catalogueVersion: defaultVersion, notice: "", error: error instanceof Error ? `${error.message} Start a fresh game to continue.` : "The saved game could not be read. Start a fresh game to continue." };
  }
}

export function GameScreen(props: GameScreenProps = {}) {
  const [startup] = useState(() => restoreStartup(props));
  const [seed, setSeed] = useState(startup.session?.game.setup.seed ?? startup.seed);
  const catalogueVersion = startup.catalogueVersion;
  const [human, setHuman] = useState<Color>(startup.session?.humanColor ?? "white");
  const [gameMode, setGameMode] = useState<GameMode>(startup.session?.gameMode ?? "computer");
  const [strength, setStrength] = useState<BotStrength>(startup.session?.botStrength ?? "casual");
  const [started, setStarted] = useState(Boolean(startup.session));
  const [largeBoard, setLargeBoard] = useState(false);
  const [game, setGame] = useState<GameState>(() => startup.session?.game ?? createGame(createSetup(startup.seed, { catalogueVersion: startup.catalogueVersion })));
  const [selected, setSelected] = useState<Square | undefined>();
  const [focusIndex, setFocusIndex] = useState(0);
  const [promotion, setPromotion] = useState<readonly GameMove[] | undefined>();
  const [thinking, setThinking] = useState(false);
  const [workerError, setWorkerError] = useState(startup.error);
  const [shareStatus, setShareStatus] = useState("");
  const workerRef = useRef<Worker | null>(null);
  const requestRef = useRef(0);
  const revisionRef = useRef(0);
  const squareRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const position = currentPosition(game);
  const outcome = getGameOutcome(game);
  const allowed = started && !thinking && outcome.kind === "ongoing" && isDirectPlayerTurn(gameMode, human, position.sideToMove);
  const moves = useMemo(() => legalMoves(game), [game]);
  const selectedMoves = selected ? moves.filter((move) => squareName(move.from) === squareName(selected)) : [];
  const bySquare = useMemo(() => new Map(position.pieces.map((piece) => [squareName(piece.square), piece])), [position]);

  useEffect(() => () => workerRef.current?.terminate(), []);

  useEffect(() => {
    if (!started || typeof window === "undefined") return;
    try { setWorkerError(writeStoredSession(window.localStorage, game, human, strength, gameMode) ?? ""); }
    catch { setWorkerError("This game is still playable, but browser storage could not save it."); }
  }, [game, human, strength, gameMode, started]);

  useEffect(() => {
    if (!startup.session || startup.session.gameMode === "pass-and-play" || position.sideToMove === human || outcome.kind !== "ongoing") return;
    const worker = new Worker(new URL("./baseline-bot.worker.ts", import.meta.url), { type: "module" });
    workerRef.current = worker;
    requestReply(game, strength);
    return () => {
      worker.terminate();
      if (workerRef.current === worker) workerRef.current = null;
    };
  }, []);

  const shareUrl = typeof window === "undefined" ? "" : createSeedShareUrl(window.location.href, seed, catalogueVersion);

  async function copyShareUrl() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error("Clipboard is unavailable");
      await navigator.clipboard.writeText(shareUrl);
      setShareStatus("Setup link copied.");
    } catch {
      setShareStatus("Copy is unavailable here. Select and copy the setup link above.");
    }
  }

  function startGame(color = human, nextSeed = seed, mode = gameMode) {
    workerRef.current?.terminate();
    workerRef.current = mode === "computer" ? new Worker(new URL("./baseline-bot.worker.ts", import.meta.url), { type: "module" }) : null;
    requestRef.current += 1;
    revisionRef.current += 1;
    setHuman(color);
    setGameMode(mode);
    setSeed(nextSeed);
    setSelected(undefined);
    setPromotion(undefined);
    setWorkerError("");
    setThinking(false);
    setStarted(true);
    const initial = createGame(createSetup(nextSeed, { catalogueVersion }));
    setGame(initial);
    if (shouldRequestBotReply(mode, color === "black")) requestReply(initial, strength);
  }

  function changeSettings() {
    workerRef.current?.terminate();
    workerRef.current = null;
    requestRef.current += 1;
    revisionRef.current += 1;
    setThinking(false);
    setStarted(false);
    setSelected(undefined);
  }

  function requestReply(state: GameState, botStrength = strength) {
    let worker = workerRef.current;
    if (!worker) {
      worker = new Worker(new URL("./baseline-bot.worker.ts", import.meta.url), { type: "module" });
      workerRef.current = worker;
    }
    const id = ++requestRef.current;
    const revision = ++revisionRef.current;
    setThinking(true);
    worker.onmessage = (event: MessageEvent<{ id: number; revision: number; move?: GameMove; nodes: number; depth: number }>) => {
      if (!isCurrentBotReply(event.data, { id: requestRef.current, revision: revisionRef.current }) || event.data.revision !== revision) return;
      setThinking(false);
      if (!event.data.move) return;
      try { setGame((current) => applyLegalMove(current, event.data.move!)); }
      catch { setWorkerError("The opponent returned a move that is no longer legal. Restart the game to continue."); }
    };
    worker.onerror = () => { setThinking(false); setWorkerError("The local opponent stopped unexpectedly. Restart the game to continue."); };
    worker.postMessage({ id, revision, game: state, strength: botStrength });
  }

  function commit(move: GameMove) {
    const next = applyLegalMove(game, move);
    setGame(next);
    setSelected(undefined);
    setPromotion(undefined);
    if (shouldRequestBotReply(gameMode, getGameOutcome(next).kind === "ongoing")) requestReply(next, strength);
  }

  function activate(square: Square) {
    if (!allowed) return;
    const key = squareName(square);
    const piece = bySquare.get(key);
    if (selected) {
      const candidates = selectedMoves.filter((move) => squareName(move.to) === key);
      if (candidates.length > 1 && candidates.every((move) => move.promotion)) { setPromotion(candidates); return; }
      if (candidates.length === 1) { commit(candidates[0]!); return; }
    }
    if (piece?.color === (gameMode === "pass-and-play" ? position.sideToMove : human)) setSelected(square);
    else setSelected(undefined);
  }

  function keyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const directions = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"];
    if (directions.includes(event.key)) {
      event.preventDefault();
      const row = Math.floor(index / 10), column = index % 10;
      const nextRow = Math.max(0, Math.min(9, row + (event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0)));
      const nextColumn = Math.max(0, Math.min(9, column + (event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0)));
      const next = nextRow * 10 + nextColumn;
      setFocusIndex(next);
      squareRefs.current[next]?.focus();
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate(squareAt(index, gameMode === "pass-and-play" || human === "white"));
    }
  }

  const orderedSquares = Array.from({ length: 100 }, (_, index) => squareAt(index, gameMode === "pass-and-play" || human === "white"));
  const lastMove = game.history.at(-1)?.move;
  const checkedKing = outcome.kind === "ongoing" && outcome.inCheck ? position.pieces.find((piece) => piece.type === "king" && piece.color === position.sideToMove) : undefined;
  const history = moveHistory(game);
  const activeSpecials = game.setup.activeSpecialTypes.map(findSpecialPiece);

  let status = started ? (gameMode === "pass-and-play" ? `${cap(position.sideToMove)} to move` : thinking ? "Opponent is thinking…" : position.sideToMove === human ? "Your move" : "Opponent to move") : "Choose a game mode to begin";
  if (outcome.kind === "checkmate") status = `${cap(outcome.winner)} wins by checkmate`;
  if (outcome.kind === "draw") status = outcome.reason === "stalemate" ? "Draw by stalemate" : `Draw: ${outcome.reason.replaceAll("-", " ")}`;
  if (outcome.kind === "ongoing" && outcome.inCheck) status += " · Check";

  return <main className="page-shell game-shell">
    <header className="masthead"><a className="wordmark" href="#/">TENFOLD <span>CHESS</span></a><a className="masthead-note nav-link" href="#/pieces">PIECE CATALOGUE</a></header>
    <section className="game-intro"><p className="eyebrow">TEN FILES. TEN RANKS.</p><h1>Play Tenfold Chess</h1><p className="intro-copy">Choose a local computer opponent or play together on one device. Both sides share the same randomly selected special pieces.</p>{startup.notice && <p className="field-help" role="status">{startup.notice}</p>}</section>
    <div className="game-layout">
      <section className="control-card game-setup-card" aria-labelledby="setup-title"><p className="eyebrow">NEW GAME</p><h2 id="setup-title">{started ? (gameMode === "computer" ? "Computer game" : "Pass and play") : "Choose how to play"}</h2>
        <label htmlFor="game-mode">Game mode</label><select id="game-mode" disabled={started} value={gameMode} onChange={(event) => setGameMode(event.currentTarget.value as GameMode)}><option value="computer">Play against computer</option><option value="pass-and-play">Pass and play</option></select>
        {gameMode === "computer" && <><label htmlFor="human-side">Your side</label><div className="color-choice"><button id="human-side" type="button" disabled={started} aria-pressed={human === "white"} onClick={() => setHuman("white")}>White</button><button type="button" disabled={started} aria-pressed={human === "black"} onClick={() => setHuman("black")}>Black</button></div>
        <label htmlFor="bot-strength">Difficulty</label><select id="bot-strength" disabled={started} value={strength} onChange={(event) => setStrength(event.currentTarget.value as BotStrength)}><option value="beginner">Beginner</option><option value="casual">Casual</option><option value="challenging">Challenging</option><option value="expert">Expert</option></select>
        <p className="difficulty-hint" aria-live="polite">{STRENGTH_HINT[strength]}</p></>}
        {gameMode === "pass-and-play" && <p className="field-help">Two players share this device. White moves first.</p>}
        <button className="primary-action" type="button" onClick={() => startGame(human, seed, gameMode)}>{started ? "Restart game" : "Start game"}</button>
        {started && <button className="settings-action" type="button" onClick={changeSettings}>Change game settings</button>}
        {started && <div className="game-actions"><button type="button" disabled={thinking || game.history.length <= 1} onClick={() => { setGame(gameMode === "pass-and-play" ? undoLastMove(game) : undoHumanDecision(game, human)); setSelected(undefined); }}>Undo {gameMode === "pass-and-play" ? "move" : "turn"}</button></div>}
        <details className="setup-options"><summary>Setup seed</summary><div className="setup-options-fields">
          <label htmlFor="game-seed">Setup seed</label><input id="game-seed" inputMode="numeric" value={seed} onChange={(e) => { const n = Number(e.currentTarget.value); if (Number.isInteger(n) && n >= 0 && n <= 0xffff_ffff) setSeed(n); }} />
          <button className="random-seed-button" type="button" onClick={() => setSeed(createRandomSeed())}>Generate random seed</button>
        </div></details>
        <p className="turn-guidance" aria-live="polite"><strong>{status}</strong><span>{!started ? "Choose a mode and start the game." : outcome.kind !== "ongoing" ? "Start a new game or review the moves." : thinking ? "Wait for the opponent's reply." : gameMode === "pass-and-play" ? `Pass the device to ${cap(position.sideToMove)}, then select a piece.` : position.sideToMove === human ? "Select one of your pieces to see its legal moves." : "The opponent is to move."}</span></p>
      </section>
      <section className="board-panel game-board-panel" aria-labelledby="game-board-title">
        <div className="panel-heading game-board-heading"><div><p className="eyebrow">SEED {seed}</p><h2 id="game-board-title">Game board</h2></div></div>
        <div className={`board-frame game-board-frame${largeBoard ? " is-expanded" : ""}`}><div className="play-board" role="grid" aria-label="Tenfold Chess game board" aria-rowcount={10} aria-colcount={10}>
          {orderedSquares.map((square, index) => {
            const name = squareName(square), piece = bySquare.get(name), isSelected = selected && squareName(selected) === name;
            const targets = selectedMoves.filter((move) => squareName(move.to) === name);
            const last = lastMove && (squareName(lastMove.from) === name || squareName(lastMove.to) === name);
            const check = checkedKing && squareName(checkedKing.square) === name;
            const fileIndex = BOARD_FILES.indexOf(square.file);
            const dark = (fileIndex + square.rank - 1) % 2 === 0;
            const label = `${name}${piece ? `, ${piece.color} ${piece.type}` : ", empty"}${isSelected ? ", selected" : ""}${targets.length ? ", legal destination" : ""}${check ? ", king in check" : ""}`;
            return <button key={name} ref={(element) => { squareRefs.current[index] = element; }} role="gridcell" aria-label={label} aria-selected={Boolean(isSelected)} tabIndex={focusIndex === index ? 0 : -1}
              className={`play-square ${dark ? "square-dark" : "square-light"}${isSelected ? " is-selected" : ""}${targets.length ? " is-target" : ""}${last ? " is-last" : ""}${check ? " is-check" : ""}${piece ? ` ${piece.color}-piece` : ""}`}
              onClick={() => { setFocusIndex(index); activate(square); }} onKeyDown={(event) => keyDown(event, index)} title={label}>
              {piece && <Piece piece={piece} />}{targets.length > 0 && <span aria-hidden="true" className={piece ? "capture-ring" : "target-dot"} />}
              {index % 10 === 0 && <small className="rank-in-square" aria-hidden="true">{square.rank}</small>}{Math.floor(index / 10) === 9 && <small className="file-in-square" aria-hidden="true">{square.file}</small>}
            </button>;
          })}
        </div></div>
        <button className="board-size-toggle" type="button" aria-pressed={largeBoard} onClick={() => setLargeBoard((value) => !value)}>{largeBoard ? "Fit board to screen" : "Larger touch board"}</button>
        {largeBoard && <p className="board-scroll-help" role="status">Swipe sideways inside the board to see every file.</p>}
        <p className="board-caption">{gameMode === "pass-and-play" ? "White at the bottom" : `${human === "white" ? "White" : "Black"} at the bottom`} · Select a piece to see legal moves</p>
      </section>
      <aside className="game-controls">
        <section className="control-card move-history-card"><p className="eyebrow">MOVE HISTORY</p><h2>Moves</h2>{history.length === 0 ? <p className="move-list-empty">Start the game to see your moves here.</p> : <ol className="move-list" aria-label="Move history">{history.map((move, index) => <li key={`${index}-${formatMove(move)}`}><span>{Math.floor(index / 2) + 1}{index % 2 ? "…" : "."}</span>{formatMove(move)}</li>)}</ol>}{workerError && <p role="alert" className="form-error">{workerError}</p>}</section>
        <section className="control-card game-specials-card" aria-labelledby="game-specials-title"><p className="eyebrow">SHARED BY BOTH SIDES</p><h2 id="game-specials-title">Your special pieces</h2><ul className="game-specials-list">{activeSpecials.map((piece) => <li className="game-special-item" key={piece.id}><span className="game-special-art" aria-hidden="true"><PieceIllustration type={piece.id} color="white" /></span><span className="game-special-copy"><strong>{piece.name}</strong><span>{piece.movementDescription}</span></span></li>)}</ul></section>
        <section className="control-card"><p className="eyebrow">SHARE SETUP</p><h2>Seed link</h2><label htmlFor="share-seed-link">Anyone with this link gets the same starting setup.</label><input id="share-seed-link" className="share-link-input" readOnly value={shareUrl} onFocus={(event) => event.currentTarget.select()} /><button className="settings-action" type="button" onClick={copyShareUrl}>Copy setup link</button><p className="field-help" aria-live="polite">{shareStatus}</p></section>
      </aside>
    </div>
    {promotion && <div className="dialog-backdrop"><section role="dialog" aria-modal="true" aria-labelledby="promotion-title" className="promotion-dialog"><h2 id="promotion-title">Promote pawn</h2><p>Choose the piece for your promotion.</p><div className="promotion-choices">{promotion.map((move) => <button key={move.promotion} type="button" onClick={() => commit(move)}>{move.promotion && pieceLabel(move.promotion)}</button>)}</div><button type="button" onClick={() => setPromotion(undefined)}>Cancel</button></section></div>}
    <footer className="page-footer"><span>{gameMode === "pass-and-play" ? "Pass and play" : "Human vs local opponent"} · Auto-saved on this device</span><span><a href="#/">Setup preview</a> · <a href="#/pieces">Piece catalogue</a></span></footer>
  </main>;
}

function squareAt(index: number, whiteBottom: boolean): Square {
  const displayedRow = Math.floor(index / 10), displayedCol = index % 10;
  return { file: BOARD_FILES[whiteBottom ? displayedCol : 9 - displayedCol]!, rank: whiteBottom ? 10 - displayedRow : displayedRow + 1 };
}
function cap(value: string): string { return value.charAt(0).toUpperCase() + value.slice(1); }
function specialName(type: PieceType): string { return SPECIAL_CATALOGUE.find((definition) => definition.id === type)?.name ?? type; }
function pieceLabel(type: PieceType): string { return LABEL[type] ?? specialName(type); }
function Piece({ piece }: { piece: PiecePlacement }) {
  return <span className="piece-token" aria-hidden="true"><PieceIllustration type={piece.type} color={piece.color} /></span>;
}
