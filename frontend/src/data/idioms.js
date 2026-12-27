// Flashcards de idioms del bloque 15: salen de la colección completa
// (data/idiomsPlus.js), que es la que se estudia en el panel «Frases
// idiomáticas». [id, idiom, significado]
import { IDIOMS_PLUS } from "./idiomsPlus.js";

export const IDIOMS = [...IDIOMS_PLUS].sort((a, b) => a.id - b.id).map((x) => [x.id, x.en, x.es]);
