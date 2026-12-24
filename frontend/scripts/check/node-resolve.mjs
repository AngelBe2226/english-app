// Permite importar desde Node los módulos del front que usan imports sin
// extensión (estilo Vite): "./vocab" → "./vocab.js". Solo para checks/tests.
import { registerHooks } from "node:module";
registerHooks({
  resolve(specifier, context, next) {
    try {
      return next(specifier, context);
    } catch (err) {
      if (/^\.\.?\//.test(specifier) && !/\.[cm]?jsx?$|\.json$/.test(specifier)) {
        for (const ext of [".js", "/index.js"]) {
          try { return next(specifier + ext, context); } catch {}
        }
      }
      throw err;
    }
  },
});
