import { useEffect, useState } from "react";
import { subscribePlayer, togglePause, seekBack, seekForward, stopAll } from "../audio/player";
import { escHandledByOtherLayer } from "../a11y";

// Mini reproductor: aparece abajo en cuanto suena cualquier audio de la app
// (botones de escucha, diálogos, shadowing…) y deja pausar, retroceder,
// avanzar o cerrar. Atajo: Esc lo cierra.
export default function MiniPlayer() {
  const [st, setSt] = useState(null);
  const [shown, setShown] = useState(null); // último estado activo, para animar la salida

  useEffect(() => subscribePlayer(setSt), []);
  useEffect(() => {
    if (st?.active) setShown(st);
  }, [st]);
  useEffect(() => {
    if (!st?.active) return;
    const on = (e) => {
      // Capa de fondo: solo actúa si ninguna otra (menú, definición, búsqueda)
      // ha gestionado este Esc. Se mira al final del despacho del evento.
      if (e.key === "Escape") setTimeout(() => !escHandledByOtherLayer(e) && stopAll(), 0);
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [st?.active]);

  const s = st?.active ? st : shown;
  if (!s) return null;
  const open = !!st?.active;
  const total = s.n > 1 ? ((s.i + s.frac) / s.n) * 100 : s.frac * 100;

  return (
    <div className={"mini-player" + (open ? " open" : "") + (s.paused ? " paused" : "")} role="region" aria-label="Reproductor de audio" aria-hidden={!open}>
      <span className="mp-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
      <div className="mp-info">
        <span className="mp-kicker">
          {s.paused ? "En pausa" : "Sonando"}
          {s.n > 1 && (
            <>
              {" · "}
              <b>{s.i + 1}</b>/{s.n}
            </>
          )}
          <span className="mp-voice">{s.kind === "clip" ? "voz real" : "voz del sistema"}</span>
        </span>
        <span className="mp-text" title={s.text}>{s.text}</span>
        <span className="mp-track" aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.min(1, total / 100)})` }} />
        </span>
      </div>
      <div className="mp-ctrls">
        <button className="mp-btn" onClick={seekBack} tabIndex={open ? 0 : -1} title={s.kind === "clip" ? "Atrás 5 s" : "Repetir la frase"} aria-label={s.kind === "clip" ? "Atrás 5 segundos" : "Repetir la frase"}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M11 7 5 12l6 5V7zM19 7l-6 5 6 5V7z" fill="currentColor" /></svg>
        </button>
        <button className="mp-btn mp-main" onClick={togglePause} tabIndex={open ? 0 : -1} title={s.paused ? "Seguir" : "Pausa"} aria-label={s.paused ? "Seguir" : "Pausa"}>
          {s.paused ? (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z" fill="currentColor" /></svg>
          )}
        </button>
        <button className="mp-btn" onClick={seekForward} tabIndex={open ? 0 : -1} title={s.n > 1 ? "Adelante / siguiente" : "Adelante 5 s"} aria-label="Adelante">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="m13 7 6 5-6 5V7zM5 7l6 5-6 5V7z" fill="currentColor" /></svg>
        </button>
        <button className="mp-btn mp-close" onClick={stopAll} tabIndex={open ? 0 : -1} title="Quitar (Esc)" aria-label="Quitar el audio">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
        </button>
      </div>
    </div>
  );
}
