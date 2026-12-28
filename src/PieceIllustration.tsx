import type { CSSProperties, ReactNode } from "react";
import type { SpecialPieceId } from "./engine/catalogue";
import type { Color, PieceType } from "./engine/setup";

type OrthodoxPieceType = "pawn" | "rook" | "knight" | "bishop" | "queen" | "king";

const ORTHODOX_ART: Record<OrthodoxPieceType, ReactNode> = {
  pawn: <><circle className="piece-art-shape" cx="32" cy="16" r="6.5" /><path className="piece-art-shape" d="M28 24h8l2 4v5l7 14c1 2 0 4-3 4H22c-3 0-4-2-3-4l7-14v-5l2-4Z" /><path className="piece-art-detail" d="M26 29h12M24 39h16M22 46h20" /></>,
  rook: <><path className="piece-art-shape" d="M14 11h10v8h5v-8h6v8h5v-8h10v16l-5 5v20H19V32l-5-5V11Z" /><path className="piece-art-detail" d="M19 32h26M23 38h18M23 46h18" /></>,
  knight: <><path className="piece-art-shape" d="M15 54c-2-5-3-10-1-15l-4-5c-2-2-2-5 0-7l7-3c2-5 7-7 13-7l-1-9c0-2 2-2 3 0l4 7c3-1 5 0 7 2l3-6c1-2 3-1 3 1l1 6 5-1-2 6 5 1 4 4-2 4c-3 2-6 3-10 3-3 5-7 8-11 10 0 4 2 7 6 10l6 3-3 6H15l-2-5 2-5Z" /><path className="piece-art-detail" d="M16 33c3 2 5 5 6 9 2 3 5 4 9 4 5 0 9-2 13-6m-25-8c3-4 7-6 12-6m12-4 4 4 4-2m-12 8c3 2 7 2 11 1M25 48c4 1 8 1 12 0m-20 7h26" /><path className="piece-art-nostril" d="M11 29l2 1" /><circle className="piece-art-eye" cx="20" cy="25" r="1.8" /></>,
  bishop: <><path className="piece-art-shape" d="M32 9c-8 7-12 14-10 22l4 5-5 16h22l-5-16 4-5c2-8-2-15-10-22Z" /><path className="piece-art-detail" d="m36 15-9 12M25 34h14M23 44h18" /></>,
  queen: <><path className="piece-art-shape" d="m17 22 8 7 7-13 7 13 8-7-4 30H21l-4-30Z" /><circle className="piece-art-shape" cx="17" cy="18" r="3.5" /><circle className="piece-art-shape" cx="32" cy="12" r="3.5" /><circle className="piece-art-shape" cx="47" cy="18" r="3.5" /><path className="piece-art-detail" d="M22 41h20M25 48h14" /></>,
  king: <><path className="piece-art-shape" d="m19 29 7 5 6-10 6 10 7-5-3 23H22l-3-23Z" /><path className="piece-art-shape" d="M29 11h6v7h7v6h-7v6h-6v-6h-7v-6h7v-7Z" /><path className="piece-art-detail" d="M24 43h16" /></>,
};

const SPECIAL_ART: Record<SpecialPieceId, ReactNode> = {
  archer: <><path className="piece-art-shape" d="M18 12c20 5 20 35 0 42M18 12v42" /><path className="piece-art-detail" d="M23 33h28m-8-8 8 8-8 8m-12-8-4-5m9 5-4 5" /></>,
  jester: <><path className="piece-art-shape" d="M18 41c-3-7-3-14-1-21l14 10c-1-11 4-19 14-25 3 10 2 18-2 25 8-2 14 1 19 6-2 9-8 15-17 18H26c-4-4-6-8-8-13Z" /><circle className="piece-art-shape piece-art-bell" cx="17" cy="16" r="3.5" /><circle className="piece-art-shape piece-art-bell" cx="47" cy="5" r="3.5" /><path className="piece-art-detail" d="m23 32 6 4m7-6 4 3m7-7 4 3M25 45h17" /></>,
  lancer: <><path className="piece-art-shape" d="m32 8 9 15-9-4-9 4 9-15Zm-3 15h6v29h-6z" /><path className="piece-art-detail" d="M22 35h20M25 44h14" /></>,
  rider: <><path className="piece-art-shape" d="M15 48c6-7 12-10 20-11l-5-7-12-4 2-6 15 3 7 8 8-8 6 4-8 12 4 12H15Z" /><circle className="piece-art-shape" cx="36" cy="16" r="5" /><path className="piece-art-shape" d="m32 22 9 1 4 11-8 5-9-6 1-7-9-4 2-5 10 3Z" /><path className="piece-art-detail" d="m40 15 5 3M22 47l-4 7m25-7 5 7M28 29l9 5" /></>,
  scout: <><path className="piece-art-shape" d="M18 46V29c0-9 6-15 14-15s14 6 14 15v17l-6 7H24l-6-7Z" /><circle className="piece-art-shape" cx="32" cy="31" r="7" /><path className="piece-art-detail" d="M28 31h8m-4-4v8M22 45h20" /></>,
  sentinel: <><path className="piece-art-shape" d="m32 9 18 8v14c0 11-8 19-18 25-10-6-18-14-18-25V17l18-8Z" /><path className="piece-art-detail" d="m23 31 6 7 13-15M23 19l9-4 9 4" /></>,
  spearman: <><path className="piece-art-shape" d="m32 8 9 15-9-4-9 4 9-15Zm-2 15h4v29h-4z" /><path className="piece-art-shape" d="m18 30 9-4v17l-9-4V30Zm28 0-9-4v17l9-4V30Z" /><path className="piece-art-detail" d="M25 47h14" /></>,
  acrobat: <><circle className="piece-art-shape" cx="34" cy="14" r="5" /><path className="piece-art-shape" d="m31 21 9 2 7 8-5 4-8-6-4 9 13 8-4 7-17-9-2-6 4-12-9 6-4-5 13-10 7 4Z" /><path className="piece-art-detail" d="m36 44-7 11m15-11 8 6M27 27l-8-7" /></>,
};

function isOrthodox(type: PieceType): type is OrthodoxPieceType {
  return type === "pawn" || type === "rook" || type === "knight" || type === "bishop" || type === "queen" || type === "king";
}

export function PieceIllustration({ type, color, className = "" }: { readonly type: PieceType; readonly color: Color; readonly className?: string }) {
  const art = isOrthodox(type) ? ORTHODOX_ART[type] : SPECIAL_ART[type];
  const palette: CSSProperties = color === "black"
    ? { "--piece-fill": "#26392e", "--piece-edge": "#f3efdc", "--piece-detail": "#ddcfaa", "--piece-eye": "#f3efdc" } as CSSProperties
    : { "--piece-fill": "#f5f0de", "--piece-edge": "#293c31", "--piece-detail": "#53685a", "--piece-eye": "#293c31" } as CSSProperties;
  return <svg className={`piece-illustration piece-illustration--${color} ${color}-piece ${className}`} style={palette} viewBox="0 0 64 72" focusable="false" aria-hidden="true">
    <g className="piece-art">{art}</g>
    <path className="piece-art-shape piece-art-base" d="M12 64h40l-3-6H15zM18 56h28l-3-6H21z" />
    <path className="piece-art-detail" d="M16 61h32M23 53h18" />
  </svg>;
}
