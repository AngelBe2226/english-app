// Mazo completo del Repaso diario. Une las frases clave escritas a mano
// (vocab.js + EXTRA) con lo que ya existe en la app: vocabulario por temas,
// colocaciones, phrasal verbs y las frases útiles de Escritura y Cultura.
// Cada tarjeta: { id, group, theme, es, en, hint? }. Los ids derivan del
// texto en inglés, así que son estables mientras el texto no cambie.

import { VOCAB } from "./vocab.js";
import { THEMES, COLLOCATIONS, PHRASAL } from "./vocabulary.js";
import { WRITING } from "./writing.js";
import { CULTURE } from "./culture.js";
import { IDIOMS_PLUS } from "./idiomsPlus.js";

const slug = (s) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/<[^>]+>/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);

const strip = (s) => (s || "").replace(/<[^>]+>/g, "").trim();

// Tarjetas nuevas escritas a mano: errores típicos y situaciones de trabajo.
const EXTRA = [
  // --- Errores típicos (calcos del español) ---
  ["Errores típicos", "Tengo 30 años.", "I'm 30 (years old).", "be, no have"],
  ["Errores típicos", "Depende del tiempo.", "It depends on the weather.", "depend on"],
  ["Errores típicos", "Llevo dos años trabajando aquí.", "I've been working here for two years.", "present perfect continuous + for"],
  ["Errores típicos", "Estoy casado con una chef.", "I'm married to a chef.", "married to"],
  ["Errores típicos", "No vi a nadie.", "I didn't see anybody.", "una sola negación"],
  ["Errores típicos", "Me dijo que esperara.", "She told me to wait.", "tell + persona + to"],
  ["Errores típicos", "Hace dos años me mudé aquí.", "I moved here two years ago.", "ago + pasado simple"],
  ["Errores típicos", "Es muy importante.", "It's very important.", "el sujeto no se omite"],
  ["Errores típicos", "La gente es simpática aquí.", "People are friendly here.", "sin the en sentido general"],
  ["Errores típicos", "Me gusta mucho el café.", "I like coffee very much.", "very much al final"],
  ["Errores típicos", "¿Puede explicarme el problema?", "Can you explain the problem to me?", "explain to me"],
  ["Errores típicos", "Tengo ganas de verte.", "I'm looking forward to seeing you.", "to + -ing"],
  ["Errores típicos", "Te sugiero reservar pronto.", "I suggest booking early.", "suggest + -ing"],
  ["Errores típicos", "Necesito información.", "I need some information.", "incontable: sin s"],
  ["Errores típicos", "Me dio un consejo.", "She gave me a piece of advice.", "advice es incontable"],
  ["Errores típicos", "Cuando llegue, te llamo.", "When I arrive, I'll call you.", "sin will tras when"],
  ["Errores típicos", "Actualmente trabajo en ventas.", "I currently work in sales.", "actually = en realidad"],
  ["Errores típicos", "Me di cuenta del error.", "I realised the mistake.", "realise = darse cuenta"],
  ["Errores típicos", "Estoy aburrido.", "I'm bored.", "bored (siento) / boring (soy)"],
  ["Errores típicos", "Hice una reserva.", "I made a reservation.", "make, no do"],
  ["Errores típicos", "Durante dos horas.", "For two hours.", "for = duración"],
  ["Errores típicos", "Llegamos al aeropuerto a las 8.", "We arrived at the airport at 8.", "arrive at, no to"],
  ["Errores típicos", "¿Dónde está el ascensor? (indirecta)", "Could you tell me where the lift is?", "sin inversión"],
  ["Errores típicos", "Discutimos el precio.", "We discussed the price.", "discuss sin about"],

  // --- Recepción ---
  ["Recepción", "¿A nombre de quién está la reserva?", "Whose name is the reservation under?"],
  ["Recepción", "¿Me firma aquí, por favor?", "Could you sign here, please?"],
  ["Recepción", "Su habitación está en la quinta planta.", "Your room is on the fifth floor."],
  ["Recepción", "El wifi es gratuito.", "The Wi-Fi is free of charge."],
  ["Recepción", "¿Necesitará plaza de aparcamiento?", "Will you be needing a parking space?", "futuro continuo: muy cortés"],
  ["Recepción", "Le hemos subido de categoría.", "We've upgraded you."],
  ["Recepción", "¿Quiere que le despierten?", "Would you like a wake-up call?"],
  ["Recepción", "La salida tardía tiene un coste adicional.", "Late check-out has an extra charge."],
  ["Recepción", "Me temo que estamos completos.", "I'm afraid we're fully booked."],
  ["Recepción", "Disfrute de su estancia.", "Enjoy your stay."],

  // --- F&B ---
  ["F&B", "¿Mesa para cuántos?", "A table for how many?"],
  ["F&B", "¿Cómo quiere la carne?", "How would you like your steak?"],
  ["F&B", "Se lo recomiendo.", "I'd recommend it."],
  ["F&B", "Va acompañado de verduras a la plancha.", "It's served with grilled vegetables."],
  ["F&B", "Lo consulto con el chef.", "Let me check with the chef."],
  ["F&B", "Este plato lleva gluten.", "This dish contains gluten."],
  ["F&B", "Invita la casa.", "It's on the house."],
  ["F&B", "¿Pagan juntos o por separado?", "Would you like to pay together or separately?"],

  // --- Ventas ---
  ["Ventas", "Por solo 30 € más por noche…", "For just €30 more per night…"],
  ["Ventas", "Lo que significa que…", "Which means that…"],
  ["Ventas", "Así podrá…", "So you can…"],
  ["Ventas", "¿Qué le parece hasta ahora?", "How does that sound so far?"],
  ["Ventas", "¿Lo reservamos?", "Shall we go ahead and book it?"],
  ["Ventas", "Si confirma hoy, le incluyo el desayuno.", "If you confirm today, I can include breakfast.", "condicional 1"],
  ["Ventas", "Entiendo cómo se siente.", "I understand how you feel."],
  ["Ventas", "Le hago un seguimiento la semana que viene.", "I'll follow up with you next week."],

  // --- Inmobiliaria ---
  ["Inmobiliaria", "¿Cuál es su presupuesto?", "What's your budget range?"],
  ["Inmobiliaria", "Le enseño la casa.", "Let me show you around."],
  ["Inmobiliaria", "Tiene 120 metros cuadrados.", "It's 120 square metres."],
  ["Inmobiliaria", "Cocina abierta al salón.", "An open-plan kitchen."],
  ["Inmobiliaria", "Necesita algo de reforma.", "It needs some work."],
  ["Inmobiliaria", "Han aceptado su oferta.", "Your offer has been accepted."],
  ["Inmobiliaria", "El vendedor ha hecho una contraoferta.", "The seller has come back with a counter-offer."],
  ["Inmobiliaria", "el inquilino / el casero", "the tenant / the landlord"],

  // --- Funciones comunicativas ---
  ["Comunicación", "¿Le importaría esperar un momento?", "Would you mind waiting a moment?", "se acepta con «Not at all»"],
  ["Comunicación", "Me preguntaba si podría…", "I was wondering if you could…"],
  ["Comunicación", "Si yo fuera usted, iría en tren.", "If I were you, I'd take the train."],
  ["Comunicación", "No podría estar más de acuerdo.", "I couldn't agree more."],
  ["Comunicación", "Lo veo de otra manera.", "I see it a bit differently."],
  ["Comunicación", "En mi opinión…", "In my view…"],
  ["Comunicación", "Me temo que no.", "I'm afraid not."],
  ["Comunicación", "Creo que sí.", "I think so."],
  ["Comunicación", "Espero que no.", "I hope not."],
  ["Comunicación", "Yo también. / Yo tampoco.", "So do I. / Neither do I."],
  ["Comunicación", "¿Perdón? ¿Puede repetir?", "Sorry? Could you say that again?"],
  ["Comunicación", "Le mantengo informado.", "I'll keep you posted."],
];

