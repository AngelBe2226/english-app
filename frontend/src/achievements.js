// Logros de toda la app («sellos del pasaporte»). Se calculan a partir del
// almacén de progreso, así que funcionan en todos los dispositivos sin guardar
// nada extra. Cada logro tiene un valor actual y una meta, para pintar una
// barra de avance en los que aún están bloqueados.

import { K_PLACEMENT } from "./keys";
import { srsFromProgress, stats } from "./srs";
import { DECK } from "./data/deck";
import { SHADOWING } from "./data/shadowing";
import { LITERATURE } from "./data/literature";
import { TRIVIA } from "./data/trivia";

// Métricas a partir del mapa de progreso { clave: valor }.
export function metrics(progress) {
  const m = {
    quiz: 0,
    produce: 0,
    blocks: new Set(),
    listening: 0,
    reading: 0,
    writing: 0,
    culture: 0,
    tenses: 0,
    shadow: 0,
    lit: 0,
    vk: 0,
    idiom: 0,
    hl: 0,
    cam: 0,
    camBest: 0,
    tv: 0,
    idq: 0,
    tvOk: 0,
    tvUK: 0,
    tvUS: 0,
    tvIE: 0,
    tvAU: 0,
    tvCA: 0,
    placement: false,
  };
  for (const [k, v] of Object.entries(progress || {})) {
    if (v == null || v === "") continue;
    let r;
    if ((r = /^b(\d{2})-s\d+q\d+$/.exec(k))) {
      m.quiz++;
      m.blocks.add(r[1]);
    } else if (/^b\d{2}-s\d+$/.test(k)) m.produce++;
    else if (k.startsWith("li-")) m.listening++;
    else if (k.startsWith("rd-")) m.reading++;
    else if (k.startsWith("wr-")) m.writing++;
    else if (k.startsWith("cu-")) m.culture++;
    else if (k.startsWith("tn-")) m.tenses++;
    else if (k.startsWith("shadow:")) m.shadow++;
    else if (k.startsWith("lit:")) m.lit++;
    else if (k.startsWith("vk:")) m.vk++;
    else if (k.startsWith("idiom:")) m.idiom++;
    else if (k.startsWith("hl:")) m.hl++;
    else if (k.startsWith("idq:")) {
      if (v === "ok") m.idq++;
    } else if (k.startsWith("tv:")) {
      m.tv++;
      if (v === "ok") m.tvOk++;
      if (k.startsWith("tv:uk-")) m.tvUK++;
      else if (k.startsWith("tv:us-")) m.tvUS++;
      else if (k.startsWith("tv:ie-")) m.tvIE++;
      else if (k.startsWith("tv:au-")) m.tvAU++;
      else if (k.startsWith("tv:ca-")) m.tvCA++;
    }
    else if (k.startsWith("cam:")) {
      m.cam++;
      m.camBest = Math.max(m.camBest, Number(v) || 0);
    } else if (k === K_PLACEMENT) m.placement = true;
  }
  m.blocks = m.blocks.size;
  const s = stats(DECK, srsFromProgress(progress));
  m.streak = s.bestStreak;
  m.reviews = s.totalReviews;
  m.mastered = s.mastered;
  m.xpLevel = s.level;
  return m;
}

