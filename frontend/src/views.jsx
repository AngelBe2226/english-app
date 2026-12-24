import { lazy } from "react";

// Registro único de pantallas que no son bloques del temario.
// Para añadir una pantalla nueva:
//   1. Crea el panel en src/panels/ (export default).
//   2. Añade aquí una entrada: id → { title, load, render }.
//      · title: lo que se ve en la barra móvil, el <h1> oculto y la pestaña.
//      · load: import() del panel (se descarga solo al abrirla → la carga
//        inicial no crece con cada pantalla nueva).
//      · render(C, ctx): cómo se monta, con las acciones de navegación de ctx
//        ({ index, go, goToSection }).
//   3. Si debe salir en el menú, añade el pin en components/Sidebar.jsx.
// La URL es #/<id> (o #/<bloque>/<epígrafe> para el temario), así funcionan
// el botón «atrás» y los enlaces directos.

const view = (title, load, render = (C) => <C />) => ({ title, load, Component: lazy(load), render });

// Paneles que reciben datos: se cargan juntos panel + datos.
const withData = (loadPanel, loadData, pick, extra = {}) => () =>
  Promise.all([loadPanel(), loadData()]).then(([p, d]) => ({
    default: (props) => <p.default {...pick(d)} {...extra} {...props} />,
  }));

export const VIEWS = {
  home: view("Inicio", () => import("./panels/HomePage"), (C, x) => <C index={x.index} onSelectBlock={x.go} />),
  route: view("Recorrido", () => import("./panels/RoutePanel"), (C, x) => <C onSelectBlock={x.go} onGoToSection={x.goToSection} />),
  highlights: view("Destacados", () => import("./panels/HighlightsPanel"), (C, x) => <C index={x.index} onGoToSection={x.goToSection} />),
  placement: view("Test de nivel", () => import("./panels/PlacementTest"), (C, x) => <C index={x.index} onSelectBlock={x.go} onGoToSection={x.goToSection} />),
  cambridge: view("Simulacro Cambridge", () => import("./panels/CambridgeExam")),
  srs: view("Repaso diario", () => import("./panels/SrsReview"), (C, x) => <C onOpenAchievements={() => x.go("achievements")} />),
  achievements: view("Logros", () => import("./panels/AchievementsPanel")),
  sync: view("Sincronizar", () => import("./panels/SyncPanel")),
  verbs: view("Verbos", () => import("./panels/VerbsPanel"), (C, x) => <C initialVerb={x.verbToOpen} />),
  shadowing: view("Shadowing", () => import("./panels/ShadowingPanel")),
  literature: view("Literatura", () => import("./panels/LiteraturePanel")),
  trivia: view("Curiosidades UK y USA", () => import("./panels/TriviaPanel")),
  idioms: view("Frases idiomáticas", () => import("./panels/IdiomsPanel")),
  vocabulary: view("Vocabulario", () => import("./panels/VocabularyPanel")),
  listening: view(
    "Comprensión oral",
    withData(() => import("./panels/ComprehensionPanel"), () => import("./data/listening"), (d) => ({ items: d.LISTENING }), {
      mode: "listen",
      intro: "Diálogos y anuncios en <b>inglés americano</b>, de A1 a C1. Escucha sin leer, responde y solo después mira la transcripción. Si te cuesta, ponlo en <b>lento</b>.",
    })
  ),
  reading: view(
    "Lectura graduada",
    withData(() => import("./panels/ComprehensionPanel"), () => import("./data/reading"), (d) => ({ items: d.READING }), {
      mode: "read",
      intro: "Textos graduados de A1 a C1: avisos, emails, reseñas, artículos y opinión. Toca cualquier palabra para ver su significado y responde las preguntas.",
    })
  ),
  writing: view("Taller de escritura", withData(() => import("./panels/GuidePanel"), () => import("./data/writing"), (d) => ({ guide: d.WRITING }), { storeKey: "writing" })),
  tenses: view("Tiempos verbales", withData(() => import("./panels/GuidePanel"), () => import("./data/tenses"), (d) => ({ guide: d.TENSES }), { storeKey: "tenses" })),
  culture: view("Pragmática y cultura", withData(() => import("./panels/GuidePanel"), () => import("./data/culture"), (d) => ({ guide: d.CULTURE }), { storeKey: "culture" })),
};

export const isPanel = (id) => Object.prototype.hasOwnProperty.call(VIEWS, id);
export const isBlockId = (id) => /^\d{2}$/.test(id);

// ---- Rutas en el hash: #/home · #/09 · #/09/9.3 ----
export function parseHash(hash = window.location.hash) {
  const [view, section] = hash.replace(/^#\/?/, "").split("/");
  if (isPanel(view) || isBlockId(view)) return { view, section: section || null };
  return { view: "home", section: null };
}
export function hashFor(view, section) {
  return "#/" + view + (section ? "/" + section : "");
}
