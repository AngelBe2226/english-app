// Validación del contenido: temario (public/content/*.json, generado por
// scripts/bundle-content.mjs) y datos de los paneles (src/data/*.js).
// Detecta lo que rompe en silencio: ids repetidos (pisan progreso guardado),
// respuestas correctas fuera de rango, huecos que no cuadran, índice desfasado.
import { read, ls, report } from "./lib.mjs";

const LEVELS = new Set(["A1", "A2", "B1", "B2", "C1", "C2"]);

// Recorre cualquier estructura y aplica fn a cada objeto, con su ruta.
function walk(x, fn, path = "") {
  if (Array.isArray(x)) x.forEach((v, i) => walk(v, fn, `${path}[${i}]`));
  else if (x && typeof x === "object") {
    fn(x, path);
    for (const [k, v] of Object.entries(x)) walk(v, fn, path ? `${path}.${k}` : k);
  }
}

function checkMcq(o, where, r) {
  if (!Array.isArray(o.options) || !("correctIndex" in o)) return;
  if (o.options.length < 2) r.error(`${where}: menos de 2 opciones`);
  if (!Number.isInteger(o.correctIndex) || o.correctIndex < 0 || o.correctIndex >= o.options.length)
    r.error(`${where}: correctIndex ${o.correctIndex} fuera de rango (0–${o.options.length - 1})`);
  if (Array.isArray(o.explain) && o.explain.length !== o.options.length)
    r.warn(`${where}: ${o.explain.length} explicaciones para ${o.options.length} opciones`);
  if (new Set(o.options.map(String)).size !== o.options.length) r.error(`${where}: opciones repetidas`);
}

