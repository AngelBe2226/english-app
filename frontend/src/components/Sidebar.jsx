import { useEffect, useMemo, useRef, useState } from "react";
import { api } from "../api";
import { MENU_GROUPS, NON_GRAMMAR } from "../data/route";

function Chevron() {
  return (
    <svg className="chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M9 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Normaliza para buscar sin importar acentos ni mayúsculas.
const norm = (s) =>
  (s || "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

// Pliega carácter a carácter manteniendo la longitud (1 carácter → 1 carácter),
// para poder mapear el índice de la coincidencia de vuelta al texto original
// aunque tenga acentos.
function foldKeepLen(text) {
  let out = "";
  for (const ch of text) {
    const f = ch.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
    out += f.length ? f[0] : ch.toLowerCase();
  }
  return out;
}

// Resalta la coincidencia de `nq` (ya normalizada) dentro de `text`.
function highlight(text, nq) {
  if (!nq) return text;
  const folded = foldKeepLen(text);
  const i = folded.indexOf(nq);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="sr-hl">{text.slice(i, i + nq.length)}</mark>
      {text.slice(i + nq.length)}
    </>
  );
}

// Sidebar en cascada: cada capítulo (bloque) tiene un chevrón para desplegar
// sus epígrafes. Acordeón: al abrir uno se cierra el que estuviera abierto.
// Arriba, un buscador que filtra bloques y secciones de toda la app.
export default function Sidebar({ index, current, menuOpen, onSelectBlock, onGoToSection }) {
  const [expanded, setExpanded] = useState(current);
  // Epígrafe abierto ahora mismo (lo anuncia la página del bloque).
  const [activeSec, setActiveSec] = useState(() => window.__activeSection || null);
  useEffect(() => {
    const on = (e) => setActiveSec(e.detail);
    window.addEventListener("section-active", on);
    return () => window.removeEventListener("section-active", on);
  }, []);
  const [secCache, setSecCache] = useState({});
  // Mantén el epígrafe marcado a la vista dentro del menú.
  // Si no se ve entero se centra, desplazando solo la lista del menú (nunca la
  // página). En el móvil solo cuando el cajón está abierto.
  useEffect(() => {
    const el = document.querySelector(".nav-sub.current");
    if (!el) return;
    if (window.matchMedia("(max-width: 820px)").matches && !menuOpen) return;
    const t = setTimeout(() => {
      let box = el.parentElement;
      while (box && !/(auto|scroll)/.test(getComputedStyle(box).overflowY)) box = box.parentElement;
      if (!box) return;
      const r = el.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      const margin = 48;
      if (r.top < b.top + margin || r.bottom > b.bottom - margin) {
        const target = box.scrollTop + (r.top - b.top) - box.clientHeight / 2 + r.height / 2;
        box.scrollTo({ top: Math.max(0, target), behavior: menuOpen ? "auto" : "smooth" });
      }
    }, 80);
    return () => clearTimeout(t);
  }, [activeSec, expanded, secCache, menuOpen]);
  const [query, setQuery] = useState("");
  const [searchIdx, setSearchIdx] = useState(null);
  const inputRef = useRef(null);

  // El capítulo actual se abre solo al cambiar de bloque.
  useEffect(() => {
    setExpanded(current);
  }, [current]);

  // Índice de búsqueda (bloques + secciones), una sola vez.
  useEffect(() => {
    api.searchIndex().then(setSearchIdx).catch(() => setSearchIdx([]));
  }, []);

  // Carga perezosa de los epígrafes del capítulo abierto.
  useEffect(() => {
    // Solo los bloques del temario (id numérico) tienen epígrafes que cargar.
    if (expanded && /^\d+$/.test(String(expanded)) && !secCache[expanded]) {
      api
        .getBlock(expanded)
        .then((d) =>
          setSecCache((c) => ({
            ...c,
            [expanded]: d.sections.map((s) => ({ idx: s.idx, title: s.title })),
          }))
        )
        .catch(() => {});
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded]);

  // Atajo "/" para enfocar el buscador (si no estás escribiendo en otro campo).
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "/" || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey)
        return;
      const t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable))
        return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggle = (block) => setExpanded((prev) => (prev === block ? null : block));

  const q = query.trim();

  // Resultados planos: bloques y secciones que casan con la consulta.
  const results = useMemo(() => {
    if (!q || !searchIdx) return [];
    const nq = norm(q);
    const out = [];
    for (const b of searchIdx) {
      if (norm(b.title).includes(nq) || norm(b.block).includes(nq))
        out.push({ type: "block", block: b.block, title: b.title });
      for (const s of b.sections || []) {
        if (norm(s.title).includes(nq) || norm(s.idx).includes(nq))
          out.push({
            type: "section",
            block: b.block,
            idx: s.idx,
            title: s.title,
            level: s.level,
          });
      }
    }
    return out.slice(0, 60);
  }, [q, searchIdx]);

  function selectResult(r) {
    if (r.type === "block") onSelectBlock(r.block);
    else onGoToSection(r.block, r.idx);
    setQuery("");
  }


  // Un capítulo del menú: fila con su número + epígrafes desplegables.
  const chapter = (b) => {
              const open = expanded === b.block;
              const sections = secCache[b.block];
              return (
                <div className={"nav-chapter" + (open ? " open" : "")} key={b.block}>
                  <div className={"nav-row" + (b.block === current ? " current" : "")}>
                    <button className="nav-item" onClick={() => onSelectBlock(b.block)}>
                      <span className="nav-num">{b.block}</span>
                      <span className="nav-title">{b.title}</span>
                    </button>
                    <button
                      className="nav-chevron"
                      aria-expanded={open}
                      aria-label={open ? "Contraer capítulo" : "Expandir capítulo"}
                      onClick={() => toggle(b.block)}
                    >
                      <Chevron />
                    </button>
                  </div>

                  {open && (
                    <div className="nav-sections">
                      {sections ? (
                        sections.map((s) => {
                          const here = b.block === current && s.idx === activeSec;
                          return (
                          <button
                            key={s.idx}
                            className={"nav-sub" + (here ? " current" : "")}
                            aria-current={here ? "location" : undefined}
                            onClick={() => onGoToSection(b.block, s.idx)}
                          >
                            <span className="sub-idx">{s.idx}</span>
                            <span className="sub-title">{s.title}</span>
                            {here && <span className="sub-here">aquí</span>}
                          </button>
                          );
                        })
                      ) : (
                        <div className="nav-sub muted">Cargando…</div>
                      )}
                    </div>
                  )}
                </div>
              );
            };
  const byNum = Object.fromEntries((index || []).map((b) => [b.block, b]));
  const blocksOf = (g) => MENU_GROUPS[g].map((n) => byNum[n]).filter(Boolean);
  const grammar = (index || []).filter((b) => !NON_GRAMMAR.has(b.block));
  const pin = (view, label, d) => (
    <button className={"nav-pin" + (current === view ? " current" : "")} onClick={() => onSelectBlock(view)}>
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
        <path d={d} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label}
    </button>
  );

  const searching = q.length > 0;
  const nq = norm(q);

  return (
    <>
      <div className="nav-search">
        <svg className="nav-search-icon" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M20 20l-3.2-3.2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          className="nav-search-input"
          placeholder="Buscar…  ( / )"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault(); // capa de búsqueda: el mini reproductor no se cierra
              setQuery("");
              e.currentTarget.blur();
            } else if (e.key === "Enter" && results.length) {
              selectResult(results[0]);
            }
          }}
          aria-label="Buscar en el índice"
        />
        {searching && (
          <button
            className="nav-search-clear"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            aria-label="Limpiar búsqueda"
          >
            ×
          </button>
        )}
      </div>

      {searching ? (
        <div className="search-results">
          {!searchIdx ? (
            <div className="nav-sub muted">Cargando índice…</div>
          ) : results.length === 0 ? (
            <div className="search-empty">Sin resultados para «{q}»</div>
          ) : (
            <>
              <div className="search-count">
                {results.length} resultado{results.length === 1 ? "" : "s"}
              </div>
              {results.map((r, i) => (
                <button
                  key={(r.type === "block" ? "b" : "s") + r.block + (r.idx || "") + i}
                  className={"search-result" + (r.type === "block" ? " is-block" : "")}
                  onClick={() => selectResult(r)}
                >
                  <span className="sr-num">{r.type === "block" ? r.block : r.idx}</span>
                  <span className="sr-title">{highlight(r.title, nq)}</span>
                  {r.type === "block" && <span className="sr-kind">bloque</span>}
                </button>
              ))}
            </>
          )}
        </div>
      ) : (
        <>
          <button
            className={"nav-pin" + (current === "home" ? " current" : "")}
            onClick={() => onSelectBlock("home")}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path
                d="M4 11l8-6.5 8 6.5M6.5 9.5V19h4v-5h3v5h4V9.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Inicio
          </button>

          <button
            className={"nav-pin" + (current === "route" ? " current" : "")}
            onClick={() => onSelectBlock("route")}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path
                d="M6 20a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM8 18h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="0"
              />
            </svg>
            Recorrido
          </button>

          <button
            className={"nav-pin" + (current === "highlights" ? " current" : "")}
            onClick={() => onSelectBlock("highlights")}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path
                d="M12 2.5l2.9 6.2 6.8.7-5.1 4.6 1.5 6.7L12 17.6l-6.1 3.1 1.5-6.7-5.1-4.6 6.8-.7z"
                fill={current === "highlights" ? "currentColor" : "none"}
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            Destacados
          </button>

          <div className="nav-group">
            <span className="nav-group-label">Práctica</span>
          <button
            className={"nav-pin" + (current === "placement" ? " current" : "")}
            onClick={() => onSelectBlock("placement")}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path
                d="M3 17l5-5 3 3 7-7M14 8h5v5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Test de nivel
          </button>

          <button
            className={"nav-pin" + (current === "cambridge" ? " current" : "")}
            onClick={() => onSelectBlock("cambridge")}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path
                d="M4 5h16v11H4z M8 20h8 M12 16v4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Simulacro Cambridge
          </button>

          <button
            className={"nav-pin" + (current === "srs" ? " current" : "")}
            onClick={() => onSelectBlock("srs")}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path
                d="M3 12a9 9 0 1 0 2.6-6.4M3 4v4h4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Repaso diario
          </button>

          <button
            className={"nav-pin" + (current === "achievements" ? " current" : "")}
            onClick={() => onSelectBlock("achievements")}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path
                d="M12 3l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.4l-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z M8 21h8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Logros
          </button>
          <nav className="toc">{blocksOf("practice").map(chapter)}</nav>
          </div>


          <span className="nav-group-label nav-group-label--toc">Temario</span>
          {pin("tenses", "Tiempos verbales: mapa y comparaciones", "M3 12h18 M7 8v8 M12 6v12 M17 9v6")}
          <nav className="toc">{grammar.map(chapter)}</nav>

          <div className="nav-group">
            <span className="nav-group-label">Vocabulario</span>
            {pin("vocabulary", "Vocabulario por nivel", "M4 6h16 M4 12h10 M4 18h13")}
            {pin("idioms", "Frases idiomáticas", "M7 8h10 M7 12h6 M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z")}
          </div>

          <div className="nav-group">
            <span className="nav-group-label">Comunicación y profesión</span>
            <nav className="toc">{blocksOf("pro").map(chapter)}</nav>
            {pin("culture", "Pragmática y cultura", "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z M3 12h18 M12 3c3 3 3 15 0 18 M12 3c-3 3-3 15 0 18")}
            {pin("trivia", "Curiosidades UK y USA", "M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6 M12 17h.01 M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z")}
          </div>

          <div className="nav-group">
            <span className="nav-group-label">Pronunciación y escucha</span>
            <nav className="toc">{blocksOf("sound").map(chapter)}</nav>
            {pin("shadowing", "Shadowing", "M3 12h2l2-6 4 12 3-9 2 3h5")}
            {pin("listening", "Comprensión oral", "M4 14v-2a8 8 0 0 1 16 0v2 M4 14h3v6H4z M17 14h3v6h-3z")}
          </div>

          <div className="nav-group">
            <span className="nav-group-label">Lectura y escritura</span>
            {pin("reading", "Lectura graduada", "M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4z M20 5h-7 M20 5v13h-6")}
            <nav className="toc">{blocksOf("reading").map(chapter)}</nav>
            {pin("writing", "Taller de escritura", "M4 20l4-1 11-11-3-3L5 16z M14 6l3 3")}
            {pin("literature", "Literatura anglosajona", "M4 5.5C6.5 4 9.5 4 12 6c2.5-2 5.5-2 8-.5V19c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z M12 6v13.5")}
          </div>

          <div className="nav-group">
            <span className="nav-group-label">Anexo</span>
          <button
            className={"nav-pin" + (current === "verbs" ? " current" : "")}
            onClick={() => onSelectBlock("verbs")}
          >
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path
                d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z M5 17a3 3 0 0 1 3-3h11 M9 8h6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Verbos y conjugación
          </button>
          <nav className="toc">{blocksOf("annex").map(chapter)}</nav>
          </div>
        </>
      )}
    </>
  );
}
