import { Fragment, lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { CAMBRIDGE, partMeta, matchesAny, READING_TYPES } from "../data/cambridge";
import ReadingTask, { readingItems, readingCorrect } from "./CambridgeReading";
import { displayOrder } from "../order";
import { useProgress } from "../progress";
import { Explanations } from "../components/Quiz";
import ExamStrip, { useExamClock, ClockChip } from "../components/ExamStrip";
import { announce } from "../a11y";
import { LoadingSkeleton } from "../components/StateViews";

const CambridgeSkills = lazy(() => import("./CambridgeSkills"));

const PAPERS = {
  rue: { label: "Reading y Use of English" },
  listening: { label: "Listening" },
  writing: { label: "Writing" },
  speaking: { label: "Speaking" },
};

const LEVELS = ["B2", "C1"];

// Divide un texto con marcadores {{n}} en segmentos de texto y huecos.
function splitPassage(text) {
  return text.split(/\{\{(\d+)\}\}/); // [txt, "1", txt, "2", ...]
}

// Simulacro Cambridge — Use of English. Elige nivel (B2/C1) y parte (1–4),
// responde y pulsa «Comprobar» para corregir y ver las respuestas modelo.
// Todo offline y autocorregido (las transformaciones muestran modelo para
// autoevaluar variantes válidas).
// Contenedor: elige papel (Reading y Use of English · Listening · Writing ·
// Speaking) y nivel. El nivel se comparte entre papeles.
export default function CambridgeExam() {
  const [paper, setPaper] = useState("rue");
  const [level, setLevel] = useState("B2");
  // En móvil las pestañas son una fila deslizable: deja visible la activa.
  useEffect(() => {
    document.querySelector(".cs-papers .active")?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [paper]);
  const paperTabs = (
    <div className="cs-papers" role="group" aria-label="Papel del examen">
      {Object.entries(PAPERS).map(([k, p]) => (
        <button key={k} className={"ct-level" + (k === paper ? " active" : "")} aria-pressed={k === paper} onClick={() => setPaper(k)}>
          {p.label}
        </button>
      ))}
    </div>
  );
  if (paper === "rue") return <ReadingUseOfEnglish level={level} setLevel={setLevel} paperTabs={paperTabs} />;
  return (
    <div className="cambridge">
      <header className="cambridge-head panel-hero">
        <span className="panel-kicker">Examen · B2 First / C1 Advanced</span>
        <h2>Simulacro Cambridge — {PAPERS[paper].label}</h2>
        <p className="cambridge-sub">{PAPER_SUB[paper]}</p>
      </header>
      <div className="cambridge-tabs">
        {paperTabs}
        <div className="ct-levels" role="group" aria-label="Nivel">
          {LEVELS.map((lv) => (
            <button key={lv} className={"ct-level" + (lv === level ? " active" : "")} aria-pressed={lv === level} onClick={() => setLevel(lv)}>
              {CAMBRIDGE[lv].label}
            </button>
          ))}
        </div>
      </div>
      <Suspense fallback={<LoadingSkeleton />}>
        <CambridgeSkills key={paper + level} paper={paper} level={level} />
      </Suspense>
    </div>
  );
}

const PAPER_SUB = {
  listening: "Fragmentos cortos y una entrevista, con preguntas de opción múltiple como en el examen. Escucha (dos veces, como en el examen), responde y corrige; después puedes leer la transcripción.",
  writing: "La parte 1 (essay, obligatoria) y una tarea de la parte 2. Escribe con el contador de palabras y el cronómetro, revisa con los cuatro criterios de Cambridge y compara con la respuesta modelo.",
  speaking: "Las cuatro partes de la prueba oral: entrevista, turno largo con fotos, tarea en pareja y debate. Escucha al examinador, cronométrate, grábate y compara con la respuesta modelo.",
};

function ReadingUseOfEnglish({ level, setLevel, paperTabs }) {
  const [testIndex, setTestIndex] = useState(0);
  const [partIndex, setPartIndex] = useState(0);
  const [resp, setResp] = useState({});
  const [checked, setChecked] = useState(false);
  const { getVal, setVal } = useProgress();
  const tabsRef = useRef(null);
  const taskRef = useRef(null);

  const tests = CAMBRIDGE[level].tests;
  const parts = tests[Math.min(testIndex, tests.length - 1)];
  const task = parts[partIndex];
  const meta = partMeta(task.type);
  const isReading = READING_TYPES.has(task.type);
  const anyAnswer = Object.values(resp).some((v) => v != null && v !== "");
  const clock = useExamClock(`cam:clock:${level}-${testIndex}`, anyAnswer);

  function switchTo(nextLevel, nextPart, nextTest = testIndex) {
    setLevel(nextLevel);
    setTestIndex(Math.min(nextTest, CAMBRIDGE[nextLevel].tests.length - 1));
    setPartIndex(nextPart);
    setResp({});
    setChecked(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function setAnswer(key, value) {
    setResp((r) => ({ ...r, [key]: value }));
    if (checked) setChecked(false);
  }

  // Cuenta de huecos y aciertos para el marcador.
  const { total, correct } = useMemo(() => {
    if (READING_TYPES.has(task.type)) {
      const items = readingItems(task);
      return { total: items.length, correct: items.filter((_, i) => readingCorrect(task, i, resp[i])).length };
    }
    const gaps = task.type === "transformations" ? task.items : task.gaps;
    let c = 0;
    gaps.forEach((g, i) => {
      if (task.type === "mcq-cloze") {
        if (resp[i] === g.correctIndex) c++;
      } else {
        if (matchesAny(resp[i], g.answers)) c++;
      }
    });
    return { total: gaps.length, correct: c };
  }, [task, resp]);

  function isGapCorrect(i, g) {
    if (task.type === "mcq-cloze") return resp[i] === g.correctIndex;
    return matchesAny(resp[i], g.answers);
  }

  const gapSeed = (i) => `${level}-${testIndex}-${partIndex}-${i}`;

  // ---- render de un hueco dentro del texto (partes 1–3) ----
  function renderGap(i) {
    const g = task.gaps[i];
    const ok = checked && isGapCorrect(i, g);
    const bad = checked && !isGapCorrect(i, g);
    const cls = "gap" + (ok ? " gap-ok" : "") + (bad ? " gap-bad" : "");

    if (task.type === "mcq-cloze") {
      return (
        <span className="gap-wrap" key={"g" + i}>
          <span className="gap-n">{i + 1}</span>
          <select
            aria-label={`Hueco ${i + 1}`}
            className={cls + " gap-select"}
            value={resp[i] ?? ""}
            onChange={(e) => setAnswer(i, e.target.value === "" ? undefined : Number(e.target.value))}
          >
            <option value="">—</option>
            {displayOrder(gapSeed(i), g.options.length).map((oi, pos) => (
              <option key={oi} value={oi}>
                {String.fromCharCode(65 + pos)}. {g.options[oi]}
              </option>
            ))}
          </select>
          {bad && <span className="gap-sol">{g.options[g.correctIndex]}</span>}
        </span>
      );
    }

    // open-cloze y word-formation: input de texto
    return (
      <span className="gap-wrap" key={"g" + i}>
        <span className="gap-n">{i + 1}</span>
        <input
          type="text"
          aria-label={`Hueco ${i + 1}`}
          className={cls + " gap-input"}
          value={resp[i] ?? ""}
          onChange={(e) => setAnswer(i, e.target.value)}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          size={Math.max(6, (g.answers[0] || "").length + 2)}
        />
        {task.type === "word-formation" && <span className="gap-root">{g.root}</span>}
        {bad && <span className="gap-sol">{g.answers[0]}</span>}
      </span>
    );
  }

  const score = checked ? (
    <div className="exam-score">
      <span className="exam-score-num">{correct}/{total}</span>
      <span className="exam-score-pct">{Math.round((correct / total) * 100)}%</span>
    </div>
  ) : null;

  return (
    <div className="cambridge">
      <header className="cambridge-head panel-hero">
        <span className="panel-kicker">Examen · B2 First / C1 Advanced</span>
        <h2>Simulacro Cambridge — Reading and Use of English</h2>
        <p className="cambridge-sub">
          El papel completo de <i>Reading and Use of English</i>: partes 1–4 de gramática y
          vocabulario, y las de comprensión lectora (5–7 en B2, 5–8 en C1). Tres exámenes
          distintos por nivel: elige nivel, examen y parte, responde y corrige al instante.
        </p>
      </header>

      <div className="cambridge-tabs" ref={tabsRef}>
        {paperTabs}
        <div className="ct-levels">
          {LEVELS.map((lv) => (
            <button
              key={lv}
              className={"ct-level" + (lv === level ? " active" : "")}
              onClick={() => switchTo(lv, 0)}
            >
              {CAMBRIDGE[lv].label}
            </button>
          ))}
        </div>
        <div className="ct-tests" role="group" aria-label="Examen">
          <span className="ct-group">Examen</span>
          {tests.map((_, t) => {
            const done = tests[t].filter((p) => getVal(t === 0 ? `cam:${level}-${p.part}` : `cam:${level}-e${t + 1}-${p.part}`) != null).length;
            return (
              <button
                key={t}
                className={"ct-test" + (t === testIndex ? " active" : "")}
                aria-pressed={t === testIndex}
                onClick={() => switchTo(level, 0, t)}
              >
                {t + 1}
                {done > 0 && <span className="ct-test-done">{done}/{tests[t].length}</span>}
              </button>
            );
          })}
          <span className="ct-clock">
            <ClockChip clock={clock} level={level} />
            {!clock.started && <span className="ct-clock-hint">El reloj arranca con tu primera respuesta</span>}
          </span>
        </div>
        <div className="ct-parts">
          {[false, true].map((reading) => {
            const group = parts
              .map((p, i) => ({ p, i }))
              .filter(({ p }) => READING_TYPES.has(p.type) === reading);
            if (!group.length) return null;
            return (
              <div className="ct-part-group" key={String(reading)}>
                <span className="ct-group">{reading ? "Reading" : "Use of English"}</span>
                <div className="ct-part-row">
                  {group.map(({ p, i }) => (
                    <button
                      key={i}
                      className={"ct-part" + (i === partIndex ? " active" : "")}
                      onClick={() => switchTo(level, i)}
                    >
                      Parte {p.part}
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ExamStrip
        level={level}
        levelLabel={CAMBRIDGE[level].label}
        testIndex={testIndex}
        parts={parts}
        partIndex={partIndex}
        task={task}
        partName={meta.name}
        resp={resp}
        checked={checked}
        total={total}
        isItemCorrect={(i) =>
          isReading ? readingCorrect(task, i, resp[i]) : isGapCorrect(i, task.type === "transformations" ? task.items[i] : task.gaps[i])
        }
        partDone={(p) => getVal(testIndex === 0 ? `cam:${level}-${p.part}` : `cam:${level}-e${testIndex + 1}-${p.part}`) != null}
        switchPart={(i) => switchTo(level, i)}
        anchorRef={tabsRef}
        endRef={taskRef}
        clock={clock}
      />

      <div className="exam-task" ref={taskRef}>
        <div className="exam-task-head">
          <span className="exam-part-name">Parte {task.part} · {meta.name}</span>
          <span className="exam-task-title">{task.title}</span>
        </div>
        <p className="exam-instr">{meta.instr}</p>

        {isReading ? (
          <ReadingTask task={task} resp={resp} setAnswer={setAnswer} checked={checked} seed={gapSeed} />
        ) : task.type === "transformations" ? (
          <ol className="kwt-list">
            {task.items.map((it, i) => {
              const ok = checked && isGapCorrect(i, it);
              const bad = checked && !isGapCorrect(i, it);
              return (
                <li key={i} className="kwt-item">
                  <p className="kwt-lead">{it.lead}</p>
                  <p className="kwt-key">
                    palabra clave: <b>{it.keyword}</b>
                  </p>
                  <p className="kwt-prompt">
                    {it.before && <span>{it.before} </span>}
                    <input
                      type="text"
                      aria-label={`Frase ${i + 1}: completa con la palabra clave ${it.keyword}`}
                      className={"gap-input kwt-input" + (ok ? " gap-ok" : "") + (bad ? " gap-bad" : "")}
                      value={resp[i] ?? ""}
                      onChange={(e) => setAnswer(i, e.target.value)}
                      autoComplete="off"
                      spellCheck={false}
                      placeholder={`${task.min}–${task.max} palabras`}
                    />
                    {it.after && <span> {it.after}</span>}
                  </p>
                  {checked && (
                    <p className="kwt-model">
                      Respuesta modelo: <b>{it.before ? it.before + " " : ""}{it.model}{it.after ? " " + it.after : ""}</b>
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="exam-passage">
            {splitPassage(task.text).map((seg, idx) =>
              idx % 2 === 1 ? (
                <Fragment key={idx}>{renderGap(Number(seg) - 1)}</Fragment>
              ) : (
                <Fragment key={idx}>{seg}</Fragment>
              )
            )}
          </p>
        )}
      </div>

      <div className="exam-actions">
        <button
          className="exam-check"
          onClick={() => {
            setChecked(true);
            announce(`Corregido: ${correct} de ${total}.`);
            // Mejor nota de cada parte (para los logros y el seguimiento).
            const answered = Object.values(resp).some((v) => v != null && v !== "");
            if (!answered) return;
            // El examen 1 conserva la clave antigua (cam:B2-3); los demás
            // añaden su número (cam:B2-e2-3).
            const key = testIndex === 0 ? `cam:${level}-${task.part}` : `cam:${level}-e${testIndex + 1}-${task.part}`;
            const pct = Math.round((correct / total) * 100);
            if (pct > (Number(getVal(key)) || 0) || getVal(key) == null) setVal(key, String(pct));
          }}
        >
          Comprobar respuestas
        </button>
        <button
          className="exam-reset"
          onClick={() => {
            setResp({});
            setChecked(false);
          }}
        >
          ↺ Vaciar
        </button>
        {score}
      </div>

      {checked && !isReading && <ExamExplanations task={task} resp={resp} gapSeed={gapSeed} isGapCorrect={isGapCorrect} />}

      {checked && task.type === "transformations" && (
        <p className="exam-note">
          Las transformaciones admiten varias formulaciones válidas: compara tu respuesta con la modelo.
          El marcador solo cuenta las coincidencias exactas más habituales.
        </p>
      )}
    </div>
  );
}

// Tras corregir: por qué es cada respuesta. En la parte 1 se explica cada
// opción; en las partes 2–4 (respuesta escrita), la solución y su porqué.
function ExamExplanations({ task, resp, gapSeed, isGapCorrect }) {
  const gaps = task.type === "transformations" ? task.items : task.gaps;
  if (!gaps.some((g) => g.explain || g.why)) return null;
  return (
    <section className="exam-why">
      <h3>Explicaciones</h3>
      <ol className="exam-why-list">
        {gaps.map((g, i) => (
          <li key={i} className={isGapCorrect(i, g) ? "pq-right" : "pq-wrong"}>
            {task.type === "mcq-cloze" ? (
              g.explain && (
                <Explanations
                  options={g.options}
                  explain={g.explain}
                  order={displayOrder(gapSeed(i), g.options.length)}
                  correct={g.correctIndex}
                  chosen={resp[i]}
                />
              )
            ) : (
              <p className="why why-ok">
                <span className="why-mark" aria-hidden="true">✓</span>
                <span>
                  <b className="why-opt">{task.type === "transformations" ? g.model : g.answers.join(" / ")}</b>{" "}
                  {resp[i] && !isGapCorrect(i, g) && <span className="why-tag">tú: {resp[i]}</span>} {g.why}
                </span>
              </p>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
