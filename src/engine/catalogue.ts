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
    movementDescription: "Moves one or two squares in any straight line. Captures exactly two squares away.",
    eligible: true,
  },
  {
    id: "jester",
    name: "Jester",
    label: "J",
    movementDescription: "Moves and captures with a knight's leap or one diagonal step.",
    eligible: true,
  },
  {
    id: "lancer",
    name: "Lancer",
    label: "L",
    movementDescription: "Slides diagonally through empty squares. Captures the first enemy straight ahead or sideways.",
    eligible: true,
  },
  {
    id: "rider",
    name: "Rider",
    label: "D",
    movementDescription: "Moves and captures by leaping three squares one way and one square across.",
    eligible: true,
  },
  {
    id: "scout",
    name: "Scout",
    label: "U",
    movementDescription: "Moves or captures one or two squares in a straight line, without jumping.",
    eligible: true,
  },
  {
    id: "sentinel",
    name: "Sentinel",
    label: "S",
    movementDescription: "Leaps exactly two squares in any straight or diagonal direction.",
    eligible: true,
  },
  {
    id: "spearman",
    name: "Spearman",
    label: "Sp",
    movementDescription: "Moves or captures up to three squares straight ahead or sideways, without jumping.",
    eligible: true,
  },
] as const;

const ACROBAT: SpecialPieceDefinition = {
  id: "acrobat",
  name: "Acrobat",
  label: "Ac",
  movementDescription: "Leaps exactly three squares in a straight or diagonal direction, over any pieces in between.",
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
