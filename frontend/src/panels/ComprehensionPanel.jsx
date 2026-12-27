import { useEffect, useRef, useState } from "react";
import Quiz from "../components/Quiz";
import EnText from "../components/EnText";
import { playTexts, stopAll, unlockAudio } from "../audio/player";
import { useProgress } from "../progress";
import PieceStrip from "../components/PieceStrip";

// Comprensión oral (mode="listen") y lectura graduada (mode="read").
// item = { id, level, title, es, lines: [{ s?, en }], glossary?: [[en, es]], quiz: [...] }
// En «escuchar» la transcripción está oculta hasta que la pidas.

const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const RATES = [
  [0.8, "Lento"],
  [1, "Natural"],
];

export default function ComprehensionPanel({ items, mode, intro }) {
  const { getVal } = useProgress();
  const [level, setLevel] = useState(() => localStorage.getItem("comp:lvl:" + mode) || "A1");
  const [openId, setOpenId] = useState(null);
  useEffect(() => {
    try {
      localStorage.setItem("comp:lvl:" + mode, level);
    } catch {
      /* nada */
    }
  }, [level, mode]);

  const open = items.find((x) => x.id === openId);
  const score = (it) => {
    const answered = it.quiz.filter((q) => getVal(q.id) !== null);
    if (answered.length < it.quiz.length) return null;
    return answered.filter((q) => parseInt(getVal(q.id), 10) === q.correctIndex).length;
  };

  if (open)
    return (
      <Item
        key={open.id}
        it={open}
        mode={mode}
        siblings={items.filter((x) => x.level === open.level)}
        isDone={(x) => score(x) !== null}
        onOpen={(id) => {
          stopAll();
          setOpenId(id);
          window.scrollTo({ top: 0 });
        }}
        onBack={() => {
          stopAll();
          setOpenId(null);
          window.scrollTo({ top: 0 });
        }}
      />
    );

  const list = items.filter((x) => x.level === level);
  return (
    <div className="shadow-panel">
      {intro && <p className="lit-intro" dangerouslySetInnerHTML={{ __html: intro }} />}
      <div className="shadow-levels" role="tablist" aria-label="Nivel">
        {LEVELS.map((l) => (
          <button key={l} role="tab" aria-selected={l === level} className={"shadow-level" + (l === level ? " active" : "")} onClick={() => setLevel(l)}>
            {l} <small>· {items.filter((x) => x.level === l).length}</small>
          </button>
        ))}
      </div>
      <div className="shadow-list">
        {list.map((it) => {
          const sc = score(it);
          return (
            <button key={it.id} className={"shadow-card comp-card comp-card--" + mode} onClick={() => setOpenId(it.id)}>
              <span className="shadow-card-level">{it.level}</span>
              <span className="shadow-card-title">{it.title}</span>
              <span className="shadow-card-es">
                {it.es} · {it.quiz.length} preguntas
              </span>
              {sc !== null && (
                <span className="shadow-card-done">
                  ✓ {sc}/{it.quiz.length} aciertos
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Item({ it, mode, onBack, siblings, isDone, onOpen }) {
  const { getVal } = useProgress();
  const headRef = useRef(null);
  const rootRef = useRef(null);
  const answered = it.quiz.filter((q) => getVal(q.id) !== null).length;
  const [rate, setRate] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [showText, setShowText] = useState(mode === "read");
  const run = useRef(0);
  useEffect(() => () => stopAll(), []);

  const play = async () => {
    if (playing) {
      run.current++;
      stopAll();
      setPlaying(false);
      return;
    }
    unlockAudio();
    const my = ++run.current;
    setPlaying(true);
    await playTexts(
      it.lines.map((l) => l.en),
      { rate }
    );
    if (my === run.current) setPlaying(false);
  };

  return (
    <article className="comp-item" ref={rootRef}>
      <button className="shadow-back" onClick={onBack}>
        ← {mode === "listen" ? "Todas las escuchas" : "Todas las lecturas"}
      </button>
      <header className="shadow-head" ref={headRef}>
        <span className="shadow-card-level">{it.level}</span>
        <h3>{it.title}</h3>
        <span className="shadow-card-es">{it.es}</span>
      </header>

      <PieceStrip
        anchorRef={headRef}
        rootRef={rootRef}
        badge={it.level}
        kicker={mode === "listen" ? "Comprensión oral" : "Lectura graduada"}
        title={it.title}
        extra={
          <button className={"fs-part" + (playing ? " active" : "")} onClick={play} aria-label={playing ? "Parar" : "Escuchar"}>
            {playing ? "■" : "▶"}
          </button>
        }
        parts={
          mode === "listen"
            ? [["Audio", ".comp-player"], ["Transcripción", ".comp-text, .comp-reveal"], ["Preguntas", ".comp-quiz"]]
            : [["Texto", ".comp-text"], ...(it.glossary?.length ? [["Glosario", ".lit-gloss"]] : []), ["Preguntas", ".comp-quiz"]]
        }
        ring={{ value: answered, total: it.quiz.length, label: `Preguntas respondidas: ${answered} de ${it.quiz.length}` }}
        mapLabel={`Piezas de nivel ${it.level}`}
        map={siblings.map((x) => ({
          key: x.id,
          title: `${x.title}${isDone(x) ? " · hecha" : ""}`,
          done: isDone(x),
          here: x.id === it.id,
          onClick: x.id === it.id ? null : () => onOpen(x.id),
        }))}
      />

      {mode === "listen" && (
        <div className="comp-player">
          <button className={"comp-play" + (playing ? " is-on" : "")} onClick={play} aria-label={playing ? "Parar" : "Escuchar"}>
            {playing ? "■" : "▶"}
          </button>
          <div className="comp-player-info">
            <b>{playing ? "Escuchando…" : "Escucha sin leer"}</b>
            <span>Primero escucha y responde. Después mira la transcripción.</span>
          </div>
          <div className="shadow-rate" role="radiogroup" aria-label="Velocidad">
            {RATES.map(([r, label]) => (
              <button key={r} role="radio" aria-checked={rate === r} className={rate === r ? "active" : ""} onClick={() => setRate(r)} disabled={playing}>
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === "read" && (
        <div className="comp-player comp-player--read">
          <button className={"comp-play" + (playing ? " is-on" : "")} onClick={play} aria-label={playing ? "Parar" : "Escuchar el texto"}>
            {playing ? "■" : "▶"}
          </button>
          <div className="comp-player-info">
            <b>Lee el texto</b>
            <span>Toca una palabra para ver su significado. Puedes escucharlo también.</span>
          </div>
        </div>
      )}

      {showText ? (
        <div className={"lit-text comp-text" + (it.lines.some((l) => l.s) ? " is-dialogue" : "")}>
          {it.lines.map((l, i) => (
            <p key={i} className="lit-line">
              {l.s && <span className="comp-speaker">{l.s}</span>}
              <EnText html={l.en} />
            </p>
          ))}
        </div>
      ) : (
        <button className="ghost-btn comp-reveal" onClick={() => setShowText(true)}>
          Ver transcripción
        </button>
      )}

      {it.glossary?.length > 0 && showText && (
        <div className="table-wrap lit-gloss">
          <table className="ref-table">
            <thead>
              <tr>
                <th>Palabra</th>
                <th>Significado</th>
              </tr>
            </thead>
            <tbody>
              {it.glossary.map(([en, es]) => (
                <tr key={en}>
                  <td className="lit-gloss-en">{en}</td>
                  <td>{es}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="quizzes comp-quiz">
        <span className="note-tag">preguntas</span>
        {it.quiz.map((q) => (
          <Quiz key={q.id} q={q} />
        ))}
      </div>
    </article>
  );
}
