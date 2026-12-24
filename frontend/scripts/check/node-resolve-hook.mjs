export async function resolve(specifier, context, next) {
  try {
    return await next(specifier, context);
  } catch (err) {
    if (/^\.\.?\//.test(specifier) && !/\.[cm]?js(on)?$/.test(specifier)) {
      for (const ext of [".js", "/index.js"]) {
        try { return await next(specifier + ext, context); } catch {}
      }
    }
    throw err;
  }
}
