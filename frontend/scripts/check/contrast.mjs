// Contraste WCAG de los pares de tokens que se usan como texto/fondo.
// Si añades un token de color de texto o de relleno con texto encima,
// añade su par aquí. AA: 4.5 texto normal · 3 texto grande/iconos.
import { read, report, contrast } from "./lib.mjs";

function tokens(block) {
  const out = {};
  for (const m of block.matchAll(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\s*;/g)) out[m[1]] = m[2];
  return out;
}
function blockAfter(css, head) {
  const i = css.indexOf(head);
  if (i < 0) return "";
  let d = 0;
  for (let j = css.indexOf("{", i); j < css.length; j++) {
    if (css[j] === "{") d++;
    else if (css[j] === "}" && --d === 0) return css.slice(i, j + 1);
  }
  return "";
}

const TEXT = ["--ink", "--ink-soft", "--ink-faint", "--iris", "--stamp"];
const SURFACES = ["--bg", "--surface", "--surface-2", "--surface-3"];
const TONES = ["--tone-yellow", "--tone-mint", "--tone-sky", "--tone-lilac", "--tone-coral", "--tone-sand"];
const LEVELS = ["--a1", "--a2", "--b1", "--b2", "--c1", "--c2"];
const STATUS = ["--ok", "--no"];

export default function run() {
  const r = report("Contraste de tokens (WCAG AA)");
  const css = read("src/styles/tokens.css");
  const light = tokens(blockAfter(css, ":root {"));
  const dark = { ...light, ...tokens(blockAfter(css, ':root[data-theme="dark"] {')) };
  let n = 0;
  for (const [theme, t] of [["claro", light], ["oscuro", dark]]) {
    const check = (fg, bg, min, why) => {
      if (!t[fg] || !t[bg]) return r.warn(`${theme}: falta ${!t[fg] ? fg : bg}`);
      const c = contrast(t[fg], t[bg]);
      n++;
      if (c < min) r.error(`${theme}: ${fg} sobre ${bg} = ${c.toFixed(2)}:1 (mín. ${min}) — ${why}`);
    };
    for (const fg of TEXT) for (const bg of SURFACES) check(fg, bg, 4.5, "texto sobre fondo");
    for (const bg of [...TONES, ...LEVELS, ...STATUS]) check("--on-accent", bg, 4.5, "texto sobre relleno de acento");
    for (const fg of [...TONES, ...STATUS]) check(fg, "--surface", 4.5, "tono usado como texto");
    for (const fg of LEVELS) check(fg, "--surface", 3, "nivel usado como icono/borde");
  }
  r.info(`${n} pares comprobados en claro y oscuro`);
  return r.done();
}
