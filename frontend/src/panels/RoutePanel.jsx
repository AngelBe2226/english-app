import { useEffect, useMemo, useRef, useState } from "react";
import { api } from "../api";
import { useProgress } from "../progress";
import { STAGES, BRANCH, REFERENCE } from "../data/route";
import { K_LAST_BLOCK, K_PLACEMENT } from "../keys";

// ---------- Cálculo del avance (compartido con Inicio) ----------

let routeCache = null;
export function useRouteIndex() {
  const [data, setData] = useState(routeCache);
  useEffect(() => {
    if (routeCache) return;
    api
      .routeIndex()
      .then((d) => {
        routeCache = d;
        setData(d);
      })
      .catch(() => setData([]));
  }, []);
  return data;
}

// Estado de un epígrafe: hecho (todas sus preguntas respondidas o su frase
// escrita), empezado, pendiente o solo lectura (sin ejercicios).
function sectionStatus(sec, progress) {
  const total = sec.quiz.length;
  let answered = 0;
  let correct = 0;
  for (const [id, ok] of sec.quiz) {
    const v = progress[id];
    if (v != null && v !== "") {
      answered++;
      if (parseInt(v, 10) === ok) correct++;
    }
  }
  const wrote = sec.produce ? Boolean(progress[sec.produce]) : false;
  const work = total + (sec.produce ? 1 : 0);
  const doneWork = answered + (wrote ? 1 : 0);
  let status = "read";
  if (work > 0) status = doneWork === 0 ? "todo" : doneWork >= work ? "done" : "started";
  return { total, answered, correct, status };
}

export function useRouteProgress() {
  const { progress, getVal } = useProgress();
  const index = useRouteIndex();

  return useMemo(() => {
    if (!index) return null;
    const byBlock = {};
    for (const b of index) {
      const sections = b.sections.map((s) => ({ ...s, ...sectionStatus(s, progress || {}) }));
      const counted = sections.filter((s) => s.status !== "read");
      const done = counted.filter((s) => s.status === "done").length;
      const started = counted.filter((s) => s.status === "started").length;
      const answered = sections.reduce((a, s) => a + s.answered, 0);
      const correct = sections.reduce((a, s) => a + s.correct, 0);
      const total = sections.reduce((a, s) => a + s.total, 0);
      byBlock[b.block] = {
        block: b.block,
        title: b.title,
        sections,
        counted: counted.length,
        done,
        started,
        answered,
        correct,
        total,
        status: done && done === counted.length ? "done" : done || started ? "started" : "todo",
      };
    }
    const stageOf = (st) => {
      const blocks = st.stops.map((s) => byBlock[s.block]).filter(Boolean);
      const counted = blocks.reduce((a, b) => a + b.counted, 0);
      const done = blocks.reduce((a, b) => a + b.done, 0);
      return { counted, done, pct: counted ? Math.round((done / counted) * 100) : 0 };
    };
    const stages = STAGES.map((st) => ({ ...st, ...stageOf(st) }));
    const branch = { ...BRANCH, ...stageOf(BRANCH) };

    // "Estás aquí": el último bloque abierto si está en el recorrido; si no,
    // la primera parada sin terminar.
    const inRoute = new Set([...STAGES, BRANCH].flatMap((st) => st.stops.map((s) => s.block)));
    const last = getVal(K_LAST_BLOCK);
    let here = last && inRoute.has(last) ? last : null;
    if (!here) {
      for (const st of STAGES) {
        const s = st.stops.find((x) => byBlock[x.block]?.status !== "done");
        if (s) {
          here = s.block;
          break;
        }
      }
    }
    const allCounted = stages.reduce((a, s) => a + s.counted, 0);
    const allDone = stages.reduce((a, s) => a + s.done, 0);
    return { byBlock, stages, branch, here, allCounted, allDone };
  }, [index, progress, getVal]);
}

