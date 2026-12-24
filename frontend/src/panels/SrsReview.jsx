import { useEffect, useMemo, useRef, useState } from "react";
import { DECK, DECK_GROUPS, deckFor } from "../data/deck";
import { srsFromProgress, srsDiff, buildSession, rate, stats } from "../srs";
import { evaluate } from "../achievements";
import { Stamp } from "./AchievementsPanel";
import { useProgress } from "../progress";
import SpeakButton from "../components/SpeakButton";
import { Ring } from "../components/StripKit";
import Icon from "../components/Icon";

// Repaso espaciado (SRS) con gamificación. Muestra el español, el alumno
// intenta producir el inglés y lo comprueba al voltear; valora la tarjeta
// (otra vez / bien / fácil) y el algoritmo programa el próximo repaso.
export default function SrsReview({ onOpenAchievements }) {
  const byId = useMemo(() => {
    const m = {};
    for (const c of DECK) m[c.id] = c;
    return m;
  }, []);

  // Tema elegido (preferencia de este dispositivo).
  const [group, setGroup] = useState(() => {
    const g = localStorage.getItem("srs:group");
    return DECK_GROUPS.includes(g) ? g : "Todo";
  });
  const deck = useMemo(() => deckFor(group), [group]);

  // El estado sale del almacén de progreso: si llega un repaso hecho en otro
  // dispositivo, las cifras se actualizan solas.
  const { progress, importAll } = useProgress();
  const srs = useMemo(() => srsFromProgress(progress), [progress]);
  const [queue, setQueue] = useState(() => buildSession(deckFor(group), srsFromProgress(progress)));
  const [flipped, setFlipped] = useState(false);
  const [done, setDone] = useState(0); // repasos en esta sesión
  const [results, setResults] = useState([]); // valoraciones de la sesión, en orden
  const [pop, setPop] = useState(null); // «+2 XP» flotante tras valorar

  const st = stats(deck, srs);
  const stAll = group === "Todo" ? st : stats(DECK, srs);
  const current = queue[0];
  const card = current ? byId[current] : null;

  // Logros: los ya desbloqueados al abrir el panel se recuerdan para poder
  // animar solo los que se desbloqueen durante esta sesión.
  const badges = evaluate(progress).filter((a) => a.cat === "Repaso diario");
  const initialEarned = useRef(null);
  if (initialEarned.current === null) {
    initialEarned.current = new Set(badges.filter((b) => b.earned).map((b) => b.id));
  }

  function doRate(grade) {
    const next = rate(srs, current, grade);
    importAll(srsDiff(srs, next)); // solo la tarjeta tocada + la meta
    setDone((d) => d + 1);
    setResults((r) => [...r, grade]);
    setPop({ id: Date.now(), xp: grade === "again" ? 1 : grade === "easy" ? 3 : 2, grade });
    setFlipped(false);
    setQueue((q) => (grade === "again" ? [...q.slice(1), q[0]] : q.slice(1)));
  }

  // Cuándo volverá cada tarjeta según la valoración (vista previa, no guarda).
  const preview = useMemo(() => {
    if (!current) return {};
    const out = {};
    for (const g of ["again", "good", "easy"]) out[g] = rate(srs, current, g).cards[current].interval;
    return out;
  }, [srs, current]);

  // Teclado: espacio/intro voltea; 1·2·3 valoran.
  const keyRef = useRef();
  keyRef.current = (e) => {
    const t = e.target;
    if (!card || e.metaKey || e.ctrlKey || e.altKey) return;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (!flipped && (e.key === " " || e.key === "Enter") && !(t && t.tagName === "BUTTON")) {
      e.preventDefault();
      setFlipped(true);
    } else if (flipped && ["1", "2", "3"].includes(e.key)) {
      e.preventDefault();
      doRate(["again", "good", "easy"][Number(e.key) - 1]);
    }
  };
  useEffect(() => {
    const on = (e) => keyRef.current(e);
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  // Estudiar aunque no haya tarjetas vencidas: coge hasta 10 no dominadas.
  function studyAhead() {
    const ids = deck.filter((c) => {
      const s = srs.cards[c.id];
      return !s || s.interval < 21;
    })
      .slice(0, 10)
      .map((c) => c.id);
    setQueue(ids);
    setResults([]);
    setDone(0);
    setFlipped(false);
  }

  function chooseGroup(g) {
    setGroup(g);
    localStorage.setItem("srs:group", g);
    setQueue(buildSession(deckFor(g), srsFromProgress(progress)));
    setResults([]);
    setFlipped(false);
  }

  function restartSession() {
    setQueue(buildSession(deck, srsFromProgress(progress)));
    setDone(0);
    setResults([]);
    setFlipped(false);
  }

  const goalPct = Math.min(100, Math.round((st.reviewsToday / st.goal) * 100));

  return (
    <div className="srs">
      <header className="srs-head panel-hero">
        <span className="panel-kicker">Repaso espaciado · Gamificado</span>
        <h2>Repaso diario</h2>
        <p className="srs-sub">
          Repaso espaciado: ves el español, intentas decir el inglés y compruebas. El sistema te
          vuelve a mostrar cada frase justo cuando estás a punto de olvidarla.
        </p>
      </header>

      <div className="srs-stats">
        <div className="srs-stat srs-streak" title="Racha de días seguidos">
          <span className="srs-stat-big"><Icon name="flame" size={20} className="icon-flame" /> {st.streak}</span>
          <span className="srs-stat-label">racha</span>
        </div>
        <div className="srs-stat" title="Nivel y puntos">
          <span className="srs-stat-big">Nv {st.level}</span>
          <span className="srs-stat-label">{st.xp} XP</span>
        </div>
        <div className="srs-stat srs-goal">
          <span className="srs-stat-big">{st.reviewsToday}/{st.goal}</span>
          <span className="srs-stat-label">meta de hoy</span>
          <span className="srs-goal-bar">
            <span className="srs-goal-fill" style={{ width: goalPct + "%" }} />
          </span>
        </div>
      </div>

      <div className="srs-groups" role="tablist" aria-label="Tema del repaso">
        {DECK_GROUPS.map((g) => (
          <button
            key={g}
            role="tab"
            aria-selected={g === group}
            className={"srs-group" + (g === group ? " active" : "")}
            onClick={() => chooseGroup(g)}
          >
            {g}
            <span className="srs-group-n">{deckFor(g).length}</span>
          </button>
        ))}
      </div>

      <div className="srs-counts">
        <span className="srs-count"><b>{st.due}</b> para repasar</span>
        <span className="srs-count"><b>{st.newAvail}</b> nuevas hoy</span>
        <span className="srs-count"><b>{st.mastered}</b> dominadas</span>
        <span className="srs-count srs-count-muted">{st.total} en total</span>
      </div>

      {card ? (
        <div className="srs-card">
          <SessionRail results={results} queue={queue} st={st} pop={pop} />
          <div className="srs-theme">{card.group !== "Frases clave" && card.group + " · "}{card.theme}</div>
          <div className="srs-front">{card.es}</div>

          {flipped ? (
            <>
              <div className="srs-divider" />
              <div className="srs-back">
                <span className="srs-en">{card.en}</span>
                <SpeakButton text={card.en} title="Escuchar" />
              </div>
              {card.hint && <div className="srs-hint">💡 {card.hint}</div>}
              <div className="srs-rate">
                {[
                  ["again", "Otra vez", 1],
                  ["good", "Bien", 2],
                  ["easy", "Fácil", 3],
                ].map(([g, label, k]) => (
                  <button key={g} className={"srs-btn srs-" + g} onClick={() => doRate(g)}>
                    <span>{label}</span>
                    <span className="srs-when">{whenLabel(preview[g])}</span>
                    <kbd className="srs-kbd">{k}</kbd>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <button className="srs-show" onClick={() => setFlipped(true)}>
              Mostrar respuesta <kbd className="srs-kbd">espacio</kbd>
            </button>
          )}
        </div>
      ) : (
        <div className="srs-done">
          {done > 0 ? (
            <>
              <div className="srs-done-emoji">✅</div>
              <h3>¡Sesión completada!</h3>
              <p>
                Has repasado <b>{done}</b> {done === 1 ? "tarjeta" : "tarjetas"}.
                {st.streak > 1 && <> Racha de <b>{st.streak}</b> días.</>}
              </p>
            </>
          ) : (
            <>
              <div className="srs-done-emoji">🎉</div>
              <h3>Nada pendiente por ahora</h3>
              <p>No hay tarjetas vencidas. Puedes adelantar repaso si te apetece seguir.</p>
            </>
          )}
          <div className="srs-done-actions">
            <button className="srs-show" onClick={studyAhead}>
              Adelantar repaso (10)
            </button>
            {done > 0 && (
              <button className="srs-reset-btn" onClick={restartSession}>
                ↺ Nueva sesión
              </button>
            )}
          </div>
        </div>
      )}

      <section className="srs-badges">
        <h3 className="srs-badges-title">
          Sellos del repaso
          <span className="srs-badges-count">
            {badges.filter((b) => b.earned).length}/{badges.length}
          </span>
          {onOpenAchievements && (
            <button className="srs-badges-all" onClick={onOpenAchievements}>
              Ver todos los logros →
            </button>
          )}
        </h3>
        <div className="ach-grid">
          {badges.map((b) => (
            <Stamp key={b.id} a={b} isNew={b.earned && !initialEarned.current.has(b.id)} />
          ))}
        </div>
      </section>
    </div>
  );
}

function whenLabel(days) {
  if (days == null) return "";
  if (days === 0) return "hoy";
  if (days < 30) return days === 1 ? "1 día" : `${days} días`;
  const m = Math.round(days / 30);
  return m === 1 ? "1 mes" : `${m} meses`;
}

// Carril de la sesión, pegado a la tarjeta: a la izquierda, un tramo por
// tarjeta (ya valoradas con su color, la actual marcada, las que faltan);
// a la derecha, la capa general: meta de hoy (anillo), racha y XP, con un
// «+XP» que sube al valorar.
function SessionRail({ results, queue, st, pop }) {
  const total = results.length + queue.length;
  const goalDone = st.reviewsToday >= st.goal;
  return (
    <div className="srs-rail">
      <div className="srs-rail-top">
        <span className="srs-rail-n">
          Tarjeta <b>{Math.min(results.length + 1, total)}</b> de {total}
        </span>
        <span className="srs-rail-meta">
          <span className={"srs-rail-goal" + (goalDone ? " met" : "")} title={`Meta de hoy: ${st.reviewsToday} de ${st.goal}`}>
            <Ring value={st.reviewsToday} total={st.goal} done={goalDone} label={`Meta de hoy: ${st.reviewsToday} de ${st.goal}`} />
          </span>
          <span className="srs-rail-streak" title="Racha de días">
            <Icon name="flame" className="icon-flame" /> <b key={st.streak}>{st.streak}</b>
          </span>
          <span className="srs-rail-xp">
            <b>{st.xp}</b> XP
            {pop && (
              <span key={pop.id} className={"srs-pop srs-pop-" + pop.grade} aria-hidden="true">
                +{pop.xp}
              </span>
            )}
          </span>
        </span>
      </div>
      <div className="srs-rail-segs" aria-hidden="true">
        {results.map((g, i) => (
          <span key={i} className={"srs-seg is-" + g} />
        ))}
        {queue.map((id, i) => (
          <span key={"q" + i + id} className={"srs-seg" + (i === 0 ? " here" : "")} />
        ))}
      </div>
    </div>
  );
}
