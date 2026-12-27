import { useEffect, useRef, useState } from "react";
import { Ring, useBarTop, useScrollState } from "./StripKit";

// Barra de estado genérica para fichas largas (comprensión oral, lectura
// graduada, Listening de Cambridge). Aparece al pasar la cabecera:
//  · Lugar   → insignia (nivel) y título.
//  · Local   → partes de la ficha (salto directo) y el anillo de avance.
//  · General → mapa de segmentos (otras piezas del nivel, o las preguntas).
// parts: [[etiqueta, selector dentro de rootRef]]
// map:   [{ key, title, done, here, onClick }]

const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

export default function PieceStrip({ badge, kicker, title, extra, parts = [], ring, map, mapLabel, anchorRef, rootRef }) {
  const top = useBarTop();
  const { visible } = useScrollState(anchorRef, rootRef, top, 96);
  const stripRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!parts.length) return;
    let raf = 0;
    const tick = () => {
      const root = rootRef.current;
      if (!root) return;
      const line = top + (stripRef.current?.offsetHeight || 80) + 40;
      let k = 0;
      parts.forEach(([, sel], i) => {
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
    // las partes son estáticas por ficha
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rootRef, top, parts.length]);

  function jump(sel) {
    const el = typeof sel === "string" ? rootRef.current?.querySelector(sel) : sel;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - top - (stripRef.current?.offsetHeight || 80) - 12;
    window.scrollTo({ top: y, behavior: reduceMotion() ? "auto" : "smooth" });
  }

  return (
    <div className="fs-anchor" style={{ top }} aria-hidden={!visible}>
      <div ref={stripRef} className={"flight flight-lit" + (visible ? " show" : "")} inert={!visible ? "" : undefined}>
        <div className="fs-row">
          {badge && <span className="fs-block">{badge}</span>}
          <span className="fs-place">
            {kicker && <span className="fs-idx">{kicker}</span>}
            <span className="fs-title">{title}</span>
          </span>
          {extra}
        </div>
        {(parts.length > 0 || ring) && (
          <div className="fs-row fs-row-2">
            {parts.length > 0 && (
              <nav className="fs-parts" aria-label="Partes de la ficha">
                {parts.map(([label, sel], i) => (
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
            )}
            {ring && <Ring value={ring.value} total={ring.total} done={ring.value === ring.total} label={ring.label} />}
          </div>
        )}
        {map?.length > 1 && (
          <div className="fs-map" role="group" aria-label={mapLabel}>
            {map.map((m) => (
              <button
                key={m.key}
                className={"fs-seg" + (m.done ? " is-done" : "") + (m.here ? " here" : "")}
                title={m.title}
                aria-label={m.title}
                onClick={() => m.onClick?.(jump)}
              >
                {m.here && <span className="fs-seg-fill" style={{ transform: "scaleX(1)" }} />}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
