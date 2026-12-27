import {
  CATALOGUE_VERSION,
  CATALOGUE_V1_VERSION,
  SPECIAL_CATALOGUE,
  catalogueForVersion,
  type SpecialPieceDefinition,
  type SpecialPieceId,
  type SupportedCatalogueVersion,
} from "./catalogue";

export const BOARD_FILES = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j"] as const;
export const BOARD_SIZE = 10;
export const SETUP_VERSION = "setup-v1" as const;
export const SETUP_ALGORITHM_VERSION = "xorshift32-rejection-v1" as const;
export const MAX_SEED = 0xffff_ffff;

export type Color = "white" | "black";
export type OrthodoxPieceType = "pawn" | "rook" | "knight" | "bishop" | "queen" | "king";
export type PieceType = OrthodoxPieceType | SpecialPieceId;

export interface Square {
  readonly file: (typeof BOARD_FILES)[number];
  readonly rank: number;
}

export interface PiecePlacement {
  readonly id: string;
  readonly color: Color;
  readonly type: PieceType;
  readonly square: Square;
}

export interface SetupDescriptor {
  readonly setupVersion: typeof SETUP_VERSION;
  readonly catalogueVersion: SupportedCatalogueVersion;
  readonly algorithmVersion: typeof SETUP_ALGORITHM_VERSION;
  readonly seed: number;
  readonly activeSpecialTypes: readonly [SpecialPieceId, SpecialPieceId];
  readonly sideToMove: Color;
  readonly pieces: readonly PiecePlacement[];
}

export class SetupValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SetupValidationError";
  }
}

function isValidSeed(seed: number): boolean {
  return Number.isInteger(seed) && seed >= 0 && seed <= MAX_SEED;
}

function isSpecialPieceId(value: unknown): value is SpecialPieceId {
  return typeof value === "string" && SPECIAL_CATALOGUE.some((piece) => piece.id === value);
}

function nextXorshift32(state: number): number {
  let next = state >>> 0;
  next ^= next << 13;
  next ^= next >>> 17;
  next ^= next << 5;
  return next >>> 0;
}

function createRandom(seed: number): () => number {
  let state = (seed ^ 0x9e37_79b9) >>> 0;
  if (state === 0) state = 0x6d2b_79f5;
  return () => {
    state = nextXorshift32(state);
    return state;
  };
}

function randomBelow(nextUint32: () => number, bound: number): number {
  const range = 0x1_0000_0000;
  const acceptedRange = Math.floor(range / bound) * bound;
  let value = nextUint32();
  while (value >= acceptedRange) value = nextUint32();
  return value % bound;
}

function validateCatalogue(catalogue: readonly SpecialPieceDefinition[]): void {
  const ids = new Set<string>();
  for (const piece of catalogue) {
    if (ids.has(piece.id)) throw new SetupValidationError(`Duplicate catalogue ID: ${piece.id}`);
    ids.add(piece.id);
  }
  if (catalogue.filter((piece) => piece.eligible).length < 2) {
    throw new SetupValidationError("At least two eligible special pieces are required.");
  }
}

function square(file: (typeof BOARD_FILES)[number], rank: number): Square {
  return { file, rank };
}

function makePiece(color: Color, type: PieceType, at: Square, id: string): PiecePlacement {
  return { id, color, type, square: at };
}

function buildPieces(active: readonly [SpecialPieceId, SpecialPieceId]): PiecePlacement[] {
  const pieces: PiecePlacement[] = [];
  const backRank: readonly (OrthodoxPieceType | SpecialPieceId)[] = [
    "rook", "knight", "bishop", active[0], "queen", "king", active[1], "bishop", "knight", "rook",
  ];
  for (const color of ["white", "black"] as const) {
    const backRankNumber = color === "white" ? 1 : 10;
    const pawnRank = color === "white" ? 2 : 9;
    for (let fileIndex = 0; fileIndex < BOARD_SIZE; fileIndex += 1) {
      const file = BOARD_FILES[fileIndex];
      if (!file) throw new Error("Invalid board file index.");
      const type = backRank[fileIndex];
      if (!type) throw new Error("Invalid back-rank definition.");
      pieces.push(makePiece(color, type, square(file, backRankNumber), `${color}-${type}-${file}`));
      pieces.push(makePiece(color, "pawn", square(file, pawnRank), `${color}-pawn-${file}`));
    }
  }
  return pieces;
}

export interface CreateSetupOptions {
  readonly setupVersion?: string;
  readonly catalogueVersion?: string;
  readonly algorithmVersion?: string;
  readonly catalogue?: readonly SpecialPieceDefinition[];
}

