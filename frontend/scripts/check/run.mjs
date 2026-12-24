// npm run check → todas las comprobaciones de calidad + tests.
// Opciones: --update-baseline (fija los contadores de CSS actuales como tope).
import { spawnSync } from "node:child_process";
import { ROOT } from "./lib.mjs";
import css from "./css.mjs";
import contrast from "./contrast.mjs";
import content from "./content.mjs";
import budget from "./budget.mjs";

const updateBaseline = process.argv.includes("--update-baseline");
const results = [contrast(), css({ updateBaseline }), await content(), budget()];

console.log("\n· Tests (node:test)");
const t = spawnSync(process.execPath, ["--import", "./scripts/check/node-resolve.mjs", "--test", "--test-reporter=dot", "tests/*.test.mjs"], { cwd: ROOT, stdio: "inherit" });
results.push(t.status === 0);

const ok = results.every(Boolean);
console.log(ok ? "\n✓ Todo en orden.\n" : "\n✗ Hay fallos: corrígelos antes de publicar (ver docs/CALIDAD.md).\n");
process.exit(ok ? 0 : 1);
