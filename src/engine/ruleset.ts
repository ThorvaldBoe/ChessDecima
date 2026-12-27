export type PawnAdvanceDistance = 1 | 2 | 3;

export interface Ruleset {
  readonly id: "decima-v0";
  readonly version: 1;
  readonly pawnFirstMoveDistances: readonly PawnAdvanceDistance[];
  readonly extendedEnPassant: boolean;
  readonly longCastling: boolean;
  readonly activeSpecialPromotion: boolean;
  readonly repetitionLimit: number;
  readonly halfmoveLimit: number;
}

export const DEFAULT_RULESET: Ruleset = Object.freeze({
  id: "decima-v0",
  version: 1,
  pawnFirstMoveDistances: Object.freeze([1, 2, 3] as const),
  extendedEnPassant: true,
  longCastling: true,
  activeSpecialPromotion: true,
  repetitionLimit: 3,
  halfmoveLimit: 100,
});

export class RulesetValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RulesetValidationError";
  }
}

export type RulesetOptions = Partial<Omit<Ruleset, "id" | "version">> & {
  readonly id?: string;
  readonly version?: number;
};

export function createRuleset(options: RulesetOptions = {}): Ruleset {
  if (!options || typeof options !== "object" || Array.isArray(options)) throw new RulesetValidationError("Ruleset options must be an object.");
  const id = options.id ?? DEFAULT_RULESET.id;
  const version = options.version ?? DEFAULT_RULESET.version;
  if (id !== "decima-v0" || version !== 1) throw new RulesetValidationError(`Unsupported ruleset: ${id}@${version}.`);

  const distances = options.pawnFirstMoveDistances ?? DEFAULT_RULESET.pawnFirstMoveDistances;
  if (!Array.isArray(distances) || distances.length === 0 || distances.some((distance) => distance !== 1 && distance !== 2 && distance !== 3) || new Set(distances).size !== distances.length) {
    throw new RulesetValidationError("Pawn first-move distances must be a non-empty unique list containing only 1, 2 or 3.");
  }
  const repetitionLimit = options.repetitionLimit ?? DEFAULT_RULESET.repetitionLimit;
  const halfmoveLimit = options.halfmoveLimit ?? DEFAULT_RULESET.halfmoveLimit;
  if (typeof (options.extendedEnPassant ?? DEFAULT_RULESET.extendedEnPassant) !== "boolean" ||
      typeof (options.longCastling ?? DEFAULT_RULESET.longCastling) !== "boolean" ||
      typeof (options.activeSpecialPromotion ?? DEFAULT_RULESET.activeSpecialPromotion) !== "boolean") {
    throw new RulesetValidationError("Optional move-rule settings must be booleans.");
  }
  if (!Number.isInteger(repetitionLimit) || repetitionLimit < 2) throw new RulesetValidationError("Repetition limit must be an integer of at least 2.");
  if (!Number.isInteger(halfmoveLimit) || halfmoveLimit < 1) throw new RulesetValidationError("Halfmove limit must be a positive integer.");

  return Object.freeze({
    id,
    version: 1,
    pawnFirstMoveDistances: Object.freeze([...distances].sort()) as readonly PawnAdvanceDistance[],
    extendedEnPassant: options.extendedEnPassant ?? DEFAULT_RULESET.extendedEnPassant,
    longCastling: options.longCastling ?? DEFAULT_RULESET.longCastling,
    activeSpecialPromotion: options.activeSpecialPromotion ?? DEFAULT_RULESET.activeSpecialPromotion,
    repetitionLimit,
    halfmoveLimit,
  });
}

export function rulesetKey(ruleset: Ruleset): string {
  return JSON.stringify([
    ruleset.id,
    ruleset.version,
    [...ruleset.pawnFirstMoveDistances].sort(),
    ruleset.extendedEnPassant,
    ruleset.longCastling,
    ruleset.activeSpecialPromotion,
    ruleset.repetitionLimit,
    ruleset.halfmoveLimit,
  ]);
}
