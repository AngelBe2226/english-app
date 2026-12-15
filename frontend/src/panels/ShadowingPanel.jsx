import { useEffect, useRef, useState } from "react";
import { SHADOWING } from "../data/shadowing";
import { playTexts, stopAll, unlockAudio } from "../audio/player";
import { useProgress } from "../progress";
import { SpeakerIcon } from "../components/SpeakButton";
import SpeechCheck from "../components/SpeechCheck";

// Shadowing: escuchar una frase → pausa del mismo largo → repetirla en voz
// alta. Modo guiado (todo el pasaje con pausas) o frase a frase. Opcional:
// grabarse y comparar con el modelo.

const LEVELS = ["A1", "A2", "B1", "B2", "C1"];
const RATES = [
  [0.75, "Lento"],
  [0.9, "Medio"],
  [1, "Natural"],
];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export default function ShadowingPanel() {
  const { getVal, setVal } = useProgress();
  const [level, setLevel] = useState("A1");
  const [openId, setOpenId] = useState(null);
  const list = SHADOWING.filter((p) => p.level === level);
  const open = SHADOWING.find((p) => p.id === openId);

  if (open) return <Drill passage={open} onBack={() => setOpenId(null)} done={getVal("shadow:" + open.id)} onDone={() => setVal("shadow:" + open.id, "1")} />;

  return (
    <div className="shadow-panel">
      <div className="shadow-intro">
        <p>
          <b>Shadowing</b> = hablar <i>a la sombra</i> de un nativo. Escuchas una frase, la app deja una pausa del mismo
          largo y la repites en voz alta copiando el <b>ritmo</b>, el <b>acento</b> y la <b>entonación</b>, no solo las palabras.
        </p>
        <ol className="shadow-steps">
          <li><b>Escucha</b> el pasaje entero una vez, leyendo.</li>
          <li><b>Frase a frase</b>: repite cada una hasta que salga sin pensar.</li>
          <li><b>Guiado</b>: todo seguido con pausas, a velocidad lenta y luego natural.</li>
          <li><b>Grábate</b> y compara con el modelo.</li>
        </ol>
      </div>

      <div className="shadow-levels" role="tablist" aria-label="Nivel">
        {LEVELS.map((l) => (
          <button key={l} role="tab" aria-selected={l === level} className={"shadow-level" + (l === level ? " active" : "")} onClick={() => setLevel(l)}>
            {l}
          </button>
        ))}
      </div>

      <div className="shadow-list">
        {list.map((p) => (
          <button key={p.id} className="shadow-card" onClick={() => setOpenId(p.id)}>
            <span className="shadow-card-level">{p.level}</span>
            <span className="shadow-card-title">{p.title}</span>
            <span className="shadow-card-es">{p.es} · {p.lines.length} frases</span>
            {getVal("shadow:" + p.id) && <span className="shadow-card-done">✓ practicado</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

function Drill({ passage, onBack, done, onDone }) {
  const [rate, setRate] = useState(0.9);
  const [active, setActive] = useState(-1); // frase sonando
  const [phase, setPhase] = useState(null); // "listen" | "repeat" | null
  const [running, setRunning] = useState(false);
  const run = useRef(0);

  useEffect(() => () => {
    run.current++;
    stopAll();
  }, []);

  const stop = () => {
    run.current++;
    stopAll();
    setRunning(false);
    setActive(-1);
    setPhase(null);
  };

  // Una frase: suena y luego queda una pausa del mismo largo (+ margen).
  const playLine = async (i, my) => {
    setActive(i);
    setPhase("listen");
    const t0 = performance.now();
    await playTexts(passage.lines[i], { rate });
    if (my !== run.current) return false;
    const len = performance.now() - t0;
    setPhase("repeat");
    await wait(Math.max(1200, len * 1.15 + 400));
    return my === run.current;
  };

  const guided = async (from = 0) => {
    unlockAudio();
    const my = ++run.current;
    setRunning(true);
    for (let i = from; i < passage.lines.length; i++) {
      if (!(await playLine(i, my))) return;
    }
    if (my !== run.current) return;
    setRunning(false);
    setActive(-1);
    setPhase(null);
    onDone();
  };

  const one = async (i) => {
    unlockAudio();
    const my = ++run.current;
    setRunning(true);
    await playLine(i, my);
    if (my !== run.current) return;
    setRunning(false);
    setPhase(null);
  };

  const listenAll = async () => {
    unlockAudio();
    const my = ++run.current;
    setRunning(true);
    setPhase("listen");
    setActive(-1);
    await playTexts(passage.lines, { rate });
    if (my !== run.current) return;
    setRunning(false);
    setPhase(null);
  };

  return (
    <div className="shadow-drill">
      <button className="shadow-back" onClick={() => { stop(); onBack(); }}>← Todos los pasajes</button>

      <header className="shadow-head">
        <span className="shadow-card-level">{passage.level}</span>
        <h3>{passage.title}</h3>
        <span className="shadow-card-es">{passage.es}{done && " · ✓ practicado"}</span>
      </header>

      <div className="note shadow-focus">
        <span className="note-tag">fíjate en</span>
        <div className="note-body">{passage.focus}</div>
      </div>

      <div className="shadow-controls">
        <div className="shadow-rate" role="radiogroup" aria-label="Velocidad">
          {RATES.map(([r, label]) => (
            <button key={r} role="radio" aria-checked={rate === r} className={rate === r ? "active" : ""} onClick={() => setRate(r)} disabled={running}>
              {label}
            </button>
          ))}
        </div>
        <div className="shadow-actions">
          {running ? (
            <button className="primary-btn" onClick={stop}>■ Parar</button>
          ) : (
            <>
              <button className="ghost-btn" onClick={listenAll}>Escuchar todo</button>
              <button className="primary-btn" onClick={() => guided(0)}>▶ Shadowing guiado</button>
            </>
          )}
        </div>
      </div>

      <ol className="shadow-lines">
        {passage.lines.map((line, i) => (
          <li key={i} className={"shadow-line" + (i === active ? " is-" + phase : "")}>
            <button className="speak-btn" onClick={() => one(i)} title="Escuchar y repetir esta frase" aria-label="Escuchar y repetir esta frase">
              <SpeakerIcon />
            </button>
            <span className="shadow-text">{line}</span>
            {i === active && phase ? (
              <span className="shadow-cue">{phase === "listen" ? "escucha" : "¡repite!"}</span>
            ) : (
              <SpeechCheck text={line} compact />
            )}
          </li>
        ))}
      </ol>

      <Recorder key={passage.id} />
    </div>
  );
}

// Grabarse: micrófono → audio local (no se sube a ninguna parte).
function Recorder() {
  const [state, setState] = useState("idle"); // idle | rec | done | error
  const [url, setUrl] = useState(null);
  const rec = useRef(null);
  const supported = typeof window !== "undefined" && !!navigator.mediaDevices?.getUserMedia && typeof window.MediaRecorder === "function";

  useEffect(() => () => {
    if (url) URL.revokeObjectURL(url);
    rec.current?.stream?.getTracks().forEach((t) => t.stop());
  }, [url]);

  if (!supported) return null;

  const start = async () => {
    try {
      stopAll();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      const chunks = [];
      mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(chunks, { type: mr.mimeType || "audio/webm" });
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old);
          return URL.createObjectURL(blob);
        });
        setState("done");
      };
      rec.current = mr;
      mr.start();
      setState("rec");
    } catch {
      setState("error");
    }
  };
  const finish = () => rec.current?.state === "recording" && rec.current.stop();

  return (
    <div className="shadow-rec">
      <span className="note-tag">grábate</span>
      <p className="shadow-rec-help">Lee el pasaje en voz alta y escúchate después. La grabación se queda en este dispositivo.</p>
      <div className="shadow-rec-row">
        {state === "rec" ? (
          <button className="primary-btn rec-on" onClick={finish}>■ Terminar</button>
        ) : (
          <button className="ghost-btn" onClick={start}>● {state === "done" ? "Grabar otra vez" : "Grabar"}</button>
        )}
        {state === "done" && url && <audio controls src={url} className="shadow-audio" />}
        {state === "error" && <span className="shadow-rec-err">No se pudo usar el micrófono (revisa el permiso).</span>}
      </div>
    </div>
  );
}
