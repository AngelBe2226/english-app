import { useCallback, useEffect, useRef, useState } from "react";
import { useRouteProgress } from "../panels/RoutePanel";

// «Barra de vuelo»: aparece al bajar por un epígrafe y muestra a la vez tres
// capas de estado que no caben en pantalla:
//  1. Lugar    → bloque y epígrafe actuales.
//  2. Local    → la parte del epígrafe que estás leyendo (scrollspy) y tu
//                avance de práctica (n/m), que reacciona al responder.
//  3. General  → el mapa del bloque como barra segmentada (un tramo por
//                epígrafe; el actual se llena con el scroll) y, en escritorio,
//                el avance de la etapa del recorrido A1→C1.

// Partes reconocibles de un epígrafe (hijos directos de .section-card).
const PARTS = [
  ["Regla", ".rule-box"],
  ["Apuntes", ".lesson"],
  ["Por qué", ".note-why"],
  ["Lectura", ".reading"],
  ["Ejemplos", ".examples"],
  ["Diálogo", ".dialogue"],
  ["Tablas", ".table-wrap"],
  ["Traduce", ".translate"],
  ["Análisis", ".analysis"],
  ["Práctica", ".quizzes"],
  ["Tu frase", ".produce"],
];

const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function FlightStrip({ block, secs, cur, stateOf, getVal, go, anchorRef }) {
  const [visible, setVisible] = useState(false);
  const [parts, setParts] = useState([]); // [{label, el}]
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const [top, setTop] = useState(0);
  const stripRef = useRef(null);
  const tabsRef = useRef(null);

  // Práctica del epígrafe actual.
  const quiz = cur.quiz || [];
  const answered = quiz.filter((q) => getVal(q.id) !== null).length;
  const complete = quiz.length > 0 && answered === quiz.length;

  // Al completar el epígrafe en esta visita, el tramo se «sella».
  const [justDone, setJustDone] = useState(false);
  const prevAnswered = useRef({ idx: cur.idx, n: answered });
  useEffect(() => {
    const p = prevAnswered.current;
    if (p.idx === cur.idx && answered > p.n && complete) {
      setJustDone(true);
      const t = setTimeout(() => setJustDone(false), 1400);
      prevAnswered.current = { idx: cur.idx, n: answered };
      return () => clearTimeout(t);
    }
    prevAnswered.current = { idx: cur.idx, n: answered };
  }, [answered, complete, cur.idx]);

  // Altura de la barra superior del móvil (0 en escritorio).
  useEffect(() => {
    const bar = document.querySelector(".mobilebar");
    const measure = () => setTop(bar && bar.offsetParent !== null ? bar.offsetHeight : 0);
    measure();
    const ro = bar && window.ResizeObserver ? new ResizeObserver(measure) : null;
    ro?.observe(bar);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Partes presentes en el epígrafe (se recalcula al cambiar de epígrafe).
  useEffect(() => {
    const find = () => {
      const card = document.querySelector(".section-card");
      if (!card) return setParts([]);
      const found = [];
      for (const [label, sel] of PARTS) {
        const el = card.querySelector(`:scope > ${sel}`);
        if (el) found.push({ label, el });
      }
      found.sort((a, b) => (a.el.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
      setParts(found);
    };
    const t = setTimeout(find, 60);
    return () => clearTimeout(t);
  }, [cur.idx]);

  // Lectura del scroll: visibilidad, parte activa y avance dentro del epígrafe.
  const tick = useCallback(() => {
    const card = document.querySelector(".section-card");
    const anchor = anchorRef.current;
    if (!card || !anchor) return;
    const stripH = stripRef.current?.offsetHeight || 64;
    const line = top + stripH + 16; // línea de lectura, bajo la barra
    const a = anchor.getBoundingClientRect();
    const r = card.getBoundingClientRect();
    setVisible(a.bottom < top + 8 && r.bottom > line + 40);
    const span = r.height - (window.innerHeight - line);
    setProgress(span > 0 ? Math.min(1, Math.max(0, (line - r.top) / span)) : 1);
    let k = 0;
    parts.forEach((p, i) => {
      if (p.el.getBoundingClientRect().top <= line + 24) k = i;
    });
    setActive(k);
  }, [anchorRef, parts, top]);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [tick]);

  // La pestaña activa siempre a la vista dentro de su fila.
  useEffect(() => {
    const el = tabsRef.current?.querySelector(".fs-part.active");
    if (!el || !tabsRef.current) return;
    const box = tabsRef.current;
    const l = el.offsetLeft - box.offsetLeft;
    if (l < box.scrollLeft || l + el.offsetWidth > box.scrollLeft + box.clientWidth) {
      box.scrollTo({ left: l - 12, behavior: reduceMotion() ? "auto" : "smooth" });
    }
  }, [active]);

  function jump(el) {
    const stripH = stripRef.current?.offsetHeight || 64;
    const y = el.getBoundingClientRect().top + window.scrollY - top - stripH - 12;
    window.scrollTo({ top: y, behavior: reduceMotion() ? "auto" : "smooth" });
  }

  // Capa general: etapa del recorrido a la que pertenece el bloque.
  const rp = useRouteProgress();
  const stage = rp && [...rp.stages, rp.branch].find((st) => st.stops.some((s) => s.block === block.block));
  const stagePct = stage && stage.counted ? Math.round((stage.done / stage.counted) * 100) : 0;

  const i = secs.findIndex((s) => s.idx === cur.idx);

  return (
    <div className="fs-anchor" style={{ top }} aria-hidden={!visible}>
      <div ref={stripRef} className={"flight" + (visible ? " show" : "") + (justDone ? " sealed" : "")} inert={!visible ? "" : undefined}>
        <div className="fs-row">
          <span className="fs-block" title={block.title}>
            {block.block}
          </span>
          <span className="fs-place">
            <span className="fs-idx">{cur.idx}</span>
            <span className="fs-title">{cur.title}</span>
          </span>
          {stage && (
            <span className="fs-stage" title={`${stage.level ? stage.level + " · " : ""}${stage.name}: ${stage.done}/${stage.counted} epígrafes`}>
              <span className="fs-stage-lv">{stage.level || "PRO"}</span>
              <span className="fs-stage-bar">
                <span style={{ width: stagePct + "%" }} />
              </span>
              <span className="fs-stage-n">{stagePct}%</span>
            </span>
          )}
        </div>

        <div className="fs-row fs-row-2">
          <nav className="fs-parts" ref={tabsRef} aria-label="Partes del epígrafe">
            {parts.map((p, k) => (
              <button
                key={p.label}
                className={"fs-part" + (k === active ? " active" : "")}
                aria-current={k === active ? "location" : undefined}
                onClick={() => jump(p.el)}
              >
                {p.label}
              </button>
            ))}
          </nav>
          {quiz.length > 0 && (
            <span className={"fs-practice" + (complete ? " done" : "")} aria-label={`Práctica: ${answered} de ${quiz.length}`}>
              <span className="fs-practice-ring" style={{ "--p": answered / quiz.length }} />
              <span key={answered} className="fs-practice-n">
                {complete ? "✓" : `${answered}/${quiz.length}`}
              </span>
            </span>
          )}
        </div>

        {/* Mapa del bloque: un tramo por epígrafe; el actual se llena con el scroll. */}
        <div className="fs-map" role="group" aria-label={`Epígrafe ${i + 1} de ${secs.length}`}>
          {secs.map((s) => {
            const st = stateOf(s);
            const here = s.idx === cur.idx;
            return (
              <button
                key={s.idx}
                className={"fs-seg is-" + st + (here ? " here" : "") + (here && justDone ? " stamp" : "")}
                title={`${s.idx} · ${s.title}`}
                aria-label={`${s.idx} ${s.title}`}
                onClick={() => !here && go(s.idx)}
              >
                {here && <span className="fs-seg-fill" style={{ transform: `scaleX(${progress})` }} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
