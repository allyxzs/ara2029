// core.ts — autonomous bus loop sizing, zero dependencies.
export interface Item { name: string; score: number; status: string; detail: string }
export interface Result {
  agent: string; reference_date: string;
  metrics: Record<string, number>; items: Item[]; notes: string[];
}
export class ScenarioError extends Error {}

export const DEMO_INPUT = {"route": {"name": "Campus Loop", "loop_km": 6.4, "speed_kmh": 22, "headway_min": 8, "capacity": 40, "supervisors_per_bus": 0.5}, "stops": [{"name": "Main Gate", "dwell_s": 35, "boardings_per_hour": 210, "alightings_per_hour": 40, "supervised": true}, {"name": "Library", "dwell_s": 25, "boardings_per_hour": 130, "alightings_per_hour": 95, "supervised": true}, {"name": "Labs", "dwell_s": 30, "boardings_per_hour": 85, "alightings_per_hour": 120, "supervised": false}, {"name": "Dorms", "dwell_s": 28, "boardings_per_hour": 160, "alightings_per_hour": 70, "supervised": false}, {"name": "Sports Hall", "dwell_s": 22, "boardings_per_hour": 60, "alightings_per_hour": 150, "supervised": true}, {"name": "Station", "dwell_s": 40, "boardings_per_hour": 45, "alightings_per_hour": 190, "supervised": true}]};

const r2 = (v: number): number => Math.round(v * 100) / 100;
const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const statusOf = (s: number): string => (s >= 70 ? "good" : s >= 45 ? "watch" : "critical");

function num(v: unknown, field: string): number {
  if (typeof v !== "number" || !Number.isFinite(v)) throw new ScenarioError(`${field} must be a number`);
  return v;
}

export function analyze(input: unknown): Result {
  if (typeof input !== "object" || input === null) throw new ScenarioError("input must be an object");
  const root = input as Record<string, unknown>;
  const route = root.route as Record<string, unknown> | undefined;
  const stops = root.stops as Array<Record<string, unknown>> | undefined;
  if (!route || !Array.isArray(stops) || stops.length === 0) {
    throw new ScenarioError("need route object and non-empty stops array");
  }
  const loopKm = num(route.loop_km, "route.loop_km");
  const speed = num(route.speed_kmh, "route.speed_kmh");
  const headway = num(route.headway_min, "route.headway_min");
  const capacity = num(route.capacity, "route.capacity");
  const supPerBus = route.supervisors_per_bus === undefined ? 0 : num(route.supervisors_per_bus, "route.supervisors_per_bus");
  if (loopKm <= 0 || speed <= 0 || headway <= 0 || capacity <= 0 || supPerBus < 0) {
    throw new ScenarioError("route values must be positive (supervisors_per_bus may be 0)");
  }
  let dwellTotal = 0, unsupervised = 0, load = 0, peakLoad = 0;
  const items: Item[] = [];
  for (const s of stops) {
    const name = typeof s.name === "string" && s.name ? s.name : "";
    const dwell = num(s.dwell_s, "dwell_s");
    const board = num(s.boardings_per_hour, "boardings_per_hour");
    const alight = num(s.alightings_per_hour, "alightings_per_hour");
    if (!name || dwell < 0 || board < 0 || alight < 0) throw new ScenarioError(`invalid stop ${name || "(unnamed)"}`);
    dwellTotal += dwell;
    if (s.supervised !== true) unsupervised++;
    // Passengers on board after this stop, per bus at the given headway.
    load = Math.max(0, load + (board - alight) * headway / 60);
    peakLoad = Math.max(peakLoad, load);
    const pressure = clamp((board + alight) / 8, 0, 45) + clamp(dwell - 25, 0, 15);
    const score = clamp(100 - pressure - (s.supervised === true ? 0 : 14), 0, 100);
    items.push({ name, score: r2(score), status: statusOf(score),
      detail: `dwell ${dwell}s · ${board} boardings/h · ${alight} alightings/h · load after stop ${load.toFixed(1)} · ${s.supervised === true ? "supervised" : "UNSUPERVISED"}` });
  }
  const loopTimeMin = loopKm / speed * 60 + dwellTotal / 60;
  const fleet = Math.ceil(loopTimeMin / headway);
  const capacityPerHour = capacity * 60 / headway;
  const loadFactor = peakLoad / capacity * 100;
  items.sort((a, b) => a.score - b.score);
  return {
    agent: "ara2029", reference_date: "2026-12-18",
    metrics: {
      fleet_needed: fleet,
      loop_time_min: r2(loopTimeMin),
      capacity_per_hour: r2(capacityPerHour),
      peak_load: r2(peakLoad),
      load_factor_pct: r2(loadFactor),
      unsupervised_stops: unsupervised,
    },
    items,
    notes: [`Supervision staff on shift at ${supPerBus}/bus: ${(fleet * supPerBus).toFixed(1)} supervisor(s) for ${fleet} bus(es).`,
      "Load assumes even arrivals across the headway; dwell and speed are fixed scenario inputs."],
  };
}

export function demo(): Result { return analyze(DEMO_INPUT); }
