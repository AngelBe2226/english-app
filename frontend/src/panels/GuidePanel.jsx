import { useEffect, useRef, useState } from "react";
import Lesson from "../components/Lesson";
import Quiz from "../components/Quiz";
import { useProgress } from "../progress";

// Panel de guía: temas con apuntes (componente Lesson) + ejercicios (Quiz).
// Lo usan Escritura, Tiempos verbales y Pragmática y cultura.
// guide = { intro, tone, topics: [{ id, title, level?, lesson: [...], quiz?: [...] }] }
export default function GuidePanel({ guide, storeKey }) {
  const { getVal } = useProgress();
  const topics = guide.topics;
  const [active, setActive] = useState(() => {
    try {
      const v = localStorage.getItem("guide:last:" + storeKey);
      return topics.some((t) => t.id === v) ? v : topics[0].id;
    } catch {
      return topics[0].id;
    }
  });
  const topRef = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    try {
      localStorage.setItem("guide:last:" + storeKey, active);
    } catch {
      /* nada */
    }
    if (first.current) first.current = false;
    else topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [active, storeKey]);

  const i = Math.max(0, topics.findIndex((t) => t.id === active));
  const cur = topics[i];
  const prev = topics[i - 1];
  const next = topics[i + 1];
  const done = (t) => (t.quiz || []).length > 0 && t.quiz.every((q) => getVal(q.id) !== null);

  return (
    <div className="guide" style={{ "--blk-tint": `var(--tint-${guide.tone || "sky"})`, "--blk-tone": `var(--tone-${guide.tone || "sky"})` }}>
      {guide.intro && <p className="lit-intro" dangerouslySetInnerHTML={{ __html: guide.intro }} />}

      <div className="sec-pager" ref={topRef}>
        <nav className="sec-index" aria-label="Temas">
          <span className="sec-index-label">
            Tema {i + 1} de {topics.length}
          </span>
          <div className="sec-chips">
            {topics.map((t, k) => (
              <button
                key={t.id}
                className={"sec-chip" + (done(t) ? " is-done" : "") + (t.id === cur.id ? " active" : "")}
                onClick={() => setActive(t.id)}
                aria-current={t.id === cur.id ? "page" : undefined}
              >
                <span className="sec-chip-idx">{k + 1}</span>
                <span className="sec-chip-title">{t.title}</span>
                {done(t) && <span className="sec-chip-ok">✓</span>}
              </button>
            ))}
          </div>
        </nav>

        <section className="section-card guide-card" key={cur.id}>
          <header className="section-head">
            <h3>
              <span className="sec-idx">{i + 1}</span>
              {cur.title}
            </h3>
            {cur.level && <span className="level-badge">{cur.level}</span>}
          </header>
          <Lesson lesson={cur.lesson} tag={guide.tag || "apuntes"} />
          {cur.quiz?.length > 0 && (
            <div className="quizzes">
              {cur.quiz.map((q) => (
                <Quiz key={q.id} q={q} />
              ))}
            </div>
          )}
        </section>

        <nav className="sec-nav" aria-label="Pasar de tema">
          {prev ? (
            <button className="sec-nav-btn prev" onClick={() => setActive(prev.id)}>
              <span className="sec-nav-dir">← Anterior</span>
              <span className="sec-nav-title">{prev.title}</span>
            </button>
          ) : (
            <span />
          )}
          {next ? (
            <button className="sec-nav-btn next" onClick={() => setActive(next.id)}>
              <span className="sec-nav-dir">Siguiente →</span>
              <span className="sec-nav-title">{next.title}</span>
            </button>
          ) : (
            <span className="sec-nav-end">Fin</span>
          )}
        </nav>
      </div>
    </div>
  );
}