// cat: categoría para agrupar · value(m): número actual · goal: meta.
export const ACHIEVEMENTS = [
  // Temario
  { id: "first", cat: "Temario", icon: "✏️", label: "Primer sello", desc: "Responde tu primera pregunta", value: (m) => m.quiz, goal: 1 },
  { id: "quiz50", cat: "Temario", icon: "📘", label: "Buen comienzo", desc: "50 preguntas respondidas", value: (m) => m.quiz, goal: 50 },
  { id: "quiz250", cat: "Temario", icon: "📚", label: "Estudiante constante", desc: "250 preguntas respondidas", value: (m) => m.quiz, goal: 250 },
  { id: "quiz1000", cat: "Temario", icon: "🎓", label: "Erudito", desc: "1.000 preguntas respondidas", value: (m) => m.quiz, goal: 1000 },
  { id: "blocks5", cat: "Temario", icon: "🧭", label: "Explorador", desc: "Empieza 5 bloques", value: (m) => m.blocks, goal: 5 },
  { id: "blocks20", cat: "Temario", icon: "🗺️", label: "Trotamundos", desc: "Empieza 20 bloques", value: (m) => m.blocks, goal: 20 },
  { id: "produce10", cat: "Temario", icon: "🖋️", label: "Tu turno", desc: "Escribe 10 respuestas libres", value: (m) => m.produce, goal: 10 },
  { id: "hl10", cat: "Temario", icon: "⭐", label: "Subrayador", desc: "Guarda 10 destacados", value: (m) => m.hl, goal: 10 },

  // Práctica y exámenes
  { id: "placement", cat: "Exámenes", icon: "🛂", label: "Visado", desc: "Haz el test de nivel", value: (m) => (m.placement ? 1 : 0), goal: 1 },
  { id: "cam1", cat: "Exámenes", icon: "📝", label: "Primer simulacro", desc: "Corrige una parte del Cambridge", value: (m) => m.cam, goal: 1 },
  { id: "cam7", cat: "Exámenes", icon: "🗂️", label: "Papel completo", desc: "Corrige 7 partes distintas del Cambridge", value: (m) => m.cam, goal: 7 },
  { id: "cam20", cat: "Exámenes", icon: "📚", label: "Opositor", desc: "Corrige 20 partes distintas del Cambridge", value: (m) => m.cam, goal: 20 },
  { id: "cam80", cat: "Exámenes", icon: "🏅", label: "Nota de aprobado alto", desc: "Saca un 80 % o más en una parte", value: (m) => m.camBest, goal: 80 },

  // Escuchar y hablar
  { id: "listen20", cat: "Escuchar y hablar", icon: "🎧", label: "Buen oído", desc: "20 preguntas de comprensión oral", value: (m) => m.listening, goal: 20 },
  { id: "shadow3", cat: "Escuchar y hablar", icon: "🗣️", label: "Eco", desc: "Practica 3 pasajes de shadowing", value: (m) => m.shadow, goal: 3 },
  { id: "shadowAll", cat: "Escuchar y hablar", icon: "🎙️", label: "Voz propia", desc: "Todos los pasajes de shadowing", value: (m) => m.shadow, goal: SHADOWING.length },

  // Leer y escribir
  { id: "read20", cat: "Leer y escribir", icon: "📖", label: "Lector", desc: "20 preguntas de lectura graduada", value: (m) => m.reading, goal: 20 },
  { id: "lit3", cat: "Leer y escribir", icon: "🎭", label: "Club de lectura", desc: "Estudia 3 obras de literatura", value: (m) => m.lit, goal: 3 },
  { id: "litAll", cat: "Leer y escribir", icon: "🏛️", label: "Canon", desc: "Estudia todas las obras", value: (m) => m.lit, goal: LITERATURE.length },
  { id: "write10", cat: "Leer y escribir", icon: "✉️", label: "Pluma fina", desc: "10 preguntas del taller de escritura", value: (m) => m.writing, goal: 10 },
  { id: "culture10", cat: "Leer y escribir", icon: "🫖", label: "Buenos modales", desc: "10 preguntas de pragmática y cultura", value: (m) => m.culture, goal: 10 },
  { id: "tenses10", cat: "Leer y escribir", icon: "⏳", label: "Señor del tiempo", desc: "10 preguntas de tiempos verbales", value: (m) => m.tenses, goal: 10 },

  // Cultura y país (trivia)
  { id: "tv10", cat: "Cultura y país", icon: "🧳", label: "Turista curioso", desc: "Responde 10 preguntas de curiosidades", value: (m) => m.tv, goal: 10 },
  { id: "tvOk25", cat: "Cultura y país", icon: "💡", label: "Sabelotodo", desc: "Acierta 25 curiosidades", value: (m) => m.tvOk, goal: 25 },
  { id: "tvUK", cat: "Cultura y país", icon: "🫖", label: "Visado británico", desc: "Todas las curiosidades del Reino Unido", value: (m) => m.tvUK, goal: TRIVIA.filter((t) => t.c === "UK").length },
  { id: "tvUS", cat: "Cultura y país", icon: "🗽", label: "Green card", desc: "Todas las curiosidades de Estados Unidos", value: (m) => m.tvUS, goal: TRIVIA.filter((t) => t.c === "US").length },
  { id: "tvIE", cat: "Cultura y país", icon: "☘️", label: "Buen craic", desc: "Todas las curiosidades de Irlanda", value: (m) => m.tvIE, goal: TRIVIA.filter((t) => t.c === "IE").length },
  { id: "tvAU", cat: "Cultura y país", icon: "🦘", label: "No worries", desc: "Todas las curiosidades de Australia", value: (m) => m.tvAU, goal: TRIVIA.filter((t) => t.c === "AU").length },
  { id: "tvCA", cat: "Cultura y país", icon: "🍁", label: "Double-double", desc: "Todas las curiosidades de Canadá", value: (m) => m.tvCA, goal: TRIVIA.filter((t) => t.c === "CA").length },

  // Vocabulario
  { id: "vk25", cat: "Vocabulario", icon: "🔤", label: "Coleccionista", desc: "Marca 25 palabras como sabidas", value: (m) => m.vk, goal: 25 },
  { id: "vk100", cat: "Vocabulario", icon: "🧰", label: "Diccionario andante", desc: "Marca 100 palabras como sabidas", value: (m) => m.vk, goal: 100 },
  { id: "idq30", cat: "Vocabulario", icon: "🗯️", label: "Con mucha chispa", desc: "Acierta 30 idioms en la práctica", value: (m) => m.idq, goal: 30 },
  { id: "idiom20", cat: "Vocabulario", icon: "🎲", label: "Hablas como un nativo", desc: "Repasa 20 idioms", value: (m) => m.idiom, goal: 20 },

  // Repaso diario (los antiguos sellos del repaso mantienen su id)
  { id: "streak3", cat: "Repaso diario", icon: "🔥", label: "En racha", desc: "3 días seguidos", value: (m) => m.streak, goal: 3 },
  { id: "streak7", cat: "Repaso diario", icon: "⚡", label: "Semana perfecta", desc: "7 días seguidos", value: (m) => m.streak, goal: 7 },
  { id: "streak30", cat: "Repaso diario", icon: "🏆", label: "Imparable", desc: "30 días seguidos", value: (m) => m.streak, goal: 30 },
  { id: "rev50", cat: "Repaso diario", icon: "🌱", label: "Constante", desc: "50 repasos", value: (m) => m.reviews, goal: 50 },
  { id: "rev200", cat: "Repaso diario", icon: "🌳", label: "Veterano", desc: "200 repasos", value: (m) => m.reviews, goal: 200 },
  { id: "rev1000", cat: "Repaso diario", icon: "🌲", label: "Bosque", desc: "1.000 repasos", value: (m) => m.reviews, goal: 1000 },
  { id: "master10", cat: "Repaso diario", icon: "🧠", label: "Buena memoria", desc: "10 tarjetas dominadas", value: (m) => m.mastered, goal: 10 },
  { id: "master100", cat: "Repaso diario", icon: "👑", label: "Memoria de elefante", desc: "100 tarjetas dominadas", value: (m) => m.mastered, goal: 100 },
];

export const CATEGORIES = [...new Set(ACHIEVEMENTS.map((a) => a.cat))];

// Lista con el estado de cada logro: earned, valor actual (topado) y %.
export function evaluate(progress) {
  const m = metrics(progress);
  return ACHIEVEMENTS.map((a) => {
    const v = Math.max(0, Number(a.value(m)) || 0);
    return { ...a, current: Math.min(v, a.goal), earned: v >= a.goal, pct: Math.min(100, Math.round((v / a.goal) * 100)) };
  });
}
