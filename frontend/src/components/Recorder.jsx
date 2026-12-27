import { useEffect, useRef, useState } from "react";
import { stopAll } from "../audio/player";

// Grabadora local (MediaRecorder): graba, para y reproduce. Nada sale del
// dispositivo. Sin soporte de micrófono no se muestra.
export default function Recorder({ help = "Lee el pasaje en voz alta y escúchate después. La grabación se queda en este dispositivo." }) {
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
      <p className="shadow-rec-help">{help}</p>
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
