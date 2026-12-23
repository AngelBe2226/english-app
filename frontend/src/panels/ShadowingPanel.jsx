import { useEffect, useRef, useState } from "react";
import { SHADOWING } from "../data/shadowing";
import { playTexts, stopAll, unlockAudio } from "../audio/player";
import { useProgress } from "../progress";
import { SpeakerIcon } from "../components/SpeakButton";
import SpeechCheck from "../components/SpeechCheck";

// Shadowing: hablar A LA VEZ que el nativo. Modo karaoke (por defecto): al
// dar Play suena el pasaje seguido y cada palabra se ilumina justo cuando
// suena, para que la digas en el mismo momento. Además: modo guiado (frase →
// pausa → repites), frase a frase y grabarse para comparar.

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
          <b>Shadowing</b> = hablar <i>a la sombra</i> de un nativo: das al Play y dices el texto <b>a la vez</b> que la voz,
          como en un karaoke. Cada palabra se ilumina justo cuando suena, así copias el <b>ritmo</b>, el <b>acento</b> y la
          <b> entonación</b>, no solo las palabras.
        </p>
        <ol className="shadow-steps">
          <li><b>Escucha</b> el pasaje entero una vez, leyendo.</li>
          <li><b>Karaoke lento</b>: habla a la vez que la voz, siguiendo la palabra iluminada.</li>
          <li><b>Karaoke natural</b>: lo mismo a velocidad real, hasta que no te quedes atrás.</li>
          <li><b>Grábate</b> y compara con el modelo. Si una frase se te atasca, practícala sola o en modo guiado.</li>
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
  const [kara, setKara] = useState(null); // { line, frac } mientras suena el karaoke
  const [count, setCount] = useState(0); // cuenta atrás 3-2-1
  const run = useRef(0);
  const linesRef = useRef(null);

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
    setKara(null);
    setCount(0);
  };

  // Karaoke: cuenta atrás y el pasaje seguido, palabra a palabra.
  const karaoke = async () => {
    unlockAudio();
    const my = ++run.current;
    setRunning(true);
    setActive(-1);
    setPhase(null);
    for (const n of [3, 2, 1]) {
      setCount(n);
      await wait(650);
      if (my !== run.current) return;
    }
    setCount(0);
    setKara({ line: 0, frac: 0 });
    const full = await playTexts(passage.lines, {
      rate,
      onProgress: (line, frac) => setKara((k) => (k && k.line === line && Math.abs(k.frac - frac) < 0.01 ? k : { line, frac })),
    });
    if (my !== run.current) return;
    if (!full) return stop();
    setKara({ line: passage.lines.length, frac: 0 });
    setRunning(false);
    await wait(900);
    if (my !== run.current) return;
    setKara(null);
    onDone();
  };

  // La frase que suena, siempre centrada en pantalla.
  const karaLine = kara?.line;
  useEffect(() => {
    if (karaLine == null) return;
    const el = linesRef.current?.children[karaLine];
    if (!el) return;
    const r = el.getBoundingClientRect();
    const y = r.top + window.scrollY - window.innerHeight * 0.42 + r.height / 2;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
  }, [karaLine]);

  // Una frase: suena y luego queda una pausa del mismo largo (+ margen).
  const playLine = async (i, my) => {
    setActive(i);
    setPhase("listen");
    const t0 = performance.now();
    const full = await playTexts(passage.lines[i], { rate });
    if (my !== run.current) return false;
    if (!full) {
      stop();
      return false;
    }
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
              <button className="ghost-btn" onClick={() => guided(0)}>Guiado con pausas</button>
              <button className="primary-btn kara-play" onClick={karaoke}>
                <span aria-hidden="true">▶</span> Karaoke: habla a la vez
              </button>
            </>
          )}
        </div>
      </div>

      {count > 0 && (
        <div className="kara-count" aria-live="assertive">
          <span key={count}>{count}</span>
          <small>prepárate para hablar a la vez</small>
        </div>
      )}

      {kara && (
        <div className="kara-meter" aria-hidden="true">
          {passage.lines.map((_, i) => (
            <span key={i} className={"kara-meter-seg" + (i < kara.line ? " done" : i === kara.line ? " now" : "")}>
              {i === kara.line && <span style={{ transform: `scaleX(${kara.frac})` }} />}
            </span>
          ))}
        </div>
      )}

      <ol className={"shadow-lines" + (kara ? " is-karaoke" : "")} ref={linesRef}>
        {passage.lines.map((line, i) => (
          <li
            key={i}
            className={
              "shadow-line" +
              (i === active ? " is-" + phase : "") +
              (kara ? (i < kara.line ? " kara-past" : i === kara.line ? " kara-now" : " kara-next") : "")
            }
          >
            <button className="speak-btn" onClick={() => one(i)} title="Escuchar y repetir esta frase" aria-label="Escuchar y repetir esta frase" disabled={!!kara}>
              <SpeakerIcon />
            </button>
            {kara ? <KaraText line={line} state={i < kara.line ? 1 : i === kara.line ? kara.frac : 0} /> : <span className="shadow-text">{line}</span>}
            {kara ? (
              i === kara.line && <span className="shadow-cue kara-cue">¡a la vez!</span>
            ) : i === active && phase ? (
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

// Una frase del karaoke: las palabras ya dichas se rellenan de tinta, la que
// suena se ilumina y las siguientes esperan atenuadas. El avance (0–1) se
// reparte por palabras según su longitud, con un pequeño extra en las pausas
// de puntuación.
function KaraText({ line, state }) {
  const words = line.split(/(\s+)/).filter((w) => w.trim());
  const weights = words.map((w) => w.replace(/[^\w']/g, "").length + 2 + (/[,;:]$/.test(w) ? 3 : /[.!?]$/.test(w) ? 4 : 0));
  const total = weights.reduce((a, b) => a + b, 0);
  const pos = state * total;
  let acc = 0;
  return (
    <span className="shadow-text kara-text">
      {words.map((w, k) => {
        const start = acc;
        acc += weights[k];
        const st = pos >= acc ? "said" : pos > start ? "now" : "";
        const fill = st === "now" ? (pos - start) / weights[k] : 0;
        return (
          <span key={k} className={"kara-w" + (st ? " " + st : "")} style={st === "now" ? { "--fill": fill } : undefined}>
            {w}
            {k < words.length - 1 ? " " : ""}
          </span>
        );
      })}
    </span>
  );
}
