import { applyLegalMove, createGame, getGameOutcome } from "./engine/game";
import type { GameOutcome } from "./engine/game";
import { CATALOGUE_VERSION, type SupportedCatalogueVersion } from "./engine/catalogue";
import { createSetup } from "./engine/setup";
import type { RulesetOptions } from "./engine/ruleset";
import { createRuleset } from "./engine/ruleset";
import { chooseBotMove } from "./bot-search";
import type { BotStrength } from "./bot-search";

export type ParticipantId = "A" | "B";
export type SimulationResult = "win" | "draw" | "loss" | "capped";

export interface SimulationVariant {
  readonly id: string;
  readonly catalogueVersion: SupportedCatalogueVersion;
  readonly rulesetOptions: RulesetOptions;
}

export interface SimulationConfig {
  readonly seeds: readonly number[];
  readonly maxPlies: number;
  readonly participants: Readonly<Record<ParticipantId, BotStrength>>;
  readonly variants: readonly SimulationVariant[];
}

export interface SimulationGameResult {
  readonly variant: string;
  readonly seed: number;
  readonly game: 1 | 2;
  readonly participantAColor: "white" | "black";
  readonly plies: number;
  readonly result: "A-win" | "B-win" | "draw" | "capped";
  readonly reason?: "stalemate" | "repetition" | "halfmove-limit" | "bare-kings" | "checkmate";
}

export interface ColorSummary {
  readonly wins: number;
  readonly draws: number;
  readonly losses: number;
  readonly capped: number;
}

export interface ParticipantSummary {
  readonly participant: ParticipantId;
  readonly strength: BotStrength;
  readonly wins: number;
  readonly draws: number;
  readonly losses: number;
  readonly capped: number;
  readonly points: number;
  readonly meanPlies: number;
  readonly byColor: Readonly<Record<"white" | "black", ColorSummary>>;
}

export interface VariantSummary {
  readonly variant: string;
  readonly catalogueVersion: SupportedCatalogueVersion;
  readonly rulesetOptions: RulesetOptions;
  readonly games: readonly SimulationGameResult[];
  readonly participants: readonly ParticipantSummary[];
}

export interface SimulationReport {
  readonly seeds: readonly number[];
  readonly maxPlies: number;
  readonly variants: readonly VariantSummary[];
}

export class SimulationConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "SimulationConfigError";
  }
}

const STRENGTHS: readonly BotStrength[] = ["beginner", "casual", "challenging", "expert"];
const CATALOGUES: readonly SupportedCatalogueVersion[] = ["catalogue-v1", CATALOGUE_VERSION];
const record = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === "object" && !Array.isArray(value);

function assertKeys(value: Record<string, unknown>, allowed: readonly string[], where: string): void {
  const unknown = Object.keys(value).find((key) => !allowed.includes(key));
  if (unknown) throw new SimulationConfigError(`${where} contains unsupported field '${unknown}'.`);
}

