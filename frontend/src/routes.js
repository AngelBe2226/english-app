// Rutas en el hash, sin dependencias (se prueba con node:test).
//   #/home · #/idioms · #/09 · #/09/9.3
export const isBlockId = (id) => /^\d{2}$/.test(id);

export function parseHash(hash, isPanel) {
  const [view, section] = String(hash || "").replace(/^#\/?/, "").split("/");
  if (isPanel(view) || isBlockId(view)) return { view, section: section || null };
  return { view: "home", section: null };
}

export function hashFor(view, section) {
  return "#/" + view + (section ? "/" + section : "");
}
