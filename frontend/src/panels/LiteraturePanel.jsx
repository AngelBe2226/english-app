import { useRef, useState } from "react";
import { LITERATURE } from "../data/literature";
import SpeakButton from "../components/SpeakButton";
import EnText from "../components/EnText";
import { useProgress } from "../progress";
import ReadingMeter, { isSeen } from "../components/ReadingMeter";
import LitStrip from "../components/LitStrip";

// Literatura anglosajona: lista cronológica (línea del tiempo) y ficha de
// estudio por obra: contexto → texto → glosario → análisis → preguntas.

const byYear = [...LITERATURE].sort((a, b) => a.year - b.year);
const clean = (t) => t.replace(/^[A-Z]+:\s*/, "").replace(/…/g, "");

export default function LiteraturePanel() {
  const { getVal, setVal } = useProgress();
  const [openId, setOpenId] = useState(null);
  const open = LITERATURE.find((w) => w.id === openId);

  if (open)
    return (
      <Work
        work={open}
        onBack={() => {
          setOpenId(null);
          window.scrollTo({ top: 0 });
        }}
        read={!!getVal("lit:" + open.id)}
        onRead={() => setVal("lit:" + open.id, "1")}
        works={byYear}
        isRead={(id) => !!getVal("lit:" + id)}
        onOpen={(id) => {
          setOpenId(id);
          window.scrollTo({ top: 0 });
        }}
      />
    );

  const min = byYear[0].year;
  const max = byYear[byYear.length - 1].year;

  return (
    <div className="lit-panel">
      <p className="lit-intro">
        Fragmentos clave de la literatura en inglés, de Shakespeare al modernismo. Cada ficha trae <b>contexto</b>, el <b>texto
        original</b> con audio, <b>glosario</b>, <b>análisis</b> (recursos, estilo y qué gramática aprovechar) y
        <b> preguntas</b>. Todos los textos son de dominio público.
      </p>

      <div className="lit-timeline" aria-hidden="true">
        <div className="lit-axis" />
        {byYear.map((w) => (
          <span key={w.id} className="lit-tick" style={{ left: `${((w.year - min) / (max - min)) * 100}%` }} title={`${w.year} · ${w.author}`}>
            <i />
          </span>
        ))}
        <span className="lit-year lit-year--min">{min}</span>
        <span className="lit-year lit-year--max">{max}</span>
      </div>

      <div className="lit-grid">
        {byYear.map((w) => (
          <button key={w.id} className="lit-card" onClick={() => setOpenId(w.id)}>
            <span className="lit-card-year">{w.year}</span>
            <span className="lit-card-work">{w.work}</span>
            <span className="lit-card-author">{w.author}</span>
            <span className="lit-card-meta">
              <span className="lit-chip">{w.genre}</span>
              <span className="lit-chip lit-chip--lvl">{w.level}</span>
              {getVal("lit:" + w.id) && <span className="lit-chip lit-chip--ok">✓ estudiado</span>}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Work({ work, onBack, read, onRead, works, isRead, onOpen }) {
  const [shown, setShown] = useState({});
  const [seen, setSeen] = useState(() => new Set());
  const headRef = useRef(null);
  const textRef = useRef(null);
  const rootRef = useRef(null);
  const speakable = work.text.filter((t) => t !== "…").map(clean);

  return (
    <article className="lit-work" ref={rootRef} key={work.id}>
      <button className="shadow-back" onClick={onBack}>← Todas las obras</button>

      <header className="lit-head" ref={headRef}>
        <span className="lit-card-year">{work.year} · {work.period}</span>
        <h3>{work.work}</h3>
        <span className="lit-card-author">{work.author}</span>
        <span className="lit-card-meta">
          <span className="lit-chip">{work.genre}</span>
          <span className="lit-chip lit-chip--lvl">{work.level}</span>
        </span>
      </header>

      <LitStrip
        work={work}
        works={works}
        isRead={isRead}
        onOpen={onOpen}
        anchorRef={headRef}
        rootRef={rootRef}
        revealed={Object.keys(shown).length}
        read={read}
      />

      <div className="note">
        <span className="note-tag">contexto</span>
        <div className="note-body">{work.context}</div>
      </div>

      <div className={"lit-text" + (work.verse ? " is-verse" : "")} ref={textRef}>
        <div className="lit-text-bar">
          <span className="lesson-tag">el texto</span>
          <SpeakButton text={speakable} title="Escuchar el fragmento" />
        </div>
        {work.text.map((t, i) =>
          t === "…" ? (
            <p key={i} className="lit-gap">[…]</p>
          ) : (
            <p key={i} className="lit-line">
              <EnText html={t} />
            </p>
          )
        )}
        <ReadingMeter
          key={work.id}
          boxRef={textRef}
          paraSel=".lit-line"
          terms={work.glossary.map(([en]) => en)}
          onSeen={setSeen}
          label={work.verse ? "Verso" : "Párrafo"}
        />
      </div>

      <div className="table-wrap lit-gloss">
        <table className="ref-table">
          <thead>
            <tr>
              <th>Palabra o expresión</th>
              <th>Significado</th>
            </tr>
          </thead>
          <tbody>
            {work.glossary.map(([en, es]) => (
              <tr key={en} className={isSeen(seen, en) ? "seen" : undefined}>
                <td className="lit-gloss-en">{en}</td>
                <td>{es}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="lesson">
        <span className="lesson-tag">análisis</span>
        {work.analysis.map(([h, p]) => (
          <div key={h}>
            <h4 className="lesson-h">{h}</h4>
            <p className="lesson-p">{p}</p>
          </div>
        ))}
      </div>

      <div className="lit-qs">
        <span className="note-tag">preguntas</span>
        {work.questions.map(([q, a], i) => (
          <div key={i} className="lit-q">
            <p className="lit-q-text">
              {i + 1}. {q}
            </p>
            {shown[i] ? (
              <p className="lit-q-answer">{a}</p>
            ) : (
              <button className="ghost-btn" onClick={() => setShown((s) => ({ ...s, [i]: true }))}>
                Ver respuesta
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="lit-done">
        {read ? (
          <span className="lit-chip lit-chip--ok">✓ Obra estudiada</span>
        ) : (
          <button className="primary-btn" onClick={onRead}>Marcar como estudiada</button>
        )}
      </div>
    </article>
  );
}
