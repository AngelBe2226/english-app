import RichText from "./RichText";
import EnText from "./EnText";
import SpeakButton from "./SpeakButton";
import HighlightButton from "./HighlightButton";

// Apuntes de un epígrafe: la explicación a fondo, con piezas visuales.
// Cada elemento de `lesson` es un objeto con UNA de estas claves:
//   h        subtítulo
//   p        párrafo (HTML propio)
//   list     lista de HTML
//   def      definición destacada («Qué es…»)
//   scene    { title?, lines: [{en, es?}] } mini-escena en contexto, con audio
//   uses     [{ title, html, ex: [en], gloss? }] usos numerados
//   formula  [ "Sujeto", "+", "have/has", "+", "participio" ] fórmula en bloques
//   table    { caption?, head: [], rows: [[]], tone? } tabla (celdas HTML)
//   signals  { title?, words: [] } palabras señal en chips
//   tip      { title?, html, kind?: "ojo"|"truco"|"info" } recuadro
//   timeline { caption?, points:[{at,label}], spans:[{from,to,label,dashed?}] }
//            infografía de tiempo: at/from/to en -100…100 (0 = ahora)
//   bars     { caption?, unit?, items: [[label, value]] } gráfico de barras
//   compare  [{ idx, label }] enlaces a otros epígrafes
//   model    { title?, parts: [{ label, text }] } texto modelo anotado por partes
//   cards    [{ title, sub?, html?, ex?, timeline? }] rejilla de fichas
//   phrases  { title?, items: [[en, es]] } frases útiles con audio
export default function Lesson({ lesson, hlId, tag = "apuntes" }) {
  return (
    <div className="lesson">
      <span className="lesson-tag">{tag}</span>
      {hlId && <HighlightButton id={hlId} label="apuntes destacados" />}
      {lesson.map((it, i) => (
        <Item key={i} it={it} />
      ))}
    </div>
  );
}

function Item({ it }) {
  if (it.h) return <h4 className="lesson-h">{it.h}</h4>;
  if (it.p) return <RichText as="p" className="lesson-p" html={it.p} />;
  if (it.def) return <RichText as="p" className="lesson-def" html={it.def} />;
  if (it.list)
    return (
      <ul className="lesson-list">
        {it.list.map((li, j) => (
          <RichText as="li" key={j} html={li} />
        ))}
      </ul>
    );
  if (it.scene) return <Scene scene={it.scene} />;
  if (it.uses) return <Uses uses={it.uses} />;
  if (it.formula) return <Formula parts={it.formula} />;
  if (it.table) return <LTable t={it.table} />;
  if (it.signals) return <Signals s={it.signals} />;
  if (it.tip) return <Tip t={it.tip} />;
  if (it.timeline) return <Timeline t={it.timeline} />;
  if (it.bars) return <Bars b={it.bars} />;
  if (it.compare) return <Compare items={it.compare} />;
  if (it.model) return <Model m={it.model} />;
  if (it.cards) return <Cards cards={it.cards} />;
  if (it.phrases) return <Phrases ph={it.phrases} />;
  return null;
}

function Scene({ scene }) {
  const texts = scene.lines.map((l) => l.en);
  return (
    <figure className="lx-scene">
      <figcaption>
        <span>{scene.title || "En contexto"}</span>
        <SpeakButton text={texts} title="Escuchar la escena" />
      </figcaption>
      {scene.lines.map((l, j) => (
        <p key={j} className="lx-scene-line">
          <EnText html={l.en} />
          {l.es && <span className="lx-scene-es">{l.es}</span>}
        </p>
      ))}
    </figure>
  );
}

function Uses({ uses }) {
  return (
    <ol className="lx-uses">
      {uses.map((u, j) => (
        <li key={j} className="lx-use">
          <span className="lx-use-n">{j + 1}</span>
          <div>
            <b className="lx-use-title">{u.title}</b>
            {u.html && <RichText as="p" className="lx-use-p" html={u.html} />}
            {(u.ex || []).map((e, k) => (
              <p key={k} className="lx-use-ex">
                <EnText html={e} />
                <SpeakButton text={e} title="Escuchar" className="ex-speak" />
              </p>
            ))}
            {u.gloss && <RichText as="p" className="lx-use-gloss" html={u.gloss} />}
          </div>
        </li>
      ))}
    </ol>
  );
}

function Formula({ parts }) {
  return (
    <div className="lx-formula" role="img" aria-label={parts.join(" ")}>
      {parts.map((p, j) =>
        p === "+" || p === "→" || p === "/" ? (
          <span key={j} className="lx-op">{p}</span>
        ) : (
          <RichText key={j} className={"lx-chunk lx-chunk--" + (j % 4)} html={p} />
        )
      )}
    </div>
  );
}

