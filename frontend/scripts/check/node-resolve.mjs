// Permite importar desde Node los módulos del front que usan imports sin
// extensión (estilo Vite): "./vocab" → "./vocab.js". Solo para checks/tests.
import { register } from "node:module";
register("./node-resolve-hook.mjs", import.meta.url);
