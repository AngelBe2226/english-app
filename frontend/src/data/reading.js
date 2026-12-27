// Lectura graduada: textos por nivel con glosario y preguntas de comprensión.
// La opción correcta es la primera (la app las baraja).
const q = (id, question, options, explain) => ({ id, question, options, correctIndex: 0, explain });
const P = (...paras) => paras.map((en) => ({ en }));

const BASE = [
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

// Ampliación 2026-12: 4 textos más por nivel (6 en total), más largos.
const MORE = [
  // ---------------- A1 ----------------
  {
    id: "rd-a1-diner",
    level: "A1",
    title: "Rosa's Diner: today's menu",
    es: "El menú del día de una cafetería",
    lines: P(
      "Welcome to Rosa's Diner! We are open every day from 7 a.m. to 9 p.m.",
      "BREAKFAST (7 to 11 a.m.): pancakes with fruit, $8. Two eggs with toast and bacon, $9. Coffee is free with every breakfast.",
      "LUNCH (12 to 4 p.m.): chicken sandwich and fries, $12. Tomato soup and bread, $7. Big green salad, $10. Kids' menu: small burger and juice, $6.",
      "DESSERTS: apple pie, $5. Chocolate cake, $6. Ice cream: vanilla or strawberry, $4.",
      "DRINKS: coffee or tea, $3. Orange juice, $4. Water is free.",
      "Today's special: fish tacos with rice, $11. Ask your server about vegetarian options. We do not take reservations. Sorry, no dogs inside."
    ),
    glossary: [["pancakes", "tortitas"], ["fries", "patatas fritas (EE. UU.)"], ["kids", "niños"], ["today's special", "plato del día"], ["server", "camarero, camarera"], ["reservations", "reservas"]],
    quiz: [
      q("rd-a1-diner-1", "What is free with breakfast?", ["Coffee", "Orange juice", "Toast"], ["«Coffee is free with every breakfast».", "El zumo cuesta 4 $.", "La tostada va con los huevos, no es un extra gratis."]),
      q("rd-a1-diner-2", "How much is the tomato soup?", ["$7", "$10", "$12"], ["Correcto.", "Eso cuesta la ensalada.", "Eso cuesta el sándwich de pollo."]),
      q("rd-a1-diner-3", "Can you have lunch at 5 p.m.?", ["No, lunch is from 12 to 4", "Yes, until 9", "Only on weekends"], ["El almuerzo termina a las 4.", "A las 9 cierra el local, pero el menú de almuerzo acaba a las 4.", "No se dice."]),
      q("rd-a1-diner-4", "What is today's special?", ["Fish tacos with rice", "Apple pie", "A small burger"], ["Correcto.", "Es un postre.", "Es el menú infantil."]),
      q("rd-a1-diner-5", "Which sentence is true?", ["You can't book a table", "Dogs can come inside", "Water costs $3"], ["«We do not take reservations».", "«no dogs inside».", "El agua es gratis."]),
    ],
  },
  {
    id: "rd-a1-postcard",
    level: "A1",
    title: "A postcard from New York",
    es: "Una postal desde Nueva York",
    lines: P(
      "Dear Grandma,",
      "Greetings from New York! I'm here with my friend Julia for five days. The city is amazing, but very busy and noisy.",
      "Our hotel is in Manhattan, near Central Park. Our room is small, but it has a great view of the street.",
      "Yesterday we visited the Statue of Liberty. We took a boat to the island. It was cold and windy, but beautiful.",
      "Today we are going to a museum in the morning, and in the evening we have tickets for a show on Broadway. I'm very excited!",
      "The food here is fantastic. I eat a bagel every morning. Julia loves the pizza.",
      "I miss you. See you next Sunday!",
      "Lots of love, Sophie"
    ),
    glossary: [["greetings", "saludos"], ["busy", "concurrido, con mucho movimiento"], ["noisy", "ruidoso"], ["view", "vista"], ["windy", "con viento"], ["I miss you", "te echo de menos"]],
    quiz: [
      q("rd-a1-postcard-1", "Who is Sophie writing to?", ["Her grandmother", "Her friend Julia", "Her teacher"], ["«Dear Grandma».", "Julia viaja con ella.", "No."]),
      q("rd-a1-postcard-2", "How long is the trip?", ["Five days", "One week", "Two days"], ["«for five days».", "No.", "No."]),
      q("rd-a1-postcard-3", "How did they get to the Statue of Liberty?", ["By boat", "By bus", "On foot"], ["«We took a boat to the island».", "No.", "Está en una isla."]),
      q("rd-a1-postcard-4", "What are they doing this evening?", ["Seeing a show on Broadway", "Visiting a museum", "Walking in Central Park"], ["Correcto.", "El museo es por la mañana.", "No."]),
      q("rd-a1-postcard-5", "What does Sophie eat every morning?", ["A bagel", "Pizza", "Pancakes"], ["Correcto.", "La pizza le encanta a Julia.", "No."]),
    ],
  },
  {
    id: "rd-a1-gym",
    level: "A1",
    title: "Notice: the new hotel gym",
    es: "Aviso: el nuevo gimnasio del hotel",
    lines: P(
      "Good news for all guests! Our new gym is now open.",
      "Where is it? The gym is on the second floor, next to the spa.",
      "Opening hours: Monday to Friday, 6 a.m. to 10 p.m. Saturday and Sunday, 8 a.m. to 8 p.m.",
      "The gym is free for all hotel guests. Please bring your key card to open the door.",
      "Rules: Please wear sports shoes. Bring a towel; there are towels at the door. Don't eat in the gym. Children under 16 must be with an adult.",
      "Yoga classes: every Tuesday and Thursday at 7 a.m. The classes are free, but there are only ten places. Please sign up at reception the day before.",
      "Questions? Call reception on 0. Have a good workout!"
    ),
    glossary: [["notice", "aviso"], ["opening hours", "horario de apertura"], ["sports shoes", "zapatillas de deporte"], ["under 16", "menores de 16"], ["places", "plazas"], ["sign up", "apuntarse, inscribirse"], ["workout", "sesión de ejercicio"]],
    quiz: [
      q("rd-a1-gym-1", "Where is the gym?", ["On the second floor, next to the spa", "On the roof", "Next to reception"], ["Correcto.", "No.", "No."]),
      q("rd-a1-gym-2", "When does the gym close on Saturday?", ["At 8 p.m.", "At 10 p.m.", "At 6 a.m."], ["Fines de semana, de 8 a 20 h.", "A las 22 h cierra entre semana.", "A las 6 abre entre semana."]),
      q("rd-a1-gym-3", "How much does the gym cost for guests?", ["Nothing", "$10 a day", "$5 per class"], ["«free for all hotel guests».", "No.", "Las clases también son gratis."]),
      q("rd-a1-gym-4", "Who must be with an adult?", ["Children under 16", "All guests", "People in yoga classes"], ["Correcto.", "No.", "No."]),
      q("rd-a1-gym-5", "How do you get a place in a yoga class?", ["Sign up at reception the day before", "Call the spa", "Just go at 7 a.m."], ["Correcto.", "No.", "Hay solo diez plazas: hay que apuntarse."]),
    ],
  },
  {
    id: "rd-a1-staff",
    level: "A1",
    title: "Meet our new receptionist",
    es: "Conoce a nuestra nueva recepcionista",
    lines: P(
      "This month we say hello to Aisha, our new receptionist!",
      "Aisha is twenty-six years old and she is from Morocco. She lives in Boston with her husband and their baby son, Adam.",
      "She speaks four languages: Arabic, French, Spanish and English. Guests from many countries can talk to her in their language.",
      "Before this job, Aisha worked in a hotel in Madrid for three years. She loves meeting new people and helping guests.",
      "In her free time, she likes cooking, reading and walking by the sea. Her favorite food is couscous, of course!",
      "Aisha works from Monday to Friday, in the morning. Please say hello when you see her at the front desk. Welcome to the team, Aisha!"
    ),
    glossary: [["say hello to", "dar la bienvenida, saludar a"], ["husband", "marido"], ["free time", "tiempo libre"], ["favorite", "favorito (EE. UU.)"], ["front desk", "recepción"], ["team", "equipo"]],
    quiz: [
      q("rd-a1-staff-1", "Where is Aisha from?", ["Morocco", "Spain", "France"], ["Correcto.", "Trabajó en Madrid, pero es de Marruecos.", "Habla francés, pero no es de Francia."]),
      q("rd-a1-staff-2", "How many languages does she speak?", ["Four", "Three", "Two"], ["Árabe, francés, español e inglés.", "Tres son los años en Madrid.", "No."]),
      q("rd-a1-staff-3", "Who is Adam?", ["Her son", "Her husband", "Her manager"], ["«their baby son, Adam».", "No se dice el nombre del marido.", "No."]),
      q("rd-a1-staff-4", "What does she like doing in her free time?", ["Cooking, reading and walking by the sea", "Playing tennis", "Watching TV"], ["Correcto.", "No.", "No."]),
      q("rd-a1-staff-5", "When does Aisha work?", ["Weekday mornings", "Weekend evenings", "Every night"], ["De lunes a viernes, por la mañana.", "No.", "No."]),
    ],
  },

  // ---------------- A2 ----------------
  {
    id: "rd-a2-blog",
    level: "A2",
    title: "Blog: my first week in Seattle",
    es: "Blog: mi primera semana en Seattle",
    lines: P(
      "Hi everyone! It's been one week since I moved to Seattle for my new job, so I want to tell you how it's going.",
      "First, the weather. Everyone told me it rains all the time here. That's not completely true, but it was gray and wet for five of my seven days. I bought a good raincoat on my second day, and I don't use an umbrella anymore, like the locals.",
      "My apartment is in a neighborhood called Fremont. It's quiet and full of small cafés and bookstores. The rent is expensive, so I'm sharing with a woman called Priya. She's a nurse and she works at night, so we don't see each other much!",
      "Work is going well. My colleagues are friendly and very relaxed. Nobody wears a suit, and on Friday some people even come in shorts. The hardest thing is the coffee: there are so many choices that I still don't know what to order.",
      "This weekend I'm going hiking in the mountains with two people from the office. I'm a bit nervous because they say it's a difficult trail, but I'll write about it next week!"
    ),
    glossary: [["it's been one week since", "hace una semana que"], ["wet", "húmedo, mojado"], ["raincoat", "chubasquero"], ["the locals", "la gente de allí"], ["neighborhood", "barrio"], ["sharing", "compartiendo (piso)"], ["hiking", "senderismo"], ["trail", "sendero, ruta"]],
    quiz: [
      q("rd-a2-blog-1", "Why did the writer move to Seattle?", ["For a new job", "To study", "To be near family"], ["«for my new job».", "No.", "No."]),
      q("rd-a2-blog-2", "What does the writer say about the rain?", ["It rained on most days, but not all the time", "It never rained", "It rained every single day"], ["Cinco de siete días: no «todo el tiempo».", "Llovió casi todos los días.", "Dice que no es del todo cierto."]),
      q("rd-a2-blog-3", "Why doesn't the writer see Priya much?", ["She works at night", "She travels a lot", "She lives in another apartment"], ["Correcto.", "No.", "Comparten piso."]),
      q("rd-a2-blog-4", "What is difficult for the writer at work?", ["Choosing what coffee to order", "The colleagues", "Wearing a suit"], ["Hay tantas opciones que aún no sabe qué pedir.", "Son simpáticos.", "Nadie lleva traje."]),
      q("rd-a2-blog-5", "How does the writer feel about the weekend plan?", ["A bit nervous", "Bored", "Angry"], ["«I'm a bit nervous».", "No.", "No."]),
    ],
  },
  {
    id: "rd-a2-roomservice",
    level: "A2",
    title: "How to order room service",
    es: "Cómo pedir el servicio de habitaciones",
    lines: P(
      "Hungry? Our kitchen is ready to bring food to your room twenty-four hours a day.",
      "Step 1: Choose your food from the menu in the drawer next to your bed. You can also see it on the TV: just press the red button on the remote control.",
      "Step 2: Call extension 5 from the phone in your room. Tell us your room number, what you want to eat and if you have any allergies.",
      "Step 3: Wait. Your order usually arrives in 30 to 40 minutes. Between 11 p.m. and 6 a.m. there is a smaller night menu, and it can take a little longer.",
      "Please note: there is a delivery charge of $5 for every order, and the cost goes on your room bill. You don't need to pay the waiter.",
      "When you finish, please put the tray outside your door. We will collect it. If you want breakfast in your room tomorrow, fill in the card on the door handle and hang it outside before 2 a.m."
    ),
    glossary: [["drawer", "cajón"], ["remote control", "mando a distancia"], ["extension", "extensión (teléfono)"], ["allergies", "alergias"], ["delivery charge", "recargo por servicio a domicilio"], ["room bill", "cuenta de la habitación"], ["tray", "bandeja"], ["door handle", "pomo de la puerta"]],
    quiz: [
      q("rd-a2-roomservice-1", "Where can you find the menu?", ["In the drawer next to the bed or on the TV", "Only at reception", "On the door"], ["Correcto.", "No.", "En la puerta está la tarjeta del desayuno."]),
      q("rd-a2-roomservice-2", "What should you tell them when you call?", ["Your room number, your order and any allergies", "Your credit card number", "Your name only"], ["Correcto.", "No se paga por teléfono.", "No."]),
      q("rd-a2-roomservice-3", "What happens at night?", ["The menu is smaller and it may take longer", "There is no room service", "It is free"], ["Correcto.", "Hay servicio 24 horas.", "Siempre hay 5 $ de recargo."]),
      q("rd-a2-roomservice-4", "How do you pay?", ["It goes on your room bill", "In cash to the waiter", "At the restaurant"], ["«You don't need to pay the waiter».", "No hace falta.", "No."]),
      q("rd-a2-roomservice-5", "How can you order breakfast for tomorrow?", ["Fill in the card and hang it outside before 2 a.m.", "Call at 6 a.m.", "Leave the tray outside"], ["Correcto.", "No.", "La bandeja es para recogerla."]),
    ],
  },
  {
    id: "rd-a2-museum",
    level: "A2",
    title: "Visiting the City Science Museum",
    es: "Información para visitar un museo",
    lines: P(
      "Plan your visit to the City Science Museum!",
      "Opening times: Tuesday to Sunday, 10 a.m. to 6 p.m. On Thursdays we stay open until 9 p.m. The museum is closed on Mondays and on public holidays.",
      "Tickets: adults $22, students and over-65s $15, children under 12 $10. Children under 4 go free. On the first Sunday of every month, entry is free for everyone, but it gets very crowded, so arrive early.",
      "Buy your tickets online and save $2 per ticket. Online tickets are for a specific time, so please arrive within thirty minutes of your time.",
      "Don't miss: the planetarium show (every hour, extra $5), the new dinosaur hall, and the hands-on area where kids can do their own experiments.",
      "Getting here: take the subway to Park Street, then walk five minutes. There is a car park, but it is small and costs $15 a day.",
      "Food and drink: there is a café on the ground floor. You can't eat in the exhibition rooms, but you can bring your own lunch and eat it in the picnic area outside."
    ),
    glossary: [["public holidays", "festivos"], ["over-65s", "mayores de 65"], ["crowded", "abarrotado"], ["within", "dentro de (un plazo)"], ["hands-on", "práctico, para tocar y experimentar"], ["car park", "aparcamiento"], ["picnic area", "zona de pícnic"]],
    quiz: [
      q("rd-a2-museum-1", "When can you visit in the evening?", ["On Thursdays until 9 p.m.", "Every day until 9 p.m.", "On Mondays"], ["Correcto.", "Solo los jueves.", "Los lunes cierra."]),
      q("rd-a2-museum-2", "How much does a ticket cost for a 3-year-old?", ["Nothing", "$10", "$15"], ["Menores de 4 gratis.", "Eso pagan los menores de 12.", "Eso pagan estudiantes y mayores."]),
      q("rd-a2-museum-3", "What is the advantage of buying online?", ["You save $2 per ticket", "You can arrive at any time", "You get a free planetarium show"], ["Correcto.", "Al contrario: tienen hora fija.", "El planetario cuesta 5 $ más."]),
      q("rd-a2-museum-4", "Why should you arrive early on the first Sunday of the month?", ["Entry is free and it gets very crowded", "It closes early", "There are special shows"], ["Correcto.", "No.", "No."]),
      q("rd-a2-museum-5", "Where can you eat your own lunch?", ["In the picnic area outside", "In the exhibition rooms", "In the planetarium"], ["Correcto.", "Está prohibido.", "No."]),
    ],
  },
  {
    id: "rd-a2-schedule",
    level: "A2",
    title: "Email: changes to the schedule",
    es: "Email: cambios en el horario",
    lines: P(
      "Subject: Holiday schedule and staff party",
      "Hi team,",
      "As you know, December is our busiest month, so I want to give you some important information.",
      "First, the new schedule for the holidays is now on the board in the staff room. Please check your shifts carefully. If you want to change a shift with a colleague, that's fine, but you must tell me by email first.",
      "Second, we need two more people to help at the New Year's Eve dinner. It's from 6 p.m. to 2 a.m., and you will get double pay. If you're interested, let me know by Friday.",
      "Third, the staff party is on January 10th at Marco's Restaurant, after the busy season. The hotel pays for dinner and the first two drinks. You can bring a partner.",
      "Finally, thank you all for your hard work this year. Our guest reviews have never been better!",
      "Best,",
      "Linda (Front Office Manager)"
    ),
    glossary: [["subject", "asunto"], ["busiest", "con más trabajo"], ["board", "tablón"], ["shifts", "turnos"], ["New Year's Eve", "Nochevieja"], ["double pay", "paga doble"], ["partner", "pareja"]],
    quiz: [
      q("rd-a2-schedule-1", "Where is the new schedule?", ["On the board in the staff room", "In an email attachment", "At reception"], ["Correcto.", "No va adjunto.", "No."]),
      q("rd-a2-schedule-2", "What must you do before changing a shift?", ["Tell Linda by email", "Ask the guests", "Pay a colleague"], ["Correcto.", "No.", "No."]),
      q("rd-a2-schedule-3", "What do people get for working on New Year's Eve?", ["Double pay", "A free hotel night", "A day off"], ["Correcto.", "No.", "No."]),
      q("rd-a2-schedule-4", "When is the staff party?", ["On January 10th", "On New Year's Eve", "On Friday"], ["Correcto.", "Esa noche hay cena para clientes.", "El viernes es el plazo para apuntarse."]),
      q("rd-a2-schedule-5", "What does the hotel pay for at the party?", ["Dinner and the first two drinks", "Everything", "Only the drinks"], ["Correcto.", "No todo.", "También la cena."]),
    ],
  },

  // ---------------- B1 ----------------
  {
    id: "rd-b1-volunteer",
    level: "B1",
    title: "Volunteering abroad: is it worth it?",
    es: "Voluntariado en el extranjero: ¿merece la pena?",
    lines: P(
      "Every year, thousands of young people spend their summer volunteering in another country. They build schools, teach English or work on conservation projects. But does this kind of travel really help, or is it just an expensive holiday with a good conscience?",
      "Supporters say that volunteering abroad opens people's eyes. Maya, 22, spent three months working at a turtle conservation center in Costa Rica. \"I learned more about the environment there than in four years at university,\" she says. \"And I finally became confident speaking Spanish.\"",
      "However, critics point out some serious problems. Many programs charge volunteers thousands of dollars, and it's not always clear how much of that money reaches the local community. In some cases, short-term volunteers take jobs that local people could do, and be paid for.",
      "Projects with children are especially controversial. Experts warn that when volunteers stay for only a week or two, children can become attached to them and then feel abandoned when they leave.",
      "So how can you choose well? First, look for organizations that are open about where the money goes. Second, choose projects that use skills you actually have. Third, stay as long as you can: a few months is better than a few days.",
      "Volunteering can be a wonderful experience, but the most important question is not \"What will I get from this?\" but \"Who really benefits?\""
    ),
    glossary: [["volunteering", "hacer voluntariado"], ["conservation", "conservación (de la naturaleza)"], ["with a good conscience", "con la conciencia tranquila"], ["opens people's eyes", "abre los ojos a la gente"], ["charge", "cobrar"], ["become attached to", "encariñarse con"], ["open about", "transparente sobre"], ["benefits", "sale ganando, se beneficia"]],
    quiz: [
      q("rd-b1-volunteer-1", "What did Maya gain from her experience?", ["Knowledge about the environment and confidence in Spanish", "A job in Costa Rica", "A university degree"], ["Correcto.", "No.", "Ya estudiaba en la universidad."]),
      q("rd-b1-volunteer-2", "What is one criticism of volunteer programs?", ["It's not always clear where the money goes", "They are too short to be fun", "They only accept students"], ["Correcto.", "No es esa la crítica.", "No."]),
      q("rd-b1-volunteer-3", "Why are short projects with children controversial?", ["Children may feel abandoned when volunteers leave", "Children don't like foreigners", "They are too expensive for families"], ["Correcto.", "No.", "No."]),
      q("rd-b1-volunteer-4", "Which piece of advice does the article give?", ["Stay as long as possible", "Choose the cheapest program", "Always work with children"], ["«a few months is better than a few days».", "No dice eso.", "No."]),
      q("rd-b1-volunteer-5", "What is the writer's main message?", ["Think about who really benefits from the project", "Volunteering abroad is always bad", "Everyone should volunteer abroad"], ["Correcto.", "Dice que puede ser una experiencia maravillosa.", "No lo plantea así."]),
    ],
  },
  {
    id: "rd-b1-thanksgiving",
    level: "B1",
    title: "Thanksgiving: more than a meal",
    es: "Acción de Gracias: más que una comida",
    lines: P(
      "For many Americans, the fourth Thursday of November is the most important day of the year, even more important than Christmas. It's Thanksgiving, a holiday when families get together to share a big meal and say what they are grateful for.",
      "The traditional story goes back to 1621, when English settlers in Massachusetts shared a harvest feast with the Wampanoag people. Historians now say the real story is more complicated, and for many Native Americans the day is a reminder of loss rather than a celebration.",
      "Whatever its history, the modern holiday is all about food. The star of the table is a roast turkey, usually served with stuffing, mashed potatoes, cranberry sauce and gravy. Dessert is almost always pumpkin pie.",
      "Thanksgiving is also the busiest travel period of the year. Millions of people fly or drive across the country to be with their families, and airports become extremely crowded on the Wednesday before.",
      "The day has its own traditions apart from food. In the morning, many people watch the Macy's parade in New York on TV, with its giant balloons. In the afternoon, American football is on in almost every home.",
      "And the day after Thanksgiving is Black Friday, when stores open early with huge discounts and the Christmas shopping season officially begins.",
      "If you are ever invited to a Thanksgiving dinner, bring something small, like a dessert or flowers, and be ready to eat a lot!"
    ),
    glossary: [["grateful", "agradecido"], ["settlers", "colonos"], ["harvest feast", "banquete de la cosecha"], ["a reminder of loss", "un recuerdo de lo perdido"], ["stuffing", "relleno"], ["mashed potatoes", "puré de patatas"], ["gravy", "salsa de carne"], ["parade", "desfile"]],
    quiz: [
      q("rd-b1-thanksgiving-1", "When is Thanksgiving?", ["On the fourth Thursday of November", "On the last Friday of November", "On December 25th"], ["Correcto.", "El viernes siguiente es Black Friday.", "Eso es Navidad."]),
      q("rd-b1-thanksgiving-2", "Why do some Native Americans see the day differently?", ["For them it is a reminder of loss", "They don't eat turkey", "It isn't a holiday in their states"], ["Correcto.", "No es el motivo.", "No."]),
      q("rd-b1-thanksgiving-3", "What is the usual dessert?", ["Pumpkin pie", "Apple pie", "Chocolate cake"], ["Correcto.", "No.", "No."]),
      q("rd-b1-thanksgiving-4", "Why are airports crowded on the Wednesday before?", ["Millions of people travel to see their families", "Stores have discounts", "There is a parade"], ["Correcto.", "Las rebajas son el viernes.", "El desfile es en Nueva York el jueves."]),
      q("rd-b1-thanksgiving-5", "What does the writer suggest if you are invited?", ["Bring something small, like a dessert or flowers", "Bring a turkey", "Arrive after dinner"], ["Correcto.", "No.", "No."]),
    ],
  },
  {
    id: "rd-b1-reviews",
    level: "B1",
    title: "How to answer online reviews",
    es: "Cómo responder a las reseñas en internet",
    lines: P(
      "Today, most travelers read reviews before they book a hotel. A single bad review won't ruin your business, but the way you respond to it can make a big difference. Here are five tips for hotel managers.",
      "1. Reply to everyone. Many managers only answer negative reviews, but thanking guests for positive comments shows that you are paying attention. Keep it short and personal: mention something specific they enjoyed.",
      "2. Don't reply when you're angry. Some reviews are unfair, and it's natural to feel upset. Wait a few hours, or ask a colleague to read your answer before you post it.",
      "3. Apologize, but don't make excuses. A guest who complains about a dirty bathroom doesn't want to hear that two cleaners were sick. Say sorry, explain what you are doing to fix the problem, and leave it there.",
      "4. Move the conversation offline. If the problem is complicated, invite the guest to contact you directly by email or phone. This shows you care, and it avoids a long public argument.",
      "5. Remember who you are really writing for. Your reply is not only for the person who wrote the review, but for the hundreds of future guests who will read it. A calm, professional answer can actually make people more likely to book.",
      "Finally, use reviews to learn. If several guests mention the same problem, it's probably not bad luck. It's something you need to change."
    ),
    glossary: [["ruin", "arruinar"], ["paying attention", "prestar atención"], ["upset", "molesto, disgustado"], ["post", "publicar"], ["make excuses", "poner excusas"], ["leave it there", "no darle más vueltas"], ["offline", "fuera de internet, en privado"], ["more likely to", "más propenso a"]],
    quiz: [
      q("rd-b1-reviews-1", "Why should managers reply to positive reviews too?", ["It shows they are paying attention", "It improves the hotel's ranking automatically", "Guests expect a discount"], ["Correcto.", "No se menciona.", "No."]),
      q("rd-b1-reviews-2", "What should you do if a review makes you angry?", ["Wait or ask a colleague to check your answer", "Reply immediately", "Delete the review"], ["Correcto.", "Al contrario.", "No se menciona."]),
      q("rd-b1-reviews-3", "Why shouldn't you say that two cleaners were sick?", ["Guests don't want excuses", "It's not true", "It's private information"], ["«Apologize, but don't make excuses».", "No se trata de eso.", "No es el motivo."]),
      q("rd-b1-reviews-4", "Who is a reply really written for?", ["Future guests who will read it", "Only the guest who complained", "The hotel staff"], ["Correcto.", "No solo para esa persona.", "No."]),
      q("rd-b1-reviews-5", "What does it mean if several guests mention the same problem?", ["Something needs to change", "It's bad luck", "The guests know each other"], ["«It's something you need to change».", "Dice que probablemente no es mala suerte.", "No."]),
    ],
  },
  {
    id: "rd-b1-cycling",
    level: "B1",
    title: "Why I started cycling to work",
    es: "Por qué empecé a ir al trabajo en bici",
    lines: P(
      "Two years ago, I was spending almost two hours a day in my car. My office was only eight miles from home, but the traffic was so bad that the journey often took fifty minutes each way. I was tired, stressed and, honestly, a bit overweight.",
      "Then one spring morning my car broke down, and a colleague lent me an old bike for the week. I expected to hate it. Instead, I arrived at work feeling awake and surprisingly happy. By the end of the week, I had decided to buy my own bike.",
      "It wasn't easy at first. The first few rides were exhausting, and I was nervous about cycling next to buses and trucks. I found a quieter route along the river, which is a little longer but much safer and more beautiful.",
      "Now the trip takes me about forty minutes, which is actually faster than driving on a bad day. I've lost twelve pounds without going to the gym, and I save around two hundred dollars a month on gas and parking.",
      "Of course, there are disadvantages. When it rains heavily, I take the bus. I keep a clean shirt at the office, and luckily our building has showers.",
      "My advice to anyone thinking about it? Start with one or two days a week, plan your route carefully, and invest in good lights. You might be surprised how much you enjoy it."
    ),
    glossary: [["each way", "por trayecto, en cada sentido"], ["overweight", "con sobrepeso"], ["broke down", "se averió"], ["lent", "prestó"], ["exhausting", "agotador"], ["route", "ruta, recorrido"], ["pounds", "libras (≈ 0,45 kg)"], ["gas", "gasolina (EE. UU.)"]],
    quiz: [
      q("rd-b1-cycling-1", "Why did the writer first ride a bike to work?", ["Their car broke down", "A doctor told them to", "The office moved"], ["Correcto.", "No.", "No."]),
      q("rd-b1-cycling-2", "How did they feel after the first week?", ["Surprisingly happy", "Exhausted and angry", "Bored"], ["Esperaba odiarlo y le encantó.", "Las primeras salidas fueron agotadoras, pero se sintió feliz.", "No."]),
      q("rd-b1-cycling-3", "Why did they choose the river route?", ["It's safer and more beautiful", "It's shorter", "It has a bus lane"], ["Correcto.", "Es algo más larga.", "No."]),
      q("rd-b1-cycling-4", "What do they do when it rains a lot?", ["Take the bus", "Drive", "Stay at home"], ["Correcto.", "No.", "No."]),
      q("rd-b1-cycling-5", "What is one piece of advice they give?", ["Start with one or two days a week", "Cycle every day from the start", "Buy an expensive bike"], ["Correcto.", "Al contrario.", "Recomienda invertir en luces, no en una bici cara."]),
    ],
  },

  // ---------------- B2 ----------------
  {
    id: "rd-b2-fourday",
    level: "B2",
    title: "The four-day week: hype or the future?",
    es: "La semana de cuatro días: ¿moda o futuro?",
    lines: P(
      "When a group of companies agreed to trial a four-day working week, with no reduction in pay, many observers expected chaos. Six months later, the results have surprised even some of the organizers.",
      "Of the sixty-one firms that took part, fifty-six decided to continue with the shorter week, and eighteen made the change permanent. Revenue stayed broadly the same, while the number of employees who quit fell by more than half. Staff reported sleeping better, feeling less burned out and spending more time with their families.",
      "So how did they get the same work done in less time? Mostly by cutting what one manager described as \"organizational noise\": fewer meetings, shorter meetings, and clearer rules about when people are expected to answer messages. Several companies introduced \"focus hours\" in the morning, when internal emails were discouraged.",
      "Not everyone is convinced. Critics point out that the companies involved chose to take part, so they were probably the ones most likely to succeed. The model is also much harder to apply in sectors such as healthcare, hospitality or retail, where someone has to be physically present for a fixed number of hours.",
      "Even supporters admit there are trade-offs. Some employees said their four working days had become more intense, with less time for informal conversations that build relationships and spark new ideas.",
      "Perhaps the most interesting finding is not about the number of days at all. The trial suggests that many organizations have never seriously asked how much of their working time is actually productive. Whether or not the four-day week spreads, that question is unlikely to go away."
    ),
    glossary: [["trial", "probar (a modo de prueba)"], ["revenue", "ingresos, facturación"], ["broadly", "en líneas generales"], ["quit", "dejar el trabajo"], ["burned out", "quemado, agotado"], ["discouraged", "desaconsejado"], ["trade-offs", "contrapartidas"], ["spark", "provocar, encender"]],
    quiz: [
      q("rd-b2-fourday-1", "What happened to the number of people leaving their jobs?", ["It fell by more than half", "It stayed the same", "It doubled"], ["Correcto.", "Bajó mucho.", "Al contrario."]),
      q("rd-b2-fourday-2", "How did companies manage to do the same work in less time?", ["By reducing meetings and other «organizational noise»", "By hiring more staff", "By working longer days"], ["Correcto.", "No se menciona.", "No es la explicación del texto."]),
      q("rd-b2-fourday-3", "Why are critics not fully convinced?", ["The companies chose to take part, so they were likely to succeed", "Revenue fell sharply", "Employees didn't like it"], ["Sesgo de selección: las que se apuntaron eran las más propensas a lograrlo.", "Los ingresos se mantuvieron.", "Al contrario."]),
      q("rd-b2-fourday-4", "Which sectors would find the model harder to apply?", ["Healthcare, hospitality and retail", "Technology and marketing", "Finance and law"], ["Requieren presencia física fija.", "No se mencionan.", "No se mencionan."]),
      q("rd-b2-fourday-5", "According to the writer, what is the most interesting finding?", ["Many organizations don't know how much of their time is productive", "Four days is the perfect number", "Employees prefer working from home"], ["Correcto.", "Dice que no va del número de días.", "No se menciona."]),
    ],
  },
  {
    id: "rd-b2-greenwashing",
    level: "B2",
    title: "Green hotel or greenwashing?",
    es: "¿Hotel sostenible o «greenwashing»?",
    lines: P(
      "You've almost certainly seen the little card in the bathroom: \"Help us save the planet. Reuse your towels.\" It sounds responsible, and in principle it is. Washing fewer towels saves water and energy. But it also saves the hotel money, which is why some guests have started to ask a fair question: is this about the environment, or about cutting costs?",
      "The term \"greenwashing\" describes companies that present themselves as environmentally friendly without making meaningful changes. In tourism, it is surprisingly common. A hotel may advertise its recycled key cards while running air conditioning in empty rooms, or highlight a rooftop garden while flying in most of its food from overseas.",
      "So how can travelers tell the difference? Experts suggest looking beyond the marketing. Genuine sustainability tends to show up in the boring details: how a building is heated and cooled, where the food comes from, how much waste is sent to landfill, and whether local staff are paid fairly and promoted.",
      "Independent certifications can help, although they vary widely in quality. The more credible ones require regular inspections and publish clear criteria, rather than simply charging a fee for a logo.",
      "Another good sign is transparency. Hotels that are serious about sustainability usually publish actual figures, such as energy use per guest night, and admit where they still fall short. Vague promises to be \"eco-conscious\" are much easier to make than measurable targets.",
      "None of this means the towel card is meaningless. Small actions add up. But if it is the only visible sign of a hotel's commitment, a little healthy skepticism is probably justified."
    ),
    glossary: [["in principle", "en teoría"], ["meaningful", "significativo, real"], ["highlight", "destacar"], ["overseas", "del extranjero"], ["landfill", "vertedero"], ["credible", "fiable, creíble"], ["fall short", "no estar a la altura"], ["add up", "sumar, ir acumulándose"]],
    quiz: [
      q("rd-b2-greenwashing-1", "Why do some guests doubt the towel card?", ["It also saves the hotel money", "Towels are never washed", "It uses too much paper"], ["Correcto.", "No.", "No."]),
      q("rd-b2-greenwashing-2", "What is «greenwashing»?", ["Appearing environmentally friendly without real changes", "Washing clothes with eco products", "Painting buildings green"], ["Correcto.", "Es un juego de palabras, no literal.", "No."]),
      q("rd-b2-greenwashing-3", "Where does genuine sustainability usually show?", ["In unglamorous details like heating, food and waste", "In marketing campaigns", "In rooftop gardens"], ["«the boring details».", "Al contrario: hay que mirar más allá del marketing.", "Puede ser solo escaparate."]),
      q("rd-b2-greenwashing-4", "What makes a certification more credible?", ["Regular inspections and clear criteria", "A higher fee", "A nicer logo"], ["Correcto.", "Pagar por un logo es justo lo que critica.", "No."]),
      q("rd-b2-greenwashing-5", "What is the writer's final opinion of the towel card?", ["It helps, but it shouldn't be the only sign of commitment", "It is completely meaningless", "It is the best way to save the planet"], ["Correcto.", "Dice que no carece de sentido.", "No."]),
    ],
  },
  {
    id: "rd-b2-disconnect",
    level: "B2",
    title: "The right to disconnect",
    es: "El derecho a la desconexión digital",
    lines: P(
      "It's ten o'clock at night. You're watching a film when your phone buzzes: an email from your manager. It probably isn't urgent, but now you're wondering whether to reply. For millions of workers, this small moment has become a normal part of the evening.",
      "Several countries have decided it shouldn't be. France was one of the first to introduce a \"right to disconnect\", requiring larger companies to agree rules with staff about when they can be contacted outside working hours. Similar laws have since appeared in Spain, Portugal, Belgium and Australia.",
      "Supporters argue that constant availability is quietly damaging people's health. Research has linked after-hours emails to higher stress, poorer sleep and more conflict at home, even when workers don't actually reply. Simply expecting a message, it seems, is enough to prevent people from switching off.",
      "Opponents worry that rigid rules don't fit the modern workplace. Teams increasingly work across time zones, and many employees value the flexibility to leave early and catch up later in the evening. A law that treats every late email as a problem could, they argue, make work less flexible, not more.",
      "In practice, the most effective solutions seem to come from within organizations rather than from the law. Some companies delay sending emails written at night until the next morning. Others ask managers to state clearly when a message needs an answer and when it can wait.",
      "Perhaps the real issue isn't technology but expectations. If people believe that their commitment is judged by how fast they reply, no law will make them put their phones down."
    ),
    glossary: [["buzzes", "vibra"], ["availability", "disponibilidad"], ["after-hours", "fuera del horario laboral"], ["switching off", "desconectar"], ["rigid", "rígido"], ["time zones", "husos horarios"], ["catch up", "ponerse al día"], ["commitment", "compromiso"]],
    quiz: [
      q("rd-b2-disconnect-1", "What did the French law require?", ["Larger companies to agree rules with staff about contact outside hours", "A ban on all work emails after 6 p.m.", "Higher pay for evening work"], ["Correcto.", "No es una prohibición total.", "No."]),
      q("rd-b2-disconnect-2", "According to research, what can cause stress even without replying?", ["Expecting a message", "Watching films", "Working across time zones"], ["«Simply expecting a message… is enough».", "No.", "No."]),
      q("rd-b2-disconnect-3", "Why do opponents dislike rigid rules?", ["They can reduce flexibility", "They are too expensive", "They only help managers"], ["Correcto.", "No.", "No."]),
      q("rd-b2-disconnect-4", "What do some companies do with emails written at night?", ["Delay sending them until the morning", "Delete them", "Forward them to managers"], ["Correcto.", "No.", "No."]),
      q("rd-b2-disconnect-5", "What does the writer think the real issue is?", ["Expectations about how fast people should reply", "Bad technology", "A lack of laws"], ["Correcto.", "Dice que no es la tecnología.", "Dice que ninguna ley lo arreglaría por sí sola."]),
    ],
  },
  {
    id: "rd-b2-cover",
    level: "B2",
    title: "A cover letter",
    es: "Una carta de presentación",
    lines: P(
      "Dear Ms. Bennett,",
      "I am writing to apply for the position of Guest Relations Manager at the Hamilton Grand, as advertised on your website. With six years of experience in luxury hotels and a genuine passion for creating memorable stays, I believe I would be a strong addition to your team.",
      "In my current role as Front Office Supervisor at the Lakeview Hotel in Chicago, I lead a team of twelve receptionists and concierges. Since I took on this position two years ago, our guest satisfaction scores have risen from 82 to 91 percent, largely thanks to a new pre-arrival program I designed, in which we contact guests a week before their stay to learn about their preferences.",
      "I am particularly drawn to the Hamilton Grand because of its reputation for personalized service and its recent investment in staff training. I also speak fluent Spanish and conversational Portuguese, which I understand would be valuable given the growing number of guests you welcome from Latin America.",
      "I would welcome the opportunity to discuss how my experience could contribute to your team. I am available for an interview at your convenience, and I can be reached at the phone number or email address below.",
      "Thank you for considering my application. I look forward to hearing from you.",
      "Yours sincerely,",
      "Sofia Marín"
    ),
    glossary: [["apply for", "solicitar (un puesto)"], ["as advertised", "según se anuncia"], ["memorable stays", "estancias memorables"], ["addition", "incorporación"], ["took on", "asumí"], ["drawn to", "atraído por"], ["at your convenience", "cuando le venga bien"], ["Yours sincerely", "Atentamente"]],
    quiz: [
      q("rd-b2-cover-1", "What job is Sofia applying for?", ["Guest Relations Manager", "Front Office Supervisor", "Receptionist"], ["Correcto.", "Ese es su puesto actual.", "No."]),
      q("rd-b2-cover-2", "What does she give as evidence of her success?", ["Guest satisfaction rose from 82% to 91%", "She won an award", "She trained 100 staff"], ["Correcto.", "No.", "Dirige a doce personas."]),
      q("rd-b2-cover-3", "What was her pre-arrival program?", ["Contacting guests a week before their stay", "A welcome drink at check-in", "A discount for early bookings"], ["Correcto.", "No.", "No."]),
      q("rd-b2-cover-4", "Why does she mention her languages?", ["The hotel has more and more guests from Latin America", "The job requires five languages", "She wants to work abroad"], ["Correcto.", "No se dice.", "No."]),
      q("rd-b2-cover-5", "What is the tone of the letter?", ["Formal and confident", "Informal and friendly", "Angry and demanding"], ["Correcto: registro formal con seguridad en sí misma.", "No.", "No."]),
    ],
  },

  // ---------------- C1 ----------------
  {
    id: "rd-c1-nostalgia",
    level: "C1",
    title: "In defense of nostalgia",
    es: "En defensa de la nostalgia",
    lines: P(
      "For most of its history, nostalgia was considered a disease. The word was coined in 1688 by a Swiss medical student to describe the dangerous homesickness of soldiers fighting far from home, and for the next two centuries doctors treated it with everything from leeches to threats of punishment.",
      "Even after it stopped being seen as an illness, nostalgia kept a poor reputation. It was dismissed as a sentimental indulgence at best and, at worst, a refusal to accept the present, the emotional equivalent of looking in the rear-view mirror while driving forward.",
      "Over the past two decades, however, psychologists have begun to paint a rather different picture. In a series of studies, people who were asked to recall a nostalgic memory subsequently reported feeling more socially connected, more optimistic and more convinced that their lives had meaning. Strikingly, nostalgia seems to be triggered most often by loneliness, boredom or anxiety, as if the mind were reaching for a resource it knows will help.",
      "This is not to say that nostalgia is harmless. Researchers distinguish between a reflective form, which acknowledges that the past was imperfect, and a restorative form, which insists that things really were better and should be brought back. It is the latter that politicians and advertisers are most eager to exploit.",
      "The distinction matters. Remembering a summer evening with friends can remind us of what we value and give us the motivation to seek it out again. Believing that an entire society was once perfect, and has since been ruined, tends to breed resentment rather than resilience.",
      "Nostalgia, in other words, is less a way of living in the past than a way of borrowing from it. Used wisely, it is not a retreat from the present but a means of facing it."
    ),
    glossary: [["coined", "acuñó (una palabra)"], ["homesickness", "añoranza del hogar"], ["leeches", "sanguijuelas"], ["dismissed as", "despreciado como"], ["indulgence", "capricho, autocomplacencia"], ["triggered", "desencadenado"], ["eager to exploit", "deseosos de aprovechar"], ["breed resentment", "engendrar resentimiento"]],
    quiz: [
      q("rd-c1-nostalgia-1", "How was nostalgia originally understood?", ["As a medical condition", "As a form of poetry", "As a sign of intelligence"], ["Se acuñó como enfermedad de los soldados.", "No.", "No."]),
      q("rd-c1-nostalgia-2", "What did recent studies find about recalling nostalgic memories?", ["People felt more connected and optimistic", "People became more anxious", "People remembered less"], ["Correcto.", "Al contrario: la ansiedad lo desencadena, no lo resulta.", "No."]),
      q("rd-c1-nostalgia-3", "What does the writer find striking?", ["Nostalgia tends to appear when people feel lonely or anxious", "Children feel more nostalgia than adults", "Nostalgia is rare"], ["Como si la mente buscara un recurso que sabe que ayuda.", "No.", "No."]),
      q("rd-c1-nostalgia-4", "Which form of nostalgia does the writer warn against?", ["Restorative nostalgia, which wants to bring the past back", "Reflective nostalgia", "All memories of childhood"], ["Es la que explotan políticos y publicistas.", "La reflexiva reconoce que el pasado fue imperfecto.", "No."]),
      q("rd-c1-nostalgia-5", "What is the main idea of the last paragraph?", ["Nostalgia, used well, helps us face the present", "We should forget the past", "Nostalgia is a retreat from reality"], ["«a means of facing it».", "No.", "Dice justo lo contrario."]),
    ],
  },
  {
    id: "rd-c1-luxury",
    level: "C1",
    title: "What does luxury mean now?",
    es: "¿Qué significa hoy el lujo?",
    lines: P(
      "Not long ago, luxury in hospitality was easy to recognize. It meant marble lobbies, gold taps, thread counts in the hundreds and a small army of staff in uniform. It was, above all, a display: of wealth on the part of the hotel, and of status on the part of the guest.",
      "That definition is quietly falling apart. The travelers who now spend most on hotel rooms, younger, often self-made and wary of anything that looks ostentatious, are increasingly unimpressed by opulence for its own sake. What they are willing to pay for is harder to photograph: time, space, silence and the sense of having experienced something no one else has.",
      "This shift has produced some curious results. Remote lodges with no Wi-Fi now charge more than city palaces. Guests pay premium rates to forage for their own dinner, or to be left entirely alone. One luxury group has removed the televisions from its rooms, presenting their absence as a feature rather than a cost-saving measure.",
      "Skeptics argue that this is the same snobbery in a new costume. Simplicity, after all, is only a luxury to those who can choose it. A rustic cabin is romantic when you've flown in by private plane; it is rather less so when it is the only home you can afford.",
      "There is truth in this, but it overlooks something. The new luxury is, at least in theory, less about owning and more about attention: being known, being cared for, being given an experience shaped around you rather than around a brand standard. That is extraordinarily difficult to deliver at scale, which is precisely why it commands a high price.",
      "For hotels, the lesson is uncomfortable. Marble can be bought. Genuine attentiveness has to be built, slowly, through the people who work there, and it disappears the moment they are undervalued."
    ),
    glossary: [["thread counts", "número de hilos (de las sábanas)"], ["display", "exhibición"], ["falling apart", "desmoronándose"], ["self-made", "hecho a sí mismo"], ["wary of", "receloso de"], ["opulence", "opulencia"], ["forage", "recolectar (alimentos silvestres)"], ["commands a high price", "alcanza un precio alto"]],
    quiz: [
      q("rd-c1-luxury-1", "What was traditional hotel luxury mainly about?", ["Displaying wealth and status", "Silence and simplicity", "Local food"], ["«above all, a display».", "Eso es el lujo nuevo.", "No."]),
      q("rd-c1-luxury-2", "What do today's biggest spenders value?", ["Time, space, silence and unique experiences", "Gold taps and marble", "Large televisions"], ["Correcto.", "Eso ya no les impresiona.", "Un grupo incluso las retira."]),
      q("rd-c1-luxury-3", "What is the skeptics' argument?", ["Simplicity is only a luxury for people who can choose it", "Remote lodges are too cheap", "Luxury hotels are disappearing"], ["Es el mismo esnobismo con otro disfraz.", "Al contrario.", "No."]),
      q("rd-c1-luxury-4", "Why is the new luxury expensive, according to the writer?", ["Personal attention is very hard to deliver at scale", "Remote locations cost more to build", "Guests demand more staff in uniform"], ["Correcto.", "No es el argumento.", "Eso es el lujo antiguo."]),
      q("rd-c1-luxury-5", "What is the «uncomfortable lesson» for hotels?", ["Real attentiveness depends on valuing their staff", "Marble is too expensive", "They must remove all technology"], ["Desaparece en cuanto se infravalora a quien trabaja allí.", "Dice que el mármol se compra.", "No."]),
    ],
  },
  {
    id: "rd-c1-attention",
    level: "C1",
    title: "Who owns your attention?",
    es: "¿De quién es tu atención?",
    lines: P(
      "Economists have long reminded us that when a product is free, we are usually the product. In the case of most social media platforms, what is being sold is not our data so much as our attention, measured in seconds, packaged and auctioned to advertisers thousands of times a day.",
      "This business model has a simple consequence: the platforms make more money the longer we stay. It is hardly surprising, then, that so many of their features, from infinite scrolling to autoplay and the unpredictable rhythm of notifications, seem designed less to serve us than to hold on to us.",
      "Some of the engineers who built these features have since expressed regret. They describe borrowing techniques from slot machines, whose power lies precisely in their unpredictability. A reward that arrives sometimes, but not always, is far more compelling than one that arrives every time.",
      "Not everyone accepts this framing. Critics of the \"attention crisis\" argue that similar fears greeted the novel, the radio and the television, and that blaming technology lets us avoid harder questions about loneliness, work and the shrinking of public spaces. They also point out that the research on harm is more mixed than headlines suggest.",
      "Both positions contain some truth. The tools are not neutral, and pretending otherwise is naive. But treating users as helpless victims is also misleading, and it risks encouraging a fatalism that makes change less likely.",
      "What seems clear is that attention, once taken for granted, has become a scarce and contested resource. Deciding where to place it is no longer a private habit but something closer to a political act, one that schools, employers and governments are only beginning to take seriously."
    ),
    glossary: [["auctioned", "subastado"], ["hold on to", "retener, aferrarse a"], ["regret", "arrepentimiento"], ["slot machines", "máquinas tragaperras"], ["compelling", "irresistible, cautivador"], ["framing", "planteamiento, enfoque"], ["taken for granted", "dado por sentado"], ["scarce", "escaso"]],
    quiz: [
      q("rd-c1-attention-1", "According to the text, what do platforms mainly sell?", ["Our attention", "Our personal data", "Their software"], ["«not our data so much as our attention».", "Lo matiza: no tanto los datos.", "No."]),
      q("rd-c1-attention-2", "Why are features like autoplay mentioned?", ["They seem designed to keep users on the platform", "They help users save time", "They reduce advertising"], ["Correcto.", "Al contrario.", "No."]),
      q("rd-c1-attention-3", "What do slot machines and notifications have in common?", ["Unpredictable rewards", "Bright colors", "They are both free"], ["Una recompensa que llega a veces es más adictiva.", "No.", "No."]),
      q("rd-c1-attention-4", "What do critics of the «attention crisis» argue?", ["Similar fears appeared with earlier technologies", "Social media has no effect on anyone", "Governments should ban smartphones"], ["La novela, la radio, la tele…", "No llegan a decir eso.", "No."]),
      q("rd-c1-attention-5", "What is the writer's overall position?", ["Both sides are partly right, but attention is now a contested resource", "Technology companies are entirely to blame", "Users are helpless victims"], ["Correcto.", "Rechaza ese extremo.", "Dice que es engañoso."]),
    ],
  },
  {
    id: "rd-c1-bookreview",
    level: "C1",
    title: "Book review: «Rooms of Strangers»",
    es: "Reseña de un libro sobre la historia del hotel",
    lines: P(
      "Few buildings reveal as much about a society as its hotels, argues Clara Whitfield in Rooms of Strangers, her ambitious and often delightful history of the institution. From the coaching inns of eighteenth-century England to today's capsule pods in Tokyo, she traces how the business of housing strangers has mirrored changing ideas about class, privacy and the very meaning of home.",
      "Whitfield is at her best in the nineteenth century, when the grand hotel emerged as what she calls a \"palace for the public.\" Her chapters on the first American hotels, which pioneered innovations such as indoor plumbing, elevators and the reception desk, are full of vivid detail. One memorable passage describes guests in 1830s Boston lining up simply to admire the novelty of a lock on their own bedroom door.",
      "The book is also illuminating on the people behind the scenes. Whitfield gives welcome attention to chambermaids, porters and kitchen staff, many of them immigrants, whose labor made the illusion of effortless luxury possible, and she is unsentimental about the conditions they endured.",
      "Where the book falters is in its final third. As Whitfield approaches the present, the narrative loses some of its focus, turning into a rather breathless survey of boutique hotels, home-sharing platforms and robot receptionists. Her conclusion, that the hotel is evolving \"from a place to sleep into a place to belong,\" is appealing but underdeveloped, and sits awkwardly with the evidence she has just presented about rising inequality in the industry.",
      "These are quibbles, though, with a book that wears its considerable research lightly. Anyone who has ever lingered in a hotel lobby and wondered about the lives passing through it will find Rooms of Strangers hard to put down."
    ),
    glossary: [["coaching inns", "posadas de diligencias"], ["mirrored", "reflejado"], ["pioneered", "fue pionero en"], ["indoor plumbing", "fontanería interior"], ["illuminating", "esclarecedor"], ["endured", "soportaron"], ["falters", "flaquea"], ["quibbles", "objeciones menores"]],
    quiz: [
      q("rd-c1-bookreview-1", "What is the book's central argument?", ["Hotels reflect changing ideas about class, privacy and home", "Hotels have hardly changed in 300 years", "Grand hotels were a mistake"], ["Correcto.", "Al contrario.", "No."]),
      q("rd-c1-bookreview-2", "Which part of the book does the reviewer like most?", ["The chapters on the nineteenth century", "The final third", "The conclusion"], ["«at her best in the nineteenth century».", "Es donde flaquea.", "Le parece poco desarrollada."]),
      q("rd-c1-bookreview-3", "Why is the anecdote about Boston mentioned?", ["To show how new private locks were at the time", "To criticize old hotels", "To describe a famous robbery"], ["La gente hacía cola para admirar la novedad.", "No.", "No."]),
      q("rd-c1-bookreview-4", "What is the reviewer's criticism of the conclusion?", ["It is underdeveloped and conflicts with the evidence on inequality", "It is too long", "It ignores robots"], ["Correcto.", "No.", "Sí los menciona."]),
      q("rd-c1-bookreview-5", "What is the reviewer's overall verdict?", ["Positive, despite some weaknesses", "Very negative", "Neutral and indifferent"], ["«quibbles» y «hard to put down».", "No.", "No."]),
    ],
  },
];

const ORDER = ["A1", "A2", "B1", "B2", "C1", "C2"];
// Ordenado por nivel (estable: dentro de cada nivel, primero los originales).
export const READING = [...BASE, ...MORE].sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level));
