#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

const HELP = `Tenfold Chess offline self-play\n\nUsage: npm run simulate -- --config <file.json> [--format json|csv]\n\nThe config selects seeds, bot strengths, a ply cap and catalogue/ruleset variants.\nResults are written to stdout; capped games are not counted as draws.\n`;

function argumentsOf(args) {
  const result = { config: undefined, format: "json" };
  for (let index = 0; index < args.length; index += 1) {
    const arg = args[index];
    if (arg === "--help" || arg === "-h") return { help: true };
    if (arg === "--config") result.config = args[++index];
    else if (arg === "--format") result.format = args[++index];
    else throw new Error(`Unknown argument '${arg}'. Use --help for usage.`);
  }
  if (!result.config) throw new Error("Missing --config <file.json>. Use --help for usage.");
  if (result.format !== "json" && result.format !== "csv") throw new Error("--format must be json or csv.");
  return result;
}

try {
  const args = argumentsOf(process.argv.slice(2));
  if (args.help) {
    process.stdout.write(HELP);
  } else {
    const configPath = path.resolve(process.cwd(), args.config);
    let config;
    try {
      config = JSON.parse(await readFile(configPath, "utf8"));
    } catch (error) {
      throw new Error(`Could not read experiment config '${args.config}': ${error instanceof Error ? error.message : "unknown file error"}`);
    }
    const server = await createServer({ configFile: false, root: process.cwd(), appType: "custom", logLevel: "error", server: { middlewareMode: true } });
    try {
      const { runSimulation, simulationReportToCsv } = await server.ssrLoadModule("/src/simulation-lab.ts");
      const report = runSimulation(config);
      process.stdout.write(args.format === "csv" ? `${simulationReportToCsv(report)}\n` : `${JSON.stringify(report, null, 2)}\n`);
    } finally {
      await server.close();
    }
  }
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : "Simulation failed."}\n`);
  process.exitCode = 1;
}
