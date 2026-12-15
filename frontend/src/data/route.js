// Recorrido del inglés: el temario ordenado como un itinerario de A1 a C1.
// No cambia el contenido: cada parada es un bloque de gramática con sus
// epígrafes. Sin bloqueos ni puntos: es un mapa para saber dónde estás,
// qué has recorrido y qué viene después.

// Superficies de color por etapa (tokens --tint-* de tokens.css).
export const STAGES = [
  {
    id: "a1",
    level: "A1",
    name: "Cimientos",
    tint: "yellow",
    goal: "Armar frases correctas: quién, qué, dónde y cuándo.",
    stops: [
      { block: "01", why: "la base de toda frase" },
      { block: "05", why: "el orden sujeto-verbo-objeto" },
      { block: "02", why: "in / on / at y las más usadas" },
      { block: "14", why: "sonar claro desde el principio" },
    ],
  },
  {
    id: "a2",
    level: "A2",
    name: "El verbo y la frase",
    tint: "mint",
    goal: "Contar en presente, pasado y futuro, y unir ideas.",
    stops: [
      { block: "09", why: "tiempos verbales y sus usos" },
      { block: "03", why: "and, but, because… y conectores" },
      { block: "04", why: "describir con precisión" },
      { block: "24", why: "evitar los calcos del español" },
    ],
  },
  {
    id: "b1",
    level: "B1",
    name: "Frases con matices",
    tint: "sky",
    goal: "Hipótesis, obligación, frases largas y vocabulario real.",
    stops: [
      { block: "06", why: "subordinadas: frases más ricas" },
      { block: "10", why: "condicionales y modales" },
      { block: "11", why: "conjugación completa" },
      { block: "13", why: "las palabras que se usan de verdad" },
      { block: "27", why: "comprensión lectora graduada" },
    ],
  },
  {
    id: "b2",
    level: "B2",
    name: "Registro y fluidez",
    tint: "lilac",
    goal: "Escribir formal, dar énfasis y no repetirse.",
    stops: [
      { block: "08", why: "pasiva y estilo indirecto" },
      { block: "07", why: "inversión y énfasis" },
      { block: "16", why: "sustitución y elipsis" },
      { block: "22", why: "qué decir en cada situación" },
    ],
  },
  {
    id: "c1",
    level: "C1",
    name: "Matices finos",
    tint: "coral",
    goal: "Los detalles que distinguen a un usuario avanzado.",
    stops: [
      { block: "23", why: "gramática avanzada y matices" },
      { block: "12", why: "expresiones idiomáticas" },
      { block: "28", why: "análisis de oraciones complejas" },
    ],
  },
];

// Ramal paralelo: inglés del trabajo. Se puede tomar desde A2.
export const BRANCH = {
  id: "pro",
  name: "Inglés profesional",
  tint: "sand",
  goal: "Situaciones reales de hostelería, ventas y turismo. Recomendado desde A2.",
  stops: [
    { block: "18", why: "recepción y check-in" },
    { block: "20", why: "servicio de restaurante" },
    { block: "19", why: "ventas y cierre" },
    { block: "21", why: "conserjería e información turística" },
    { block: "25", why: "venta inmobiliaria" },
    { block: "26", why: "teléfono, quejas y despedidas" },
  ],
};

// Material de consulta: se usa durante todo el recorrido, sin orden.
export const REFERENCE = [
  { block: "17", why: "glosario y tablas" },
  { block: "15", why: "práctica y seguimiento" },
];

// Color de la etapa a la que pertenece un bloque (para teñir su página).
const TINT_BY_BLOCK = {};
for (const st of [...STAGES, BRANCH]) for (const s of st.stops) TINT_BY_BLOCK[s.block] = st.tint;
export const tintOf = (block) => TINT_BY_BLOCK[block] || "sky";

// Apartados del menú: los bloques que no son temario de gramática.
export const MENU_GROUPS = {
  practice: ["15"],
  pro: ["18", "20", "19", "21", "25", "26"],
  sound: ["14"],
  reading: ["27"],
  annex: ["17"],
};
export const NON_GRAMMAR = new Set(Object.values(MENU_GROUPS).flat());
