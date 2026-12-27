import { useEffect, useMemo, useRef, useState } from "react";
import { TRIVIA, COUNTRIES, CATS, triviaKey } from "../data/trivia";
import { displayOrder } from "../order";
import { useProgress } from "../progress";
import SpeakButton from "../components/SpeakButton";
import { Ring } from "../components/StripKit";
import { announce } from "../a11y";
import Icon from "../components/Icon";

// Trivia de Reino Unido y Estados Unidos: idioma, cultura y país.
// Dos modos: rondas de 10 preguntas (con racha y «¿Sabías que…?») y un
// fichero con todas las curiosidades para leer cuando quieras.

const ROUND = 10;
const LETTERS = "ABCD";

function shuffle(a) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

export default function TriviaPanel() {
  const { getVal, setVal } = useProgress();
  const [country, setCountry] = useState("ALL");
  const [cat, setCat] = useState("all");
  const [mode, setMode] = useState("home"); // home | round | done | browse
  const [round, setRound] = useState([]); // ids
  const [answers, setAnswers] = useState([]); // { id, chosen, ok }

  const pool = useMemo(
    () => TRIVIA.filter((t) => (country === "ALL" || t.c === country) && (cat === "all" || t.cat === cat)),
    [country, cat]
  );

  const statOf = (list) => {
    let seen = 0;
    let ok = 0;
    for (const t of list) {
      const v = getVal(triviaKey(t.id));
      if (v) seen++;
      if (v === "ok") ok++;
    }
    return { seen, ok, total: list.length };
  };

  function start() {
    // Primero las que no has visto, luego las falladas y al final las acertadas.
    const by = (v) => shuffle(pool.filter((t) => (getVal(triviaKey(t.id)) || "") === v));
    const ids = [...by(""), ...by("ko"), ...by("ok")].slice(0, ROUND).map((t) => t.id);
    setRound(ids);
    setAnswers([]);
    setMode("round");
    window.scrollTo({ top: 0 });
  }

  function answer(id, chosen) {
    const ok = chosen === 0;
    setAnswers((a) => [...a, { id, chosen, ok }]);
    announce(ok ? "Correcto." : "Incorrecto. La respuesta correcta está marcada.");
    const key = triviaKey(id);
    if (getVal(key) !== "ok") setVal(key, ok ? "ok" : "ko");
  }

  const stamps = (
    <div className="tv-stamps">
      {Object.keys(COUNTRIES).map((c) => {
        const s = statOf(TRIVIA.filter((t) => t.c === c));
        const co = COUNTRIES[c];
        const on = country === c;
        return (
          <button
            key={c}
            className={"tv-stamp" + (on ? " on" : "")}
            style={{ "--tv-tint": co.tint, "--tv-tone": co.tone }}
            onClick={() => setCountry(on ? "ALL" : c)}
            aria-pressed={on}
            disabled={mode === "round"}
          >
            <span className="tv-stamp-flag" aria-hidden="true">{co.flag}</span>
            <span className="tv-stamp-body">
              <span className="tv-stamp-name">{co.name}</span>
              <span className="tv-stamp-meta">
                <b key={s.seen}>{s.seen}</b>/{s.total} vistas · {s.seen ? Math.round((s.ok / s.seen) * 100) : 0} % aciertos
              </span>
            </span>
            <Ring value={s.seen} total={s.total} done={s.seen === s.total} label={`${co.name}: ${s.seen} de ${s.total}`} />
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="tv">
      <header className="panel-hero">
        <span className="panel-kicker">Trivia · Idioma, cultura y país</span>
        <h2>Curiosidades del mundo angloparlante</h2>
        <p className="tv-sub">
          Preguntas cortas sobre cómo se habla, se vive y se celebra en el Reino Unido, Estados Unidos, Irlanda, Australia y Canadá.
          Cada respuesta trae su «¿Sabías que…?» y una frase en inglés para escuchar.
        </p>
      </header>

      {stamps}

      {mode === "round" || mode === "done" ? (
        <Round
          ids={round}
          answers={answers}
          onAnswer={answer}
          done={mode === "done"}
          onFinish={() => setMode("done")}
          onAgain={start}
          onExit={() => setMode("home")}
        />
      ) : (
        <>
          <div className="tv-filters" role="group" aria-label="Categoría">
            {[["all", "Todo", "✦"], ...Object.entries(CATS).map(([k, v]) => [k, v.label, v.icon])].map(([k, label, icon]) => {
              const n = TRIVIA.filter((t) => (country === "ALL" || t.c === country) && (k === "all" || t.cat === k)).length;
              return (
                <button key={k} className={"tv-chip" + (cat === k ? " on" : "")} aria-pressed={cat === k} onClick={() => setCat(k)}>
                  <span aria-hidden="true">{icon}</span> {label} <span className="tv-chip-n">{n}</span>
                </button>
              );
            })}
          </div>

          <div className="tv-actions">
            <button className="tv-play" onClick={start} disabled={!pool.length}>
              <span className="tv-play-big">Jugar una ronda</span>
              <span className="tv-play-small">
                {Math.min(ROUND, pool.length)} preguntas · {country === "ALL" ? "todos los países" : COUNTRIES[country].name}
                {cat !== "all" && ` · ${CATS[cat].label}`}
              </span>
            </button>
            <button className={"tv-browse-btn" + (mode === "browse" ? " on" : "")} onClick={() => setMode(mode === "browse" ? "home" : "browse")}>
              {mode === "browse" ? "Ocultar fichero" : `Ver fichero de curiosidades (${pool.length})`}
            </button>
          </div>

          {mode === "browse" && <Browse items={pool} getVal={getVal} />}
        </>
      )}
    </div>
  );
}

// ─────────────── Ronda ───────────────
function Round({ ids, answers, onAnswer, done, onFinish, onAgain, onExit }) {
  const correct = answers.filter((a) => a.ok).length;
  let combo = 0;
  for (let k = answers.length - 1; k >= 0 && answers[k].ok; k--) combo++;
  const nextRef = useRef(null);

  // «Siguiente»: la respuesta queda en `answers`; avanzar es mostrar la
  // siguiente pregunta, así que guardamos qué índice estamos viendo.
  const [view, setView] = useState(0);
  useEffect(() => setView(0), [ids]);
  const showing = Math.min(view, ids.length - 1);
  const shownItem = TRIVIA.find((t) => t.id === ids[showing]);
  const shownAnswer = answers[showing];
  const shownOrder = useMemo(() => (shownItem ? displayOrder(shownItem.id, shownItem.o.length) : []), [shownItem]);

  function next() {
    if (showing >= ids.length - 1) onFinish();
    else setView(showing + 1);
  }

  // Teclado: 1–4 responden; Intro pasa a la siguiente.
  const keyRef = useRef();
  keyRef.current = (e) => {
    const t = e.target;
    if (done || e.metaKey || e.ctrlKey || e.altKey) return;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (!shownAnswer && /^[1-4]$/.test(e.key)) {
      const pos = Number(e.key) - 1;
      if (pos < shownOrder.length) {
        e.preventDefault();
        onAnswer(shownItem.id, shownOrder[pos]);
      }
    } else if (shownAnswer && e.key === "Enter" && !(t && t.tagName === "BUTTON")) {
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
    if (shownAnswer) nextRef.current?.focus({ preventScroll: true });
  }, [shownAnswer]);

  if (!ids.length) return null;

  if (done) {
    const pct = Math.round((correct / ids.length) * 100);
    const verdict = pct === 100 ? "¡Pleno! Pasaporte sellado." : pct >= 70 ? "¡Muy bien! Te mueves como un local." : pct >= 40 ? "Nada mal: ya sabes unas cuantas." : "Ahora ya sabes mucho más que antes.";
    return (
      <section className="tv-result">
        <div className="tv-result-score">
          <span className="tv-result-n">
            {correct}<small>/{ids.length}</small>
          </span>
          <span className="tv-result-verdict">{verdict}</span>
        </div>
        <ol className="tv-result-list">
          {ids.map((id, k) => {
            const t = TRIVIA.find((x) => x.id === id);
            const a = answers[k];
            return (
              <li key={id} className={a?.ok ? "ok" : "ko"}>
                <span className="tv-result-mark" aria-hidden="true">{a?.ok ? "✓" : "✗"}</span>
                <span className="tv-result-q">
                  {COUNTRIES[t.c].flag} {t.q} <b>{t.o[0]}</b>
                </span>
              </li>
            );
          })}
        </ol>
        <div className="tv-result-actions">
          <button className="tv-play tv-play-sm" onClick={onAgain}>Otra ronda</button>
          <button className="tv-browse-btn" onClick={onExit}>Volver</button>
        </div>
      </section>
    );
  }

  const co = COUNTRIES[shownItem.c];

  return (
    <section className="tv-card" style={{ "--tv-tint": co.tint, "--tv-tone": co.tone }} key={shownItem.id}>
      <div className="tv-rail">
        <div className="tv-rail-top">
          <span className="tv-rail-n">
            Pregunta <b>{showing + 1}</b> de {ids.length}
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
            <button className="tv-exit" onClick={onExit} aria-label="Salir de la ronda" title="Salir">
              ✕
            </button>
          </span>
        </div>
        <div className="tv-rail-segs" aria-hidden="true">
          {ids.map((id, k) => {
            const a = answers[k];
            return <span key={id} className={"tv-seg" + (a ? (a.ok ? " ok" : " ko") : "") + (k === showing ? " here" : "")} />;
          })}
        </div>
      </div>

      <div className="tv-tags">
        <span className="tv-tag tv-tag-country">
          {co.flag} {co.short}
        </span>
        <span className="tv-tag">
          {CATS[shownItem.cat].icon} {CATS[shownItem.cat].label}
        </span>
      </div>

      <h3 className="tv-q">{shownItem.q}</h3>

      <div className="tv-opts">
        {shownOrder.map((oi, pos) => {
          const picked = shownAnswer?.chosen === oi;
          const isRight = oi === 0;
          const cls = shownAnswer ? (isRight ? " right" : picked ? " wrong" : " dim") : "";
          return (
            <button
              key={oi}
              className={"tv-opt" + cls}
              disabled={!!shownAnswer}
              onClick={() => onAnswer(shownItem.id, oi)}
            >
              <span className="tv-opt-l">{LETTERS[pos]}</span>
              <span className="tv-opt-t">{shownItem.o[oi]}</span>
              {shownAnswer && isRight && <span className="tv-opt-mark" aria-hidden="true">✓</span>}
              {shownAnswer && picked && !isRight && <span className="tv-opt-mark" aria-hidden="true">✗</span>}
            </button>
          );
        })}
      </div>

      {shownAnswer && (
        <div className={"tv-fact" + (shownAnswer.ok ? " ok" : " ko")}>
          <span className="tv-fact-tag">{shownAnswer.ok ? "¡Correcto! · ¿Sabías que…?" : "Casi · ¿Sabías que…?"}</span>
          <p className="tv-fact-text">{shownItem.fact}</p>
          {shownItem.en && (
            <p className="tv-fact-en">
              <span>{shownItem.en}</span>
              <SpeakButton text={shownItem.en} title="Escuchar la frase" />
            </p>
          )}
          <button className="tv-next" ref={nextRef} onClick={next}>
            {showing >= ids.length - 1 ? "Ver resultado" : "Siguiente"} <span aria-hidden="true">→</span>
            <kbd className="srs-kbd">intro</kbd>
          </button>
        </div>
      )}
      {!shownAnswer && <p className="tv-hint">Elige una respuesta <span className="tv-hint-keys">(o pulsa 1–{shownOrder.length})</span></p>}
    </section>
  );
}

// ─────────────── Fichero ───────────────
function Browse({ items, getVal }) {
  const [open, setOpen] = useState({});
  return (
    <div className="tv-grid">
      {items.map((t) => {
        const v = getVal(triviaKey(t.id));
        const co = COUNTRIES[t.c];
        const isOpen = !!open[t.id];
        return (
          <article key={t.id} className={"tv-file" + (isOpen ? " open" : "")} style={{ "--tv-tint": co.tint, "--tv-tone": co.tone }}>
            <div className="tv-file-head">
              <span className="tv-tag tv-tag-country">
                {co.flag} {co.short}
              </span>
              <span className="tv-tag">{CATS[t.cat].icon} {CATS[t.cat].label}</span>
              {v && <span className={"tv-file-st " + v}>{v === "ok" ? "✓ acertada" : "✗ fallada"}</span>}
            </div>
            <p className="tv-file-q">{t.q}</p>
            {isOpen ? (
              <>
                <p className="tv-file-a">{t.o[0]}</p>
                <p className="tv-file-fact">{t.fact}</p>
                {t.en && (
                  <p className="tv-fact-en">
                    <span>{t.en}</span>
                    <SpeakButton text={t.en} title="Escuchar la frase" />
                  </p>
                )}
              </>
            ) : (
              <button className="tv-file-reveal" onClick={() => setOpen((o) => ({ ...o, [t.id]: true }))}>
                {v ? "Ver la curiosidad" : "Ver la respuesta"}
              </button>
            )}
          </article>
        );
      })}
    </div>
  );
}
