import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { analyze, demo, DEMO_INPUT, ScenarioError } from "../src/core.ts";
import { chartSvg } from "../src/grafico.ts";
import { PAGE } from "../src/pagina.ts";
import { createAppServer } from "../src/servidor.ts";

test("demo sizes the campus loop", () => {
  const d = demo();
  assert.equal(d.items.length, 6);
  assert.ok(d.metrics.fleet_needed >= 2);
  assert.equal(d.metrics.unsupervised_stops, 2);
  assert.ok(d.metrics.capacity_per_hour > 0);
});

test("fleet grows when headway shrinks", () => {
  const base = structuredClone(DEMO_INPUT) as typeof DEMO_INPUT;
  const tight = structuredClone(DEMO_INPUT) as typeof DEMO_INPUT;
  tight.route.headway_min = 4;
  assert.ok(analyze(tight).metrics.fleet_needed > analyze(base).metrics.fleet_needed);
});

test("peak load and load factor are consistent", () => {
  const d = demo();
  assert.ok(Math.abs(d.metrics.load_factor_pct - d.metrics.peak_load / 40 * 100) < 0.2);
});

test("invalid scenarios are rejected", () => {
  assert.throws(() => analyze({}), ScenarioError);
  assert.throws(() => analyze({ route: { loop_km: 1, speed_kmh: 0, headway_min: 5, capacity: 10 },
    stops: [{ name: "A", dwell_s: 10, boardings_per_hour: 1, alightings_per_hour: 0 }] }), ScenarioError);
  assert.throws(() => analyze({ route: { loop_km: 1, speed_kmh: 10, headway_min: 5, capacity: 10 },
    stops: [{ name: "A", dwell_s: -1, boardings_per_hour: 1, alightings_per_hour: 0 }] }), ScenarioError);
});

test("chart is deterministic", () => {
  assert.equal(chartSvg(demo()), chartSvg(demo()));
  assert.ok(chartSvg(demo()).includes("ARA 2029"));
});

test("trilingual page: selector, localStorage, equal keys", () => {
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", "ara2029-lang"]) {
    assert.ok(PAGE.includes(needle), needle);
  }
  const keys = [...PAGE.matchAll(/"(m_[a-z_]+|title|subtitle|metrics|items|score|good|watch|critical|try|tryhint|run|demo|limits|ok|err|local)":/g)]
    .map((m) => m[1]);
  const counts = new Map<string, number>();
  for (const k of keys) counts.set(k, (counts.get(k) ?? 0) + 1);
  assert.ok(counts.size >= 15);
  for (const [k, c] of counts) assert.equal(c, 3, k);
});

test("three READMEs exist and cross-link", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif", "assets/print.png", "assets/grafico.svg"]) {
      assert.ok(text.includes(link), `${f} missing ${link}`);
    }
  }
});

test("API health, demo and POST plan", async () => {
  const server = createAppServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const addr = server.address() as { port: number };
    const base = `http://127.0.0.1:${addr.port}`;
    const health = await (await fetch(base + "/api/health")).json() as Record<string, unknown>;
    assert.deepEqual(health, { ok: true, agente: "ara2029", porta: 20290 });
    const demoRes = await fetch(base + "/api/demo");
    assert.equal(demoRes.status, 200);
    const post = await fetch(base + "/api/plan", { method: "POST",
      headers: { "content-type": "application/json" }, body: JSON.stringify(DEMO_INPUT) });
    assert.equal(post.status, 200);
    const bad = await fetch(base + "/api/plan", { method: "POST", body: "{nope" });
    assert.equal(bad.status, 400);
  } finally {
    server.close();
  }
});
