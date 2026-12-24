// Anunciador para lectores de pantalla: una sola región aria-live que existe
// desde el arranque (si se creara al responder, VoiceOver no la leería).
// Uso: announce("¡Correcto!") tras corregir, guardar, puntuar…
let region = null;
let timer = 0;

function ensure() {
  if (region || typeof document === "undefined") return region;
  region = document.createElement("div");
  region.className = "sr-only";
  region.setAttribute("role", "status");
  region.setAttribute("aria-live", "polite");
  region.setAttribute("aria-atomic", "true");
  document.body.appendChild(region);
  return region;
}
ensure();

export function announce(message) {
  const el = ensure();
  if (!el) return;
  el.textContent = "";
  clearTimeout(timer);
  // Vaciar y volver a escribir: así se repite el aviso aunque el texto coincida.
  timer = setTimeout(() => (el.textContent = message), 60);
}

// Esc por capas: la capa que gestione Esc llama a e.preventDefault(); las de
// fondo (p. ej. el mini reproductor) comprueban e.defaultPrevented y no actúan.
export const escHandledByOtherLayer = (e) => e.defaultPrevented;
