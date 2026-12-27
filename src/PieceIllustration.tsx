import type { ReactNode } from "react";
import type { SpecialPieceId } from "./engine/catalogue";
import type { Color, PieceType } from "./engine/setup";

type OrthodoxPieceType = "pawn" | "rook" | "knight" | "bishop" | "queen" | "king";

const ORTHODOX_ART: Record<OrthodoxPieceType, ReactNode> = {
  pawn: <><circle className="piece-art-shape" cx="32" cy="17" r="7" /><path className="piece-art-shape" d="M24 28c0-3 3-5 8-5s8 2 8 5l5 24H19l5-24Z" /><path className="piece-art-detail" d="M24 36h16M22 45h20" /></>,
  rook: <><path className="piece-art-shape" d="M18 12h8v8h4v-8h8v8h8v8l-4 24H20l-4-24v-8h6v-8Z" /><path className="piece-art-detail" d="M21 34h22M20 45h24" /></>,
  knight: <><path className="piece-art-shape" d="M19 52c1-9 4-16 4-22-1-7 1-12 8-17l3-5 2 8c7 2 11 7 12 14l3 22H19Z" /><path className="piece-art-detail" d="m31 22 7 1-4 4m9 1c2 2 3 4 3 7M24 40h20" /><circle className="piece-art-eye" cx="39" cy="21" r="1.6" /></>,
  bishop: <><path className="piece-art-shape" d="M32 9c-8 7-12 14-10 22l4 5-5 16h22l-5-16 4-5c2-8-2-15-10-22Z" /><path className="piece-art-detail" d="m36 15-9 12M25 34h14M23 44h18" /></>,
  queen: <><path className="piece-art-shape" d="m17 22 8 7 7-13 7 13 8-7-4 30H21l-4-30Z" /><circle className="piece-art-shape" cx="17" cy="18" r="3.5" /><circle className="piece-art-shape" cx="32" cy="12" r="3.5" /><circle className="piece-art-shape" cx="47" cy="18" r="3.5" /><path className="piece-art-detail" d="M22 41h20M25 48h14" /></>,
  king: <><path className="piece-art-shape" d="m19 29 7 5 6-10 6 10 7-5-3 23H22l-3-23Z" /><path className="piece-art-shape" d="M29 11h6v7h7v6h-7v6h-6v-6h-7v-6h7v-7Z" /><path className="piece-art-detail" d="M24 43h16" /></>,
};

const SPECIAL_ART: Record<SpecialPieceId, ReactNode> = {
  archer: <><path className="piece-art-shape" d="M17 14c25 4 25 34 0 39M17 14v39" /><path className="piece-art-detail" d="m23 34 25-9m-7-5 7 5-5 7M29 31l-3 6m11-9 2 6" /></>,
  jester: <><path className="piece-art-shape" d="M19 43c-4-8-3-16 0-23l13 10c-1-11 4-18 14-24 2 10 1 18-3 25 7-2 13 0 18 5-2 8-7 14-15 17H25c-2-3-4-6-6-10Z" /><circle className="piece-art-shape piece-art-bell" cx="18" cy="16" r="3.5" /><circle className="piece-art-shape piece-art-bell" cx="47" cy="6" r="3.5" /><path className="piece-art-detail" d="m23 31 6 4m7-6 4 3m7-7 4 3M25 43h17" /></>,
  lancer: <><path className="piece-art-shape" d="m32 8 8 13-8-3-8 3 8-13ZM29 19h6v33h-6z" /><path className="piece-art-detail" d="M22 34h20M24 43h16" /></>,
  rider: <><path className="piece-art-shape" d="M18 50c2-8 6-13 10-17l-4-9 6 2c-1-8 3-13 10-16l-1 9 8-5c-1 8-4 13-10 17l7 8 2 11H18Z" /><path className="piece-art-detail" d="M29 33c5 0 9 2 12 6M25 44h20" /><circle className="piece-art-eye" cx="36" cy="23" r="1.5" /></>,
  scout: <><path className="piece-art-shape" d="M19 47V29c0-9 6-15 13-15s13 6 13 15v18l-6 5H25l-6-5Z" /><path className="piece-art-detail" d="M27 31a5 5 0 1 0 10 0 5 5 0 1 0-10 0Zm5-12v5m0 14v5m-12-12h5m14 0h5" /></>,
  sentinel: <><path className="piece-art-shape" d="m32 10 17 7v13c0 12-7 19-17 25-10-6-17-13-17-25V17l17-7Z" /><path className="piece-art-detail" d="m24 31 6 6 12-14M23 19l9-4 9 4" /></>,
  spearman: <><path className="piece-art-shape" d="m32 8 8 13-8-3-8 3 8-13ZM30 19h4v34h-4z" /><path className="piece-art-detail" d="m17 32 10-5v18l-10-5V32Zm30 0-10-5v18l10-5V32Z" /></>,
  acrobat: <><circle className="piece-art-shape" cx="34" cy="15" r="5" /><path className="piece-art-shape" d="m31 22 9 2 8 9-5 4-8-6-4 10 12 7-4 6-16-8-2-6 4-13-9 6-4-5 13-10 6 4Z" /><path className="piece-art-detail" d="m35 46-6 10m15-10 7 6M28 27l-8-7" /></>,
};

function isOrthodox(type: PieceType): type is OrthodoxPieceType {
  return type === "pawn" || type === "rook" || type === "knight" || type === "bishop" || type === "queen" || type === "king";
}

export function PieceIllustration({ type, color, className = "" }: { readonly type: PieceType; readonly color: Color; readonly className?: string }) {
  const art = isOrthodox(type) ? ORTHODOX_ART[type] : SPECIAL_ART[type];
  return <svg className={`piece-illustration piece-illustration--${color} ${className}`} viewBox="0 0 64 72" focusable="false" aria-hidden="true">
    <g className="piece-art">{art}</g>
    <path className="piece-art-shape piece-art-base" d="M12 64h40l-3-6H15zM18 56h28l-3-6H21z" />
    <path className="piece-art-detail" d="M16 61h32M23 53h18" />
  </svg>;
}
