// main.ts — CLI for ARA 2029 (Node 22+ type stripping, zero dependencies).
import { readFileSync, writeFileSync } from "node:fs";
import { analyze, demo, ScenarioError } from "./core.ts";
import type { Result } from "./core.ts";
import { chartSvg } from "./grafico.ts";
import { serve, PORT } from "./servidor.ts";

export const VERSION = "1.0.0";

function printResult(title: string, r: Result): void {
  console.log(`ARA 2029 — Autonomous Bus Scenario Planner (${title}, ${r.reference_date})`);
  for (const it of r.items) {
    console.log(`- ${it.name.padEnd(28)} score ${it.score.toFixed(2).padStart(6)}  ${it.status.padEnd(8)} ${it.detail}`);
  }
  console.log("metrics: " + Object.entries(r.metrics).map(([k, v]) => `${k}=${v.toFixed(2)}`).join(" · "));
  for (const n of r.notes) console.log("note: " + n);
}

const args: string[] = [];
for (let i = 2; i < process.argv.length; i++) {
  if (process.argv[i] === "--lang" && i + 1 < process.argv.length) { i++; continue; }
  args.push(process.argv[i]);
}
const cmd = args[0];
try {
  if (cmd === "--version" || cmd === "version") console.log("ara2029 " + VERSION);
  else if (cmd === "demo") printResult("demo", demo());
  else if (cmd === "plan") {
    if (!args[1]) throw new ScenarioError("usage: ara2029 plan <file.json>");
    console.log(JSON.stringify(analyze(JSON.parse(readFileSync(args[1], "utf-8"))), null, 2));
  } else if (cmd === "grafico") {
    const svg = chartSvg(demo());
    if (args[1]) { writeFileSync(args[1], svg); console.log("wrote " + args[1]); }
    else process.stdout.write(svg);
  } else if (cmd === "serve") serve(PORT);
  else { console.error("usage: ara2029 demo|plan <file.json>|grafico [path]|serve|--version [--lang en|pt|es]"); process.exit(2); }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
