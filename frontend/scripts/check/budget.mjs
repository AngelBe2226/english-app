// Presupuesto de peso: lo que el navegador descarga ANTES de pintar
// (script de entrada + sus modulepreload + CSS). Mide la build de dist/.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { join } from "node:path";
import { ROOT, report } from "./lib.mjs";

export const BUDGET = { initialJsKb: 120, initialCssKb: 40, lazyChunkKb: 60 };

export default function run() {
  const r = report("Peso de la carga inicial (gzip)");
  const dist = join(ROOT, "dist");
  if (!existsSync(join(dist, "index.html"))) {
    r.warn("no hay dist/: ejecuta `npm run build` para medir el peso");
    return r.done();
  }
  const html = readFileSync(join(dist, "index.html"), "utf8");
  const base = (html.match(/src="([^"]*?)assets\//) || [, "/"])[1];
  const refs = (re) => [...html.matchAll(re)].map((m) => m[1].replace(base, ""));
  const gz = (p) => gzipSync(readFileSync(join(dist, p))).length / 1024;
  const js = [...refs(/<script[^>]+src="([^"]+\.js)"/g), ...refs(/rel="modulepreload"[^>]+href="([^"]+)"/g)];
  const css = refs(/rel="stylesheet"[^>]+href="([^"]+\.css)"/g).filter((p) => p.startsWith("assets/"));
  const jsKb = js.reduce((s, p) => s + gz(p), 0);
  const cssKb = css.reduce((s, p) => s + gz(p), 0);
  const line = (label, v, max) => (v > max ? r.error : r.info)(`${label}: ${v.toFixed(1)} KB (máx. ${max})`);
  line("JS inicial", jsKb, BUDGET.initialJsKb);
  line("CSS inicial", cssKb, BUDGET.initialCssKb);
  const initial = new Set(js);
  for (const f of readdirSync(join(dist, "assets")).filter((f) => f.endsWith(".js"))) {
    const p = "assets/" + f;
    if (initial.has(p)) continue;
    const kb = gz(p);
    if (kb > BUDGET.lazyChunkKb) r.warn(`fragmento diferido grande: ${f} ${kb.toFixed(1)} KB`);
  }
  return r.done();
}
