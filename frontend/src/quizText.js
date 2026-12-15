// Frase completa de un ejercicio: los huecos (___) se rellenan con la opción
// correcta, para mostrarla en su sitio y poder escucharla. La usan el
// componente Quiz y el generador de audio (scripts/audio/collect.mjs), así
// que el texto que suena es exactamente el que tiene MP3.

const BLANK = /<span class="blank">_+<\/span>|_{2,}/g;
const SPANISH = /[áéíóúñ¿¡]|\b(el|la|los|las|de|del|que|es|un|una|para|por|con|sin|muy|más|se|lo|al|y|o|en)\b/i;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Quita lo que no es la frase en inglés: número del ejercicio, pistas entre
// paréntesis, flechas de transformación y etiquetas.
function toSpeech(html) {
  return String(html)
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/^\s*\d+\.\s*/, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s*→\s*/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// Devuelve { html, speech }:
//  html   → pregunta con la respuesta correcta dentro del hueco (o null si no hay hueco)
//  speech → texto en inglés para escuchar (o null si no es una frase inglesa)
export function filledQuestion(q) {
  const answer = q.options[q.correctIndex];
  const blanks = String(q.question).match(BLANK) || [];

  if (blanks.length) {
    let parts = answer.split(" / ");
    if (parts.length !== blanks.length) parts = [answer]; // se rellena solo el primero
    let i = 0;
    const html = q.question.replace(BLANK, () => {
      const p = parts[i++];
      return p == null ? "" : `<span class="blank filled">${esc(p)}</span>`;
    });
    const speech = toSpeech(html);
    // Si la pregunta es una instrucción en español con un hueco, no se lee.
    const english = speech.replace(/["'“”‘’][^"'“”‘’]*["'“”‘’]/g, "");
    return { html, speech: speech && !SPANISH.test(english) ? speech : null };
  }

  // Sin hueco: si la respuesta es una expresión inglesa (dos palabras o más,
  // sin símbolos de fórmula), se escucha la respuesta sola.
  const opt = toSpeech(answer);
  const ok = opt && /[A-Za-z]/.test(opt) && !SPANISH.test(opt) && !/[+=/\\]/.test(opt) && opt.split(/\s+/).length >= 2;
  return { html: null, speech: ok ? opt : null };
}
