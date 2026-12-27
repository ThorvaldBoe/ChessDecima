import { describe, expect, it } from "vitest";
import { runSimulation, simulationReportToCsv, validateSimulationConfig } from "./simulation-lab";

const config = {
  seeds: [42],
  maxPlies: 1,
  participants: { A: "beginner", B: "casual" },
  variants: [
    { id: "v1", catalogueVersion: "catalogue-v1" },
    { id: "v2-no-castling", catalogueVersion: "catalogue-v2", rulesetOptions: { longCastling: false } },
  ],
};

describe("offline simulation lab", () => {
  it("runs each seed and variant in both color assignments and keeps cap results separate", () => {
    const result = runSimulation(config);
    expect(result.variants).toHaveLength(2);
    for (const variant of result.variants) {
      expect(variant.games).toHaveLength(2);
      expect(variant.games.map((game) => [game.game, game.participantAColor])).toEqual([[1, "white"], [2, "black"]]);
      expect(variant.games.every((game) => game.result === "capped" && game.plies === 1)).toBe(true);
      expect(variant.participants.map((participant) => [participant.capped, participant.points, participant.meanPlies])).toEqual([[2, 0, 1], [2, 0, 1]]);
      expect(variant.participants[0]!.byColor.white.capped).toBe(1);
      expect(variant.participants[0]!.byColor.black.capped).toBe(1);
    }
  });

  it("returns the same ordered report for the same experiment", () => {
    expect(runSimulation(config)).toEqual(runSimulation(config));
  });

  it("preserves engine draw outcomes and their reason", () => {
    const report = runSimulation({
      seeds: [42],
      maxPlies: 10,
      participants: { A: "beginner", B: "beginner" },
      variants: [{ id: "quick-draw", catalogueVersion: "catalogue-v1", rulesetOptions: { halfmoveLimit: 1 } }],
    });
    expect(report.variants[0]!.games.map((game) => [game.result, game.reason])).toEqual([
      ["draw", "halfmove-limit"],
      ["draw", "halfmove-limit"],
    ]);
    expect(report.variants[0]!.participants.map((participant) => [participant.draws, participant.capped])).toEqual([[2, 0], [2, 0]]);
  });

  it("emits one CSV row per participant and variant", () => {
    const lines = simulationReportToCsv(runSimulation(config)).split("\n");
    expect(lines[0]).toContain("whiteWins");
    expect(lines[0]).toContain("rulesetOptions");
    expect(lines).toHaveLength(5);
    expect(lines[1]).toContain('v1,catalogue-v1,"{');
    expect(lines[1]).toContain(",A,beginner,");
  });

  it("rejects duplicate seeds, unknown fields and invalid rule settings before play", () => {
    expect(() => validateSimulationConfig({ ...config, seeds: [3, 3] })).toThrow(/duplicates/);
    expect(() => validateSimulationConfig({ ...config, surprise: true })).toThrow(/unsupported field/);
    expect(() => validateSimulationConfig({ ...config, variants: [{ id: "broken", rulesetOptions: { longCastling: "false" } }] })).toThrow(/invalid/);
  });

  it("accepts Expert as a simulation participant", () => {
    const parsed = validateSimulationConfig({ ...config, maxPlies: 1, participants: { A: "expert", B: "beginner" } });
    expect(parsed.participants).toEqual({ A: "expert", B: "beginner" });
  });
});