function parse(raw) {
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// ---------- Tira compacta para Inicio ----------

export function RouteStrip({ onOpen }) {
  const rp = useRouteProgress();
  if (!rp) return null;
  const hereStage = rp.stages.find((st) => st.stops.some((s) => s.block === rp.here));
  return (
    <button className="route-strip" onClick={onOpen}>
      <span className="route-strip-head">
        <span className="home-card-tag">Tu recorrido</span>
        <span className="route-strip-count">
          {rp.allDone}/{rp.allCounted} epígrafes
        </span>
      </span>
      <span className="route-strip-legs">
        {rp.stages.map((st) => (
          <span
            key={st.id}
            className={"route-leg" + (st === hereStage ? " is-here" : "")}
            style={{ "--leg": `var(--tint-${st.tint})`, "--leg-tone": `var(--tone-${st.tint})` }}
          >
            <span className="route-leg-level">{st.level}</span>
            <span className="route-leg-bar">
              <span style={{ width: st.pct + "%" }} />
            </span>
          </span>
        ))}
      </span>
      <span className="route-strip-cta">Ver el recorrido →</span>
    </button>
  );
}

// ---------- Panel completo ----------

const STATUS_LABEL = { done: "hecho", started: "empezado", todo: "pendiente", read: "lectura" };

function StatusMark({ status }) {
  return (
    <span className={"route-mark is-" + status} aria-label={STATUS_LABEL[status]} title={STATUS_LABEL[status]}>
      {status === "done" ? (
        <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
          <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ) : null}
    </span>
  );
}

// Color de cada nivel (igual que las etapas del recorrido).
const LEVEL_TINT = { A1: "yellow", A2: "mint", B1: "sky", B2: "lilac", C1: "coral", C2: "coral" };

// Al hacer scroll, la parada más cercana al centro de la pantalla se acerca
// (escala y nitidez) y las demás se alejan un poco: sensación de profundidad.
function useFocusScale(rootRef, ready) {
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const tick = () => {
      const root = rootRef.current;
      if (!root) return;
      const items = root.querySelectorAll(".route-stop, .route-stage-head");
      const mid = window.innerHeight / 2;
      const range = window.innerHeight * 0.55;
      let best = null;
      let bestD = Infinity;
      items.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > window.innerHeight + 200) {
          el.style.setProperty("--focus", "0");
          return;
        }
        const d = Math.abs(r.top + Math.min(r.height, 260) / 2 - mid);
        const f = Math.max(0, 1 - d / range);
        el.style.setProperty("--focus", (f * f * (3 - 2 * f)).toFixed(3));
        if (el.classList.contains("route-stop") && d < bestD) {
          bestD = d;
          best = el;
        }
      });
      root.querySelectorAll(".route-stop.in-focus").forEach((el) => el !== best && el.classList.remove("in-focus"));
      best?.classList.add("in-focus");
    };
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    on();
    const t = setTimeout(on, 400);
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      clearTimeout(t);
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [rootRef, ready]);
}

