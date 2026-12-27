export const CATALOGUE_V1_VERSION = "catalogue-v1" as const;
export const CATALOGUE_VERSION = "catalogue-v2" as const;
export type SupportedCatalogueVersion = typeof CATALOGUE_V1_VERSION | typeof CATALOGUE_VERSION;

export type SpecialPieceId =
  | "archer"
  | "jester"
  | "lancer"
  | "rider"
  | "scout"
  | "sentinel"
  | "spearman"
  | "acrobat";

export interface SpecialPieceDefinition {
  readonly id: SpecialPieceId;
  readonly name: string;
  readonly label: string;
  readonly movementDescription: string;
  readonly eligible: boolean;
}

export const SPECIAL_CATALOGUE_V1: readonly SpecialPieceDefinition[] = [
  {
    id: "archer",
    name: "Archer",
    label: "A",
    movementDescription: "Intended rule: quiet moves one or two squares along a ray; captures exactly two squares along a ray.",
    eligible: true,
  },
  {
    id: "jester",
    name: "Jester",
    label: "J",
    movementDescription: "Intended rule: a knight leap or one diagonal step, for moves and captures.",
    eligible: true,
  },
  {
    id: "lancer",
    name: "Lancer",
    label: "L",
    movementDescription: "Intended rule: slides diagonally to empty squares; captures the first enemy on an orthogonal ray.",
    eligible: true,
  },
  {
    id: "rider",
    name: "Rider",
    label: "D",
    movementDescription: "Intended rule: leaps (3,1) or (1,3) squares in any direction, for moves and captures.",
    eligible: true,
  },
  {
    id: "scout",
    name: "Scout",
    label: "U",
    movementDescription: "Intended rule: moves or captures one or two squares along a ray without jumping.",
    eligible: true,
  },
  {
    id: "sentinel",
    name: "Sentinel",
    label: "S",
    movementDescription: "Intended rule: leaps exactly two squares in any of the eight directions.",
    eligible: true,
  },
  {
    id: "spearman",
    name: "Spearman",
    label: "Sp",
    movementDescription: "Intended rule: moves or captures up to three squares orthogonally without jumping.",
    eligible: true,
  },
] as const;

const ACROBAT: SpecialPieceDefinition = {
  id: "acrobat",
  name: "Acrobat",
  label: "Ac",
  movementDescription: "Leaps exactly three squares along any orthogonal or diagonal ray; intermediate squares do not block it.",
  eligible: true,
};

export const SPECIAL_CATALOGUE: readonly SpecialPieceDefinition[] = [...SPECIAL_CATALOGUE_V1, ACROBAT];

export function catalogueForVersion(version: string): readonly SpecialPieceDefinition[] | undefined {
  if (version === CATALOGUE_V1_VERSION) return SPECIAL_CATALOGUE_V1;
  if (version === CATALOGUE_VERSION) return SPECIAL_CATALOGUE;
  return undefined;
}

export function findSpecialPiece(id: SpecialPieceId): SpecialPieceDefinition {
  const definition = SPECIAL_CATALOGUE.find((entry) => entry.id === id);
  if (!definition) throw new Error(`Unknown special piece: ${id}`);
  return definition;
}
