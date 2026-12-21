import { useEffect, useRef, useState } from "react";
import { Ring, useBarTop, useScrollState } from "./StripKit";

// Barra de la ficha de una obra (Literatura) al hacer scroll:
//  · Lugar   → autor, obra y año.
//  · Local   → en qué parte de la ficha estás (contexto, texto, glosario,
//              análisis, preguntas) y cuántas respuestas has destapado.
//  · General → la línea del tiempo de todas las obras: estudiadas, la
//              actual, y salto directo a cualquier otra.

const PARTS = [
  ["Contexto", ":scope > .note"],
  ["Texto", ":scope > .lit-text"],
  ["Glosario", ":scope > .lit-gloss"],
  ["Análisis", ":scope > .lesson"],
  ["Preguntas", ":scope > .lit-qs"],
];

const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function LitStrip({ work, works, isRead, onOpen, anchorRef, rootRef, revealed, read }) {
  const top = useBarTop();
  const { visible } = useScrollState(anchorRef, rootRef, top, 96);
  const stripRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const root = rootRef.current;
      if (!root) return;
      const line = top + (stripRef.current?.offsetHeight || 80) + 40;
      let k = 0;
      PARTS.forEach(([, sel], i) => {
        const el = root.querySelector(sel);
        if (el && el.getBoundingClientRect().top <= line) k = i;
      });
      setActive(k);
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
    };
  }, [rootRef, top]);

  function jump(sel) {
    const el = rootRef.current?.querySelector(sel);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - top - (stripRef.current?.offsetHeight || 80) - 12;
    window.scrollTo({ top: y, behavior: reduceMotion() ? "auto" : "smooth" });
  }

  const nq = work.questions.length;

  return (
    <div className="fs-anchor" style={{ top }} aria-hidden={!visible}>
      <div ref={stripRef} className={"flight flight-lit" + (visible ? " show" : "")} inert={!visible ? "" : undefined}>
        <div className="fs-row">
          <span className="fs-block">{work.year}</span>
          <span className="fs-place">
            <span className="fs-idx">{work.author}</span>
            <span className="fs-title">{work.work}</span>
          </span>
          {read && <span className="fs-lit-ok">✓ estudiada</span>}
        </div>
        <div className="fs-row fs-row-2">
          <nav className="fs-parts" aria-label="Partes de la ficha">
            {PARTS.map(([label, sel], i) => (
              <button
                key={label}
                className={"fs-part" + (i === active ? " active" : "")}
                aria-current={i === active ? "location" : undefined}
                onClick={() => jump(sel)}
              >
                {label}
              </button>
            ))}
          </nav>
          <Ring value={revealed} total={nq} done={revealed === nq} label={`Respuestas vistas: ${revealed} de ${nq}`} />
        </div>
        <div className="fs-map" role="group" aria-label="Línea del tiempo de las obras">
          {works.map((w) => {
            const here = w.id === work.id;
            return (
              <button
                key={w.id}
                className={"fs-seg" + (isRead(w.id) ? " is-done" : "") + (here ? " here" : "")}
                title={`${w.year} · ${w.author} — ${w.work}`}
                aria-label={`${w.year} ${w.work}`}
                onClick={() => !here && onOpen(w.id)}
              >
                {here && <span className="fs-seg-fill" style={{ transform: "scaleX(1)" }} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
