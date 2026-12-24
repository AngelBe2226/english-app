import { useEffect, useMemo, useRef, useState } from "react";
import { IDIOMS_PLUS, IDIOM_THEMES, gapped } from "../data/idiomsPlus";
import { displayOrder } from "../order";
import { useProgress } from "../progress";
import SpeakButton from "../components/SpeakButton";
import { Ring } from "../components/StripKit";
import { announce } from "../a11y";
import Icon from "../components/Icon";

// Frases idiomáticas para estudiar aparte.
//  · Aprender: fichas por tema con significado, equivalente español, ejemplo
//    y audio; se marcan «Lo sé» / «Repasar» (mismas claves que las flashcards).
//  · Practicar: rondas de 10 con tres tipos de ejercicio (hueco en contexto,
//    qué significa, cómo se dice). Fallar una la manda a «Repasar».
// Además, todas entran en el repaso diario (grupo «Idioms»).

const ROUND = 10;
const LETTERS = "ABCD";
const idKey = (id) => "idiom:" + id;
const qKey = (id) => "idq:" + id;

function shuffle(a) {
  const r = [...a];
  for (let k = r.length - 1; k > 0; k--) {
    const j = Math.floor(Math.random() * (k + 1));
    [r[k], r[j]] = [r[j], r[k]];
  }
  return r;
}

export default function IdiomsPanel() {
  const { getVal, setVal } = useProgress();
  const [mode, setMode] = useState("learn"); // learn | practice | done
  const [theme, setTheme] = useState("Todos");
  const [round, setRound] = useState([]); // [{ it, type, options }]
  const [answers, setAnswers] = useState([]);

  const list = useMemo(() => (theme === "Todos" ? IDIOMS_PLUS : IDIOMS_PLUS.filter((x) => x.theme === theme)), [theme]);
  const known = IDIOMS_PLUS.filter((x) => getVal(idKey(x.id)) === "known").length;
  const review = IDIOMS_PLUS.filter((x) => getVal(idKey(x.id)) === "review").length;

  function start() {
    const rank = (x) => {
      const s = getVal(idKey(x.id));
      const q = getVal(qKey(x.id));
      return s === "review" || q === "ko" ? 0 : !q && s !== "known" ? 1 : 2;
    };
    const pool = shuffle(list).sort((a, b) => rank(a) - rank(b)).slice(0, ROUND);
    const types = ["gap", "meaning", "reverse"];
    setRound(
      pool.map((it, k) => {
        const type = types[k % 3];
        const others = shuffle(IDIOMS_PLUS.filter((x) => x.id !== it.id));
        const same = others.filter((x) => x.theme === it.theme);
        const dist = [...same, ...others].filter((x, j, arr) => arr.indexOf(x) === j).slice(0, 3);
        const show = (x) => (type === "meaning" ? x.es : type === "gap" ? (x === it ? gapped(it).answer : x.use) : x.en);
        return { it, type, options: [it, ...dist].map(show) };
      })
    );
    setAnswers([]);
    setMode("practice");
    window.scrollTo({ top: 0 });
  }

  function answer(item, chosen) {
    const ok = chosen === 0;
    setAnswers((a) => [...a, { id: item.it.id, ok, chosen }]);
    announce(ok ? "Correcto." : "Incorrecto. La respuesta correcta está marcada.");
    if (getVal(qKey(item.it.id)) !== "ok" || !ok) setVal(qKey(item.it.id), ok ? "ok" : "ko");
    if (!ok) setVal(idKey(item.it.id), "review");
  }

  return (
    <div className="idm">
      <header className="panel-hero">
        <span className="panel-kicker">Vocabulario · Frases idiomáticas</span>
        <h2>Idioms para hablar como un nativo</h2>
        <p className="tv-sub">
          {IDIOMS_PLUS.length} expresiones agrupadas por tema, con su equivalente en español y un ejemplo real del trabajo.
          Apréndelas en fichas, ponte a prueba en rondas y repásalas cada día en el Repaso diario.
        </p>
      </header>

      <div className="idm-stats">
        <span className="idm-stat">
          <Ring value={known} total={IDIOMS_PLUS.length} done={known === IDIOMS_PLUS.length} label={`Sabidas: ${known} de ${IDIOMS_PLUS.length}`} />
          <span>
            <b key={known}>{known}</b> sabidas
          </span>
        </span>
        <span className="idm-stat idm-stat-review">
          ↻ <b key={review}>{review}</b> para repasar
        </span>
        <span className="idm-stat idm-stat-muted">{IDIOMS_PLUS.length - known - review} sin marcar</span>
        <span className="idm-modes" role="tablist" aria-label="Modo">
          <button role="tab" aria-selected={mode === "learn"} className={"tv-chip" + (mode === "learn" ? " on" : "")} onClick={() => setMode("learn")}>
            <Icon name="book" /> Aprender
          </button>
          <button role="tab" aria-selected={mode !== "learn"} className={"tv-chip" + (mode !== "learn" ? " on" : "")} onClick={start}>
            <Icon name="target" /> Practicar
          </button>
        </span>
      </div>

      {mode === "learn" && (
        <div className="tv-filters" role="group" aria-label="Tema">
          {["Todos", ...IDIOM_THEMES].map((t) => (
            <button key={t} className={"tv-chip" + (theme === t ? " on" : "")} aria-pressed={theme === t} onClick={() => setTheme(t)}>
              {t} <span className="tv-chip-n">{t === "Todos" ? IDIOMS_PLUS.length : IDIOMS_PLUS.filter((x) => x.theme === t).length}</span>
            </button>
          ))}
        </div>
      )}

      {mode === "learn" ? (
        <>
          <div className="tv-actions">
            <button className="tv-play" onClick={start}>
              <span className="tv-play-big">Practicar una ronda</span>
              <span className="tv-play-small">
                {Math.min(ROUND, list.length)} preguntas · {theme === "Todos" ? "todos los temas" : theme}
              </span>
            </button>
          </div>
          <div className="idm-grid">
            {list.map((it) => (
              <IdiomCard key={it.id} it={it} status={getVal(idKey(it.id))} onMark={(v) => setVal(idKey(it.id), v)} />
            ))}
          </div>
        </>
      ) : (
        <Practice
          round={round}
          answers={answers}
          onAnswer={answer}
          done={mode === "done"}
          onFinish={() => setMode("done")}
          onAgain={start}
          onExit={() => setMode("learn")}
        />
      )}
    </div>
  );
}