export function validateSimulationConfig(value: unknown): SimulationConfig {
  if (!record(value)) throw new SimulationConfigError("Experiment config must be a JSON object.");
  assertKeys(value, ["seeds", "maxPlies", "participants", "variants"], "Experiment config");

  const seeds = value.seeds;
  if (!Array.isArray(seeds) || seeds.length === 0 || seeds.some((seed) => !Number.isInteger(seed) || (seed as number) < 0 || (seed as number) > 0xffff_ffff)) {
    throw new SimulationConfigError("seeds must be a non-empty array of uint32 integers.");
  }
  if (new Set(seeds).size !== seeds.length) throw new SimulationConfigError("seeds must not contain duplicates.");
  if (!Number.isInteger(value.maxPlies) || (value.maxPlies as number) < 1 || (value.maxPlies as number) > 10_000) {
    throw new SimulationConfigError("maxPlies must be an integer from 1 through 10000.");
  }

  if (!record(value.participants)) throw new SimulationConfigError("participants must define A and B bot strengths.");
  assertKeys(value.participants, ["A", "B"], "participants");
  if (!STRENGTHS.includes(value.participants.A as BotStrength) || !STRENGTHS.includes(value.participants.B as BotStrength)) {
    throw new SimulationConfigError("participants.A and participants.B must each be beginner, casual, challenging or expert.");
  }

  if (!Array.isArray(value.variants) || value.variants.length === 0) throw new SimulationConfigError("variants must be a non-empty array.");
  const ids = new Set<string>();
  const variants = value.variants.map((candidate, index): SimulationVariant => {
    const where = `variants[${index}]`;
    if (!record(candidate)) throw new SimulationConfigError(`${where} must be an object.`);
    assertKeys(candidate, ["id", "catalogueVersion", "rulesetOptions"], where);
    if (typeof candidate.id !== "string" || !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,63}$/.test(candidate.id)) {
      throw new SimulationConfigError(`${where}.id must be a 1–64 character identifier using letters, numbers, dot, underscore or dash.`);
    }
    if (ids.has(candidate.id)) throw new SimulationConfigError(`Variant id '${candidate.id}' is duplicated.`);
    ids.add(candidate.id);
    const catalogueVersion = candidate.catalogueVersion ?? CATALOGUE_VERSION;
    if (!CATALOGUES.includes(catalogueVersion as SupportedCatalogueVersion)) {
      throw new SimulationConfigError(`${where}.catalogueVersion must be catalogue-v1 or catalogue-v2.`);
    }
    const rawRules = candidate.rulesetOptions ?? {};
    if (!record(rawRules)) throw new SimulationConfigError(`${where}.rulesetOptions must be an object.`);
    assertKeys(rawRules, ["id", "version", "pawnFirstMoveDistances", "extendedEnPassant", "longCastling", "activeSpecialPromotion", "repetitionLimit", "halfmoveLimit"], `${where}.rulesetOptions`);
    let rulesetOptions: RulesetOptions;
    try {
      const ruleset = createRuleset(rawRules as RulesetOptions);
      rulesetOptions = {
        pawnFirstMoveDistances: ruleset.pawnFirstMoveDistances,
        extendedEnPassant: ruleset.extendedEnPassant,
        longCastling: ruleset.longCastling,
        activeSpecialPromotion: ruleset.activeSpecialPromotion,
        repetitionLimit: ruleset.repetitionLimit,
        halfmoveLimit: ruleset.halfmoveLimit,
      };
    } catch (error) {
      throw new SimulationConfigError(`${where}.rulesetOptions is invalid: ${error instanceof Error ? error.message : "unknown ruleset error"}`);
    }
    return { id: candidate.id, catalogueVersion: catalogueVersion as SupportedCatalogueVersion, rulesetOptions };
  });

  return {
    seeds: [...seeds] as number[],
    maxPlies: value.maxPlies as number,
    participants: { A: value.participants.A as BotStrength, B: value.participants.B as BotStrength },
    variants,
  };
}

function summaryFor(participant: ParticipantId, strength: BotStrength, games: readonly SimulationGameResult[]): ParticipantSummary {
  const emptyColor = (): { wins: number; draws: number; losses: number; capped: number } => ({ wins: 0, draws: 0, losses: 0, capped: 0 });
  const byColor = { white: emptyColor(), black: emptyColor() };
  let wins = 0; let draws = 0; let losses = 0; let capped = 0; let points = 0; let plies = 0;
  for (const game of games) {
    const color = (participant === "A") === (game.participantAColor === "white") ? "white" : "black";
    const ownResult: SimulationResult = game.result === "capped" ? "capped"
      : game.result === "draw" ? "draw"
        : game.result === `${participant}-win` ? "win" : "loss";
    const colorResult = ownResult === "win" ? "wins" : ownResult === "draw" ? "draws" : ownResult === "loss" ? "losses" : "capped";
    byColor[color][colorResult] += 1;
    plies += game.plies;
    if (ownResult === "win") { wins += 1; points += 1; }
    else if (ownResult === "draw") { draws += 1; points += 0.5; }
    else if (ownResult === "loss") losses += 1;
    else capped += 1;
  }
  return { participant, strength, wins, draws, losses, capped, points, meanPlies: games.length === 0 ? 0 : plies / games.length, byColor };
}

