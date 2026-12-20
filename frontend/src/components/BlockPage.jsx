import { useEffect, useMemo, useRef, useState } from "react";
import RichText from "./RichText";
import SectionCard from "./SectionCard";
import FlightStrip from "./FlightStrip";
import { useProgress } from "../progress";
import { tintOf } from "../data/route";

// Legend chips cycle through the role colors so each block's legend is
// visually distinct even though the JSON only carries label + description.
const LEGEND_COLORS = [
  "var(--role-subj)",
  "var(--role-obj)",
  "var(--role-poss)",
  "var(--role-refl)",
  "var(--role-place)",
];

export default function BlockPage({ block, onReset }) {
  const { getVal } = useProgress();

  const { correct, total } = useMemo(() => {
    let c = 0,
      t = 0;
    for (const s of block.sections) {
      for (const q of s.quiz || []) {
        t++;
        const saved = getVal(q.id);
        if (saved !== null && parseInt(saved, 10) === q.correctIndex) c++;
      }
    }
    return { correct: c, total: t };
  }, [block, getVal]);

  const pct = total ? Math.round((correct / total) * 100) : 0;

  return (
    <article
      className="block-page"
      style={{
        "--blk-tint": `var(--tint-${tintOf(block.block)})`,
        "--blk-tone": `var(--tone-${tintOf(block.block)})`,
      }}
    >
      {/* Cabecera como tarjeta de embarque: cuerpo + talón troquelado. */}
      <header className="ticket">
        <div className="ticket-main">
          <div className="block-kicker">{block.kicker}</div>
          <h2 className="block-title">{block.title}</h2>
          <RichText as="p" className="block-intro" html={block.intro} />
        </div>
        <dl className="ticket-stub">
          <div>
            <dt>Bloque</dt>
            <dd>{block.block}</dd>
          </div>
          <div>
            <dt>Secciones</dt>
            <dd>{block.sections.length}</dd>
          </div>
          <div>
            <dt>Preguntas</dt>
            <dd>{total}</dd>
          </div>
          <div>
            <dt>Aciertos</dt>
            <dd className="ticket-pct">{pct}%</dd>
          </div>
        </dl>
      </header>

      {block.legend?.length > 0 && (
        <div className="legend">
          {block.legend.map((l, i) => (
            <span className="legend-item" key={i}>
              <span
                className="legend-dot"
                style={{ background: LEGEND_COLORS[i % LEGEND_COLORS.length] }}
              />
              <b>{l.label}</b> — {l.desc}
            </span>
          ))}
        </div>
      )}

      {total > 0 && (
        <div className="block-progress">
          <div className="track">
            <div className="fill" style={{ width: pct + "%" }} />
          </div>
          <span className="prog-text">
            {correct} / {total} aciertos · {pct}%
          </span>
          <button className="reset-btn" onClick={onReset}>
            Reiniciar bloque
          </button>
        </div>
      )}

      <SectionPager block={block} getVal={getVal} />
    </article>
  );
}

// ---------- Epígrafes paginados: uno cada vez, con su índice arriba ----------

const lastKey = (b) => "sec:last:" + b;
function readLast(b) {
  try {
    return localStorage.getItem(lastKey(b));
  } catch {
    return null;
  }
}
function writeLast(b, idx) {
  try {
    localStorage.setItem(lastKey(b), idx);
  } catch {
    /* sin almacenamiento: no pasa nada */
  }
}

// Un epígrafe está hecho cuando todas sus preguntas tienen respuesta.
function sectionState(s, getVal) {
  const qs = s.quiz || [];
  if (!qs.length) return "read";
  const n = qs.filter((q) => getVal(q.id) !== null).length;
  return n === 0 ? "todo" : n === qs.length ? "done" : "started";
}