function IdiomCard({ it, status, onMark }) {
  return (
    <article className={"idm-card" + (status ? " is-" + status : "")}>
      <div className="idm-card-top">
        <span className="idm-level">{it.level}</span>
        <span className="idm-theme">{it.theme}</span>
        {status === "known" && <span className="idm-st ok">✓ lo sé</span>}
        {status === "review" && <span className="idm-st ko">↻ repasar</span>}
      </div>
      <h3 className="idm-en">
        <span>{it.en}</span>
        <SpeakButton text={it.en} title="Escuchar la expresión" />
      </h3>
      <p className="idm-es">{it.es}</p>
      {it.eq && <p className="idm-eq">≈ <i>{it.eq}</i></p>}
      <div className="idm-ex">
        <p className="idm-ex-en">
          <span>{it.ex}</span>
          <SpeakButton text={it.ex} title="Escuchar el ejemplo" />
        </p>
        <p className="idm-ex-es">{it.exEs}</p>
      </div>
      <div className="idm-actions">
        <button className={"idm-btn" + (status === "known" ? " on ok" : "")} onClick={() => onMark("known")}>
          ✓ Lo sé
        </button>
        <button className={"idm-btn" + (status === "review" ? " on ko" : "")} onClick={() => onMark("review")}>
          ↻ Repasar
        </button>
      </div>
    </article>
  );
}

const PROMPT = {
  gap: "Completa la frase",
  meaning: "¿Qué significa?",
  reverse: "¿Cómo se dice en inglés?",
};

