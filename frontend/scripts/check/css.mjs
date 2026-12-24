// Higiene del CSS con «trinquete»: los contadores no pueden SUBIR respecto a
// scripts/check/baseline.json (pueden bajar: entonces actualiza la línea base
// con `npm run check -- --update-baseline`). Errores duros: texto < 12 px.
import { read, ls, report, ROOT } from "./lib.mjs";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const strip = (s) => s.replace(/\/\*[\s\S]*?\*\//g, "");

export function measure() {
  const files = ls("src/styles").filter((f) => f.endsWith(".css"));
  const m = { important: 0, rawHex: 0, rawFontSize: 0, rawDuration: 0, duplicateSelectors: 0, tinyText: [] };
  const seen = new Map();
  for (const f of files) {
    const css = strip(read("src/styles/" + f));
    m.important += (css.match(/!important/g) || []).length;
    if (f !== "tokens.css") {
      // hex fuera de tokens (sin contar fallbacks de var(--x, #hex))
      m.rawHex += (css.replace(/var\([^()]*\)/g, "").match(/#[0-9a-fA-F]{3,8}\b/g) || []).length;
      for (const fs of css.matchAll(/font-size:\s*([\d.]+)(rem|px|em)\b/g)) {
        const px = fs[2] === "px" ? +fs[1] : +fs[1] * 16;
        if (fs[2] !== "em" && px < 33.6) m.rawFontSize++;
        if (fs[2] !== "em" && px < 12) m.tinyText.push(`${f}: font-size ${fs[1]}${fs[2]}`);
      }
      for (const t of css.matchAll(/transition[\w-]*:[^;{}]+/g))
        m.rawDuration += (t[0].match(/(?<![\w.(-])\d*\.?\d+m?s\b/g) || []).length;
    }
    // selectores de nivel superior (fuera de @media/@supports) repetidos
    let depth = 0, buf = "", inAt = 0;
    for (const ch of css) {
      if (ch === "{") {
        const sel = buf.trim(); buf = "";
        if (sel.startsWith("@")) { if (/^@(media|supports|container|layer)/.test(sel)) inAt++; depth++; continue; }
        if (!inAt && depth === 0 && !sel.startsWith("@") && sel && !/^(from|to|\d+%)/.test(sel))
          for (const s of sel.split(",").map((x) => x.trim().replace(/\s+/g, " "))) seen.set(s, (seen.get(s) || 0) + 1);
        depth++;
      } else if (ch === "}") { depth--; if (inAt && depth === 0) inAt--; buf = ""; }
      else buf += ch;
    }
  }
  m.duplicateSelectors = [...seen.values()].filter((n) => n > 1).length;
  return m;
}

export default function run({ updateBaseline = false } = {}) {
  const r = report("CSS: tokens y higiene (trinquete)");
  const m = measure();
  const path = join(ROOT, "scripts/check/baseline.json");
  let base = {};
  try { base = JSON.parse(readFileSync(path, "utf8")).css || {}; } catch {}
  m.tinyText.forEach((t) => r.error(`texto menor de 12 px → usa var(--fs-2xs) o mayor: ${t}`));
  const keys = { important: "!important", rawHex: "colores hex fuera de tokens.css", rawFontSize: "font-size sin token (--fs-*)", rawDuration: "duraciones sin token (--dur-*)", duplicateSelectors: "selectores redefinidos en varias reglas" };
  for (const [k, label] of Object.entries(keys)) {
    const b = base[k];
    if (b == null) r.info(`${label}: ${m[k]} (sin línea base)`);
    else if (m[k] > b) r.error(`${label}: ${m[k]} (antes ${b}). No añadas más: usa tokens o amplía la regla existente.`);
    else r.info(`${label}: ${m[k]}${m[k] < b ? ` (bajó de ${b} ✓)` : ""}`);
  }
  if (updateBaseline || !Object.keys(base).length) {
    let all = {};
    try { all = JSON.parse(readFileSync(path, "utf8")); } catch {}
    const { tinyText, ...counts } = m;
    all.css = counts;
    writeFileSync(path, JSON.stringify(all, null, 2) + "\n");
    r.info("línea base actualizada");
  }
  return r.done();
}
