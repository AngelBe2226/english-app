// Tiempos verbales: mapa de los 12 tiempos (infografía) y comparaciones.
const q = (id, question, options, explain) => ({ id, question, options, correctIndex: 0, explain });

// Mini líneas del tiempo (pasado -100 … ahora 0 … futuro 100)
const T = {
  presSimple: { points: [{ at: -70 }, { at: -35 }, { at: 0 }, { at: 35 }, { at: 70 }] },
  presCont: { spans: [{ from: -20, to: 20 }], points: [{ at: 0 }] },
  presPerf: { points: [{ at: -50 }], spans: [{ from: -50, to: 0, dashed: true }] },
  presPerfCont: { spans: [{ from: -70, to: 0 }] },
  pastSimple: { points: [{ at: -55 }] },
  pastCont: { spans: [{ from: -75, to: -35 }], points: [{ at: -55 }] },
  pastPerf: { points: [{ at: -80 }, { at: -40 }] },
  pastPerfCont: { spans: [{ from: -85, to: -40 }], points: [{ at: -40 }] },
  futSimple: { points: [{ at: 55 }] },
  futCont: { spans: [{ from: 35, to: 75 }], points: [{ at: 55 }] },
  futPerf: { points: [{ at: 40 }, { at: 75 }] },
  futPerfCont: { spans: [{ from: 15, to: 70 }], points: [{ at: 70 }] },
};