function SectionPager({ block, getVal }) {
  const secs = block.sections;
  const blockNum = parseInt(block.block, 10);
  const belongs = (idx) => idx && parseInt(idx, 10) === blockNum && secs.some((s) => s.idx === idx);

  const [active, setActive] = useState(() => {
    const req = window.__openSection;
    if (belongs(req)) {
      window.__openSection = null;
      return req;
    }
    const last = readLast(block.block);
    return belongs(last) ? last : secs[0]?.idx;
  });
  const topRef = useRef(null);
  const indexRef = useRef(null);
  const wantScroll = useRef(false);

  // Petición desde el menú o el buscador: abrir ese epígrafe.
  useEffect(() => {
    const onOpen = (e) => {
      if (!belongs(e.detail)) return;
      window.__openSection = null;
      wantScroll.current = true;
      setActive(e.detail);
    };
    window.addEventListener("open-section", onOpen);
    return () => window.removeEventListener("open-section", onOpen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [block.block]);

  useEffect(() => {
    if (active) {
      writeLast(block.block, active);
      // Avisa al menú lateral de qué epígrafe está abierto.
      window.__activeSection = active;
      window.dispatchEvent(new CustomEvent("section-active", { detail: active }));
    }
    if (wantScroll.current) {
      wantScroll.current = false;
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [active, block.block]);

  // Al pulsar en el índice el foco va al principio del epígrafe.
  const chipsRef = useRef(null);
  useEffect(() => {
    // Solo se desplaza la fila de pastillas (en horizontal): un scrollIntoView
    // movería también la página y cancelaría el salto al principio del epígrafe.
    const box = chipsRef.current;
    const el = box?.querySelector(".sec-chip.active");
    if (!box || !el) return;
    const left = el.offsetLeft - box.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
    box.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  const i = Math.max(0, secs.findIndex((s) => s.idx === active));
  const cur = secs[i];
  const prev = secs[i - 1];
  const next = secs[i + 1];
  const go = (idx) => {
    wantScroll.current = true;
    setActive(idx);
  };

  return (
    <div className="sec-pager" ref={topRef}>
      <nav className="sec-index" ref={indexRef} aria-label="Epígrafes del capítulo">
        <span className="sec-index-label">
          Epígrafe {i + 1} de {secs.length}
          <b className="sec-index-current">
            {cur.idx} · {cur.title}
          </b>
        </span>
        <div className="sec-chips" ref={chipsRef}>
          {secs.map((s) => {
            const st = sectionState(s, getVal);
            return (
              <button
                key={s.idx}
                className={"sec-chip is-" + st + (s.idx === cur.idx ? " active" : "")}
                aria-current={s.idx === cur.idx ? "page" : undefined}
                onClick={() => go(s.idx)}
                title={s.title}
              >
                <span className="sec-chip-idx">{s.idx}</span>
                <span className="sec-chip-title">{s.title}</span>
                {st === "done" && <span className="sec-chip-ok" aria-label="hecho">✓</span>}
              </button>
            );
          })}
        </div>
      </nav>

      <FlightStrip
        block={block}
        secs={secs}
        cur={cur}
        stateOf={(s) => sectionState(s, getVal)}
        getVal={getVal}
        go={go}
        anchorRef={indexRef}
      />

      <div className="sections">
        <SectionCard key={cur.idx} section={cur} />
      </div>

      <nav className="sec-nav" aria-label="Pasar de epígrafe">
        {prev ? (
          <button className="sec-nav-btn prev" onClick={() => go(prev.idx)}>
            <span className="sec-nav-dir">← Anterior</span>
            <span className="sec-nav-title">
              {prev.idx} · {prev.title}
            </span>
          </button>
        ) : (
          <span />
        )}
        {next ? (
          <button className="sec-nav-btn next" onClick={() => go(next.idx)}>
            <span className="sec-nav-dir">Siguiente →</span>
            <span className="sec-nav-title">
              {next.idx} · {next.title}
            </span>
          </button>
        ) : (
          <span className="sec-nav-end">Fin del capítulo</span>
        )}
      </nav>
    </div>
  );
}
