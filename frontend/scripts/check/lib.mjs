import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
export const read = (p) => readFileSync(join(ROOT, p), "utf8");
export const ls = (p) => readdirSync(join(ROOT, p));

// Resultado común de cada comprobación: errores (rompen) y avisos (informan).
export function report(name) {
  const errors = [], warnings = [], info = [];
  return {
    error: (m) => errors.push(m),
    warn: (m) => warnings.push(m),
    info: (m) => info.push(m),
    done() {
      const icon = errors.length ? "✗" : "✓";
      console.log(`\n${icon} ${name}`);
      info.forEach((m) => console.log("   · " + m));
      warnings.forEach((m) => console.log("   ! " + m));
      errors.forEach((m) => console.log("   ✗ " + m));
      return errors.length === 0;
    },
  };
}

// ---- color ----
export function hexToRgb(hex) {
  let h = hex.replace("#", "").trim();
  if (h.length === 3) h = [...h].map((c) => c + c).join("");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
const lin = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
export function luminance(hex) {
  const [r, g, b] = hexToRgb(hex).map(lin);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((m, n) => m - n);
  return (y + 0.05) / (x + 0.05);
}
