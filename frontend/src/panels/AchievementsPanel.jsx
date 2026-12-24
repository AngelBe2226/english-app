import { useMemo } from "react";
import { useProgress } from "../progress";
import { evaluate, CATEGORIES } from "../achievements";
import { fmtNum } from "../format";

// Logros de toda la app, como sellos de pasaporte agrupados por categoría.
// Los bloqueados muestran cuánto falta.
export default function AchievementsPanel() {
  const { progress } = useProgress();
  const list = useMemo(() => evaluate(progress), [progress]);
  const earned = list.filter((a) => a.earned).length;
  const pct = Math.round((earned / list.length) * 100);

  return (
    <div className="ach">
      <header className="panel-hero">
        <span className="panel-kicker">Pasaporte · Sellos</span>
        <h2>Logros</h2>
        <p className="ach-sub">
          Cada sello premia un hábito: responder, escuchar, leer, escribir y repasar. Se ganan solos
          al estudiar y se sincronizan entre tus dispositivos.
        </p>
      </header>

      <div className="ach-summary">
        <span className="ach-summary-big">
          {earned}
          <small>/{list.length}</small>
        </span>
        <span className="ach-summary-label">sellos conseguidos</span>
        <span className="ach-bar">
          <span className="ach-bar-fill" style={{ width: pct + "%" }} />
        </span>
      </div>

      {CATEGORIES.map((cat) => (
        <section key={cat} className="ach-cat">
          <h3 className="ach-cat-title">
            {cat}
            <span>
              {list.filter((a) => a.cat === cat && a.earned).length}/{list.filter((a) => a.cat === cat).length}
            </span>
          </h3>
          <div className="ach-grid">
            {list
              .filter((a) => a.cat === cat)
              .map((a) => (
                <Stamp key={a.id} a={a} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export function Stamp({ a, isNew }) {
  return (
    <div
      className={"ach-stamp" + (a.earned ? " earned" : " locked") + (isNew ? " just" : "")}
      title={`${a.label} — ${a.desc}`}
    >
      <span className="ach-icon" aria-hidden="true">
        {a.icon}
      </span>
      <span className="ach-label">{a.label}</span>
      <span className="ach-desc">{a.desc}</span>
      {a.earned ? (
        <span className="ach-ok">conseguido</span>
      ) : (
        <span className="ach-progress" aria-label={`${fmtNum(a.current)} de ${fmtNum(a.goal)}`}>
          <span className="ach-progress-bar">
            <span style={{ width: a.pct + "%" }} />
          </span>
          <span className="ach-progress-n">
            {fmtNum(a.current)}/{fmtNum(a.goal)}
          </span>
        </span>
      )}
      {isNew && <span className="ach-new">¡Nuevo!</span>}
    </div>
  );
}
