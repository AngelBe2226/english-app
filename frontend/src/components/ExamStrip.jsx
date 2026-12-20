import { useEffect, useRef, useState } from "react";
import { Ring, useBarTop, useScrollState, useElapsed, fmtClock } from "./StripKit";

// Barra de estado del Simulacro Cambridge al hacer scroll:
//  · Lugar   → nivel, examen y parte.
//  · Local   → un punto por pregunta de la parte (vacía / respondida; tras
//              corregir, acierto / fallo), que lleva a esa pregunta; y el
//              anillo n/m de respondidas.
//  · General → el examen entero como barra segmentada (partes hechas, la
//              actual se llena según bajas) y el reloj frente al tiempo
//              oficial del papel (75 min en B2, 90 min en C1).

const OFFICIAL_MIN = { B2: 75, C1: 90 };
const ITEM_SEL = ".gap-wrap, .kwt-item, .rd-q, .rd-gap, .rd-item";

const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

// Reloj por examen (nivel + número). Arranca solo con la primera respuesta,
// se puede pausar y vive en sessionStorage (no ensucia el progreso).
export function useExamClock(key, hasAnswers) {
  const read = () => {
    try {
      return JSON.parse(sessionStorage.getItem(key)) || null;
    } catch {
      return null;
    }
  };
  const [clock, setClock] = useState(read);
  useEffect(() => setClock(read()), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const save = (c) => {
    setClock(c);
    if (c) sessionStorage.setItem(key, JSON.stringify(c));
    else sessionStorage.removeItem(key);
  };
  useEffect(() => {
    if (hasAnswers && !clock) save({ running: true, startedAt: Date.now(), acc: 0 });
  }, [hasAnswers, clock]); // eslint-disable-line react-hooks/exhaustive-deps
  const c = clock || { running: false, startedAt: 0, acc: 0 };
  const elapsed = useElapsed(c);
  return {
    started: !!clock,
    running: c.running,
    elapsed,
    toggle: () =>
      clock &&
      save(c.running ? { running: false, startedAt: 0, acc: elapsed } : { running: true, startedAt: Date.now(), acc: c.acc }),
    reset: () => save(null),
  };
}

export default function ExamStrip({
  level,
  levelLabel,
  testIndex,
  parts,
  partIndex,
  task,
  partName,
  resp,
  checked,
  total,
  isItemCorrect,
  partDone,
  switchPart,
  anchorRef,
  endRef,
  clock,
}) {
  const top = useBarTop();
  const { visible, progress } = useScrollState(anchorRef, endRef, top, 96);
  const stripRef = useRef(null);
  const answered = Array.from({ length: total }, (_, i) => resp[i] != null && resp[i] !== "").filter(Boolean).length;

  function jumpTo(i) {
    const el = endRef.current?.querySelectorAll(ITEM_SEL)[i];
    if (!el) return;
    const stripH = stripRef.current?.offsetHeight || 80;
    const y = el.getBoundingClientRect().top + window.scrollY - top - stripH - 24;
    window.scrollTo({ top: y, behavior: reduceMotion() ? "auto" : "smooth" });
    setTimeout(() => el.querySelector("input, select, button")?.focus({ preventScroll: true }), reduceMotion() ? 0 : 450);
  }

  return (
    <div className="fs-anchor" style={{ top }} aria-hidden={!visible}>
      <div ref={stripRef} className={"flight flight-exam" + (visible ? " show" : "")} inert={!visible ? "" : undefined}>
        <div className="fs-row">
          <span className="fs-block">{level}</span>
          <span className="fs-place">
            <span className="fs-idx">
              {levelLabel.replace(/^.*?(First|Advanced).*$/, "$1")} · examen {testIndex + 1}
            </span>
            <span className="fs-title">
              Parte {task.part} · {partName}
            </span>
          </span>
          <ClockChip clock={clock} level={level} />
        </div>

        <div className="fs-row fs-row-2">
          <nav className="fs-items" aria-label="Preguntas de la parte">
            {Array.from({ length: total }, (_, i) => {
              const has = resp[i] != null && resp[i] !== "";
              const st = checked ? (isItemCorrect(i) ? "ok" : "bad") : has ? "on" : "off";
              return (
                <button key={i} type="button" className={"fs-item is-" + st} onClick={() => jumpTo(i)} aria-label={`Pregunta ${i + 1}`}>
                  {i + 1}
                </button>
              );
            })}
          </nav>
          <Ring value={answered} total={total} done={answered === total} label={`Respondidas: ${answered} de ${total}`} />
        </div>

        <div className="fs-map" role="group" aria-label={`Parte ${partIndex + 1} de ${parts.length}`}>
          {parts.map((p, i) => {
            const here = i === partIndex;
            return (
              <button
                key={i}
                className={"fs-seg" + (partDone(p) ? " is-done" : "") + (here ? " here" : "")}
                title={`Parte ${p.part}`}
                aria-label={`Parte ${p.part}`}
                onClick={() => !here && switchPart(i)}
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

// Reloj frente al tiempo oficial; se pausa al pulsarlo.
export function ClockChip({ clock, level }) {
  if (!clock.started) return null;
  const over = clock.elapsed > OFFICIAL_MIN[level] * 60000;
  return (
            <span className={"fs-clock" + (over ? " over" : "") + (clock.running ? "" : " paused")}>
              <button
                type="button"
                className="fs-clock-btn"
                onClick={clock.toggle}
                title={clock.running ? "Pausar el reloj" : "Seguir"}
                aria-label={(clock.running ? "Pausar" : "Seguir") + `: ${fmtClock(clock.elapsed)} de ${OFFICIAL_MIN[level]} minutos`}
              >
                <span className="fs-clock-ico" aria-hidden="true">{clock.running ? "❚❚" : "▶"}</span>
                <span className="fs-clock-t">{fmtClock(clock.elapsed)}</span>
                <span className="fs-clock-of">/ {OFFICIAL_MIN[level]}′</span>
              </button>
              {!clock.running && (
                <button type="button" className="fs-clock-reset" onClick={clock.reset} title="Poner el reloj a cero" aria-label="Poner el reloj a cero">
                  ↺
                </button>
              )}
            </span>
  );
}