function LTable({ t }) {
  return (
    <figure className={"lx-table" + (t.tone ? " lx-table--" + t.tone : "")}>
      {t.caption && <figcaption>{t.caption}</figcaption>}
      <div className="table-wrap">
        <table className="ref-table">
          {t.head && (
            <thead>
              <tr>
                {t.head.map((h, j) => (
                  <RichText as="th" key={j} html={h} />
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {t.rows.map((r, j) => (
              <tr key={j}>
                {r.map((c, k) => (
                  <RichText as={k === 0 && t.rowHeads ? "th" : "td"} key={k} html={c} />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function Signals({ s }) {
  return (
    <div className="lx-signals">
      <span className="lx-signals-t">{s.title || "Palabras señal"}</span>
      <div className="lx-signals-w">
        {s.words.map((w) => (
          <span key={w} className="lx-sig">{w}</span>
        ))}
      </div>
    </div>
  );
}

const TIP_LABEL = { ojo: "¡ojo!", truco: "truco", info: "info" };
function Tip({ t }) {
  const kind = t.kind || "ojo";
  return (
    <aside className={"lx-tip lx-tip--" + kind}>
      <span className="lx-tip-k">{t.title || TIP_LABEL[kind]}</span>
      <RichText as="div" className="lx-tip-body" html={t.html} />
    </aside>
  );
}

// Línea del tiempo en SVG: pasado ← AHORA → futuro.
function Timeline({ t, mini = false }) {
  const W = 640;
  const nSpans = t.spans?.length || 0;
  const axisY = 34 + nSpans * 30;
  const H = axisY + (mini ? 40 : 62);
  const x = (v) => 30 + ((v + 100) / 200) * (W - 60);
  return (
    <figure className={"lx-timeline" + (mini ? " is-mini" : "")}>
      {t.caption && <figcaption>{t.caption}</figcaption>}
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t.caption || "Línea del tiempo"}>
        <defs>
          <marker id="lx-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" className="lx-tl-head" />
          </marker>
        </defs>
        <line x1={x(-100)} y1={axisY} x2={x(100)} y2={axisY} className="lx-tl-axis" markerEnd="url(#lx-arrow)" />
        <text x={x(-100)} y={axisY + 30} className="lx-tl-lbl">pasado</text>
        <text x={x(100) - 4} y={axisY + 30} className="lx-tl-lbl" textAnchor="end">futuro</text>
        <line x1={x(0)} y1={axisY - 22 - nSpans * 30} x2={x(0)} y2={axisY + 14} className="lx-tl-now" />
        <text x={x(0)} y={axisY + 30} className="lx-tl-nowt" textAnchor="middle">AHORA</text>
        {(t.spans || []).map((s, j) => {
          const y = axisY - 22 - j * 30;
          return (
            <g key={"s" + j}>
              <rect x={x(s.from)} y={y - 6} width={Math.max(4, x(s.to) - x(s.from))} height="12" rx="6" className={"lx-tl-span" + (s.dashed ? " is-dashed" : "")} />
              {s.label && (
                <text x={(x(s.from) + x(s.to)) / 2} y={y - 10} textAnchor="middle" className="lx-tl-slbl">{s.label}</text>
              )}
            </g>
          );
        })}
        {(t.points || []).map((p, j) => (
          <g key={"p" + j}>
            <circle cx={x(p.at)} cy={axisY} r="8" className="lx-tl-pt" />
            {p.label && (
              <text x={x(p.at)} y={axisY + 48} textAnchor="middle" className="lx-tl-plbl">{p.label}</text>
            )}
          </g>
        ))}
      </svg>
    </figure>
  );
}

function Bars({ b }) {
  const max = Math.max(...b.items.map(([, v]) => v));
  return (
    <figure className="lx-bars">
      {b.caption && <figcaption>{b.caption}</figcaption>}
      {b.items.map(([label, v]) => (
        <div key={label} className="lx-bar">
          <RichText className="lx-bar-l" html={label} />
          <span className="lx-bar-track">
            <span className="lx-bar-fill" style={{ width: (v / max) * 100 + "%" }} />
          </span>
          <span className="lx-bar-v">
            {v}
            {b.unit || ""}
          </span>
        </div>
      ))}
    </figure>
  );
}

// Abre otro epígrafe (de este u otro bloque) a través de App.
const goTo = (idx) => window.dispatchEvent(new CustomEvent("go-to-section", { detail: idx }));
function Compare({ items }) {
  return (
    <nav className="lx-compare" aria-label="Compara con">
      <span className="lx-compare-t">Compara con</span>
      {items.map((c) => (
        <button key={c.idx} className="lx-cmp" onClick={() => goTo(c.idx)}>
          <span className="sec-chip-idx">{c.idx}</span> {c.label} →
        </button>
      ))}
    </nav>
  );
}

// Texto modelo (email, informe…) con cada parte etiquetada en el margen.
function Model({ m }) {
  return (
    <figure className="lx-model">
      <figcaption>
        <span>{m.title || "Modelo"}</span>
        <SpeakButton text={m.parts.map((p) => p.text.replace(/<[^>]*>/g, ""))} title="Escuchar el modelo" />
      </figcaption>
      {m.parts.map((p, j) => (
        <div key={j} className="lx-model-part">
          <span className="lx-model-label">{p.label}</span>
          <EnText as="div" className="lx-model-text" html={p.text} />
        </div>
      ))}
    </figure>
  );
}

function Cards({ cards }) {
  return (
    <div className="lx-cards">
      {cards.map((c, j) => (
        <div key={j} className={"lx-card lx-card--" + (j % 5)}>
          <b className="lx-card-title">{c.title}</b>
          {c.sub && <RichText className="lx-card-sub" html={c.sub} />}
          {c.timeline && <Timeline t={c.timeline} mini />}
          {c.html && <RichText as="p" className="lx-card-p" html={c.html} />}
          {c.ex && (
            <p className="lx-card-ex">
              <EnText html={c.ex} />
              <SpeakButton text={c.ex} title="Escuchar" className="ex-speak" />
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function Phrases({ ph }) {
  return (
    <div className="lx-phrases">
      <span className="lx-signals-t">{ph.title || "Frases útiles"}</span>
      <ul>
        {ph.items.map(([en, es], j) => (
          <li key={j}>
            <SpeakButton text={en} title="Escuchar" className="ex-speak" />
            <span className="lx-ph-en">{en}</span>
            {es && <span className="lx-ph-es">{es}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}
