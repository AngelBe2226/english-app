import { useEffect, useState } from "react";

// Piezas comunes de las barras de estado simultáneo (barra de vuelo, examen,
// repaso, lecturas). Comparten el estilo de styles/flight.css.

// Altura de la barra superior del móvil (0 en escritorio).
export function useBarTop() {
  const [top, setTop] = useState(0);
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
  return top;
}

// Visible cuando `anchorRef` ha salido por arriba y `endRef` (si se da) aún
// no ha subido hasta la barra. Devuelve también el avance 0–1 de `endRef`
// respecto a la ventana (útil para «cuánto llevo leído»).
export function useScrollState(anchorRef, endRef, top, extra = 72) {
  const [st, setSt] = useState({ visible: false, progress: 0 });
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const a = anchorRef.current?.getBoundingClientRect();
      if (!a) return;
      const line = top + extra;
      let visible = a.bottom < top + 8;
      let progress = 0;
      const e = endRef?.current?.getBoundingClientRect();
      if (e) {
        visible = visible && e.bottom > line + 40;
        const span = e.height - (window.innerHeight - line);
        progress = span > 0 ? Math.min(1, Math.max(0, (line - e.top) / span)) : 1;
      }
      setSt((s) => (s.visible === visible && Math.abs(s.progress - progress) < 0.004 ? s : { visible, progress }));
    };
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
  }, [anchorRef, endRef, top, extra]);
  return st;
}

// Anillo de avance con contador que «salta» cada vez que cambia el valor.
export function Ring({ value, total, done, label }) {
  if (!total) return null;
  return (
    <span className={"fs-practice" + (done ? " done" : "")} aria-label={label || `${value} de ${total}`}>
      <span className="fs-practice-ring" style={{ "--p": Math.min(1, value / total) }} />
      <span key={value} className="fs-practice-n">
        {done ? "✓" : `${value}/${total}`}
      </span>
    </span>
  );
}

// Reloj: tiempo transcurrido de una sesión que puede pausarse.
// clock = { running, startedAt, acc } (acc = ms acumulados en pausas).
export function useElapsed(clock) {
  const [, force] = useState(0);
  useEffect(() => {
    if (!clock.running) return;
    const t = setInterval(() => force((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [clock.running]);
  return clock.acc + (clock.running ? Date.now() - clock.startedAt : 0);
}

export function fmtClock(ms) {
  const neg = ms < 0;
  const s = Math.floor(Math.abs(ms) / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const ss = String(s % 60).padStart(2, "0");
  const body = h ? `${h}:${String(m).padStart(2, "0")}:${ss}` : `${m}:${ss}`;
  return (neg ? "+" : "") + body;
}
