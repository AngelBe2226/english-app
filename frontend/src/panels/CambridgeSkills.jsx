import { useEffect, useMemo, useRef, useState } from "react";
import { SKILLS, wordCount } from "../data/cambridgeSkills";
import { displayOrder } from "../order";
import { useProgress } from "../progress";
import { playTexts, stopAll, unlockAudio } from "../audio/player";
import SpeakButton from "../components/SpeakButton";
import Recorder from "../components/Recorder";
import PieceStrip from "../components/PieceStrip";
import { announce } from "../a11y";
import "../styles/cambridge-skills.css";

// Simulacro Cambridge: papeles de Listening, Writing y Speaking. El de
// Reading y Use of English vive en CambridgeExam.jsx. Progreso:
//   cam:L-<nivel>-<parte>  → mejor % en Listening (cuenta para los logros)
//   camw:<id>              → borrador del Writing
//   cams:<id>              → "1" si la parte de Speaking se ha practicado
export default function CambridgeSkills({ paper, level }) {
  const parts = SKILLS[level][paper];
  const [partIndex, setPartIndex] = useState(0);
  useEffect(() => {
    document.querySelector(".cs-parts .active")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [partIndex]);
  const part = parts[Math.min(partIndex, parts.length - 1)];
  const { getVal } = useProgress();

  const doneKey = (p) =>
    paper === "listening" ? `cam:L-${level}-${p.part}` : paper === "writing" ? `camw:${p.id}` : `cams:${p.id}`;

  return (
    <>
      <div className="ct-parts cs-parts" role="group" aria-label="Parte">
        {parts.map((p, i) => {
          const v = getVal(doneKey(p));
          const done = paper === "writing" ? wordCount(v || "") >= p.min : v != null;
          return (
            <button
              key={p.id}
              className={"ct-part" + (i === partIndex ? " active" : "")}
              aria-pressed={i === partIndex}
              onClick={() => {
                stopAll();
                setPartIndex(i);
              }}
            >
              Parte {p.part} · {p.genre || (paper === "listening" ? p.name.split(" · ")[1].replace(/^./, (c) => c.toUpperCase()) : p.name)}
              {done && <span className="cs-done" aria-label="hecha"> ✓</span>}
            </button>
          );
        })}
      </div>

      {paper === "listening" && <ListeningPart key={part.id} part={part} level={level} />}
      {paper === "writing" && <WritingPart key={part.id} task={part} level={level} />}
      {paper === "speaking" && <SpeakingPart key={part.id} part={part} level={level} />}
    </>
  );
}

// ─────────────────────────── Listening ───────────────────────────

function ListeningPart({ part, level }) {
  const { getVal, setVal } = useProgress();
  const [resp, setResp] = useState({}); // "item-q" → índice original
  const [checked, setChecked] = useState(false);
  const all = part.items.flatMap((it, ii) => it.questions.map((qq, qi) => ({ key: `${ii}-${qi}`, qq })));
  const correct = all.filter(({ key }) => resp[key] === 0).length;
  const key = `cam:L-${level}-${part.part}`;
  const best = getVal(key);
  const headRef = useRef(null);
  const rootRef = useRef(null);
  const nAnswered = all.filter(({ key: k }) => resp[k] != null).length;

  function check() {
    setChecked(true);
    announce(`Corregido: ${correct} de ${all.length}.`);
    if (!Object.keys(resp).length) return;
    const pct = Math.round((correct / all.length) * 100);
    if (best == null || pct > Number(best)) setVal(key, String(pct));
  }

  return (
    <div className="exam-task cs-task" ref={rootRef}>
      <div className="exam-task-head" ref={headRef}>
        <span className="exam-part-name">Listening · Parte {part.part} · {part.name}</span>
        {best != null && <span className="cs-best">mejor nota: {best} %</span>}
      </div>
      <PieceStrip
        anchorRef={headRef}
        rootRef={rootRef}
        badge={level}
        kicker={`Listening · Parte ${part.part}`}
        title={part.name.split(" · ")[1].replace(/^./, (c) => c.toUpperCase())}
        parts={[["Preguntas", ".cs-extract"], ["Corregir", ".exam-actions"]]}
        ring={{ value: checked ? correct : nAnswered, total: all.length, label: checked ? `Aciertos: ${correct} de ${all.length}` : `Respondidas: ${nAnswered} de ${all.length}` }}
        mapLabel="Preguntas"
        map={all.map(({ key: k }, i) => ({
          key: k,
          title: `Pregunta ${i + 1}${resp[k] != null ? " · respondida" : ""}`,
          done: checked ? resp[k] === 0 : resp[k] != null,
          onClick: (jump) => jump(`[data-q="${k}"]`),
        }))}
      />
      <p className="exam-instr">{part.instr}</p>

      {part.items.map((it, ii) => (
        <section className="cs-extract" key={ii}>
          <p className="cs-context">{it.context}</p>
          <PlayBox lines={it.lines} />
          {it.questions.map((qq, qi) => {
            const k = `${ii}-${qi}`;
            const order = displayOrder(`${part.id}-${k}`, qq.o.length);
            return (
              <div className="cs-q" key={k} data-q={k}>
                <p className="cs-q-text">
                  <span className="cs-q-n">{all.findIndex((x) => x.key === k) + 1}</span> {qq.q}
                </p>
                <div className="opts cs-opts" role="radiogroup" aria-label={qq.q}>
                  {order.map((oi, pos) => {
                    const chosen = resp[k] === oi;
                    const cls =
                      "cs-opt" +
                      (checked ? (oi === 0 ? " correct" : chosen ? " wrong" : "") : chosen ? " chosen" : "");
                    return (
                      <button
                        key={oi}
                        role="radio"
                        aria-checked={chosen}
                        className={cls}
                        disabled={checked}
                        onClick={() => setResp((r) => ({ ...r, [k]: oi }))}
                      >
                        <b>{String.fromCharCode(65 + pos)}</b> {qq.o[oi]}
                      </button>
                    );
                  })}
                </div>
                {checked && (
                  <p className={"cs-why " + (resp[k] === 0 ? "ok" : "no")}>
                    {resp[k] === 0 ? "✓ " : resp[k] == null ? "Sin responder. " : "✗ "}
                    {qq.why[0]}
                    {resp[k] != null && resp[k] !== 0 && <> · Tu opción: {qq.why[resp[k]]}</>}
                  </p>
                )}
              </div>
            );
          })}
          {checked && <Transcript lines={it.lines} />}
        </section>
      ))}

      <div className="exam-actions">
        {!checked ? (
          <button className="exam-check" onClick={check}>Comprobar respuestas</button>
        ) : (
          <div className="exam-score">
            <span className="exam-score-num">{correct}/{all.length}</span>
            <span className="exam-score-pct">{Math.round((correct / all.length) * 100)}%</span>
          </div>
        )}
        <button
          className="exam-reset"
          onClick={() => {
            stopAll();
            setResp({});
            setChecked(false);
          }}
        >
          ↺ Vaciar
        </button>
      </div>
    </div>
  );
}

// Reproductor de un fragmento: cuenta las escuchas (en el examen, dos).
function PlayBox({ lines }) {
  const [plays, setPlays] = useState(0);
  const [playing, setPlaying] = useState(false);
  const alive = useRef(true);
  useEffect(() => () => {
    alive.current = false;
    stopAll();
  }, []);

  function toggle() {
    if (playing) {
      stopAll();
      setPlaying(false);
      return;
    }
    unlockAudio();
    setPlaying(true);
    setPlays((n) => n + 1);
    playTexts(lines.map((l) => l.en)).finally(() => alive.current && setPlaying(false));
  }

  return (
    <div className="cs-play">
      <button className={"cs-play-btn" + (playing ? " on" : "")} onClick={toggle} aria-pressed={playing}>
        <span aria-hidden="true">{playing ? "■" : "▶"}</span> {playing ? "Parar" : plays ? "Escuchar otra vez" : "Escuchar"}
      </button>
      <span className="cs-play-n" aria-live="polite">
        {plays === 0 ? "En el examen se oye dos veces" : plays <= 2 ? `Escucha ${plays} de 2` : `Escucha ${plays} (en el examen, solo 2)`}
      </span>
    </div>
  );
}

function Transcript({ lines }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="cs-transcript">
      <button className="ghost-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {open ? "Ocultar transcripción" : "Ver transcripción"}
      </button>
      {open && (
        <div className="cs-transcript-body" lang="en">
          {lines.map((l, i) => (
            <p key={i}>
              {l.s && <b className="cs-speaker">{l.s}</b>} {l.en}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

// ─────────────────────────── Writing ───────────────────────────

function WritingPart({ task, level }) {
  const { getVal, setVal } = useProgress();
  const key = `camw:${task.id}`;
  const [text, setText] = useState(() => getVal(key) || "");
  const [note, setNote] = useState("");
  const [ticks, setTicks] = useState({});
  const [showModel, setShowModel] = useState(false);
  const n = wordCount(text);
  const range = n < task.min ? "low" : n > task.max ? "high" : "ok";

  function save() {
    setVal(key, text);
    setNote("✓ guardado");
    announce("Guardado.");
  }

  return (
    <div className="exam-task cs-task">
      <div className="exam-task-head">
        <span className="exam-part-name">Writing · Parte {task.part} · {task.genre}</span>
        <span className="cs-best">{task.min}–{task.max} palabras · {task.minutes} min</span>
      </div>
      <p className="exam-instr">
        {task.part === 1
          ? "La parte 1 es obligatoria. Lee la tarea, planifica 5 minutos y escribe."
          : "En el examen eliges una tarea de la parte 2 entre varias. Respeta el formato del género."}{" "}
        Guarda el borrador cuando quieras: se sincroniza con tu progreso.
      </p>

      <div className="cs-brief" lang="en">
        {task.task.map((t, i) => (
          <p key={i} className={i === task.task.length - 1 && task.part === 1 ? "cs-brief-q" : ""}>{t}</p>
        ))}
        {task.notes && (
          <div className="cs-notes">
            <span className="cs-notes-title">{task.notes.title}</span>
            <ol>
              {task.notes.items.map((x, i) => <li key={i}>{x}</li>)}
            </ol>
          </div>
        )}
      </div>

      <div className="cs-clock-row">
        <Timer seconds={task.minutes * 60} label="Tiempo" />
      </div>

      <div className="produce cs-produce">
        <textarea
          lang="en"
          aria-label={`Tu ${task.genre.toLowerCase()} (${task.min}–${task.max} palabras)`}
          value={text}
          placeholder="Write your answer here…"
          onChange={(e) => {
            setText(e.target.value);
            setNote("");
          }}
          onBlur={() => text !== (getVal(key) || "") && save()}
        />
        <div className="produce-actions">
          <button className="save" onClick={save}>Guardar</button>
          <span className={"cs-words " + range} aria-live="polite">
            {n} palabras{range === "low" ? ` · faltan ${task.min - n}` : range === "high" ? ` · sobran ${n - task.max}` : " ✓"}
          </span>
          <span className="saved-note">{note}</span>
        </div>
      </div>

      <div className="produce-rubric">
        <span className="rubric-tag">revisa tu texto · criterios Cambridge</span>
        <ul>
          {task.checklist.map((c, i) => (
            <li key={i}>
              <label>
                <input type="checkbox" checked={!!ticks[i]} onChange={() => setTicks((t) => ({ ...t, [i]: !t[i] }))} />
                <span>{c}</span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <Phrases items={task.phrases} />

      <div className="cs-model-wrap">
        <button className="model-btn" onClick={() => setShowModel((s) => !s)} aria-expanded={showModel}>
          {showModel ? "Ocultar respuesta modelo" : "Ver respuesta modelo"}
        </button>
        {showModel && (
          <div className="produce-model" lang="en">
            <span className="model-tag">respuesta modelo · {wordCount(task.model.join(" "))} palabras · nivel {level}</span>
            {task.model.map((p, i) => (
              <p key={i} className={i === 0 && task.part === 2 ? "cs-model-title" : ""}>{p}</p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────── Speaking ───────────────────────────

function SpeakingPart({ part, level }) {
  const { getVal, setVal } = useProgress();
  const key = `cams:${part.id}`;
  const done = getVal(key) != null;
  const [showModel, setShowModel] = useState(false);

  return (
    <div className="exam-task cs-task">
      <div className="exam-task-head">
        <span className="exam-part-name">Speaking · Parte {part.part} · {part.name}</span>
        {done && <span className="cs-best">practicada ✓</span>}
      </div>
      <p className="exam-instr">{part.instr}</p>

      <div className="cs-examiner">
        <span className="cs-examiner-tag">examinador</span>
        <div lang="en">
          {part.task.map((t, i) => <p key={i}>{t}</p>)}
        </div>
        <SpeakButton text={part.task} title="Escuchar al examinador" />
      </div>

      {part.photos && (
        <div className="cs-photos">
          {part.photos.map((ph) => (
            <figure className="cs-photo" key={ph.label}>
              <figcaption>{ph.label}</figcaption>
              <p lang="en">{ph.desc}</p>
            </figure>
          ))}
        </div>
      )}

      {part.center ? (
        <div className="cs-mind" lang="en">
          <p className="cs-mind-center">{part.center}</p>
          <ul>
            {part.prompts.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </div>
      ) : (
        part.prompts && (
          <ol className="cs-prompts" lang="en">
            {part.prompts.map((p) => (
              <li key={p}>
                <span>{p}</span>
                <SpeakButton text={p} title="Escuchar la pregunta" />
              </li>
            ))}
          </ol>
        )
      )}

      <div className="cs-clock-row">
        <Timer seconds={part.time} label={part.prompts && !part.center ? "Por pregunta" : "Tu turno"} />
        {part.decision && <Timer seconds={60} label="Decisión" />}
      </div>

      {(part.followUp || part.decision) && (
        <div className="cs-examiner cs-examiner--after">
          <span className="cs-examiner-tag">después</span>
          <p lang="en">{part.followUp || part.decision}</p>
          <SpeakButton text={part.followUp || part.decision} title="Escuchar" />
        </div>
      )}

      <Recorder help="Grábate respondiendo y escúchate: ¿has ido al grano, has dado razones, has usado conectores? La grabación se queda en este dispositivo." />

      <Phrases items={part.phrases} />

      <div className="cs-model-wrap">
        <button className="model-btn" onClick={() => setShowModel((s) => !s)} aria-expanded={showModel}>
          {showModel ? "Ocultar respuesta modelo" : "Ver respuesta modelo"}
        </button>
        {showModel && (
          <div className="produce-model cs-model-speak" lang="en">
            <span className="model-tag">respuesta modelo · nivel {level}</span>
            {part.model.map((m, i) => (
              <p key={i}>
                {m} <SpeakButton text={m.replace(/^[AB]:\s*/, "")} title="Escuchar" />
              </p>
            ))}
          </div>
        )}
      </div>

      <div className="exam-actions">
        <button
          className="exam-check"
          onClick={() => {
            setVal(key, "1");
            announce("Parte marcada como practicada.");
          }}
          disabled={done}
        >
          {done ? "Practicada ✓" : "Marcar como practicada"}
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────── comunes ───────────────────────────

function Phrases({ items }) {
  return (
    <details className="cs-phrases">
      <summary>Frases útiles</summary>
      <ul>
        {items.map(([en, es]) => (
          <li key={en}>
            <span lang="en">{en}</span> <span className="cs-es">{es}</span>
          </li>
        ))}
      </ul>
    </details>
  );
}

// Cuenta atrás simple: empezar / pausar / reiniciar. Avisa al terminar.
function Timer({ seconds, label }) {
  const [left, setLeft] = useState(seconds);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          announce("Tiempo.");
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running]);
  const mmss = useMemo(() => `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`, [left]);

  return (
    <div className={"cs-timer" + (left === 0 ? " over" : running ? " on" : "")}>
      <span className="cs-timer-label">{label}</span>
      <span className="cs-timer-time" role="timer" aria-label={`${label}: ${mmss}`}>{mmss}</span>
      <button
        className="ghost-btn"
        onClick={() => {
          if (left === 0) setLeft(seconds);
          setRunning((r) => !r);
        }}
      >
        {running ? "Pausa" : left === seconds || left === 0 ? "Empezar" : "Seguir"}
      </button>
      {left !== seconds && !running && (
        <button className="ghost-btn" onClick={() => setLeft(seconds)} aria-label="Reiniciar cronómetro">↺</button>
      )}
    </div>
  );
}
