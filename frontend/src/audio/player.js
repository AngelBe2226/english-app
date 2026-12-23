import { AUDIO_BASE } from "./config";
import { audioPath, normText } from "./key";
import { speak, stopSpeaking, speechSupported } from "../speech";

// Reproductor: voz real (MP3 generado con Kokoro y guardado en R2) y, si no
// hay audio para ese texto o no hay conexión, la voz del sistema.
// Los MP3 se piden con fetch: el service worker los guarda (CacheFirst), así
// lo ya escuchado suena también sin conexión.
// Un único <audio> compartido: iOS solo deja reproducir sin gesto en un
// elemento que se «desbloqueó» dentro de un toque, así que se desbloquea en
// cada clic (unlock) antes de cualquier espera.

// WAV mínimo en silencio (0,05 s) para desbloquear el audio en iOS.
function silentWav() {
  const n = 1200;
  const buf = new DataView(new ArrayBuffer(44 + n * 2));
  const w = (o, str) => [...str].forEach((c, i) => buf.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF");
  buf.setUint32(4, 36 + n * 2, true);
  w(8, "WAVEfmt ");
  buf.setUint32(16, 16, true);
  buf.setUint16(20, 1, true);
  buf.setUint16(22, 1, true);
  buf.setUint32(24, 24000, true);
  buf.setUint32(28, 48000, true);
  buf.setUint16(32, 2, true);
  buf.setUint16(34, 16, true);
  w(36, "data");
  buf.setUint32(40, n * 2, true);
  let bin = "";
  new Uint8Array(buf.buffer).forEach((b) => (bin += String.fromCharCode(b)));
  return "data:audio/wav;base64," + btoa(bin);
}

let el = null;
let token = 0;
let blobUrl = null;
let endCurrent = null; // termina el fragmento que suena (saltar / cerrar)
let replay = false; // repetir el fragmento actual (retroceder en voz del sistema)
let pauseStart = 0;
let pausedMs = 0;

// ── Estado observable (mini reproductor) ──
let state = { active: false, paused: false, text: "", i: 0, n: 0, frac: 0, kind: null };
const subs = new Set();
function emit(patch) {
  state = { ...state, ...patch };
  subs.forEach((f) => f(state));
}
export function subscribePlayer(fn) {
  subs.add(fn);
  fn(state);
  return () => subs.delete(fn);
}
export function getPlayerState() {
  return state;
}

function audioEl() {
  if (!el && typeof Audio !== "undefined") {
    el = new Audio();
    el.preload = "auto";
  }
  return el;
}

// Llamar dentro del gesto del usuario (clic/toque).
export function unlockAudio() {
  const a = audioEl();
  if (!a || a.dataset.unlocked) return;
  a.src = silentWav();
  const p = a.play();
  if (p && p.catch) p.catch(() => {});
  a.dataset.unlocked = "1";
  // La voz del sistema también necesita un primer uso dentro del gesto.
  if (speechSupported()) {
    const u = new SpeechSynthesisUtterance(" ");
    u.volume = 0;
    window.speechSynthesis.speak(u);
  }
}

export function audioEnabled() {
  return Boolean(AUDIO_BASE);
}

export function stopAll() {
  token++;
  const a = audioEl();
  if (a) a.pause();
  stopSpeaking();
  const end = endCurrent;
  endCurrent = null;
  end?.();
  if (state.active) emit({ active: false, paused: false, frac: 0 });
}

// ── Controles del mini reproductor ──
export function pauseAudio() {
  if (!state.active || state.paused) return;
  if (state.kind === "clip") audioEl()?.pause();
  else window.speechSynthesis?.pause();
  pauseStart = performance.now();
  emit({ paused: true });
}
export function resumeAudio() {
  if (!state.active || !state.paused) return;
  if (state.kind === "clip") {
    const p = audioEl()?.play();
    if (p && p.catch) p.catch(() => {});
  } else window.speechSynthesis?.resume();
  pausedMs += performance.now() - pauseStart;
  emit({ paused: false });
}
export function togglePause() {
  state.paused ? resumeAudio() : pauseAudio();
}
// Atrás: 5 s en la voz real; en la voz del sistema, repite el fragmento.
export function seekBack() {
  if (!state.active) return;
  if (state.kind === "clip") {
    const a = audioEl();
    a.currentTime = Math.max(0, a.currentTime - 5);
  } else {
    replay = true;
    if (state.paused) resumeAudio();
    stopSpeaking();
  }
}
// Adelante: 5 s en la voz real (o el siguiente fragmento si queda poco);
// en la voz del sistema, salta al siguiente fragmento.
export function seekForward() {
  if (!state.active) return;
  const a = audioEl();
  if (state.kind === "clip" && a.duration && a.duration - a.currentTime > 5.5) {
    a.currentTime += 5;
    return;
  }
  if (state.paused) resumeAudio();
  if (state.kind === "clip") {
    a.pause();
    const end = endCurrent;
    endCurrent = null;
    end?.();
  } else stopSpeaking();
}

// Voz del sistema. Informa del avance (0–1): con las marcas de palabra del
// navegador cuando las da y, si no, estimando por tiempo (unas 2,6 palabras
// por segundo a velocidad normal), descontando las pausas.
function speakAsync(text, rate, onProgress) {
  return new Promise((resolve) => {
    let raf = 0;
    let fromBoundary = 0;
    const t0 = performance.now();
    pausedMs = 0;
    const est = ((text.split(/\s+/).length / 2.6) * 1000) / (0.95 * rate);
    const done = () => {
      cancelAnimationFrame(raf);
      if (endCurrent === done) endCurrent = null;
      onProgress(1);
      resolve();
    };
    endCurrent = done;
    const tick = () => {
      const now = performance.now();
      const elapsed = now - t0 - pausedMs - (state.paused ? now - pauseStart : 0);
      onProgress(Math.max(fromBoundary, Math.min(0.97, elapsed / est)));
      raf = requestAnimationFrame(tick);
    };
    const ok =
      speechSupported() &&
      speak(text, {
        onend: done,
        rate,
        onboundary: (i, n) => (fromBoundary = n ? i / n : 0),
      });
    if (!ok) {
      endCurrent = null;
      return resolve();
    }
    raf = requestAnimationFrame(tick);
  });
}

async function playClip(text, my, rate, onProgress) {
  const res = await fetch(`${AUDIO_BASE}/${audioPath(text)}`, { mode: "cors" });
  if (!res.ok) throw new Error("no-audio");
  const blob = await res.blob();
  if (my !== token) return;
  const a = audioEl();
  if (blobUrl) URL.revokeObjectURL(blobUrl);
  blobUrl = URL.createObjectURL(blob);
  a.src = blobUrl;
  a.playbackRate = rate;
  a.preservesPitch = true;
  emit({ kind: "clip" });
  let raf = 0;
  // Avance 0–1 descontando el silencio del principio y del final del MP3.
  const tick = () => {
    const d = a.duration;
    if (d && isFinite(d)) {
      const lead = 0.12;
      const tail = 0.28;
      onProgress(Math.min(1, Math.max(0, (a.currentTime - lead) / Math.max(0.2, d - lead - tail))));
    }
    raf = requestAnimationFrame(tick);
  };
  try {
    await new Promise((resolve, reject) => {
      const end = () => {
        if (endCurrent === end) endCurrent = null;
        resolve();
      };
      endCurrent = end;
      a.onended = end;
      a.onerror = () => {
        endCurrent = null;
        reject(new Error("decode"));
      };
      const p = a.play();
      if (p && p.catch) p.catch(reject);
      raf = requestAnimationFrame(tick);
    });
  } finally {
    cancelAnimationFrame(raf);
  }
  onProgress(1);
}

// Reproduce un texto o una lista de textos seguidos (p. ej. un diálogo).
// Devuelve una promesa: true si sonó entero, false si se interrumpió.
// `rate` (0.5–1.25) ralentiza o acelera sin cambiar el tono (shadowing).
// `onProgress(i, frac)` (opcional) informa en vivo de qué texto suena y por
// dónde va (0–1): sirve para el karaoke del shadowing. Mientras suena, el
// mini reproductor (components/MiniPlayer) muestra el estado y los controles.
export async function playTexts(input, { rate = 1, onProgress } = {}) {
  stopAll();
  const my = token;
  const list = (Array.isArray(input) ? input : [input]).map(normText).filter(Boolean);
  if (!list.length) return true;
  emit({ active: true, paused: false, n: list.length, i: 0, text: list[0], frac: 0 });
  for (let i = 0; i < list.length; i++) {
    const text = list[i];
    if (my !== token) return false;
    replay = false;
    emit({ i, text, frac: 0, kind: "speech" });
    const prog = (f) => {
      if (my !== token) return false;
      if (Math.abs(f - state.frac) > 0.004 || f === 1) emit({ frac: f });
      onProgress?.(i, f);
    };
    let played = false;
    if (AUDIO_BASE) {
      try {
        await playClip(text, my, rate, prog);
        played = true;
      } catch {
        // Sin audio para este texto (o sin conexión y sin caché): voz del sistema.
      }
    }
    if (my !== token) return false;
    if (!played) {
      emit({ kind: "speech" });
      await speakAsync(text, rate, prog);
    }
    if (my !== token) return false;
    if (replay) i--;
  }
  if (my !== token) return false;
  emit({ active: false, paused: false, frac: 0 });
  return true;
}
