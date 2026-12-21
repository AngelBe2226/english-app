import { useEffect, useRef, useState } from "react";

// Medidor de lectura pegado al pie de la pantalla mientras lees un texto:
//  · Local   → el párrafo que estás leyendo (se llena al avanzar) y los ya leídos.
//  · General → párrafo n de m, minutos que quedan y palabras clave del glosario
//              que ya han salido en lo leído (el glosario las marca a la vez).
// Un párrafo se llena a ritmo de lectura mientras está a la vista (o de
// golpe si lo dejas atrás con el scroll); subir para releer no lo deshace.

const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const WPM = 110; // ritmo de lectura atenta de un alumno

const norm = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/\(.*?\)/g, "")
    .replace(/^to\s+/, "")
    .replace(/[’']/g, "'")
    .replace(/\s+/g, " ")
    .trim();

export default function ReadingMeter({ boxRef, paraSel, terms = [], onSeen, label = "Párrafo" }) {
  const [st, setSt] = useState({ paras: [], cur: 0, fill: 0, left: 0, seen: 0 });
  const prog = useRef([]); // avance 0–1 de cada párrafo (solo sube)
  const seenRef = useRef(new Set());
  const termsRef = useRef([]);
  termsRef.current = terms.map(norm).filter(Boolean);

  useEffect(() => {
    prog.current = [];
    seenRef.current = new Set();
    let raf = 0;
    let last = performance.now();
    const tick = () => {
      const box = boxRef.current;
      if (!box) return;
      const els = [...box.querySelectorAll(paraSel)];
      if (!els.length) return;
      const now = performance.now();
      const dt = Math.min(1, (now - last) / 1000);
      last = now;
      const vh = window.innerHeight;
      const line = vh * 0.55;
      const p = prog.current;
      let paced = false;
      let cur = -1;
      let left = 0;
      const paras = els.map((el, i) => {
        const r = el.getBoundingClientRect();
        const words = (el.textContent.match(/\S+/g) || []).length || 1;
        p[i] = p[i] || 0;
        // Dejado atrás con el scroll → leído.
        if (r.bottom <= Math.min(160, vh * 0.2)) p[i] = 1;
        // Si no, el primer párrafo sin leer que está a la vista se llena a
        // ritmo de lectura (solo con la pestaña visible).
        else if (!paced && p[i] < 1) {
          paced = true;
          if (document.visibilityState === "visible" && r.top < vh - 40 && r.bottom > 0) {
            p[i] = Math.min(1, p[i] + dt / ((words / WPM) * 60));
          }
        }
        if (r.top <= line && r.bottom > line) cur = i;
        const state = p[i] >= 1 ? "read" : p[i] > 0 ? "part" : "todo";
        left += words * (1 - p[i]);
        if (state !== "todo") {
          // Palabras clave que ya han salido en lo leído.
          const txt = norm(el.textContent);
          termsRef.current.forEach((t) => {
            if (!seenRef.current.has(t) && txt.includes(t)) seenRef.current.add(t);
          });
          el.querySelectorAll("b.hl:not(.kw-seen)").forEach((b) => b.classList.add("kw-seen"));
        }
        return { state, f: p[i] };
      });
      const firstOpen = paras.findIndex((q) => q.state !== "read");
      // El párrafo «actual» es el que se está llenando; si ya está todo
      // leído, el que cruza la línea de lectura.
      if (firstOpen >= 0) cur = firstOpen;
      else if (cur < 0) cur = paras.length - 1;
      const fill = paras[cur].f;
      const seen = seenRef.current.size;
      setSt((s) => {
        const same =
          s.cur === cur &&
          s.seen === seen &&
          Math.round(s.left) === Math.round(left) &&
          Math.abs(s.fill - fill) < 0.01 &&
          s.paras.length === paras.length &&
          s.paras.every((q, i) => q.state === paras[i].state && Math.abs(q.f - paras[i].f) < 0.01);
        return same ? s : { paras, cur, fill, left, seen };
      });
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    const iv = setInterval(on, 250);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      clearInterval(iv);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [boxRef, paraSel]);

  // Avisa al glosario de qué términos ya han salido.
  const lastSeen = useRef(-1);
  useEffect(() => {
    if (onSeen && st.seen !== lastSeen.current) {
      lastSeen.current = st.seen;
      onSeen(new Set(seenRef.current));
    }
  }, [st.seen, onSeen]);

  function jump(i) {
    const el = boxRef.current?.querySelectorAll(paraSel)[i];
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.3;
    window.scrollTo({ top: y, behavior: reduceMotion() ? "auto" : "smooth" });
  }

  const n = st.paras.length;
  if (n < 2) return null;
  const done = st.paras.every((p) => p.state === "read");
  const mins = st.left / WPM;
  const total = termsRef.current.length;

  return (
    <div className={"rd-meter" + (done ? " done" : "")} role="group" aria-label="Avance de la lectura">
      <div className="rd-meter-segs">
        {st.paras.map((p, i) => (
          <button
            key={i}
            type="button"
            className={"rd-meter-seg is-" + p.state + (i === st.cur ? " here" : "")}
            onClick={() => jump(i)}
            aria-label={`${label} ${i + 1}`}
          >
            <span style={{ transform: `scaleX(${p.state === "read" ? 1 : p.f})` }} />
          </button>
        ))}
      </div>
      <div className="rd-meter-info">
        <span className="rd-meter-n">
          {label} <b>{st.cur + 1}</b>/{n}
        </span>
        <span className="rd-meter-time">{done ? "✓ leído" : mins < 1 ? "< 1 min" : `~${Math.ceil(mins)} min`}</span>
        {total > 0 && (
          <span className="rd-meter-kw" title="Palabras del glosario que ya han salido">
            <b key={st.seen}>{st.seen}</b>/{total} claves
          </span>
        )}
      </div>
    </div>
  );
}

// ¿Este término del glosario ya ha salido? (mismo criterio que el medidor)
export function isSeen(seen, term) {
  return seen.has(norm(term));
}
