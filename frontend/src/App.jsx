import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { api } from "./api";
import { useProgress } from "./progress";
import { K_LAST_BLOCK } from "./keys";
import Sidebar from "./components/Sidebar";
import ThemeToggle from "./components/ThemeToggle";
import SyncStatus from "./components/SyncStatus";
import BlockPage from "./components/BlockPage";
import MiniPlayer from "./components/MiniPlayer";
import WordTipLayer from "./components/WordTip";
import { LoadingSkeleton, ErrorState, ViewBoundary, QuietBoundary } from "./components/StateViews";
import { VIEWS, isPanel, parseHash, hashFor } from "./views";
import BLOCK_INDEX from "../public/content/_index.json"; // lo genera scripts/bundle-content.mjs

const Block15Page = lazy(() => import("./panels/Block15Page"));
// El aviso de logros arrastra todos los datos: se carga después, sin bloquear.
const AchievementToast = lazy(() => import("./components/AchievementToast"));

// Pantalla inicial según la URL; su código empieza a bajar ya, en paralelo
// con el arranque de React.
const initialRoute = parseHash();
if (isPanel(initialRoute.view)) VIEWS[initialRoute.view].load().catch(() => {}); // si falla, la barrera lo muestra al pintar

// Los capítulos muestran un epígrafe cada vez: se pide a la página del
// bloque que abra ese epígrafe (si aún no ha cargado, lo recoge al montar).
function scrollToSection(idx) {
  window.__openSection = idx;
  window.dispatchEvent(new CustomEvent("open-section", { detail: idx }));
}

