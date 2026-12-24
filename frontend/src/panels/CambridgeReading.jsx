import { Fragment } from "react";
import { displayOrder } from "../order";

// Partes de Reading del simulacro Cambridge (5–8). El estado (respuestas y si
// se ha corregido) lo lleva CambridgeExam; aquí solo se pinta cada formato.

const LETTERS = "ABCDEFGH";

// Lista de ítems puntuables de una tarea de Reading.
export function readingItems(task) {
  if (task.type === "reading-mc") return task.questions;
  if (task.type === "gapped-text") return task.gaps;
  return task.items;
}

// ¿Es correcta la respuesta i? En reading-mc la correcta es siempre la 0
// (las opciones se barajan al pintarlas); en el resto, el índice `answer`.
export function readingCorrect(task, i, value) {
  if (value == null || value === "") return false;
  if (task.type === "reading-mc") return value === 0;
  return value === readingItems(task)[i].answer;
}

export default function ReadingTask({ task, resp, setAnswer, checked, seed }) {
  if (task.type === "reading-mc") return <ReadingMC task={task} resp={resp} setAnswer={setAnswer} checked={checked} seed={seed} />;
  if (task.type === "gapped-text") return <GappedText task={task} resp={resp} setAnswer={setAnswer} checked={checked} />;
  return <Matching task={task} resp={resp} setAnswer={setAnswer} checked={checked} />;
}

function Paragraphs({ paragraphs }) {
  return (
    <div className="rd-text">
      {paragraphs.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

function Why({ ok, children }) {
  return (
    <p className={"rd-why " + (ok ? "rd-why-ok" : "rd-why-bad")}>
      <span aria-hidden="true">{ok ? "✓" : "✗"}</span> {children}
    </p>
  );
}

// Parte 5: texto + preguntas de opción múltiple.
function ReadingMC({ task, resp, setAnswer, checked, seed }) {
  return (
    <div className="rd-mc">
      <Paragraphs paragraphs={task.paragraphs} />
      <ol className="rd-questions">
        {task.questions.map((q, i) => {
          const order = displayOrder(seed(i), q.options.length);
          const ok = checked && readingCorrect(task, i, resp[i]);
          return (
            <li key={i} className={"rd-q" + (checked ? (ok ? " rd-ok" : " rd-bad") : "")}>
              <p className="rd-q-text">{q.q}</p>
              <div className="rd-opts">
                {order.map((oi, pos) => {
                  const chosen = resp[i] === oi;
                  const cls =
                    "rd-opt" +
                    (chosen ? " chosen" : "") +
                    (checked && oi === 0 ? " right" : "") +
                    (checked && chosen && oi !== 0 ? " wrong" : "");
                  return (
                    <button key={oi} type="button" className={cls} onClick={() => setAnswer(i, oi)}>
                      <span className="rd-letter">{LETTERS[pos]}</span>
                      <span>{q.options[oi]}</span>
                    </button>
                  );
                })}
              </div>
              {checked && q.why && <Why ok={ok}>{q.why}</Why>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// Parte 6 (B2) / 7 (C1): huecos con frases o párrafos A–G; sobra una.
function GappedText({ task, resp, setAnswer, checked }) {
  const used = new Set(Object.values(resp).filter((v) => v != null && v !== ""));
  const blocks = task.text.split("\n\n");

  function gapControl(n) {
    const i = n - 1;
    const g = task.gaps[i];
    const ok = checked && readingCorrect(task, i, resp[i]);
    const bad = checked && !ok;
    return (
      <span className={"rd-gap" + (task.paragraphMode ? " rd-gap-block" : "")}>
        <span className="gap-n">{n}</span>
        <select
          aria-label={`Hueco ${n}`}
          className={"gap gap-select" + (ok ? " gap-ok" : "") + (bad ? " gap-bad" : "")}
          value={resp[i] ?? ""}
          onChange={(e) => setAnswer(i, e.target.value === "" ? undefined : Number(e.target.value))}
        >
          <option value="">—</option>
          {task.options.map((_, oi) => (
            <option key={oi} value={oi}>
              {LETTERS[oi]}
              {used.has(oi) && resp[i] !== oi ? " ·" : ""}
            </option>
          ))}
        </select>
        {bad && <span className="gap-sol">{LETTERS[g.answer]}</span>}
      </span>
    );
  }

  return (
    <div className="rd-gapped">
      <div className="rd-text">
        {blocks.map((b, bi) => (
          <p key={bi} className={/^\{\{\d+\}\}$/.test(b.trim()) ? "rd-gap-para" : undefined}>
            {b.split(/\{\{(\d+)\}\}/).map((seg, idx) =>
              idx % 2 === 1 ? <Fragment key={idx}>{gapControl(Number(seg))}</Fragment> : <Fragment key={idx}>{seg}</Fragment>
            )}
          </p>
        ))}
      </div>

      <h4 className="rd-sub">{task.paragraphMode ? "Párrafos" : "Frases"} (sobra una)</h4>
      <ol className="rd-options">
        {task.options.map((o, oi) => {
          const isAnswer = task.gaps.some((g) => g.answer === oi);
          return (
            <li key={oi} className={"rd-option" + (used.has(oi) ? " used" : "") + (checked && !isAnswer ? " extra" : "")}>
              <span className="rd-letter">{LETTERS[oi]}</span>
              <span>{o}</span>
            </li>
          );
        })}
      </ol>

      {checked && (
        <ol className="rd-why-list">
          {task.gaps.map((g, i) => (
            <li key={i}>
              <Why ok={readingCorrect(task, i, resp[i])}>
                <b>
                  {i + 1} → {LETTERS[g.answer]}
                </b>{" "}
                {g.why}
              </Why>
            </li>
          ))}
          {task.extraWhy && <li className="rd-extra-why">{task.extraWhy}</li>}
        </ol>
      )}
    </div>
  );
}

// Parte 7 (B2) / 6 y 8 (C1): emparejar afirmaciones o preguntas con textos A–D.
function Matching({ task, resp, setAnswer, checked }) {
  const letters = task.texts.map((t) => t.label);
  return (
    <div className="rd-match">
      <div className="rd-texts">
        {task.texts.map((t) => (
          <article key={t.label} className="rd-card">
            <header>
              <span className="rd-letter">{t.label}</span>
              <b>{t.title}</b>
            </header>
            <p>{t.body}</p>
          </article>
        ))}
      </div>

      <h4 className="rd-sub">{task.type === "cross-text" ? "¿Qué experto…?" : "¿Quién…?"}</h4>
      <ol className="rd-items">
        {task.items.map((it, i) => {
          const ok = checked && readingCorrect(task, i, resp[i]);
          return (
            <li key={i} className={"rd-item" + (checked ? (ok ? " rd-ok" : " rd-bad") : "")}>
              <span className="rd-item-q">{it.q}</span>
              <span className="rd-pick">
                {letters.map((L, li) => (
                  <button
                    key={L}
                    type="button"
                    className={
                      "rd-pick-btn" +
                      (resp[i] === li ? " chosen" : "") +
                      (checked && li === it.answer ? " right" : "") +
                      (checked && resp[i] === li && li !== it.answer ? " wrong" : "")
                    }
                    onClick={() => setAnswer(i, li)}
                  >
                    {L}
                  </button>
                ))}
              </span>
              {checked && it.why && <Why ok={ok}>{it.why}</Why>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
