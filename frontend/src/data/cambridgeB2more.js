// Simulacro Cambridge B2 First — exámenes 2 y 3 (Reading and Use of English
// completo: partes 1–7). Textos originales. Mismo formato que cambridge.js y
// cambridgeReading.js (en las de opción múltiple la correcta es la 0; el
// componente baraja con semilla).

export const B2_MORE = [
  // =====================================================================
  // EXAMEN 2
  // =====================================================================
  [
    {
      part: 1,
      type: "mcq-cloze",
      title: "The office after the pandemic",
      text: "When offices closed in 2020, most companies {{1}} that working from home would be a short-term measure. Few {{2}} how permanent the change would become. Today, a large {{3}} of employees divide their week between home and the office. Supporters argue that remote work {{4}} people time and money, since they no longer have to commute. Critics, {{5}} the other hand, worry that teams lose the informal chats that often {{6}} to new ideas. Managers have had to come {{7}} with new ways of keeping staff motivated, and some firms now {{8}} a great deal of effort into making the office a place people actually want to visit.",
      gaps: [
        { options: ["assumed", "regarded", "relied", "counted"], correctIndex: 0, explain: ["Assume that… = dar por hecho que…", "Regard necesita as: regard something as…", "Rely va con on: rely on something.", "Count en este sentido va con on: count on."] },
        { options: ["predicted", "expected", "waited", "hoped"], correctIndex: 0, explain: ["Predict how… = prever cómo…: admite una oración con how.", "Expect no va con how; sería expect that / expect something.", "Wait necesita for.", "Hope va con that o for, no con how."] },
        { options: ["proportion", "amount", "deal", "quantity"], correctIndex: 0, explain: ["A large proportion of + plural contable = una gran parte de.", "Amount se usa con incontables (an amount of money).", "A great deal of va con incontables.", "Quantity se usa sobre todo con cosas, no con personas."] },
        { options: ["saves", "spares", "keeps", "earns"], correctIndex: 0, explain: ["Save someone time and money = ahorrar tiempo y dinero a alguien.", "Spare someone something es «ahorrarle un mal rato», no tiempo y dinero.", "Keep no tiene este significado.", "Earn = ganar dinero trabajando."] },
        { options: ["on", "in", "at", "by"], correctIndex: 0, explain: ["On the other hand = por otro lado.", "«In the other hand» no existe.", "«At the other hand» no existe.", "«By the other hand» no existe."] },
        { options: ["lead", "result", "cause", "give"], correctIndex: 0, explain: ["Lead to = conducir a, dar lugar a.", "Result va con in: result in new ideas.", "Cause no lleva to: cause problems.", "Give necesita rise: give rise to."] },
        { options: ["up", "out", "over", "along"], correctIndex: 0, explain: ["Come up with = idear, proponer.", "Come out with = soltar (un comentario), no idear.", "Come over = pasarse por casa de alguien.", "Come along = venir con alguien, progresar."] },
        { options: ["put", "make", "take", "give"], correctIndex: 0, explain: ["Put effort into something = esforzarse en algo.", "Make an effort, pero no make effort into.", "Take no forma esta colocación.", "Give no forma esta colocación con into."] },
      ],
    },
    {
      part: 2,
      type: "open-cloze",
      title: "Learning to cook",
      text: "Learning to cook is one of the most useful skills you can have, {{1}} many young people leave home without knowing how to prepare even a simple meal. The good news is that it has never been easier to learn. There are thousands of free videos online, many of {{2}} are made by professional chefs. Start with a few basic dishes and practise them {{3}} you feel confident. Don't worry {{4}} making mistakes: even experienced cooks burn things from time to time. It is also a good idea to invite friends round and cook {{5}} them, as this gives you a reason to try something new. {{6}} long as you are patient, you will soon discover {{7}} cooking is not only useful but also relaxing. And you will certainly spend less money {{8}} takeaways.",
      gaps: [
        { answers: ["yet", "but"], why: "Contraste: es muy útil, pero/sin embargo muchos no saben cocinar." },
        { answers: ["which"], why: "Many of which: relativo tras preposición, referido a cosas (videos)." },
        { answers: ["until", "till"], why: "Practise them until you feel confident = hasta que te sientas seguro." },
        { answers: ["about"], why: "Worry about + -ing = preocuparse por." },
        { answers: ["for"], why: "Cook for someone = cocinar para alguien." },
        { answers: ["as", "so"], why: "As long as / so long as = siempre que." },
        { answers: ["that"], why: "Discover that + oración." },
        { answers: ["on"], why: "Spend money on something = gastar dinero en algo." },
      ],
    },
    {
      part: 3,
      type: "word-formation",
      title: "Why sleep matters",
      text: "Scientists have long known that sleep plays an {{1}} role in our health. Yet a {{2}} number of adults sleep less than seven hours a night. A lack of sleep reduces our {{3}} and makes us more likely to take {{4}} decisions at work. Some people believe they can manage {{5}} well on five hours, but research suggests this is highly {{6}}. Regular physical activity leads to {{7}} sleep, as does avoiding screens late at night. In short, a good night's rest is a {{8}}, not a luxury.",
      gaps: [
        { root: "ESSENCE", answers: ["essential"], why: "Adjetivo delante de role: essential = fundamental." },
        { root: "GROW", answers: ["growing"], why: "A growing number of = un número cada vez mayor (adjetivo en -ing)." },
        { root: "CONCENTRATE", answers: ["concentration"], why: "Sustantivo tras our: concentration." },
        { root: "CARE", answers: ["careless"], why: "Adjetivo negativo: careless decisions = decisiones descuidadas." },
        { root: "PERFECT", answers: ["perfectly"], why: "Adverbio que modifica a well: perfectly well." },
        { root: "LIKELY", answers: ["unlikely"], why: "La frase contradice esa creencia: highly unlikely = muy poco probable." },
        { root: "IMPROVE", answers: ["improved"], why: "Adjetivo delante de sleep: improved sleep = un sueño mejor." },
        { root: "NECESSARY", answers: ["necessity"], why: "Sustantivo tras a: a necessity, not a luxury." },
      ],
    },
    {
      part: 4,
      type: "transformations",
      title: "Key word transformations",
      min: 2,
      max: 5,
      items: [
        { lead: "It's not worth going to the museum on Monday because it's closed.", keyword: "POINT", before: "There's", after: "to the museum on Monday because it's closed.", answers: ["no point in going", "no point going"], model: "no point in going", why: "There's no point (in) + -ing = no merece la pena." },
        { lead: "'I'll call you tomorrow,' Anna said to me.", keyword: "PROMISED", before: "Anna", after: "me the next day.", answers: ["promised to call", "promised she would call", "promised that she would call", "promised she'd call"], model: "promised to call", why: "Promise to + infinitivo en estilo indirecto." },
        { lead: "The film was so boring that we left early.", keyword: "SUCH", before: "It was", after: "that we left early.", answers: ["such a boring film"], model: "such a boring film", why: "Such a + adjetivo + nombre + that." },
        { lead: "I'd prefer to stay at home tonight.", keyword: "RATHER", before: "I", after: "at home tonight.", answers: ["would rather stay", "'d rather stay"], model: "would rather stay", why: "Would rather + infinitivo sin to." },
        { lead: "They are building a new hotel near the beach.", keyword: "BEING", before: "A new hotel", after: "near the beach.", answers: ["is being built"], model: "is being built", why: "Pasiva del presente continuo: is being + participio." },
        { lead: "You should book early, otherwise you won't get a seat.", keyword: "UNLESS", before: "You won't get a seat", after: "early.", answers: ["unless you book"], model: "unless you book", why: "Unless = if not: unless you book early." },
      ],
    },
    {
      part: 5,
      type: "reading-mc",
      title: "Bees on the roof",
      paragraphs: [
        "When the manager of the hotel where I work announced that we were going to keep bees on the roof, most of the staff thought she was joking. We were a busy city-centre hotel with two hundred rooms, not a farm. I was the head of the kitchen at the time, and my first reaction was to worry about guests being stung on the terrace.",
        "It turned out that I had misunderstood how bees behave. A beekeeper came to talk to us and explained that honeybees are not interested in people at all; they spend their days flying to parks and gardens, sometimes several kilometres away. He also pointed out that cities can be surprisingly good places for bees, because there is a wide variety of flowers and fewer chemicals than in the countryside.",
        "The first year was a learning experience for everyone. Two of us volunteered to be trained, and we spent our breaks in white suits, checking the hives and trying not to panic. The harvest that autumn was small — just a few jars — but I will never forget the first time we served our own honey at breakfast. Guests kept asking where it came from.",
        "Since then the project has grown. We now have six hives, and the honey is used in desserts, cocktails and even a salad dressing. It is not a significant source of income; the beekeeping equipment and training cost more than we save on buying honey. The manager has always been clear that this was never the point.",
        "What the bees have given us is harder to measure. Guests book guided visits to the roof, and the local school sends classes to learn about pollination. Several members of staff who had never shown much interest in their jobs now talk about 'our bees' with real pride. One of the waiters has even started keeping hives at his parents' house.",
        "People sometimes ask me whether every hotel should do the same. I don't think so. Bees need people who will look after them properly, all year round, not only when it is fashionable. But for us, it has been one of the best decisions the hotel has ever made.",
      ],
      questions: [
        { q: "How did the writer first react to the manager's idea?", options: ["The writer was concerned about the safety of guests.", "The writer thought the hotel was too small for it.", "The writer was excited to use the honey in the kitchen.", "The writer believed the manager wanted to start a farm."], why: "«my first reaction was to worry about guests being stung on the terrace». Lo de la granja es lo que pensaba el personal, como broma." },
        { q: "According to the beekeeper, cities are suitable for bees because", options: ["they offer many different kinds of plants.", "bees there are less aggressive towards people.", "there are no chemicals in urban areas.", "bees do not need to fly long distances."], why: "«there is a wide variety of flowers and fewer chemicals»: menos químicos, no ninguno; y vuelan varios kilómetros." },
        { q: "What does the writer say about the first year of the project?", options: ["The amount of honey produced was disappointing but memorable.", "Most of the staff were trained as beekeepers.", "Guests complained about the honey at breakfast.", "The hives were checked by a professional beekeeper."], why: "«The harvest… was small — just a few jars — but I will never forget…». Solo se formaron dos personas." },
        { q: "What point does the writer make in the fourth paragraph?", options: ["The project was never intended to make money.", "The honey has become an important source of income.", "The hotel saves money by producing its own honey.", "The manager is disappointed with the financial results."], why: "«It is not a significant source of income… The manager has always been clear that this was never the point»." },
        { q: "What effect has the project had on some employees?", options: ["It has made them more enthusiastic about their work.", "It has persuaded them to change careers.", "It has encouraged them to visit local schools.", "It has given them new responsibilities in the kitchen."], why: "«Several members of staff who had never shown much interest… now talk about 'our bees' with real pride». Solo uno tiene colmenas en casa; no cambia de trabajo." },
        { q: "What is the writer's opinion in the final paragraph?", options: ["Keeping bees requires long-term commitment.", "All hotels should follow their example.", "Beekeeping has become too fashionable.", "The hotel should not have more hives."], why: "«Bees need people who will look after them properly, all year round, not only when it is fashionable»." },
      ],
    },
    {
      part: 6,
      type: "gapped-text",
      title: "The secret life of an airport",
      text:
        "Most travellers spend as little time as possible thinking about airports. We rush through them, complain about the queues and forget them as soon as we take off. {{1}} Behind the departure boards and duty-free shops, a large airport works like a small city that never sleeps.\n\n" +
        "Take the baggage system, for example. At a major hub, tens of thousands of suitcases pass through every day on kilometres of conveyor belts. {{2}} If a single scanner breaks down, the consequences can be felt within minutes on flights across the world.\n\n" +
        "Then there are the people you never see. Before the first passengers arrive, teams have already cleaned the terminals, checked the runways for debris and refuelled the aircraft. {{3}} Without them, even the most modern airport would stop working by lunchtime.\n\n" +
        "Airports also have to plan for situations most of us never imagine. {{4}} Heavy snow, a volcanic eruption or a sudden strike can leave thousands of passengers stranded overnight. Some airports keep camp beds, blankets and food in storage for exactly this reason.\n\n" +
        "In recent years, designers have started to pay much more attention to how travellers feel. {{5}} Gardens, quiet rooms and even swimming pools have appeared in terminals, along with natural light and local art.\n\n" +
        "Next time your flight is delayed, it might be worth looking around you. {{6}} You may find that the airport is a far more interesting place than you thought.",
      options: [
        "Each bag is scanned and sent to the right aircraft automatically.",
        "Yet this is a pity, because there is a lot more going on than we realise.",
        "Many of them start work at three or four in the morning.",
        "The aim is to make waiting less stressful rather than simply faster.",
        "One of the most important is what happens when flights cannot leave.",
        "Try to notice the small details that keep everything moving.",
        "Most airports, however, are still designed only for business travellers.",
      ],
      gaps: [
        { answer: 1, why: "«Yet this is a pity» reacciona a la idea anterior (no pensamos en los aeropuertos) y prepara «a large airport works like a small city»." },
        { answer: 0, why: "Sigue hablando de las maletas: «Each bag is scanned…» y después «If a single scanner breaks down…»." },
        { answer: 2, why: "«Many of them» = los equipos de los que habla, y «Without them» en la frase siguiente." },
        { answer: 4, why: "«One of the most important [situations]» y a continuación los ejemplos: nieve, volcán, huelga." },
        { answer: 3, why: "Tras «how travellers feel», el objetivo: esperar con menos estrés; luego los jardines y salas tranquilas." },
        { answer: 5, why: "Consejo al lector que conecta con «You may find…»." },
      ],
      extraWhy: "La G contradice el párrafo 5, que dice que los diseñadores ya piensan en todos los viajeros.",
    },
    {
      part: 7,
      type: "multiple-matching",
      title: "Learning online: four people, four new skills",
      texts: [
        { label: "A", title: "Nadia — learnt to code", body: "I work in a travel agency, and I wanted to build a website for my own small tour company. I followed an online course in the evenings for about six months. The videos were excellent, but what really kept me going was the online forum, where other beginners shared their problems. Nobody made me feel stupid for asking basic questions. My website isn't perfect, but I built every part of it myself, and I've already had my first bookings through it." },
        { label: "B", title: "George — learnt to play the guitar", body: "I'd always wanted to play, but I was embarrassed to have lessons at my age — I'm sixty-two. Online, nobody could see me making mistakes. The problem was that nobody could correct me either, and after a year I discovered I'd been holding the guitar wrongly the whole time. In the end I booked a few lessons with a real teacher to fix my bad habits. My advice: learn online, but get someone to check what you're doing." },
        { label: "C", title: "Sofia — learnt Italian", body: "I used a language app every day on the bus to work. It felt like a game, and I liked collecting points, but after eight months I realised I could translate sentences on a screen and still couldn't order a coffee in Rome. So I joined video conversations with native speakers. The first one was terrifying, but it made all the difference. The app gave me the words; real people taught me to use them." },
        { label: "D", title: "Daniel — learnt photography", body: "I bought an expensive camera and then realised I had no idea how to use it. Online tutorials solved that very quickly. What I hadn't expected was how much I'd learn by entering online competitions. I never won anything, but the judges' comments on my photos were more useful than any course. I now sell a few prints to hotels and cafés, which pays for my equipment, though I don't think I'll ever make a living from it." },
      ],
      items: [
        { q: "was worried about what other people might think", answer: 1, why: "George: «I was embarrassed to have lessons at my age»." },
        { q: "found that feedback from experts was particularly valuable", answer: 3, why: "Daniel: «the judges' comments on my photos were more useful than any course»." },
        { q: "realised that progress in one area did not mean real ability", answer: 2, why: "Sofia: podía traducir en la pantalla «and still couldn't order a coffee»." },
        { q: "appreciated the support of other learners", answer: 0, why: "Nadia: «what really kept me going was the online forum, where other beginners shared their problems»." },
        { q: "had been doing something incorrectly without knowing", answer: 1, why: "George: «I'd been holding the guitar wrongly the whole time»." },
        { q: "learnt the skill for a specific business purpose", answer: 0, why: "Nadia: «I wanted to build a website for my own small tour company»." },
        { q: "earns a little money from the skill", answer: 3, why: "Daniel: «I now sell a few prints… which pays for my equipment»." },
        { q: "studied while travelling to work", answer: 2, why: "Sofia: «every day on the bus to work»." },
        { q: "says the result is not perfect but is entirely their own work", answer: 0, why: "Nadia: «My website isn't perfect, but I built every part of it myself»." },
        { q: "found a first experience frightening but extremely helpful", answer: 2, why: "Sofia: «The first one was terrifying, but it made all the difference»." },
      ],
    },
  ],

  // =====================================================================
  // EXAMEN 3
  // =====================================================================
  [
    {
      part: 1,
      type: "mcq-cloze",
      title: "Seeing a city by bike",
      text: "More and more visitors are choosing to explore cities on two wheels. Bike tours have become one of the fastest-growing {{1}} of the tourism industry, and it is easy to see why. On a bike you can {{2}} far more ground than on foot, yet you are still close enough to notice the details that tourists in buses {{3}}. Most tours are led by local guides who {{4}} a real passion for their city. They know the best viewpoints and can {{5}} you away from the crowds. Tours are usually suitable for all {{6}} of fitness, and many companies now offer electric bikes for those who find the hills a {{7}} too challenging. Just remember to {{8}} a helmet: safety should always come first.",
      gaps: [
        { options: ["sectors", "branches", "fields", "regions"], correctIndex: 0, explain: ["Sectors of an industry = sectores de una industria.", "Branches se usa para sucursales o ramas del saber.", "Fields = campos de estudio o actividad, no partes de una industria.", "Regions es geográfico."] },
        { options: ["cover", "cross", "pass", "reach"], correctIndex: 0, explain: ["Cover ground = recorrer terreno: colocación fija.", "Cross ground no es una colocación.", "Pass no forma esta colocación.", "Reach = llegar a un lugar concreto."] },
        { options: ["miss", "lose", "fail", "lack"], correctIndex: 0, explain: ["Miss = no ver, perderse algo.", "Lose = perder algo que tenías.", "Fail necesita to + infinitivo.", "Lack = carecer de algo."] },
        { options: ["share", "divide", "spread", "join"], correctIndex: 0, explain: ["Share a passion = compartir una pasión.", "Divide = dividir.", "Spread = difundir; no encaja con passion así.", "Join = unirse a."] },
        { options: ["lead", "drive", "carry", "bring"], correctIndex: 0, explain: ["Lead someone away from = llevar a alguien lejos de.", "Drive es conducir un vehículo.", "Carry = llevar en brazos o cargar.", "Bring indica movimiento hacia el hablante."] },
        { options: ["levels", "grades", "ranks", "steps"], correctIndex: 0, explain: ["Levels of fitness = niveles de forma física.", "Grades se usa para notas o calidades.", "Ranks se usa en el ejército o en jerarquías.", "Steps = pasos."] },
        { options: ["bit", "piece", "slice", "part"], correctIndex: 0, explain: ["A bit too = un poco demasiado.", "A piece necesita of + nombre.", "Slice = rebanada.", "A part no funciona como adverbio de grado."] },
        { options: ["wear", "dress", "put", "carry"], correctIndex: 0, explain: ["Wear a helmet = llevar puesto un casco.", "Dress no lleva objeto así (get dressed).", "Put on a helmet necesitaría on.", "Carry = llevar en la mano, no puesto."] },
      ],
    },
    {
      part: 2,
      type: "open-cloze",
      title: "The story of the sandwich",
      text: "The sandwich is named {{1}} John Montagu, the Fourth Earl of Sandwich, who lived in eighteenth-century England. According to a popular story, he was so fond {{2}} playing cards that he refused to stop for meals. Instead, he asked for meat to {{3}} served between two slices of bread, so that he could eat with one hand and keep playing with the other. Whether or not the story is true, people had been eating bread with fillings long {{4}} the Earl was born. What he did was give the idea a name. Today, millions of sandwiches are sold every day, and they come in almost every variety you {{5}} imagine. {{6}} their simplicity, they remain one of the most popular lunches in the world, partly {{7}} they are cheap and quick to prepare, and partly because they can be eaten almost {{8}}.",
      gaps: [
        { answers: ["after"], why: "Be named after someone = llevar el nombre de alguien." },
        { answers: ["of"], why: "Be fond of + -ing = ser aficionado a." },
        { answers: ["be"], why: "Pasiva con infinitivo: asked for meat to be served." },
        { answers: ["before"], why: "Long before = mucho antes de que." },
        { answers: ["can", "could"], why: "Every variety you can imagine = que puedas imaginar." },
        { answers: ["despite"], why: "Despite + nombre: a pesar de su sencillez." },
        { answers: ["because"], why: "Partly because…, and partly because… = en parte porque." },
        { answers: ["anywhere"], why: "Eaten almost anywhere = en casi cualquier sitio." },
      ],
    },
    {
      part: 3,
      type: "word-formation",
      title: "Volunteering abroad",
      text: "Every year, thousands of young people spend part of their holidays working as {{1}} in other countries. Some help to build schools, while others take part in {{2}} projects that protect forests or wildlife. Most say the experience was {{3}} and changed the way they see the world. However, experts warn that not all programmes are equally {{4}}. Some charge high fees and do little to {{5}} the local communities they claim to help. Before signing up, it is {{6}} to check how the money is spent and what the work involves. A good organisation will answer your questions {{7}} and will never put the {{8}} of visitors before the needs of local people.",
      gaps: [
        { root: "VOLUNTARY", answers: ["volunteers"], why: "Sustantivo plural tras as: volunteers." },
        { root: "ENVIRONMENT", answers: ["environmental"], why: "Adjetivo delante de projects: environmental projects." },
        { root: "FORGET", answers: ["unforgettable"], why: "Adjetivo con prefijo y sufijo: unforgettable = inolvidable." },
        { root: "RELY", answers: ["reliable"], why: "Adjetivo tras equally: reliable = fiable." },
        { root: "STRONG", answers: ["strengthen"], why: "Verbo tras to: strengthen = fortalecer (adjetivo → verbo con -en)." },
        { root: "ADVISE", answers: ["advisable"], why: "It is advisable to… = es aconsejable." },
        { root: "HONEST", answers: ["honestly"], why: "Adverbio que modifica a answer: answer honestly." },
        { root: "ENJOY", answers: ["enjoyment"], why: "Sustantivo tras the: the enjoyment of visitors." },
      ],
    },
    {
      part: 4,
      type: "transformations",
      title: "Key word transformations",
      min: 2,
      max: 5,
      items: [
        { lead: "I haven't been to a concert for ages.", keyword: "LAST", before: "It's ages since I", after: "to a concert.", answers: ["last went"], model: "last went", why: "It's ages since I last + pasado simple." },
        { lead: "Somebody stole my bike last night.", keyword: "HAD", before: "I", after: "last night.", answers: ["had my bike stolen"], model: "had my bike stolen", why: "Have something + participio para algo que te pasa (causativa de experiencia)." },
        { lead: "Paul is too young to drive a car.", keyword: "ENOUGH", before: "Paul", after: "to drive a car.", answers: ["isn't old enough", "is not old enough"], model: "isn't old enough", why: "Not + adjetivo + enough = no lo bastante." },
        { lead: "'Where do you live?' the receptionist asked me.", keyword: "WHERE", before: "The receptionist asked me", after: ".", answers: ["where i lived"], model: "where I lived", why: "Pregunta indirecta: orden de afirmación y retroceso del tiempo." },
        { lead: "It took us two hours to find the hotel.", keyword: "SPENT", before: "We", after: "the hotel.", answers: ["spent two hours finding", "spent two hours looking for", "spent two hours trying to find"], model: "spent two hours finding", why: "Spend time + -ing." },
        { lead: "I regret not studying harder at school.", keyword: "WISH", before: "I", after: "harder at school.", answers: ["wish i had studied", "wish i'd studied"], model: "wish I had studied", why: "Wish + pasado perfecto para lamentar el pasado." },
      ],
    },
    {
      part: 5,
      type: "reading-mc",
      title: "My first season as a tour guide",
      paragraphs: [
        "I got my first job as a tour guide almost by accident. I had just finished a history degree and was working in a café when a customer, who turned out to run a walking-tour company, overheard me explaining the history of the square to some tourists. She offered me a trial the following week. I said yes before I had time to think about whether I could actually do it.",
        "The trial was a disaster. I had memorised pages of dates and facts, and I delivered them all, in order, to a group of twelve people who grew visibly bored. At the end, an elderly man thanked me politely and said, 'You know a great deal. Now tell us something we'll remember.' I was annoyed at the time, but he was absolutely right.",
        "Over the next few weeks I rewrote the whole tour. I kept about a third of the facts and replaced the rest with stories: the baker who hid people in his cellar during the war, the bridge that was built the wrong way round. I also learnt to stop and ask questions. People remember far more when they have tried to guess the answer first.",
        "The hardest part of the job turned out to have nothing to do with history. It was the weather, the traffic, the guest who wanders off to take photos, the group that arrives forty minutes late and still expects the full tour. Nobody had warned me how much of guiding is simply managing people and time.",
        "By the end of the summer I was leading four tours a day, and my reviews were good. What pleased me most, though, was a message from a teacher who had brought her class on one of my tours. She said that one of her students, who never showed any interest in history, had gone home and started reading about the city.",
        "I still guide every summer, although I now teach during the rest of the year. People assume the two jobs are very different. In my experience, they are almost the same: in both, knowing your subject is only the beginning.",
      ],
      questions: [
        { q: "How did the writer get the first job as a guide?", options: ["Someone noticed the writer's ability by chance.", "The writer applied after finishing a degree.", "A customer at the café recommended the writer to a company.", "The writer had been looking for a job in tourism for some time."], why: "La dueña de la empresa le oyó explicar la historia de la plaza («overheard me explaining…») y le ofreció una prueba." },
        { q: "What was the problem with the writer's first tour?", options: ["It contained too much information and not enough interest.", "The writer had not prepared enough facts.", "The group was too large for a walking tour.", "The elderly man did not understand the writer."], why: "Había memorizado páginas de datos y el grupo se aburría: «Now tell us something we'll remember»." },
        { q: "How did the writer feel about the elderly man's comment?", options: ["irritated at first but later grateful", "hurt and unwilling to continue", "confused about what he meant", "amused by his honesty"], why: "«I was annoyed at the time, but he was absolutely right»." },
        { q: "Why did the writer start asking questions during the tour?", options: ["It helps people to remember information.", "It gives the guide time to rest.", "It shows which facts people already know.", "It keeps people from wandering off."], why: "«People remember far more when they have tried to guess the answer first»." },
        { q: "What surprised the writer most about the job?", options: ["how much of it involved practical organisation", "how often groups complained about the tour", "how difficult it was to learn the history", "how few people arrived on time"], why: "«Nobody had warned me how much of guiding is simply managing people and time»." },
        { q: "What does the writer suggest in the final paragraph?", options: ["Teaching and guiding both require more than knowledge.", "Teaching is more rewarding than guiding.", "Most people do not understand what teachers do.", "The writer would prefer to guide all year round."], why: "«in both, knowing your subject is only the beginning»." },
      ],
    },
    {
      part: 6,
      type: "gapped-text",
      title: "The restaurant with no menu",
      text:
        "When Elena Ruiz opened her restaurant five years ago, friends told her she had made a serious mistake. The problem was not the location or the prices, but something else entirely. {{1}} Guests simply sit down and eat whatever the kitchen has decided to cook that day.\n\n" +
        "The idea came from her grandmother's kitchen. {{2}} You ate what there was, and it was always good, because it was made with whatever was fresh that morning.\n\n" +
        "At first, not everyone was convinced. Some customers walked out as soon as they understood how it worked. {{3}} Within a year, the restaurant was fully booked most weekends.\n\n" +
        "Ruiz believes that the absence of choice is actually a relief for many people. {{4}} Here, all they have to do is relax and trust the cook.\n\n" +
        "There are practical advantages too. Because she buys only what she needs for one menu, very little food is wasted. {{5}} That, in turn, allows her to keep prices reasonable.\n\n" +
        "Of course, the system has its limits. Guests with allergies must tell the restaurant when they book, and Ruiz admits that she cannot please everyone. {{6}} 'If I tried to,' she says, 'I would end up like every other restaurant.'",
      options: [
        "The restaurant has no menu.",
        "There, nobody ever asked what was for dinner.",
        "Those who stayed, however, kept coming back and brought their friends.",
        "Most of us make dozens of decisions every day, and choosing from a long menu is just one more.",
        "She can also buy better ingredients, since she knows exactly how much she will use.",
        "Nor, she adds, does she want to.",
        "Many of her suppliers are farmers she has known for years.",
      ],
      gaps: [
        { answer: 0, why: "«something else entirely» se aclara con la frase siguiente: los clientes comen lo que decide la cocina, porque no hay carta." },
        { answer: 1, why: "«There» = en la cocina de la abuela; «You ate what there was» sigue la idea." },
        { answer: 2, why: "Contraste con los que se iban («Those who stayed, however») y lleva a «fully booked»." },
        { answer: 3, why: "Explica el alivio (demasiadas decisiones) y contrasta con «Here, all they have to do…»." },
        { answer: 4, why: "«also» suma otra ventaja práctica y «That, in turn» explica los precios razonables." },
        { answer: 5, why: "«Nor… does she want to» responde a «she cannot please everyone», y la cita lo explica." },
      ],
      extraWhy: "La G (los proveedores) es verdad posible pero no conecta con ninguna referencia de los huecos.",
    },
    {
      part: 7,
      type: "multiple-matching",
      title: "Small businesses, big ideas",
      texts: [
        { label: "A", title: "Kemal — bicycle repair van", body: "I used to work in a bike shop, but the rent in the city centre was so high that the owner had to close. I bought an old van, fitted it out as a workshop and now I go to the customers instead. Most of my work comes from offices, where staff leave their bikes with me in the morning and collect them repaired after work. The first months were slow, but once one company recommended me to another, things took off." },
        { label: "B", title: "Lucy — dog-walking service", body: "I started walking neighbours' dogs while I was at university, just for some extra cash. I had no idea it would become a business with six employees. The hardest part has been finding staff I can trust completely — people are handing over their keys and their pets. I check every new employee carefully, and I still do some walks myself, because I don't want to lose contact with the customers." },
        { label: "C", title: "Ahmed — language café", body: "The idea is simple: people pay for a coffee and an hour of conversation in the language they're learning, with a native speaker at each table. I'd tried something similar in another country and assumed it would work here immediately. It didn't. People were shy and nobody came for weeks. What changed things was offering the first visit free. Once people had tried it, most of them came back." },
        { label: "D", title: "Rosa — homemade ice cream", body: "I make ice cream with fruit from local farms, so the flavours change every week. Big supermarkets have offered to sell it, but that would mean producing much more and using cheaper ingredients, and I'm not prepared to do that. I'd rather stay small and keep the quality. Social media has been essential: I post the week's flavours every Monday, and they're often sold out by Wednesday." },
      ],
      items: [
        { q: "started the business after the place they worked closed", answer: 0, why: "Kemal: la tienda de bicis cerró por el alquiler y él compró la furgoneta." },
        { q: "turned down an opportunity to grow", answer: 3, why: "Rosa: los supermercados se lo ofrecieron y «I'm not prepared to do that»." },
        { q: "expected success to come more quickly", answer: 2, why: "Ahmed: «assumed it would work here immediately. It didn't»." },
        { q: "says recruitment is the most difficult aspect", answer: 1, why: "Lucy: «The hardest part has been finding staff I can trust completely»." },
        { q: "benefited from recommendations between clients", answer: 0, why: "Kemal: «once one company recommended me to another, things took off»." },
        { q: "began the business as a way of earning a little extra money", answer: 1, why: "Lucy: «just for some extra cash»." },
        { q: "uses online posts to announce what is available", answer: 3, why: "Rosa: «I post the week's flavours every Monday»." },
        { q: "attracted customers by letting them try the service for nothing", answer: 2, why: "Ahmed: «offering the first visit free»." },
        { q: "continues to do part of the work personally to stay close to clients", answer: 1, why: "Lucy: «I still do some walks myself, because I don't want to lose contact with the customers»." },
        { q: "had previously seen the idea working elsewhere", answer: 2, why: "Ahmed: «I'd tried something similar in another country»." },
      ],
    },
  ],
];