// Iconos de la barra de pestañas (trazo, heredan color).
const ICONS = {
  home: "M4 11l8-6.5 8 6.5M6.5 9.5V19h4v-5h3v5h4V9.5",
  toc: "M5 6h14M5 12h14M5 18h9",
  srs: "M4 12a8 8 0 1 0 2.4-5.7M4 4.5v3.8h3.8",
  star: "M12 3.5l2.6 5.5 6 .6-4.5 4.1 1.3 5.9L12 16.7l-5.4 2.9 1.3-5.9-4.5-4.1 6-.6z",
};
function Icon({ d, size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function App() {
  const { loaded, resetPrefix, setVal } = useProgress();
  // El índice (3 KB) va dentro del bundle: menú e Inicio se pintan completos
  // desde el primer instante (sin saltos de diseño); luego se refresca.
  const [index, setIndex] = useState(BLOCK_INDEX);
  const [current, setCurrent] = useState(initialRoute.view);
  const [block, setBlock] = useState(null);
  const [loadingBlock, setLoadingBlock] = useState(true);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const pendingSection = useRef(initialRoute.section);
  const burgerRef = useRef(null);
  const drawerCloseRef = useRef(null);
  const touchStart = useRef(null);
  const setValRef = useRef(setVal);
  setValRef.current = setVal;

  useEffect(() => {
    api.listBlocks().then((list) => Array.isArray(list) && list.length && setIndex(list)).catch(() => {});
  }, []);

  // ---------- rutas: la URL refleja la pantalla (atrás / enlaces directos) ----------
  useEffect(() => {
    const onPop = () => {
      const { view, section } = parseHash();
      setMenuOpen(false);
      if (section) pendingSection.current = section;
      setCurrent(view);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  useEffect(() => {
    const want = hashFor(current);
    const now = window.location.hash.split("/").slice(0, 2).join("/");
    if (now === want) return;
    // Primera entrada sin hash: se reemplaza (no crear un «atrás» vacío).
    if (!window.location.hash) window.history.replaceState(null, "", want);
    else window.history.pushState(null, "", want);
  }, [current]);

  useEffect(() => {
    if (isPanel(current)) {
      setBlock(null);
      setLoadingBlock(false);
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    setLoadingBlock(true);
    api
      .getBlock(current)
      .then((data) => {
        setBlock(data);
        // Recordar el último bloque abierto ("continúa donde lo dejaste"),
        // también en los demás dispositivos.
        setValRef.current(K_LAST_BLOCK, current);
        // After the new block renders, jump to a requested section or the top.
        requestAnimationFrame(() => {
          if (pendingSection.current) {
            scrollToSection(pendingSection.current);
            pendingSection.current = null;
          } else {
            window.scrollTo({ top: 0, behavior: "instant" });
          }
        });
      })
      .catch(() => setBlock(null))
      .finally(() => setLoadingBlock(false));
  }, [current, reloadNonce]);

  // ---------- cajón (menú hamburguesa) ----------
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("menu-lock", menuOpen); // sin scroll del fondo
    if (menuOpen) {
      drawerCloseRef.current?.focus({ preventScroll: true });
      const onKey = (e) => {
        if (e.key !== "Escape" || e.defaultPrevented) return;
        e.preventDefault(); // el menú es la capa de arriba
        closeMenu();
      };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
  }, [menuOpen]);

  function closeMenu() {
    setMenuOpen(false);
    // Devolver el foco al botón que abrió el menú (accesibilidad).
    requestAnimationFrame(() => burgerRef.current?.focus({ preventScroll: true }));
  }

  // Deslizar a la izquierda para cerrar el cajón.
  function onTouchStart(e) {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  }
  function onTouchEnd(e) {
    const s = touchStart.current;
    touchStart.current = null;
    if (!s || !menuOpen) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - s.x;
    if (dx < -60 && Math.abs(t.clientY - s.y) < Math.abs(dx)) closeMenu();
  }

  function go(view) {
    setCurrent(view);
    setMenuOpen(false);
  }

  // «Conjugación completa →» desde la ficha de una palabra abre el anexo.
  const [verbToOpen, setVerbToOpen] = useState(null);
  useEffect(() => {
    const onOpen = (e) => {
      setVerbToOpen(e.detail);
      setCurrent("verbs");
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    window.addEventListener("open-verb", onOpen);
    return () => window.removeEventListener("open-verb", onOpen);
  }, []);

  // Los apuntes piden ir a otro epígrafe («Compara con…»): "9.3" → bloque 09.
  const goRef = useRef(null);
  useEffect(() => {
    const on = (e) => {
      const idx = String(e.detail);
      goRef.current?.(String(parseInt(idx, 10)).padStart(2, "0"), idx);
    };
    window.addEventListener("go-to-section", on);
    return () => window.removeEventListener("go-to-section", on);
  }, []);

  function goToSection(targetBlock, idx) {
    setMenuOpen(false);
    if (targetBlock === current) {
      window.history.replaceState(null, "", hashFor(targetBlock, idx));
      scrollToSection(idx); // already loaded — scroll now
    } else {
      window.history.pushState(null, "", hashFor(targetBlock, idx));
      pendingSection.current = idx; // scroll once the new block has rendered
      setCurrent(targetBlock);
    }
  }
  goRef.current = goToSection;

  async function handleReset() {
    if (!window.confirm("¿Borrar tu progreso y respuestas de este bloque?")) return;
    await resetPrefix("b" + current + "-");
    if (current === "12" || current === "15") await resetPrefix("idiom:");
  }

  const isBlock = !isPanel(current);
  const viewTitle = isBlock ? index.find((b) => b.block === current)?.title || `Bloque ${current}` : VIEWS[current].title;
  useEffect(() => {
    document.title = viewTitle + " · Índice de Inglés";
  }, [viewTitle]);
  const ctx = { index, go, goToSection, verbToOpen };

  return (
    <div className={"layout" + (menuOpen ? " menu-open" : "")}>
      {/* Barra superior (solo móvil) */}
      <header className="mobilebar">
        <button
          ref={burgerRef}
          className="mb-icon"
          onClick={() => setMenuOpen(true)}
          aria-label="Abrir menú"
          aria-expanded={menuOpen}
          aria-controls="app-nav"
        >
          <Icon d="M4 7h16M4 12h16M4 17h16" />
        </button>
        <button className="mb-brand" onClick={() => go("home")} aria-label="Ir al inicio">
          <span className="brand-mark">En</span>
          <span className="mb-title">{viewTitle}</span>
        </button>
        <SyncStatus compact onOpen={() => go("sync")} />
      </header>

      <div className="drawer-scrim" onClick={closeMenu} aria-hidden="true" />

      <aside
        id="app-nav"
        className="sidebar"
        aria-label="Menú"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button className="brand" onClick={() => go("home")} aria-label="Ir al inicio">
          <span className="brand-mark">En</span>
          <span className="brand-name">Índice de Inglés</span>
        </button>
        <button ref={drawerCloseRef} className="drawer-close" onClick={closeMenu} aria-label="Cerrar menú">
          <Icon d="M6 6l12 12M18 6L6 18" size={20} />
        </button>
        <Sidebar index={index} current={current} menuOpen={menuOpen} onSelectBlock={go} onGoToSection={goToSection} />
        <div className="sidebar-foot">
          <SyncStatus onOpen={() => go("sync")} />
          <ThemeToggle />
        </div>
      </aside>

      <WordTipLayer />
      <main className="content">
        <h1 className="sr-only">{viewTitle}</h1>
        <ViewBoundary key={current} onHome={() => go("home")}>
          <Suspense fallback={<LoadingSkeleton />}>
            <div className="view" key={!loaded || loadingBlock ? "loading" : current}>
              {!loaded || loadingBlock ? (
                <LoadingSkeleton />
              ) : isPanel(current) ? (
                VIEWS[current].render(VIEWS[current].Component, ctx)
              ) : !block ? (
                <ErrorState blockId={current} onRetry={() => setReloadNonce((n) => n + 1)} />
              ) : current === "15" ? (
                <Block15Page block={block} index={index} />
              ) : (
                <BlockPage block={block} onReset={handleReset} />
              )}
            </div>
          </Suspense>
        </ViewBoundary>
      </main>
      <QuietBoundary>
        <Suspense fallback={null}>
          <AchievementToast onOpen={() => go("achievements")} />
        </Suspense>
      </QuietBoundary>

      {/* Pestañas inferiores (solo móvil): destinos frecuentes al alcance del pulgar */}
      <nav className="tabbar" aria-label="Navegación principal">
        <button className={"tab" + (current === "home" ? " active" : "")} onClick={() => go("home")}>
          <Icon d={ICONS.home} />
          <span>Inicio</span>
        </button>
        <button
          className={"tab" + (isBlock ? " active" : "")}
          onClick={() => setMenuOpen(true)}
          aria-controls="app-nav"
          aria-expanded={menuOpen}
        >
          <Icon d={ICONS.toc} />
          <span>Temario</span>
        </button>
        <button className={"tab" + (current === "srs" ? " active" : "")} onClick={() => go("srs")}>
          <Icon d={ICONS.srs} />
          <span>Repaso</span>
        </button>
        <button className={"tab" + (current === "highlights" ? " active" : "")} onClick={() => go("highlights")}>
          <Icon d={ICONS.star} />
          <span>Destacados</span>
        </button>
      </nav>
      <MiniPlayer />
    </div>
  );
}