function resultOf(outcome: GameOutcome, participantAColor: "white" | "black"): SimulationGameResult["result"] {
  if (outcome.kind === "draw") return "draw";
  if (outcome.kind === "ongoing") return "capped";
  const aWon = outcome.winner === participantAColor;
  return aWon ? "A-win" : "B-win";
}

function playGame(seed: number, variant: SimulationVariant, maxPlies: number, strengths: Readonly<Record<ParticipantId, BotStrength>>, gameNumber: 1 | 2): SimulationGameResult {
  const participantAColor = gameNumber === 1 ? "white" : "black";
  let game = createGame(createSetup(seed, { catalogueVersion: variant.catalogueVersion }), variant.rulesetOptions);
  let plies = 0;
  let outcome = getGameOutcome(game);
  while (outcome.kind === "ongoing" && plies < maxPlies) {
    const color = game.history[game.history.length - 1]!.position.sideToMove;
    const participant: ParticipantId = color === participantAColor ? "A" : "B";
    const choice = chooseBotMove(game, strengths[participant]);
    if (!choice.move) throw new Error(`Bot ${participant} returned no move in an ongoing game.`);
    game = applyLegalMove(game, choice.move);
    plies += 1;
    outcome = getGameOutcome(game);
  }
  const result = resultOf(outcome, participantAColor);
  const reason = outcome.kind === "draw" ? outcome.reason : outcome.kind === "checkmate" ? "checkmate" : undefined;
  return { variant: variant.id, seed, game: gameNumber, participantAColor, plies, result, ...(reason ? { reason } : {}) };
}

export function runSimulation(configInput: unknown): SimulationReport {
  const config = validateSimulationConfig(configInput);
  const variants = config.variants.map((variant): VariantSummary => {
    const games = config.seeds.flatMap((seed) => [
      playGame(seed, variant, config.maxPlies, config.participants, 1),
      playGame(seed, variant, config.maxPlies, config.participants, 2),
    ]);
    return {
      variant: variant.id,
      catalogueVersion: variant.catalogueVersion,
      rulesetOptions: variant.rulesetOptions,
      games,
      participants: [summaryFor("A", config.participants.A, games), summaryFor("B", config.participants.B, games)],
    };
  });
  return { seeds: config.seeds, maxPlies: config.maxPlies, variants };
}

export function simulationReportToCsv(report: SimulationReport): string {
  const header = ["variant", "catalogueVersion", "rulesetOptions", "participant", "strength", "wins", "draws", "losses", "capped", "points", "meanPlies", "whiteWins", "whiteDraws", "whiteLosses", "whiteCapped", "blackWins", "blackDraws", "blackLosses", "blackCapped"];
  const rows = report.variants.flatMap((variant) => variant.participants.map((summary) => [
    variant.variant, variant.catalogueVersion, JSON.stringify(variant.rulesetOptions), summary.participant, summary.strength, summary.wins, summary.draws, summary.losses,
    summary.capped, summary.points, summary.meanPlies,
    summary.byColor.white.wins, summary.byColor.white.draws, summary.byColor.white.losses, summary.byColor.white.capped,
    summary.byColor.black.wins, summary.byColor.black.draws, summary.byColor.black.losses, summary.byColor.black.capped,
  ]));
  const cell = (value: string | number) => {
    const text = String(value);
    return /[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
  };
  return [header, ...rows].map((row) => row.map(cell).join(",")).join("\n");
}