function Stop({ stop, info, num, isHere, level, onSelectBlock, onGoToSection }) {
  const [open, setOpen] = useState(isHere);
  if (!info) return null;
  const pct = info.counted ? Math.round((info.done / info.counted) * 100) : 0;
  const acc = info.answered ? Math.round((info.correct / info.answered) * 100) : null;
  return (
    <li className={"route-stop is-" + info.status + (isHere ? " is-here" : "")}>
      <span className="route-node" aria-hidden="true">
        {info.status === "done" ? (
          <svg viewBox="0 0 16 16" width="14" height="14">
            <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        ) : (
          num
        )}
      </span>
      <div className="route-card">
        {isHere && <span className="route-here">Estás aquí</span>}
        <div className="route-card-top">
          <span className="route-card-code" aria-label={`Bloque ${info.block}`}>
            <span className="route-card-code-k">Bloque</span>
            <b>{info.block}</b>
          </span>
          <span className="route-card-level" title={`Nivel ${level}`}>{level}</span>
          <span className="route-card-state">{STATUS_LABEL[info.status]}</span>
        </div>
        <button className="route-card-title" onClick={() => onSelectBlock(info.block)}>
          {info.title}
        </button>
        <p className="route-card-why">{stop.why}</p>
        <div className="route-card-progress">
          <span className="route-bar">
            <span style={{ width: pct + "%" }} />
          </span>
          <span className="route-card-nums">
            {info.done}/{info.counted} epígrafes
            {acc != null && ` · ${acc}% aciertos`}
          </span>
        </div>
        <div className="route-card-actions">
          <button className="route-open" onClick={() => onSelectBlock(info.block)}>
            {info.status === "todo" ? "Empezar" : info.status === "done" ? "Repasar" : "Continuar"} →
          </button>
          <button className="route-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? "Ocultar epígrafes" : `Ver epígrafes (${info.sections.length})`}
          </button>
        </div>
        {open && (
          <ol className="route-sections">
            {info.sections.map((s) => (
              <li key={s.idx}>
                <button onClick={() => onGoToSection(info.block, s.idx)}>
                  <StatusMark status={s.status} />
                  <span className="route-sec-idx">{s.idx}</span>
                  <span className="route-sec-title">{s.title}</span>
                  {s.level && (
                    <span className="route-sec-level" style={{ "--lv": `var(--tint-${LEVEL_TINT[s.level.slice(0, 2)] || "paper"})` }}>
                      {s.level}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ol>
        )}
      </div>
    </li>
  );
}

function Stage({ stage, rp, label, startNum, isVisa, onSelectBlock, onGoToSection }) {
  return (
    <section
      className="route-stage"
      style={{ "--stage": `var(--tint-${stage.tint})`, "--stage-tone": `var(--tone-${stage.tint})` }}
    >
      <header className="route-stage-head">
        <span className="route-stage-level">{stage.level || "+"}</span>
        <div className="route-stage-text">
          <span className="route-stage-kicker">{label}</span>
          <h3>{stage.name}</h3>
          <p>{stage.goal}</p>
        </div>
        <div className="route-stage-meter">
          {isVisa && <span className="route-visa">tu nivel</span>}
          <strong>{stage.pct}%</strong>
          <span>
            {stage.done}/{stage.counted} epígrafes
          </span>
        </div>
      </header>
      <ol className="route-stops">
        {stage.stops.map((s, i) => (
          <Stop
            key={s.block}
            stop={s}
            num={startNum + i}
            info={rp.byBlock[s.block]}
            isHere={rp.here === s.block}
            level={stage.level || "PRO"}
            onSelectBlock={onSelectBlock}
            onGoToSection={onGoToSection}
          />
        ))}
      </ol>
    </section>
  );
}

export default function RoutePanel({ onSelectBlock, onGoToSection }) {
  const rp = useRouteProgress();
  const { getVal } = useProgress();
  const placement = parse(getVal(K_PLACEMENT));
  const rootRef = useRef(null);
  useFocusScale(rootRef, !!rp);

  if (!rp) return <p className="muted">Cargando el recorrido…</p>;

  const pct = rp.allCounted ? Math.round((rp.allDone / rp.allCounted) * 100) : 0;
  let n = 1;
  const starts = rp.stages.map((st) => {
    const s = n;
    n += st.stops.length;
    return s;
  });

  return (
    <div className="route" ref={rootRef}>
      <header className="panel-hero">
        <span className="panel-kicker">Tu recorrido · A1 → C1</span>
        <h2>El camino al inglés</h2>
        <p className="home-lead">
          Cinco etapas ordenadas por gramática, de los cimientos a los matices. Cada parada es un
          bloque con sus epígrafes. Ve a tu ritmo: puedes abrir cualquier parada.
        </p>
      </header>

      <section className="route-summary">
        <div className="route-summary-main">
          <span className="home-card-tag">Proceso</span>
          <strong className="route-summary-pct">{pct}%</strong>
          <span className="route-summary-sub">
            {rp.allDone} de {rp.allCounted} epígrafes trabajados en el recorrido principal
          </span>
        </div>
        <ol className="route-legs">
          {rp.stages.map((st) => {
            const isHere = st.stops.some((s) => s.block === rp.here);
            return (
              <li
                key={st.id}
                className={"route-leg" + (isHere ? " is-here" : "")}
                style={{ "--leg": `var(--tint-${st.tint})`, "--leg-tone": `var(--tone-${st.tint})` }}
              >
                <span className="route-leg-level">{st.level}</span>
                <span className="route-leg-name">{st.name}</span>
                <span className="route-leg-bar">
                  <span style={{ width: st.pct + "%" }} />
                </span>
                <span className="route-leg-pct">{st.pct}%</span>
              </li>
            );
          })}
        </ol>
        <p className="route-legend">
          <span><StatusMark status="done" /> hecho</span>
          <span><StatusMark status="started" /> empezado</span>
          <span><StatusMark status="todo" /> pendiente</span>
          <span><StatusMark status="read" /> solo lectura</span>
        </p>
      </section>

      {rp.stages.map((st, i) => (
        <Stage
          key={st.id}
          stage={st}
          rp={rp}
          label={`Etapa ${i + 1} · ${st.level}`}
          startNum={starts[i]}
          isVisa={placement?.level?.startsWith(st.level)}
          onSelectBlock={onSelectBlock}
          onGoToSection={onGoToSection}
        />
      ))}

      <Stage
        stage={rp.branch}
        rp={rp}
        label="Ramal paralelo · desde A2"
        startNum={n}
        onSelectBlock={onSelectBlock}
        onGoToSection={onGoToSection}
      />

      <section className="route-reference">
        <span className="home-card-tag">Para consultar en cualquier momento</span>
        <div className="route-reference-grid">
          {REFERENCE.map((r) => {
            const info = rp.byBlock[r.block];
            if (!info) return null;
            return (
              <button key={r.block} className="route-ref" onClick={() => onSelectBlock(r.block)}>
                <span className="route-card-num">Bloque {r.block}</span>
                <span className="route-ref-title">{info.title}</span>
                <span className="route-card-why">{r.why}</span>
              </button>
            );
          })}
          <button className="route-ref" onClick={() => onSelectBlock("verbs")}>
            <span className="route-card-num">Anexo</span>
            <span className="route-ref-title">Verbos y conjugación</span>
            <span className="route-card-why">todos los verbos, todos los tiempos</span>
          </button>
        </div>
      </section>
    </div>
  );
}