function Practice({ round, answers, onAnswer, done, onFinish, onAgain, onExit }) {
  const [view, setView] = useState(0);
  useEffect(() => setView(0), [round]);
  const k = Math.min(view, round.length - 1);
  const item = round[k];
  const ans = answers[k];
  const order = useMemo(() => (item ? displayOrder(item.it.id + item.type, item.options.length) : []), [item]);
  const nextRef = useRef(null);
  const correct = answers.filter((a) => a.ok).length;
  let combo = 0;
  for (let j = answers.length - 1; j >= 0 && answers[j].ok; j--) combo++;

  const next = () => (k >= round.length - 1 ? onFinish() : setView(k + 1));

  const keyRef = useRef();
  keyRef.current = (e) => {
    const t = e.target;
    if (done || !item || e.metaKey || e.ctrlKey || e.altKey) return;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (!ans && /^[1-4]$/.test(e.key) && Number(e.key) <= order.length) {
      e.preventDefault();
      onAnswer(item, order[Number(e.key) - 1]);
    } else if (ans && e.key === "Enter" && !(t && t.tagName === "BUTTON")) {
      e.preventDefault();
      next();
    }
  };
  useEffect(() => {
    const on = (e) => keyRef.current(e);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);
  useEffect(() => {
    if (ans) nextRef.current?.focus({ preventScroll: true });
  }, [ans]);

  if (!round.length) return null;

  if (done) {
    return (
      <section className="tv-result">
        <div className="tv-result-score">
          <span className="tv-result-n">
            {correct}
            <small>/{round.length}</small>
          </span>
          <span className="tv-result-verdict">
            {correct === round.length ? "¡Impecable! Hablas como un nativo." : correct >= 7 ? "¡Muy bien!" : "Las falladas ya están en «Repasar»."}
          </span>
        </div>
        <ol className="tv-result-list">
          {round.map((r, j) => (
            <li key={r.it.id + r.type} className={answers[j]?.ok ? "ok" : "ko"}>
              <span className="tv-result-mark" aria-hidden="true">{answers[j]?.ok ? "✓" : "✗"}</span>
              <span className="tv-result-q">
                <b>{r.it.en}</b> — {r.it.es}
              </span>
            </li>
          ))}
        </ol>
        <div className="tv-result-actions">
          <button className="tv-play tv-play-sm" onClick={onAgain}>Otra ronda</button>
          <button className="tv-browse-btn" onClick={onExit}>Volver a las fichas</button>
        </div>
      </section>
    );
  }

  const g = item.type === "gap" ? gapped(item.it) : null;

  return (
    <section className="tv-card idm-practice" key={item.it.id + item.type} style={{ "--tv-tint": "var(--tint-lilac)", "--tv-tone": "var(--tone-lilac)" }}>
      <div className="tv-rail">
        <div className="tv-rail-top">
          <span className="tv-rail-n">
            Pregunta <b>{k + 1}</b> de {round.length}
          </span>
          <span className="tv-rail-meta">
            {combo >= 2 && (
              <span className="tv-combo" key={combo}>
                <Icon name="flame" className="icon-flame" /> racha ×{combo}
              </span>
            )}
            <span className="tv-score">
              <b key={correct}>{correct}</b> aciertos
            </span>
            <button className="tv-exit" onClick={onExit} aria-label="Salir de la práctica" title="Salir">
              ✕
            </button>
          </span>
        </div>
        <div className="tv-rail-segs" aria-hidden="true">
          {round.map((r, j) => (
            <span key={j} className={"tv-seg" + (answers[j] ? (answers[j].ok ? " ok" : " ko") : "") + (j === k ? " here" : "")} />
          ))}
        </div>
      </div>

      <div className="tv-tags">
        <span className="tv-tag tv-tag-country">{PROMPT[item.type]}</span>
        <span className="tv-tag">{item.it.theme}</span>
        <span className="tv-tag">{item.it.level}</span>
      </div>

      {item.type === "gap" && (
        <>
          <h3 className="tv-q idm-gap">
            {g.before}
            <span className={"idm-blank" + (ans ? (ans.ok ? " ok" : " ko") : "")}>{ans ? g.answer : "_____"}</span>
            {g.after}
          </h3>
          <p className="idm-hint">{item.it.exEs}</p>
        </>
      )}
      {item.type === "meaning" && <h3 className="tv-q">«{item.it.en}»</h3>}
      {item.type === "reverse" && <h3 className="tv-q">«{item.it.es}»</h3>}

      <div className="tv-opts">
        {order.map((oi, pos) => {
          const picked = ans && ans.chosen === oi;
          const cls = ans ? (oi === 0 ? " right" : picked ? " wrong" : " dim") : "";
          return (
            <button
              key={oi}
              className={"tv-opt" + cls}
              disabled={!!ans}
              onClick={() => onAnswer(item, oi)}
            >
              <span className="tv-opt-l">{LETTERS[pos]}</span>
              <span className="tv-opt-t">{item.options[oi]}</span>
              {ans && oi === 0 && <span className="tv-opt-mark" aria-hidden="true">✓</span>}
              {picked && oi !== 0 && <span className="tv-opt-mark" aria-hidden="true">✗</span>}
            </button>
          );
        })}
      </div>

      {ans && (
        <div className={"tv-fact" + (ans.ok ? " ok" : " ko")}>
          <span className="tv-fact-tag">{ans.ok ? "¡Correcto!" : "Casi — va a «Repasar»"}</span>
          <p className="idm-fact-en">
            <b>{item.it.en}</b> <SpeakButton text={item.it.en} title="Escuchar la expresión" />
          </p>
          <p className="tv-fact-text">
            {item.it.es}
            {item.it.eq && <> · En español: <i>{item.it.eq}</i></>}
          </p>
          <p className="tv-fact-en">
            <span>{item.it.ex}</span>
            <SpeakButton text={item.it.ex} title="Escuchar el ejemplo" />
          </p>
          <button className="tv-next" ref={nextRef} onClick={next}>
            {k >= round.length - 1 ? "Ver resultado" : "Siguiente"} <span aria-hidden="true">→</span>
            <kbd className="srs-kbd">intro</kbd>
          </button>
        </div>
      )}
      {!ans && <p className="tv-hint">Elige una respuesta <span className="tv-hint-keys">(o pulsa 1–{order.length})</span></p>}
    </section>
  );
}
