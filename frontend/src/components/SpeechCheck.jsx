import { useEffect, useRef, useState } from "react";
import { stopAll } from "../audio/player";
import { announce } from "../a11y";

// «Dilo tú»: reconocimiento de voz del navegador (Web Speech API, en-US).
// Compara lo que entiende con la frase modelo palabra a palabra y da una
// nota. Necesita conexión (el reconocimiento lo hace el sistema/navegador);
// sin soporte, no se muestra.

const SR = typeof window !== "undefined" ? window.SpeechRecognition || window.webkitSpeechRecognition : null;

export const speechCheckSupported = () => !!SR;

const NUM = { "0": "zero", "1": "one", "2": "two", "3": "three", "4": "four", "5": "five", "6": "six", "7": "seven", "8": "eight", "9": "nine", "10": "ten" };
const words = (t) =>
  String(t)
    .replace(/<[^>]*>/g, " ")
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/[^a-z0-9' ]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => NUM[w] || w);

// Alineación por subsecuencia común más larga: marca qué palabras del modelo
// se han dicho (en orden).
function compare(target, heard) {
  const a = words(target);
  const b = words(heard);
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ok = new Array(a.length).fill(false);
  let i = 0,
    j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) (ok[i] = true), i++, j++;
    else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
    else j++;
  }
  const score = a.length ? Math.round((ok.filter(Boolean).length / a.length) * 100) : 0;
  return { tokens: a, ok, score };
}

export default function SpeechCheck({ text, compact = false }) {
  const [state, setState] = useState("idle"); // idle | listening | done | error
  const [result, setResult] = useState(null);
  const [heard, setHeard] = useState("");
  const rec = useRef(null);

  useEffect(() => () => rec.current?.abort?.(), []);
  if (!SR) return null;

  const start = () => {
    stopAll();
    rec.current?.abort?.();
    const r = new SR();
    r.lang = "en-US";
    r.interimResults = false;
    r.maxAlternatives = 3;
    r.onresult = (e) => {
      // De las alternativas, se queda con la que mejor encaja con el modelo.
      const alts = [...e.results[0]].map((x) => x.transcript);
      let best = null;
      let bestHeard = "";
      for (const h of alts) {
        const c = compare(text, h);
        if (!best || c.score > best.score) (best = c), (bestHeard = h);
      }
      setResult(best);
      setHeard(bestHeard);
      if (best) announce(`Pronunciación: ${best.score} %.`);
      setState("done");
    };
    r.onerror = (e) => setState(e.error === "no-speech" ? "idle" : "error");
    r.onend = () => setState((s) => (s === "listening" ? "idle" : s));
    rec.current = r;
    setResult(null);
    setState("listening");
    try {
      r.start();
    } catch {
      setState("error");
    }
  };

  const grade = !result ? "" : result.score >= 90 ? "great" : result.score >= 65 ? "good" : "low";

  return (
    <div className={"say" + (compact ? " say--compact" : "")}>
      <button
        className={"say-btn" + (state === "listening" ? " is-on" : "")}
        onClick={state === "listening" ? () => rec.current?.stop() : start}
        title="Dilo tú: la app comprueba tu pronunciación"
        aria-label="Dilo tú: comprobar mi pronunciación"
      >
        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
          <path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z M5 11a7 7 0 0 0 14 0 M12 18v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        {!compact && <span>{state === "listening" ? "Te escucho…" : "Dilo tú"}</span>}
      </button>
      {state === "error" && <span className="say-err">Sin micrófono o sin conexión.</span>}
      {result && (
        <div className={"say-result is-" + grade}>
          <span className="say-score">{result.score}%</span>
          <span className="say-words">
            {result.tokens.map((w, k) => (
              <span key={k} className={result.ok[k] ? "say-ok" : "say-miss"}>
                {w}
              </span>
            ))}
          </span>
          {heard && <span className="say-heard">Entendí: «{heard}»</span>}
        </div>
      )}
    </div>
  );
}