export const TENSES = {
  tone: "sky",
  intro:
    "El mapa de los <b>12 tiempos</b> de un vistazo y las <b>comparaciones</b> que más dudas dan. Cada tiempo combina un momento (presente, pasado, futuro) con un aspecto (simple, continuo, perfecto, perfecto continuo).",
  topics: [
    {
      id: "tn-map",
      title: "Mapa de los 12 tiempos",
      level: "A2–C1",
      lesson: [
        { table: { caption: "La lógica: momento × aspecto", head: ["", "Simple", "Continuo", "Perfecto", "Perfecto continuo"], rowHeads: true, rows: [
          ["Presente", "I work", "I am working", "I have worked", "I have been working"],
          ["Pasado", "I worked", "I was working", "I had worked", "I had been working"],
          ["Futuro", "I will work", "I will be working", "I will have worked", "I will have been working"],
        ] } },
        { tip: { kind: "info", title: "cómo leer los dibujos", html: "● = acción en un punto · barra = acción en curso o que dura · línea discontinua = conexión con un momento posterior. La raya roja vertical es <b>ahora</b>." } },
        { h: "Presente" },
        { cards: [
          { title: "Present simple", sub: "hábitos, hechos", timeline: T.presSimple, ex: "I work at a hotel." },
          { title: "Present continuous", sub: "ahora mismo, temporal", timeline: T.presCont, ex: "I'm working right now." },
          { title: "Present perfect", sub: "pasado sin fecha → ahora", timeline: T.presPerf, ex: "I've worked here since May." },
          { title: "Present perfect continuous", sub: "dura hasta ahora", timeline: T.presPerfCont, ex: "I've been working all day." },
        ] },
        { h: "Pasado" },
        { cards: [
          { title: "Past simple", sub: "terminado, con fecha", timeline: T.pastSimple, ex: "I worked yesterday." },
          { title: "Past continuous", sub: "en curso en el pasado", timeline: T.pastCont, ex: "I was working when you called." },
          { title: "Past perfect", sub: "anterior a otro pasado", timeline: T.pastPerf, ex: "I had finished before he arrived." },
          { title: "Past perfect continuous", sub: "duraba hasta un pasado", timeline: T.pastPerfCont, ex: "I had been waiting for an hour." },
        ] },
        { h: "Futuro" },
        { cards: [
          { title: "Future simple", sub: "decisión, predicción", timeline: T.futSimple, ex: "I'll call you later." },
          { title: "Future continuous", sub: "en curso en el futuro", timeline: T.futCont, ex: "I'll be working at nine." },
          { title: "Future perfect", sub: "terminado antes de un futuro", timeline: T.futPerf, ex: "I'll have finished by Friday." },
          { title: "Future perfect continuous", sub: "duración hasta un futuro", timeline: T.futPerfCont, ex: "By June, I'll have been working here a year." },
        ] },
        { compare: [{ idx: "9.1", label: "Presente simple" }, { idx: "9.3", label: "Present perfect" }, { idx: "9.5", label: "Pasado simple" }] },
      ],
    },
    {
      id: "tn-pres",
      title: "Present simple vs present continuous",
      level: "A2",
      lesson: [
        { table: { head: ["", "Present simple", "Present continuous"], rowHeads: true, rows: [
          ["Uso", "Siempre, habitual, permanente", "Ahora, alrededor de ahora, temporal"],
          ["Ejemplo", "I <b>work</b> in Madrid.", "I'<b>m working</b> in Bilbao this month."],
          ["Palabras señal", "always, usually, every day", "now, at the moment, this week, currently"],
          ["Futuro", "Horarios: The bus <b>leaves</b> at 8.", "Planes: I'<b>m meeting</b> Ana tomorrow."],
        ] } },
        { tip: { html: "Los <b>verbos de estado</b> (know, like, want, need, believe, own…) casi nunca van en continuo: <i>✗ I'm knowing</i> → <i>I know</i>." } },
      ],
      quiz: [
        q("tn-pres-1", "Look! It ___.", ["is snowing", "snows", "snowing"], ["Ahora mismo (Look!).", "Hábito: no encaja con «Look!».", "Falta el auxiliar."]),
        q("tn-pres-2", "I ___ what you mean.", ["understand", "am understanding", "understanding"], ["Verbo de estado: presente simple.", "Los verbos de estado no suelen ir en continuo.", "Falta verbo conjugado."]),
        q("tn-pres-3", "She usually ___ the morning shift.", ["works", "is working", "work"], ["Hábito con «usually».", "No es temporal.", "Falta la -s de 3.ª persona."]),
      ],
    },
    {
      id: "tn-pp-past",
      title: "Present perfect vs past simple",
      level: "B1",
      lesson: [
        { cards: [
          { title: "Present perfect", sub: "¿cuándo? no importa / periodo abierto", timeline: T.presPerf, ex: "I've been to New York." },
          { title: "Past simple", sub: "¿cuándo? momento terminado", timeline: T.pastSimple, ex: "I went to New York in 2019." },
        ] },
        { table: { head: ["Present perfect", "Past simple"], rows: [
          ["Sin momento concreto: <i>I've lost my keys.</i>", "Con momento: <i>I lost my keys yesterday.</i>"],
          ["Periodo abierto: <i>this week, today, so far</i>", "Periodo cerrado: <i>last week, yesterday, in May</i>"],
          ["Experiencia vital: <i>Have you ever…?</i>", "Detalles de esa experiencia: <i>When did you go?</i>"],
          ["Sigue siendo verdad: <i>She's lived here for years.</i>", "Ya no: <i>She lived here for years.</i>"],
        ] } },
        { tip: { html: "En España decimos «Esta mañana he ido…» aunque la mañana haya acabado. En inglés, si la mañana ya terminó: <i>I <b>went</b> this morning.</i>" } },
        { tip: { kind: "info", title: "EE. UU.", html: "En inglés americano se usa a menudo el pasado simple con <i>just, already, yet</i>: <i>Did you eat yet?</i> = <i>Have you eaten yet?</i> Las dos se entienden." } },
      ],
      quiz: [
        q("tn-pp-past-1", "I ___ him last Friday.", ["saw", "have seen", "have saw"], ["«last Friday» = momento terminado.", "No con una fecha terminada.", "Forma incorrecta."]),
        q("tn-pp-past-2", "___ you ever ___ sushi?", ["Have / tried", "Did / try", "Have / try"], ["Experiencia vital con «ever».", "Posible en EE. UU., pero «ever» pide present perfect.", "Falta el participio."]),
        q("tn-pp-past-3", "We ___ three bookings so far today.", ["have had", "had", "have"], ["«so far today» = periodo abierto.", "El periodo no ha terminado.", "No expresa el resultado acumulado."]),
      ],
    },
    {
      id: "tn-past-cont",
      title: "Past simple vs past continuous",
      level: "A2",
      lesson: [
        { timeline: { caption: "I was cooking (barra) when the phone rang (punto)", spans: [{ from: -85, to: -20, label: "was cooking" }], points: [{ at: -50, label: "rang" }] } },
        { table: { head: ["Past continuous", "Past simple"], rows: [
          ["Acción larga, de fondo", "Acción corta que la interrumpe"],
          ["<i>I <b>was driving</b>…</i>", "<i>…when I <b>saw</b> the accident.</i>"],
          ["Dos acciones a la vez: <i>While I was cooking, he was cleaning.</i>", "Acciones seguidas: <i>I got up, showered and left.</i>"],
        ] } },
        { tip: { kind: "truco", html: "<b>while</b> + continuo (acción larga) · <b>when</b> + simple (acción corta)." } },
      ],
      quiz: [
        q("tn-past-cont-1", "I ___ a shower when the fire alarm went off.", ["was taking", "took", "take"], ["Acción larga interrumpida.", "Sería: primero se duchó y luego sonó.", "Tiempo incorrecto."]),
        q("tn-past-cont-2", "While she was talking on the phone, the guest ___.", ["arrived", "was arriving", "arrives"], ["Acción corta que ocurre durante otra.", "Llegar es puntual aquí.", "Tiempo incorrecto."]),
      ],
    },
    {
      id: "tn-ppc",
      title: "Present perfect simple vs continuous",
      level: "B2",
      lesson: [
        { table: { head: ["Simple: el resultado", "Continuo: la actividad"], rows: [
          ["<i>I've written five emails.</i> (cuántos)", "<i>I've been writing emails all morning.</i> (cuánto tiempo)"],
          ["<i>She's painted the room.</i> (terminado)", "<i>She's been painting.</i> (huele a pintura, puede no haber acabado)"],
          ["Con verbos de estado: <i>I've known him for years.</i>", "—"],
        ] } },
        { signals: { title: "Pistas", words: ["how many / how much → simple", "how long → continuo", "all day / all morning → continuo"] } },
      ],
      quiz: [
        q("tn-ppc-1", "I'm exhausted. I ___ all day.", ["have been working", "have worked", "worked"], ["Actividad y su efecto (cansancio).", "Pierde la idea de actividad continuada.", "Pasado cerrado: no conecta con «I'm exhausted»."]),
        q("tn-ppc-2", "How many rooms ___ today?", ["have you cleaned", "have you been cleaning", "did you been cleaning"], ["«How many» pide resultado: simple.", "El continuo no cuenta cantidades.", "Forma incorrecta."]),
      ],
    },
    {
      id: "tn-pastperf",
      title: "Past perfect vs past simple",
      level: "B1",
      lesson: [
        { timeline: { caption: "When we arrived, the show had started", points: [{ at: -80, label: "had started" }, { at: -35, label: "arrived" }] } },
        { p: "El <b>past perfect</b> (<i>had + participio</i>) marca la acción <b>anterior</b> cuando ya estamos contando algo en pasado." },
        { table: { head: ["Frase", "Qué pasó primero"], rows: [
          ["When I arrived, the meeting <b>started</b>.", "Llegué y entonces empezó."],
          ["When I arrived, the meeting <b>had started</b>.", "Ya había empezado al llegar."],
        ] } },
        { tip: { html: "Si el orden ya está claro (<i>before, after</i>), el pasado simple basta: <i>I left after I finished.</i>" } },
      ],
      quiz: [
        q("tn-pastperf-1", "By the time the taxi came, we ___ the airport bus.", ["had already taken", "already took", "have already taken"], ["Anterior a otro pasado.", "Menos preciso en este contexto.", "No conecta con el presente."]),
        q("tn-pastperf-2", "She was nervous because she ___ in public before.", ["had never spoken", "never spoke", "has never spoken"], ["Experiencia anterior a un momento pasado.", "Pierde la anterioridad.", "Es un relato en pasado."]),
      ],
    },
    {
      id: "tn-future",
      title: "will vs going to vs present continuous",
      level: "B1",
      lesson: [
        { table: { head: ["Forma", "Uso", "Ejemplo"], rows: [
          ["<b>will</b>", "Decisión en el momento, promesa, ofrecimiento, predicción", "I'll get it! · I'll help you."],
          ["<b>going to</b>", "Plan ya decidido · predicción con evidencia", "We're going to renovate. · Look, it's going to rain."],
          ["<b>present continuous</b>", "Cita o plan fijado (con hora, lugar, persona)", "I'm meeting the client at 10."],
          ["<b>present simple</b>", "Horarios oficiales", "The flight leaves at 6:40."],
        ] } },
        { tip: { kind: "truco", html: "En una tienda o un hotel, al decidir algo en el momento: <i>I'<b>ll</b> take the double room.</i> No <i>✗ I take</i> ni <i>✗ I'm going to take</i>." } },
      ],
      quiz: [
        q("tn-future-1", "The phone's ringing. — I ___ it.", ["'ll get", "'m going to get", "get"], ["Decisión espontánea.", "No estaba planeado.", "Presente simple: no."]),
        q("tn-future-2", "Look at those clouds! It ___ rain.", ["'s going to", "will", "rains"], ["Predicción con evidencia.", "Posible, pero la evidencia pide going to.", "No."]),
        q("tn-future-3", "I ___ the dentist at four tomorrow.", ["'m seeing", "see", "will see"], ["Cita concertada.", "Solo para horarios oficiales.", "Suena a decisión del momento."]),
      ],
    },
  ],
};
