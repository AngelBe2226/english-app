// Taller de escritura: modelos anotados por partes, frases útiles, registro y
// puntuación. Se pinta con GuidePanel (apuntes + ejercicios).
const q = (id, question, options, explain) => ({ id, question, options, correctIndex: 0, explain });

export const WRITING = {
  tone: "mint",
  tag: "taller",
  intro:
    "Cada tipo de texto tiene una <b>estructura</b> y unas <b>frases fijas</b>. Aquí tienes modelos anotados parte por parte, las fórmulas que necesitas y lo que no debes hacer. Empieza por el registro y la puntuación.",
  topics: [
    {
      id: "wr-register",
      title: "Registro: formal, neutro, informal",
      level: "B1",
      lesson: [
        { def: "El <b>registro</b> es el nivel de formalidad. En inglés se nota sobre todo en el <b>vocabulario</b> (palabras latinas = formal), las <b>contracciones</b> y lo <b>directo</b> que eres." },
        { table: { head: ["Informal", "Neutro", "Formal"], rows: [
          ["Hi Tom,", "Hello Tom,", "Dear Mr. Smith,"],
          ["Thanks for…", "Thank you for…", "I am writing to thank you for…"],
          ["Can you…?", "Could you…?", "I would be grateful if you could…"],
          ["Sorry about…", "I'm sorry for…", "Please accept our apologies for…"],
          ["get", "receive", "obtain"],
          ["need", "require", "require"],
          ["ask about", "ask about", "inquire about"],
          ["Talk soon,", "Best wishes,", "Sincerely, / Yours sincerely,"],
        ] } },
        { list: [
          "<b>Formal</b>: sin contracciones (<i>I am, we will</i>), frases completas, voz pasiva frecuente (<i>Your booking has been confirmed</i>).",
          "<b>Informal</b>: contracciones, phrasal verbs (<i>find out</i> en vez de <i>discover</i>), exclamaciones.",
          "En EE. UU. el email de empresa suele ser <b>neutro</b>: cordial y directo, sin fórmulas antiguas.",
        ] },
        { tip: { html: "Mezclar registros suena raro: <i>✗ Dear Sir, thanks a lot for the stuff.</i> Elige uno y mantenlo." } },
      ],
      quiz: [
        q("wr-register-1", "¿Cuál es la versión más formal?", ["I would be grateful if you could send the invoice.", "Can you send the invoice?", "Send me the invoice, OK?"], ["Fórmula formal típica.", "Neutra-informal.", "Demasiado directa."]),
        q("wr-register-2", "¿Qué despedida es formal (EE. UU.)?", ["Sincerely,", "Cheers,", "Talk soon,"], ["Correcto.", "Informal, muy británica.", "Informal."]),
      ],
    },
    {
      id: "wr-email-formal",
      title: "Email formal: solicitud de información",
      level: "B1",
      lesson: [
        { formula: ["Saludo", "+", "Motivo", "+", "Detalles", "+", "Petición", "+", "Cierre"] },
        { model: { title: "Modelo · pedir información a un hotel", parts: [
          { label: "asunto", text: "Subject: Group booking inquiry – March 14–16" },
          { label: "saludo", text: "Dear Ms. Johnson," },
          { label: "motivo", text: "I am writing to inquire about availability for a group of twelve people from March 14 to March 16." },
          { label: "detalles", text: "We would need six double rooms, ideally on the same floor, and a meeting room for half a day on March 15." },
          { label: "petición", text: "Could you please send me a quote, including breakfast? I would also be grateful if you could let me know your cancellation policy." },
          { label: "cierre", text: "I look forward to hearing from you." },
          { label: "firma", text: "Sincerely,<br>Laura Martín<br>Events Coordinator, Sunrise Travel" },
        ] } },
        { phrases: { items: [
          ["I am writing to inquire about…", "Le escribo para informarme sobre…"],
          ["I am writing in response to…", "Le escribo en respuesta a…"],
          ["Could you please…?", "¿Podría…?"],
          ["Please find attached…", "Adjunto…"],
          ["Please do not hesitate to contact me if…", "No dude en contactarme si…"],
          ["I look forward to hearing from you.", "Quedo a la espera de su respuesta."],
        ] } },
        { tip: { kind: "info", title: "Dear… y la despedida", html: "Si sabes el nombre: <i>Dear Ms. Johnson</i> → <i>Sincerely</i>. Si no: <i>Dear Sir or Madam</i> o, mejor y más actual, <i>Dear Reservations Team</i>. En EE. UU. el saludo lleva <b>coma</b> en emails (o dos puntos en cartas muy formales)." } },
      ],
      quiz: [
        q("wr-email-formal-1", "¿Qué frase abre un email formal para pedir información?", ["I am writing to inquire about…", "I want to know…", "Tell me about…"], ["Correcto.", "Demasiado directa.", "Imperativo: brusco."]),
        q("wr-email-formal-2", "¿Cómo se dice «Adjunto el contrato»?", ["Please find attached the contract.", "I attach you the contract.", "Here is attached to you the contract."], ["Fórmula estándar.", "«attach you» es un calco del español.", "Incorrecta."]),
      ],
    },
    {
      id: "wr-complaint-reply",
      title: "Responder a una queja",
      level: "B2",
      lesson: [
        { def: "Estructura en cuatro pasos: <b>agradecer</b> → <b>disculparse</b> (sin excusas largas) → <b>explicar y solucionar</b> → <b>cerrar mirando al futuro</b>." },
        { model: { title: "Modelo · respuesta a una reseña negativa", parts: [
          { label: "saludo", text: "Dear Mr. Peterson," },
          { label: "agradecer", text: "Thank you for taking the time to share your feedback about your recent stay." },
          { label: "disculpa", text: "I am very sorry that your room was not ready on arrival and that you had to wait over an hour. This is not the standard we aim for." },
          { label: "solución", text: "We have reviewed our housekeeping schedule to make sure this does not happen again. As a gesture of goodwill, we have refunded the first night of your stay." },
          { label: "cierre", text: "We hope to have the opportunity to welcome you back and show you the experience you deserve." },
          { label: "firma", text: "Kind regards,<br>Sofia Reyes<br>Guest Relations Manager" },
        ] } },
        { phrases: { items: [
          ["Thank you for bringing this to our attention.", "Gracias por comunicárnoslo."],
          ["I sincerely apologize for the inconvenience.", "Le pido disculpas por las molestias."],
          ["As a gesture of goodwill, …", "Como gesto de buena voluntad, …"],
          ["We have taken steps to…", "Hemos tomado medidas para…"],
          ["We hope to welcome you back soon.", "Esperamos volver a recibirle pronto."],
        ] } },
        { tip: { html: "Evita culpar al cliente o dar excusas técnicas: <i>✗ It wasn't our fault, the cleaner was sick.</i> Reconoce, soluciona y mira hacia delante." } },
      ],
      quiz: [
        q("wr-complaint-reply-1", "¿Qué va justo después de agradecer la opinión?", ["Una disculpa clara", "Una excusa detallada", "Una oferta comercial"], ["Correcto.", "Las excusas largas empeoran la respuesta.", "Primero hay que disculparse."]),
        q("wr-complaint-reply-2", "«Como gesto de buena voluntad» se dice…", ["As a gesture of goodwill", "Like a good will gesture", "As a good wish"], ["Correcto.", "Calco incorrecto.", "No significa eso."]),
      ],
    },
    {
      id: "wr-informal",
      title: "Email informal a un amigo",
      level: "A2",
      lesson: [
        { model: { title: "Modelo · contar novedades", parts: [
          { label: "saludo", text: "Hi Jess," },
          { label: "apertura", text: "Thanks for your email! Sorry I haven't written for ages — it's been crazy at work." },
          { label: "novedades", text: "Guess what? I got the job at the hotel! I started last Monday and so far I love it. My colleagues are really nice." },
          { label: "pregunta", text: "How about you? Are you still thinking of coming to Spain in the summer?" },
          { label: "cierre", text: "Let me know! Talk soon," },
          { label: "firma", text: "Ana" },
        ] } },
        { phrases: { items: [
          ["Sorry I haven't written for ages.", "Perdona que no te haya escrito en siglos."],
          ["Guess what?", "¿A que no sabes qué?"],
          ["How about you?", "¿Y tú qué tal?"],
          ["Let me know!", "¡Ya me dirás!"],
          ["Say hi to… from me.", "Saluda a… de mi parte."],
        ] } },
      ],
      quiz: [q("wr-informal-1", "¿Cuál es una despedida informal?", ["Talk soon,", "Yours faithfully,", "Sincerely,"], ["Correcto.", "Muy formal (británico).", "Formal."])],
    },
    {
      id: "wr-report",
      title: "Informe breve",
      level: "B2",
      lesson: [
        { def: "Un <b>informe</b> organiza información para que alguien decida. Lleva <b>título</b>, <b>secciones con encabezado</b>, lenguaje impersonal y una <b>recomendación</b> final." },
        { model: { title: "Modelo · informe sobre la satisfacción de los clientes", parts: [
          { label: "título", text: "Guest Satisfaction Report – Summer Season" },
          { label: "introducción", text: "<b>Introduction.</b> The aim of this report is to summarize guest feedback from June to August and to suggest improvements." },
          { label: "hallazgos", text: "<b>Findings.</b> Overall satisfaction rose to 4.3 out of 5. Guests particularly praised the breakfast and the friendliness of staff. However, around 20% of reviews mentioned slow check-in at peak times." },
          { label: "recomendación", text: "<b>Recommendations.</b> It is recommended that an additional receptionist be scheduled between 2 and 5 p.m. on Fridays and Saturdays. Online check-in should also be promoted in the confirmation email." },
          { label: "conclusión", text: "<b>Conclusion.</b> With these changes, we expect check-in complaints to fall significantly next season." },
        ] } },
        { phrases: { items: [
          ["The aim of this report is to…", "El objetivo de este informe es…"],
          ["According to the data, …", "Según los datos, …"],
          ["The majority of guests…", "La mayoría de los clientes…"],
          ["It is recommended that…", "Se recomienda que…"],
          ["In conclusion, …", "En conclusión, …"],
        ] } },
        { tip: { kind: "info", html: "Usa <b>cifras</b> y verbos de tendencia: <i>rose, fell, increased slightly, remained stable</i>. Y la pasiva impersonal: <i>It was found that…</i>" } },
      ],
      quiz: [q("wr-report-1", "¿Qué frase es propia de un informe?", ["It is recommended that staff receive training.", "I think staff should totally get training!", "Staff need training, right?"], ["Impersonal y formal.", "Demasiado personal e informal.", "Coloquial."])],
    },
    {
      id: "wr-review",
      title: "Reseña",
      level: "B1",
      lesson: [
        { formula: ["Título atractivo", "+", "Qué y dónde", "+", "Lo bueno", "+", "Lo malo", "+", "Recomendación"] },
        { model: { title: "Modelo · reseña de un restaurante", parts: [
          { label: "título", text: "A hidden gem by the harbor" },
          { label: "presentación", text: "If you're looking for fresh seafood without the tourist prices, Marina's is the place to go." },
          { label: "lo bueno", text: "The grilled octopus was perfectly cooked, and the staff were warm and attentive without being pushy." },
          { label: "lo malo", text: "The only downside is the noise: on a busy night, it's hard to hold a conversation." },
          { label: "recomendación", text: "All in all, I'd highly recommend it for a casual dinner. Just book ahead and ask for a table on the terrace." },
        ] } },
        { phrases: { items: [
          ["… is the place to go.", "… es el sitio ideal."],
          ["The only downside is…", "La única pega es…"],
          ["It's well worth a visit.", "Merece mucho la pena."],
          ["All in all, …", "En resumen, …"],
          ["I'd highly recommend it.", "Lo recomiendo mucho."],
        ] } },
      ],
      quiz: [q("wr-review-1", "«La única pega» se dice…", ["The only downside", "The only stick", "The unique problem"], ["Correcto.", "Calco literal.", "«unique» significa único en su especie."])],
    },
    {
      id: "wr-essay",
      title: "Ensayo de opinión",
      level: "B2",
      lesson: [
        { def: "Ensayo tipo Cambridge (B2 First / C1 Advanced): <b>introducción</b> con tu postura, <b>dos párrafos</b> de argumentos con ejemplos, uno con el <b>punto de vista contrario</b> y una <b>conclusión</b>. 140–190 palabras en B2; 220–260 en C1." },
        { model: { title: "Modelo · «Should tourists pay a city tax?»", parts: [
          { label: "introducción", text: "Many popular cities now charge visitors a small daily tax. In my opinion, this is a fair way to fund the services that tourism uses." },
          { label: "argumento 1", text: "Firstly, tourists rely on public transport, clean streets and safe beaches, all of which are paid for by local taxpayers. A modest fee simply shares that cost." },
          { label: "argumento 2", text: "Furthermore, the money can be invested directly in the areas most affected, for example by repairing historic buildings." },
          { label: "contraargumento", text: "On the other hand, some argue that the tax discourages visitors. However, evidence from cities such as Barcelona suggests that a few euros a night has little effect on demand." },
          { label: "conclusión", text: "To sum up, provided the revenue is spent transparently, a tourist tax benefits both residents and visitors." },
        ] } },
        { table: { caption: "Conectores por función", head: ["Función", "Conectores"], rows: [
          ["Añadir", "Furthermore · Moreover · In addition"],
          ["Contrastar", "However · On the other hand · Although"],
          ["Ejemplificar", "For example · such as · for instance"],
          ["Causa / efecto", "Therefore · As a result · Consequently"],
          ["Concluir", "To sum up · In conclusion · All things considered"],
        ] } },
        { tip: { html: "No empieces cada frase con <i>I think</i>: varía con <i>In my view, I would argue that, It seems clear that</i>. Y nunca <i>✗ In my opinion, I think…</i> (redundante)." } },
        { compare: [{ idx: "3.4", label: "Conectores discursivos" }, { idx: "3.5", label: "Conectores de contraste" }] },
      ],
      quiz: [
        q("wr-essay-1", "¿Qué conector introduce el punto de vista contrario?", ["On the other hand", "Furthermore", "Therefore"], ["Correcto.", "Añade, no contrasta.", "Indica consecuencia."]),
        q("wr-essay-2", "¿Qué frase es redundante?", ["In my opinion, I think it's fair.", "In my opinion, it's fair.", "I would argue that it's fair."], ["«In my opinion» y «I think» dicen lo mismo.", "Correcta.", "Correcta."]),
      ],
    },
    {
      id: "wr-punctuation",
      title: "Puntuación: lo que cambia del español",
      level: "B1",
      lesson: [
        { def: "La puntuación inglesa se parece a la española, pero hay <b>diferencias que delatan</b> a un hispanohablante." },
        { table: { head: ["Signo", "En inglés", "Ejemplo"], rows: [
          ["¿ ¡", "No existen: solo al final", "Are you coming? · Great!"],
          ["Mayúsculas", "Días, meses, idiomas, nacionalidades, «I»", "On Monday, I speak Spanish."],
          ["Coma en números", "Separa miles; el punto es decimal", "1,250.50 = 1.250,50"],
          ["Comillas", "“…” en EE. UU.; el punto va dentro", "He said, “It's fine.”"],
          ["Oxford comma", "Coma antes de «and» en listas (EE. UU.)", "red, white, and blue"],
          ["Apóstrofo", "Contracciones y posesivo", "it's (it is) · the guest's bag"],
          ["Coma + however", "However va entre comas o tras punto y coma", "It's cheap; however, it's far."],
        ] } },
        { tip: { html: "La <b>coma no une dos frases completas</b> (comma splice): <i>✗ The room is ready, you can go up.</i> → usa punto, punto y coma o una conjunción: <i>The room is ready, <b>so</b> you can go up.</i>" } },
        { tip: { kind: "truco", html: "<b>its</b> = posesivo; <b>it's</b> = it is. <b>your</b> = tu; <b>you're</b> = you are. <b>their / there / they're</b>: suenan igual, se escriben distinto." } },
      ],
      quiz: [
        q("wr-punctuation-1", "¿Qué frase está bien puntuada?", ["The hotel is full; however, we can help you.", "The hotel is full, however we can help you.", "The hotel is full however, we can help you."], ["Correcto.", "Comma splice.", "La coma va mal colocada."]),
        q("wr-punctuation-2", "¿Cómo se escribe correctamente?", ["On Friday, I have an English class.", "On friday, I have an english class.", "on Friday, i have an English class."], ["Días e idiomas con mayúscula, y «I» siempre.", "friday y english van con mayúscula.", "«I» siempre en mayúscula."]),
      ],
    },
  ],
};