function build() {
  const cards = [];
  const seen = new Set();
  const add = (card) => {
    if (!card.en || !card.es || seen.has(card.id)) return;
    seen.add(card.id);
    cards.push(card);
  };

  for (const c of VOCAB) add({ ...c, group: "Frases clave" });
  for (const [theme, es, en, hint] of EXTRA) add({ id: "x-" + slug(en), group: "Frases clave", theme, es, en, hint });

  for (const t of THEMES)
    for (const [en, es, level, ex] of t.words)
      add({ id: "w-" + slug(en), group: "Vocabulario", theme: t.es, es, en, hint: ex, level });

  for (const g of COLLOCATIONS)
    for (const [en, es] of g.items)
      add({ id: "c-" + slug(en), group: "Colocaciones", theme: g.verb, es, en });

  for (const g of PHRASAL)
    for (const [en, es, ex, level] of g.items)
      add({ id: "p-" + slug(en), group: "Phrasal verbs", theme: g.verb, es, en, hint: ex, level });

  // Frases idiomáticas: ves qué significa y dices el idiom; pista = ejemplo.
  for (const it of IDIOMS_PLUS)
    add({ id: "i-" + slug(it.en), group: "Idioms", theme: it.theme, es: it.es + (it.eq ? ` (≈ ${it.eq})` : ""), en: it.en, hint: it.ex, level: it.level });

  // Frases útiles de Escritura y Cultura: cualquier pieza { phrases: { items } }.
  const harvest = (obj, group, theme) => {
    if (!obj || typeof obj !== "object") return;
    if (Array.isArray(obj)) return obj.forEach((x) => harvest(x, group, theme));
    const t = obj.title || theme;
    if (obj.phrases?.items)
      for (const [en, es] of obj.phrases.items)
        add({ id: "f-" + slug(en), group, theme: strip(t), es: strip(es), en: strip(en) });
    for (const v of Object.values(obj)) if (v && typeof v === "object") harvest(v, group, t);
  };
  harvest(WRITING, "Escritura", "Escritura");
  harvest(CULTURE, "Cultura", "Cultura");

  return cards;
}

export const DECK = build();
export const DECK_GROUPS = ["Todo", ...new Set(DECK.map((c) => c.group))];
export function deckFor(group) {
  return !group || group === "Todo" ? DECK : DECK.filter((c) => c.group === group);
}