export function createSetup(seed: number, options: CreateSetupOptions = {}): SetupDescriptor {
  if (!isValidSeed(seed)) throw new SetupValidationError("Seed must be an integer from 0 through 4294967295.");
  if (options.setupVersion && options.setupVersion !== SETUP_VERSION) {
    throw new SetupValidationError(`Unsupported setup version: ${options.setupVersion}`);
  }
  const catalogueVersion = options.catalogueVersion ?? CATALOGUE_VERSION;
  const versionedCatalogue = catalogueForVersion(catalogueVersion);
  if (!versionedCatalogue) {
    throw new SetupValidationError(`Unsupported catalogue version: ${options.catalogueVersion}`);
  }
  if (options.algorithmVersion && options.algorithmVersion !== SETUP_ALGORITHM_VERSION) {
    throw new SetupValidationError(`Unsupported algorithm version: ${options.algorithmVersion}`);
  }

  const catalogue = options.catalogue ?? versionedCatalogue;
  validateCatalogue(catalogue);
  const eligible = catalogue.filter((piece) => piece.eligible);
  const nextUint32 = createRandom(seed);
  const firstIndex = randomBelow(nextUint32, eligible.length);
  const first = eligible[firstIndex];
  if (!first) throw new Error("Special piece selection failed.");
  const remaining = eligible.filter((piece) => piece.id !== first.id);
  const second = remaining[randomBelow(nextUint32, remaining.length)];
  if (!second) throw new Error("Special piece selection failed.");
  const activeSpecialTypes: readonly [SpecialPieceId, SpecialPieceId] = [first.id, second.id];

  return {
    setupVersion: SETUP_VERSION,
    catalogueVersion: catalogueVersion as SupportedCatalogueVersion,
    algorithmVersion: SETUP_ALGORITHM_VERSION,
    seed,
    activeSpecialTypes,
    sideToMove: "white",
    pieces: buildPieces(activeSpecialTypes),
  };
}

export function toSquareIndex(position: Square): number {
  const fileIndex = BOARD_FILES.indexOf(position.file);
  if (fileIndex < 0 || !Number.isInteger(position.rank) || position.rank < 1 || position.rank > BOARD_SIZE) {
    throw new SetupValidationError("Square is outside the 10×10 board.");
  }
  return (position.rank - 1) * BOARD_SIZE + fileIndex;
}

export function squareName(position: Square): string {
  toSquareIndex(position);
  return `${position.file}${position.rank}`;
}

export function allSquares(): readonly Square[] {
  return Array.from({ length: BOARD_SIZE * BOARD_SIZE }, (_, index) => ({
    file: BOARD_FILES[index % BOARD_SIZE]!,
    rank: Math.floor(index / BOARD_SIZE) + 1,
  }));
}

export function serializeSetup(setup: SetupDescriptor): string {
  return JSON.stringify(setup);
}

export function parseSetupDescriptor(serialized: string): SetupDescriptor {
  let value: unknown;
  try {
    value = JSON.parse(serialized) as unknown;
  } catch {
    throw new SetupValidationError("Setup data is not valid JSON.");
  }
  if (!value || typeof value !== "object") throw new SetupValidationError("Setup data must be an object.");
  const candidate = value as Partial<SetupDescriptor>;
  if (
    candidate.setupVersion !== SETUP_VERSION ||
    (candidate.catalogueVersion !== CATALOGUE_VERSION && candidate.catalogueVersion !== CATALOGUE_V1_VERSION) ||
    candidate.algorithmVersion !== SETUP_ALGORITHM_VERSION ||
    !isValidSeed(candidate.seed ?? Number.NaN) ||
    candidate.sideToMove !== "white" ||
    !Array.isArray(candidate.activeSpecialTypes) ||
    candidate.activeSpecialTypes.length !== 2 ||
    candidate.activeSpecialTypes[0] === candidate.activeSpecialTypes[1] ||
    !Array.isArray(candidate.pieces) ||
    candidate.pieces.length !== 40
  ) {
    throw new SetupValidationError("Setup data has an unsupported version or invalid shape.");
  }
  if (!isSpecialPieceId(candidate.activeSpecialTypes[0]) || !isSpecialPieceId(candidate.activeSpecialTypes[1])) {
    throw new SetupValidationError("Setup data contains an unknown special piece.");
  }
  const occupied = new Set<number>();
  const ids = new Set<string>();
  for (const piece of candidate.pieces) {
    if (!piece || typeof piece !== "object" || typeof piece.id !== "string") {
      throw new SetupValidationError("Setup data contains an invalid piece.");
    }
    if (piece.color !== "white" && piece.color !== "black") {
      throw new SetupValidationError("Setup data contains an invalid piece color.");
    }
    if (
      piece.type !== "pawn" && piece.type !== "rook" && piece.type !== "knight" && piece.type !== "bishop" &&
      piece.type !== "queen" && piece.type !== "king" && !isSpecialPieceId(piece.type)
    ) {
      throw new SetupValidationError("Setup data contains an unknown piece type.");
    }
    if (!piece.square || typeof piece.square !== "object") {
      throw new SetupValidationError("Setup data contains an invalid square.");
    }
    const index = toSquareIndex(piece.square);
    if (occupied.has(index) || ids.has(piece.id)) throw new SetupValidationError("Setup data contains duplicate pieces or squares.");
    occupied.add(index);
    ids.add(piece.id);
  }
  const expected = createSetup(candidate.seed ?? Number.NaN, { catalogueVersion: candidate.catalogueVersion });
  if (
    candidate.activeSpecialTypes[0] !== expected.activeSpecialTypes[0] ||
    candidate.activeSpecialTypes[1] !== expected.activeSpecialTypes[1] ||
    candidate.pieces.some((piece) => {
      const matching = expected.pieces.find((expectedPiece) => expectedPiece.id === piece.id);
      return !matching || piece.color !== matching.color || piece.type !== matching.type ||
        piece.square.file !== matching.square.file || piece.square.rank !== matching.square.rank;
    })
  ) {
    throw new SetupValidationError("Setup data does not match its seed and versioned setup rules.");
  }
  return candidate as SetupDescriptor;
}
