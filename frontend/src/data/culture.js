// Pragmática y cultura: cómo se dice lo que se quiere decir.
const q = (id, question, options, explain) => ({ id, question, options, correctIndex: 0, explain });

export const CULTURE = {
  tone: "coral",
  tag: "cultura",
  intro:
    "Hablar bien no es solo gramática: es saber <b>cómo suena</b> lo que dices. Cortesía, small talk y las diferencias entre EE. UU. y Reino Unido.",
  topics: [
    {
      id: "cu-polite",
      title: "Cortesía: suavizar lo que pides",
      level: "A2–B2",
      lesson: [
        { def: "En inglés, una petición directa suena brusca aunque lleve <i>please</i>. Se suaviza con <b>preguntas</b>, <b>modales</b> (<i>could, would</i>) y <b>palabras amortiguadoras</b>." },
        { bars: { caption: "De más directo a más cortés", items: [
          ["Give me the bill.", 10],
          ["Give me the bill, please.", 25],
          ["Can I have the bill?", 50],
          ["Could I have the bill, please?", 75],
          ["Would you mind bringing the bill?", 90],
        ] } },
        { table: { head: ["Directo (suena brusco)", "Natural y cortés"], rows: [
          ["I want a coffee.", "Could I get a coffee, please? · I'd like a coffee."],
          ["Send me the file.", "Could you send me the file when you get a chance?"],
          ["You're wrong.", "I'm not sure that's quite right."],
          ["No.", "I'm afraid that won't be possible."],
          ["Repeat, please.", "Sorry, could you say that again?"],
        ] } },
        { tip: { kind: "truco", html: "Amortiguadores: <i>just, a bit, quite, I'm afraid, I was wondering if…</i> — <i>I was <b>just</b> wondering if you could help me.</i>" } },
      ],
      quiz: [
        q("cu-polite-1", "¿Cuál suena natural en un restaurante?", ["Could I have the check, please?", "Give me the check.", "I want the check."], ["Correcto.", "Imperativo: brusco.", "«I want» suena exigente."]),
        q("cu-polite-2", "¿Cómo dices «no» a un cliente con cortesía?", ["I'm afraid that won't be possible.", "No, impossible.", "We don't do that."], ["Correcto.", "Demasiado seco.", "Correcto gramaticalmente, pero cortante."]),
      ],
    },
    {
      id: "cu-smalltalk",
      title: "Small talk",
      level: "A2–B1",
      lesson: [
        { def: "El <b>small talk</b> es la conversación ligera para romper el hielo. En EE. UU. es constante (en tiendas, ascensores, con desconocidos). No busca información: busca <b>conexión</b>." },
        { scene: { title: "En el ascensor del hotel", lines: [
          { en: "Morning! Busy day?", es: "¡Buenos días! ¿Mucho lío?" },
          { en: "Pretty busy. How about you, here for work?", es: "Bastante. ¿Y tú, por trabajo?" },
          { en: "Yeah, a conference downtown. Beautiful weather, though!", es: "Sí, un congreso en el centro. ¡Qué buen tiempo, eso sí!" },
          { en: "I know, right? Enjoy your day!", es: "¿Verdad? ¡Que vaya bien!" },
        ] } },
        { table: { head: ["Temas seguros ✓", "Temas a evitar ✗"], rows: [
          ["El tiempo", "Dinero y sueldos"],
          ["El viaje, el fin de semana", "Política y religión"],
          ["Deporte, series, comida", "Edad, peso, si tiene pareja o hijos"],
          ["El trabajo (en general)", "Críticas al país del otro"],
        ] } },
        { phrases: { items: [
          ["How's it going?", "¿Qué tal? (no espera una respuesta larga)"],
          ["Did you have a good weekend?", "¿Qué tal el finde?"],
          ["Are you from around here?", "¿Eres de por aquí?"],
          ["I know, right?", "¿A que sí?"],
          ["Anyway, I'll let you go.", "Bueno, no te entretengo (para cerrar)."],
        ] } },
        { tip: { html: "<i>How are you?</i> no es una pregunta real: la respuesta esperada es <i>Good, thanks! You?</i> No cuentes tus problemas." } },
      ],
      quiz: [
        q("cu-smalltalk-1", "Un cliente dice «How's it going?». Respondes:", ["Good, thanks! And you?", "Well, my back hurts and…", "It goes."], ["Correcto: breve y devolviendo la pregunta.", "Demasiada información.", "No es una respuesta natural."]),
        q("cu-smalltalk-2", "¿Qué tema es seguro con un desconocido?", ["The weather", "Their salary", "Their religion"], ["Correcto.", "Tabú.", "Tabú."]),
      ],
    },
    {
      id: "cu-usuk",
      title: "Inglés de EE. UU. vs Reino Unido",
      level: "B1",
      lesson: [
        { def: "Se entienden perfectamente entre sí, pero cambian <b>vocabulario</b>, <b>ortografía</b>, algo de <b>gramática</b> y las <b>fechas</b>. Esta app usa inglés americano: elige uno y sé coherente." },
        { table: { caption: "Vocabulario", head: ["EE. UU.", "R. U.", "Español"], rows: [
          ["apartment", "flat", "piso"],
          ["elevator", "lift", "ascensor"],
          ["check", "bill", "cuenta"],
          ["fries", "chips", "patatas fritas"],
          ["chips", "crisps", "patatas de bolsa"],
          ["vacation", "holiday", "vacaciones"],
          ["first floor", "ground floor", "planta baja"],
          ["line", "queue", "cola"],
          ["cell phone", "mobile phone", "móvil"],
          ["restroom", "toilet", "aseo"],
        ] } },
        { table: { caption: "Ortografía", head: ["EE. UU.", "R. U."], rows: [
          ["color, favorite", "colour, favourite"],
          ["center, theater", "centre, theatre"],
          ["organize, realize", "organise, realise"],
          ["traveled, canceled", "travelled, cancelled"],
          ["check (cheque)", "cheque"],
        ] } },
        { table: { caption: "Gramática y fechas", head: ["", "EE. UU.", "R. U."], rowHeads: true, rows: [
          ["Fechas", "12/25/2026 (mes/día)", "25/12/2026 (día/mes)"],
          ["have / have got", "Do you have a car?", "Have you got a car?"],
          ["Preposiciones", "on the weekend", "at the weekend"],
          ["Pasado con just", "I just ate.", "I've just eaten."],
          ["Colectivos", "The team is winning.", "The team are winning."],
        ] } },
        { tip: { html: "¡Cuidado con <b>first floor</b>! En EE. UU. es la planta baja; en R. U. es la primera planta. En un hotel internacional, di <i>ground floor</i> o <i>lobby level</i> para evitar líos." } },
      ],
      quiz: [
        q("cu-usuk-1", "En EE. UU., 03/04/2026 es…", ["4 de marzo", "3 de abril", "Depende"], ["Mes/día/año.", "Así sería en R. U.", "En EE. UU. siempre es mes/día."]),
        q("cu-usuk-2", "«Patatas fritas» (de plato) en EE. UU. son…", ["fries", "chips", "crisps"], ["Correcto.", "chips en EE. UU. son las de bolsa.", "crisps es británico."]),
      ],
    },
    {
      id: "cu-indirect",
      title: "Lo que dicen y lo que quieren decir",
      level: "B2",
      lesson: [
        { def: "Sobre todo en el inglés británico, la crítica se dice de forma <b>indirecta</b>. Entender la intención es tan importante como entender las palabras." },
        { table: { head: ["Dicen", "Quieren decir"], rows: [
          ["That's an interesting idea.", "No me convence."],
          ["I'll bear it in mind.", "Probablemente no lo haré."],
          ["With all due respect…", "Creo que estás equivocado."],
          ["Not bad at all.", "(R. U.) Está muy bien."],
          ["Could we perhaps consider…?", "Deberíamos hacerlo de otra manera."],
          ["I'm sure it's my fault, but…", "Creo que es culpa tuya."],
        ] } },
        { tip: { kind: "info", html: "Los estadounidenses suelen ser más <b>directos y entusiastas</b> (<i>That's awesome!</i>), y los británicos más <b>contenidos e irónicos</b>. Ninguno es mejor: ajusta tu tono a tu interlocutor." } },
      ],
      quiz: [q("cu-indirect-1", "Tu jefe británico dice «I'll bear it in mind». Probablemente…", ["No piensa hacerlo pronto", "Lo hará mañana", "Le encanta la idea"], ["Fórmula educada para no comprometerse.", "No hay compromiso.", "Sería más entusiasta."])],
    },
    {
      id: "cu-customs",
      title: "Costumbres que conviene saber",
      level: "B1",
      lesson: [
        { cards: [
          { title: "Propinas (EE. UU.)", html: "18–20 % en restaurantes; 1–2 $ por maleta; 15–20 % en taxis. En comida rápida, no." },
          { title: "Puntualidad", html: "Llegar 5–10 minutos antes a una reunión. «Fashionably late» solo vale en fiestas." },
          { title: "Espacio personal", html: "Menos contacto físico que en España: un apretón de manos, no dos besos." },
          { title: "Nombres", html: "Se pasa rápido al nombre de pila en EE. UU. Si dudas, usa Mr./Ms. + apellido hasta que te digan «Call me…»." },
          { title: "Turnos de palabra", html: "Interrumpir se percibe como falta de respeto. Espera a la pausa o usa «Sorry to interrupt, but…»." },
        ] },
      ],
      quiz: [q("cu-customs-1", "Un cliente estadounidense te dice «Call me Mike». Entonces…", ["Lo llamas Mike", "Sigues con Mr. Johnson", "Lo llamas Michael"], ["Correcto: te invita a tutearlo.", "Ya te ha dado permiso.", "Te ha dicho cómo prefiere que lo llamen."])],
    },
  ],
};
