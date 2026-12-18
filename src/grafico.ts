// grafico.ts — deterministic SVG bars from demo scores.
import type { Result } from "./core.ts";

const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function chartSvg(r: Result): string {
  const height = 90 + r.items.length * 44;
  const lines: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${height}" font-family="sans-serif">`,
    `<rect width="760" height="${height}" rx="24" fill="#0b0f1a"/>`,
    `<text x="28" y="42" font-size="24" font-weight="bold" fill="#f8fafc">ARA 2029 — Autonomous Bus Scenario Planner</text>`,
  ];
  r.items.forEach((it, i) => {
    const y = 66 + i * 44;
    lines.push(`<text x="28" y="${y + 16}" font-size="14" fill="#cbd5e1">${esc(it.name)}</text>`);
    lines.push(`<rect x="250" y="${y}" width="420" height="18" rx="9" fill="#1e293b"/>`);
    lines.push(`<rect x="250" y="${y}" width="${(it.score * 4.2).toFixed(1)}" height="18" rx="9" fill="#f59e0b"/>`);
    lines.push(`<text x="682" y="${y + 16}" font-size="14" fill="#f8fafc">${it.score.toFixed(1)}</text>`);
  });
  lines.push("</svg>");
  return lines.join("\n") + "\n";
}