export default async function run() {
  const r = report("Contenido: temario y datos");

  // ---- Temario ----
  const files = ls("public/content").filter((f) => /^block_\d{2}\.json$/.test(f)).sort();
  if (!files.length) {
    r.error("no hay public/content/block_XX.json: ejecuta `npm run build` (prebuild genera el contenido)");
    return r.done();
  }
  const index = JSON.parse(read("public/content/_index.json"));
  const quizIds = new Map();
  let nq = 0;
  for (const f of files) {
    const code = f.slice(6, 8);
    const b = JSON.parse(read("public/content/" + f));
    if (b.block !== code) r.error(`${f}: block="${b.block}" no coincide con el nombre`);
    if (!b.title) r.error(`${f}: sin título`);
    const ix = index.find((x) => x.block === code);
    if (!ix) r.error(`${f}: falta en _index.json`);
    else {
      if (ix.title !== b.title) r.error(`_index.json desfasado en ${code}: "${ix.title}" ≠ "${b.title}"`);
      if (ix.sectionCount !== (b.sections || []).length) r.error(`_index.json desfasado en ${code}: ${ix.sectionCount} epígrafes ≠ ${(b.sections || []).length}`);
    }
    const idx = new Set();
    for (const s of b.sections || []) {
      if (idx.has(s.idx)) r.error(`${f}: epígrafe ${s.idx} repetido`);
      idx.add(s.idx);
      if (s.level && !LEVELS.has(s.level) && !/^[ABC][12]([–-][ABC][12])?$/.test(s.level)) r.warn(`${f} ${s.idx}: nivel raro "${s.level}"`);
      for (const q of s.quiz || []) {
        nq++;
        if (!new RegExp(`^b${code}-s\\d+q\\d+$`).test(q.id)) r.error(`${f} ${s.idx}: id de pregunta "${q.id}" no sigue bNN-sNqN`);
        if (quizIds.has(q.id)) r.error(`id de pregunta repetido "${q.id}" (${quizIds.get(q.id)} y ${f}) — pisaría el progreso`);
        quizIds.set(q.id, f);
        checkMcq(q, `${f} ${q.id}`, r);
      }
    }
  }
  for (const ix of index) if (!files.includes(`block_${ix.block}.json`)) r.error(`_index.json cita el bloque ${ix.block}, que no existe`);
  r.info(`${files.length} bloques · ${nq} preguntas · índice sincronizado`);

  // ---- Datos de paneles ----
  const dataFiles = ls("src/data").filter((f) => f.endsWith(".js"));
  const counts = {};
  for (const f of dataFiles) {
    const mod = await import(new URL(`../../src/data/${f}`, import.meta.url));
    for (const [name, val] of Object.entries(mod)) {
      if (typeof val !== "object" || val === null || val instanceof Set) continue;
      const ids = new Map();
      walk(val, (o, path) => {
        checkMcq(o, `${f} ${name}${path ? "." + path : ""}${o.id ? ` (${o.id})` : ""}`, r);
        if (typeof o.id === "string" || typeof o.id === "number") {
          const k = String(o.id);
          if (ids.has(k)) r.error(`${f} ${name}: id repetido "${k}" — pisaría el progreso guardado`);
          ids.set(k, path);
        }
        if (typeof o.level === "string" && !LEVELS.has(o.level) && /^[A-Z]\d$/.test(o.level)) r.error(`${f} ${name}: nivel desconocido "${o.level}"`);
        // Cambridge: nº de huecos {{n}} del texto = nº de gaps
        if (typeof o.text === "string" && Array.isArray(o.gaps)) {
          const n = new Set([...o.text.matchAll(/\{\{(\d+)\}\}/g)].map((m) => m[1])).size;
          if (n && n !== o.gaps.length) r.error(`${f} ${name}${path}: ${n} huecos en el texto y ${o.gaps.length} gaps`);
        }
      });
      if (Array.isArray(val) && val.length && val.every((x) => x && x.level)) {
        const by = {};
        for (const x of val) by[x.level] = (by[x.level] || 0) + 1;
        counts[`${f.replace(".js", "")}`] = by;
      }
    }
  }
  // Frases idiomáticas: el ejemplo debe contener la expresión (ejercicio de huecos)
  const { IDIOMS_PLUS, gapped } = await import(new URL("../../src/data/idiomsPlus.js", import.meta.url));
  for (const it of IDIOMS_PLUS) if (!gapped(it)) r.error(`idiomsPlus ${it.id} "${it.en}": el ejemplo no contiene "${it.use}"`);
  // Lectura graduada: cada término del glosario aparece en su texto
  const { READING } = await import(new URL("../../src/data/reading.js", import.meta.url));
  for (const it of READING) {
    const norm = (x) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[’]/g, "'");
    const text = norm([it.title, ...it.lines.map((l) => l.en)].join(" "));
    // Tolerante a formas: «to soar» encaja con «soared», «price out» con «priced out»,
    // «stay up late» con «stays up late» (se admite una palabra intercalada).
    const stem = (w) => w.replace(/[^a-z0-9']/g, "").slice(0, w.length > 4 ? w.length - 2 : Math.max(3, w.length - 1));
    const found = (term) => {
      const words = norm(term).replace(/^to /, "").split(/[\s-]+/).filter(Boolean);
      const re = new RegExp(words.map((w) => `\\b${stem(w)}[\\w']*`).join("[\\s-]+(?:[\\w']+\\s+)?"));
      return re.test(text);
    };
    for (const [term] of it.glossary || []) if (!found(term)) r.error(`reading ${it.id}: el glosario cita «${term}», que no está en el texto`);
  }
  // Trivia: la correcta es siempre la opción 0 y hay al menos 2
  const { TRIVIA } = await import(new URL("../../src/data/trivia.js", import.meta.url));
  for (const t of TRIVIA) if (!Array.isArray(t.o) || t.o.length < 2) r.error(`trivia ${t.id}: menos de 2 opciones`);

  // Objetivo editorial: 6 piezas por nivel A1–C1 en comprensión oral/lectura/shadowing
  for (const k of ["listening", "reading", "shadowing"]) {
    const by = counts[k] || {};
    const short = ["A1", "A2", "B1", "B2", "C1"].filter((l) => (by[l] || 0) < 6);
    r.info(`${k}: ${["A1", "A2", "B1", "B2", "C1"].map((l) => `${l} ${by[l] || 0}`).join(" · ")}`);
    if (short.length) r.warn(`${k}: objetivo 6 por nivel, faltan en ${short.join(", ")}`);
  }
  return r.done();
}
