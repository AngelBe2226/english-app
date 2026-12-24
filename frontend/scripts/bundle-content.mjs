// Empaqueta el contenido (backend/app/content/*.json) como archivos estáticos
// en frontend/public/content/, para que la PWA funcione OFFLINE sin backend.
// Genera además search-index.json (mismo formato que /api/search-index).
// Se ejecuta como 'prebuild', así que cada 'npm run build' lo regenera.
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const SRC = resolve(here, "../../backend/app/content");
const OUT = resolve(here, "../public/content");

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

// Copia _index.json y todos los block_*.json verbatim.
const files = readdirSync(SRC).filter((f) => f.endsWith(".json"));
for (const f of files) copyFileSync(join(SRC, f), join(OUT, f));

// _index.json se regenera desde los bloques (título y nº de epígrafes reales):
// el de backend/app/content solo aporta el ORDEN. Así nunca se desfasa.
const index = JSON.parse(readFileSync(join(SRC, "_index.json"), "utf8")).map((item) => {
  const b = JSON.parse(readFileSync(join(SRC, `block_${item.block}.json`), "utf8"));
  return { block: item.block, title: b.title || "", sectionCount: (b.sections || []).length };
});
writeFileSync(join(OUT, "_index.json"), JSON.stringify(index, null, 2) + "\n");
writeFileSync(join(SRC, "_index.json"), JSON.stringify(index, null, 2) + "\n");

// Genera el search-index (block + title + sections[{idx,title,level}]).
const searchIndex = index.map((item) => {
  const block = JSON.parse(readFileSync(join(SRC, `block_${item.block}.json`), "utf8"));
  return {
    block: item.block,
    title: item.title || "",
    sections: (block.sections || []).map((s) => ({
      idx: s.idx,
      title: s.title,
      level: s.level,
    })),
  };
});
writeFileSync(join(OUT, "search-index.json"), JSON.stringify(searchIndex));

// Índice ligero del recorrido: por epígrafe, sus preguntas [id, correcta],
// para medir el avance sin descargar todos los bloques.
const routeIndex = index.map((item) => {
  const block = JSON.parse(readFileSync(join(SRC, `block_${item.block}.json`), "utf8"));
  return {
    block: item.block,
    title: item.title || "",
    sections: (block.sections || []).map((s) => ({
      idx: s.idx,
      title: s.title,
      level: s.level || "",
      quiz: (s.quiz || []).map((q) => [q.id, q.correctIndex]),
      produce: s.produce?.id || null,
    })),
  };
});
writeFileSync(join(OUT, "route-index.json"), JSON.stringify(routeIndex));

console.log(`[bundle-content] ${files.length} archivos + search-index.json + route-index.json → public/content/`);
