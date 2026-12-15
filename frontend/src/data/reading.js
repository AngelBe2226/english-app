// Lectura graduada: textos por nivel con glosario y preguntas de comprensión.
// La opción correcta es la primera (la app las baraja).
const q = (id, question, options, explain) => ({ id, question, options, correctIndex: 0, explain });
const P = (...paras) => paras.map((en) => ({ en }));

export const READING = [
  {
    id: "rd-a1-hotel",
    level: "A1",
    title: "Welcome to the Sunny Hotel",
    es: "Información para huéspedes",
    lines: P(
      "Welcome to the Sunny Hotel! We hope you enjoy your stay.",
      "Breakfast is in the restaurant on the ground floor. It is open from 7 to 10 a.m. every day.",
      "The swimming pool is on the roof. It is open from 9 a.m. to 8 p.m. Towels are free.",
      "The Wi-Fi password is on your key card. Check-out time is 11 a.m. If you need help, call reception on 0."
    ),
    glossary: [["ground floor", "planta baja"], ["roof", "azotea, tejado"], ["towels", "toallas"], ["key card", "tarjeta de la habitación"]],
    quiz: [
      q("rd-a1-hotel-1", "Where is breakfast?", ["In the restaurant on the ground floor", "On the roof", "In your room"], ["Correcto.", "En la azotea está la piscina.", "No."]),
      q("rd-a1-hotel-2", "When does the pool close?", ["At 8 p.m.", "At 10 a.m.", "At 11 a.m."], ["Correcto.", "A las 10 cierra el desayuno.", "A las 11 es el check-out."]),
      q("rd-a1-hotel-3", "Where is the Wi-Fi password?", ["On the key card", "At reception", "In the restaurant"], ["Correcto.", "No.", "No."]),
    ],
  },
  {
    id: "rd-a1-email",
    level: "A1",
    title: "An email from a friend",
    es: "Un email de una amiga",
    lines: P(
      "Hi Carlos,",
      "How are you? I'm in Toronto now. I'm staying with my cousin. Her apartment is small but very nice.",
      "Toronto is a big city. It's very cold now, but people are friendly. Every morning I go to English classes. My teacher is from Ireland.",
      "Do you want to visit me in the summer? Write soon!",
      "Love, Emma"
    ),
    glossary: [["cousin", "primo, prima"], ["apartment", "piso (EE. UU.)"], ["friendly", "simpático, amable"]],
    quiz: [
      q("rd-a1-email-1", "Who is Emma staying with?", ["Her cousin", "Her teacher", "Carlos"], ["Correcto.", "No.", "Carlos recibe el email."]),
      q("rd-a1-email-2", "What is the weather like?", ["Very cold", "Hot", "Rainy"], ["Correcto.", "No.", "No."]),
      q("rd-a1-email-3", "Where is her teacher from?", ["Ireland", "Canada", "England"], ["Correcto.", "Está en Canadá, pero el profesor es irlandés.", "No."]),
    ],
  },
  {
    id: "rd-a2-review",
    level: "A2",
    title: "A restaurant review",
    es: "Una reseña de restaurante",
    lines: P(
      "Last Saturday my husband and I had dinner at Luigi's, a small Italian restaurant near the river.",
      "The food was excellent. I had the mushroom risotto, and he had a pizza with ham and olives. The portions were big, so we didn't have room for dessert.",
      "The only problem was the service. The restaurant was very busy, and we waited forty minutes for our food. The waiter was friendly but clearly stressed.",
      "Overall, I recommend Luigi's, but book early and don't go if you're in a hurry. Four stars out of five."
    ),
    glossary: [["portions", "raciones"], ["room for", "sitio para"], ["in a hurry", "con prisa"], ["overall", "en general"]],
    quiz: [
      q("rd-a2-review-1", "Why didn't they have dessert?", ["The portions were very big", "There was no dessert", "It was too expensive"], ["«we didn't have room for dessert».", "No.", "No habla del precio."]),
      q("rd-a2-review-2", "What was the problem?", ["They waited a long time", "The food was cold", "The waiter was rude"], ["Correcto: 40 minutos.", "La comida fue excelente.", "Era amable, aunque estresado."]),
      q("rd-a2-review-3", "What does the writer advise?", ["Book early and don't go in a hurry", "Don't go to Luigi's", "Order the pizza"], ["Correcto.", "Lo recomienda.", "No lo aconseja expresamente."]),
    ],
  },
  {
    id: "rd-a2-job",
    level: "A2",
    title: "Job advert: Barista",
    es: "Oferta de trabajo",
    lines: P(
      "Green Bean Coffee is looking for a friendly barista to join our team in Seattle.",
      "You will make coffee, serve customers and keep the café clean. Experience is useful, but not necessary — we offer full training.",
      "The job is part-time: twenty hours a week, including weekends. We pay $19 an hour, plus tips, and staff get free drinks.",
      "To apply, send your résumé to jobs@greenbean.example by March 15th."
    ),
    glossary: [["full training", "formación completa"], ["part-time", "a tiempo parcial"], ["tips", "propinas"], ["résumé", "currículum (EE. UU.)"]],
    quiz: [
      q("rd-a2-job-1", "Do you need experience?", ["No, they give training", "Yes, two years", "Yes, as a manager"], ["«not necessary — we offer full training».", "No.", "No."]),
      q("rd-a2-job-2", "How many hours is the job?", ["Twenty a week", "Forty a week", "Twenty a month"], ["Correcto.", "No: es a tiempo parcial.", "Es por semana."]),
      q("rd-a2-job-3", "Which is NOT mentioned as a benefit?", ["Free meals", "Tips", "Free drinks"], ["No mencionan comidas gratis.", "Sí: «plus tips».", "Sí: «free drinks»."]),
    ],
  },
  {
    id: "rd-b1-sleep",
    level: "B1",
    title: "Why we need sleep",
    es: "Por qué necesitamos dormir",
    lines: P(
      "Most adults need between seven and nine hours of sleep a night, yet around a third of people regularly get less than that.",
      "While we sleep, the brain is surprisingly busy. It sorts the information we collected during the day and stores important memories. This is why students who sleep well after studying usually remember more than those who stay up late.",
      "A lack of sleep doesn't just make us tired. Over time, it is linked to weight gain, a weaker immune system and a higher risk of accidents.",
      "Experts suggest going to bed at the same time every night, avoiding screens for an hour before sleeping, and keeping the bedroom cool and dark."
    ),
    glossary: [["yet", "sin embargo"], ["to sort", "ordenar, clasificar"], ["to stay up late", "acostarse tarde"], ["a lack of", "la falta de"], ["weight gain", "aumento de peso"]],
    quiz: [
      q("rd-b1-sleep-1", "What does the brain do during sleep?", ["It sorts information and stores memories", "It stops working", "It only rests"], ["Correcto.", "Al contrario: está «surprisingly busy».", "No solo descansa."]),
      q("rd-b1-sleep-2", "Which is NOT a consequence of little sleep?", ["Better memory", "Weight gain", "More accidents"], ["Al contrario: dormir bien mejora la memoria.", "Sí se menciona.", "Sí se menciona."]),
      q("rd-b1-sleep-3", "What does «yet» mean in the first sentence?", ["However", "Already", "Still"], ["Aquí yet = sin embargo.", "No.", "No."]),
    ],
  },
  {
    id: "rd-b1-tipping",
    level: "B1",
    title: "Tipping in the United States",
    es: "Las propinas en EE. UU.",
    lines: P(
      "Visitors to the United States are often surprised by how much people tip. In many restaurants, a tip of 18 to 20 percent of the bill is expected.",
      "This is because servers in many states earn a low basic wage and depend on tips for most of their income. Leaving no tip is usually seen as a sign that the service was very bad.",
      "Tips are also common for taxi drivers, hairdressers and hotel staff. A dollar or two per bag is normal for a porter.",
      "However, you don't usually tip in fast-food restaurants, shops or at the doctor's. If in doubt, check whether a service charge has already been added to the bill."
    ),
    glossary: [["to tip", "dar propina"], ["server", "camarero (EE. UU.)"], ["wage", "salario"], ["porter", "botones, mozo de equipaje"], ["service charge", "cargo por servicio"]],
    quiz: [
      q("rd-b1-tipping-1", "Why are tips so important for servers?", ["Their basic wage is low", "It's the law", "Restaurants ask for it"], ["Correcto.", "No dice que sea obligatorio por ley.", "No."]),
      q("rd-b1-tipping-2", "Where don't you usually tip?", ["In fast-food restaurants", "In taxis", "At the hairdresser's"], ["Correcto.", "En taxis sí.", "En la peluquería sí."]),
      q("rd-b1-tipping-3", "What should you check if in doubt?", ["If a service charge is already included", "The menu prices", "The tax rate"], ["Correcto.", "No.", "No."]),
    ],
  },
  {
    id: "rd-b2-tourism",
    level: "B2",
    title: "The problem with overtourism",
    es: "El problema del turismo masivo",
    lines: P(
      "In cities such as Venice, Barcelona and Amsterdam, residents have increasingly complained that tourism has made their neighborhoods unlivable. Rents have soared as apartments are converted into short-term rentals, and local shops have been replaced by souvenir stores.",
      "Authorities have responded in different ways. Venice has introduced an entry fee for day-trippers on busy dates, while Amsterdam has restricted new hotels and limited holiday rentals to a certain number of nights per year.",
      "Critics argue that such measures merely shift the problem elsewhere, or price out less wealthy travelers. Supporters counter that without limits, the very qualities that attract visitors will eventually disappear.",
      "What most experts agree on is that tourism needs to be managed rather than simply encouraged."
    ),
    glossary: [["unlivable", "invivible"], ["to soar", "dispararse"], ["day-tripper", "excursionista de un día"], ["to price out", "expulsar por precio"], ["to counter", "replicar"]],
    quiz: [
      q("rd-b2-tourism-1", "Why have rents risen?", ["Apartments are turned into short-term rentals", "New hotels were built", "Taxes went up"], ["Correcto.", "Ámsterdam limitó los hoteles.", "No."]),
      q("rd-b2-tourism-2", "What has Venice done?", ["Charged day visitors on busy dates", "Banned tourists", "Closed hotels"], ["Correcto: «an entry fee for day-trippers».", "No los prohíbe.", "No."]),
      q("rd-b2-tourism-3", "What do critics say?", ["The measures move the problem or exclude poorer travelers", "The measures go too far for residents", "Tourism should grow"], ["Correcto.", "No.", "No."]),
      q("rd-b2-tourism-4", "What do experts agree on?", ["Tourism should be managed", "Tourism should be stopped", "Nothing can be done"], ["Correcto.", "No.", "No."]),
    ],
  },
  {
    id: "rd-b2-negotiation",
    level: "B2",
    title: "Three rules of negotiation",
    es: "Tres reglas para negociar",
    lines: P(
      "Good negotiators rarely win by being aggressive. Instead, they follow a few simple principles.",
      "First, know your walk-away point before you start. If you haven't decided the minimum you'll accept, you are likely to accept too little under pressure.",
      "Second, ask more questions than you answer. The more you understand about what the other side really needs, the easier it is to find a deal that costs you little but matters a lot to them.",
      "Third, don't fill the silence. After making an offer, many people panic and immediately lower their price. Wait. Very often, the other person will speak first — and reveal more than they intended."
    ),
    glossary: [["walk-away point", "límite a partir del cual te retiras"], ["under pressure", "bajo presión"], ["a deal", "un acuerdo, un trato"], ["to reveal", "revelar"]],
    quiz: [
      q("rd-b2-negotiation-1", "Why should you decide your minimum in advance?", ["So you don't accept too little under pressure", "To impress the other side", "To speed things up"], ["Correcto.", "No.", "No."]),
      q("rd-b2-negotiation-2", "Why ask questions?", ["To understand what the other side really needs", "To waste time", "To look friendly"], ["Correcto.", "No.", "No."]),
      q("rd-b2-negotiation-3", "What do people often do after making an offer?", ["Lower their price because of the silence", "Leave the room", "Raise the price"], ["Correcto.", "No.", "Al contrario."]),
    ],
  },
  {
    id: "rd-c1-language",
    level: "C1",
    title: "Does language shape thought?",
    es: "¿La lengua moldea el pensamiento?",
    lines: P(
      "The idea that the language we speak shapes the way we think has fascinated linguists for nearly a century. In its strong form — that language determines what we are able to think — the hypothesis has been largely discredited.",
      "A weaker version, however, has found considerable support. Speakers of languages that describe directions in absolute terms (north, south) rather than relative ones (left, right) appear to keep track of orientation remarkably well, even indoors.",
      "Similarly, studies suggest that languages which mark grammatical gender may subtly influence how speakers describe objects, although the effects are small and not always consistent across experiments.",
      "The emerging consensus, then, is not that language imprisons thought, but that it nudges attention: it makes certain distinctions habitual, and therefore easier."
    ),
    glossary: [["largely discredited", "desacreditada en gran parte"], ["to keep track of", "llevar la cuenta de, no perder de vista"], ["subtly", "sutilmente"], ["to nudge", "empujar suavemente, orientar"]],
    quiz: [
      q("rd-c1-language-1", "What is said about the strong version of the hypothesis?", ["It has mostly been rejected", "It has been proven", "It is the new consensus"], ["«largely discredited».", "No.", "No."]),
      q("rd-c1-language-2", "What can speakers of «absolute direction» languages do well?", ["Keep track of orientation", "Learn other languages", "Describe colors"], ["Correcto.", "No.", "No."]),
      q("rd-c1-language-3", "How does the writer describe the gender effects?", ["Small and inconsistent", "Strong and clear", "Non-existent"], ["Correcto.", "No.", "Dice que existen, pero son pequeños."]),
      q("rd-c1-language-4", "What is the final conclusion?", ["Language guides attention rather than limiting thought", "Language limits thought", "Language has no effect"], ["Correcto: «nudges attention».", "Dice que no «imprisons thought».", "No."]),
    ],
  },
  {
    id: "rd-c1-ai",
    level: "C1",
    title: "Opinion: the hospitality touch",
    es: "Opinión: el toque humano",
    lines: P(
      "As self-service kiosks and automated check-ins spread across the hotel industry, it is tempting to conclude that the front-desk clerk is on borrowed time.",
      "I am not so sure. Automation is undeniably efficient at handling the predictable: keys, payments, standard requests. But hospitality has never really been about the predictable. It is about the moment something goes wrong — the lost passport, the birthday nobody mentioned, the flight that never arrived.",
      "Those moments call for judgment, empathy and a willingness to bend the rules, none of which machines are particularly good at.",
      "The smartest hotels, in my view, will use technology to strip away routine tasks precisely so that their staff have more time for the human ones."
    ),
    glossary: [["on borrowed time", "con los días contados"], ["undeniably", "indudablemente"], ["to call for", "requerir"], ["to bend the rules", "saltarse un poco las normas"], ["to strip away", "quitar, eliminar"]],
    quiz: [
      q("rd-c1-ai-1", "What is the writer's view of front-desk staff?", ["They will remain important", "They will disappear soon", "They are inefficient"], ["Correcto: «I am not so sure» de que desaparezcan.", "Es lo que se tiende a pensar, pero el autor no está de acuerdo.", "No."]),
      q("rd-c1-ai-2", "According to the text, what is automation good at?", ["Predictable tasks", "Emergencies", "Empathy"], ["Correcto.", "Al contrario.", "Al contrario."]),
      q("rd-c1-ai-3", "What does «on borrowed time» mean?", ["Likely to end soon", "Working overtime", "Paid by the hour"], ["Correcto.", "No.", "No."]),
    ],
  },
];
