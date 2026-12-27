// Simulacro Cambridge — Listening, Writing y Speaking (B2 First y C1 Advanced).
// Textos originales. En Listening la opción correcta es siempre la primera
// (la app las baraja). En Writing y Speaking no hay corrección automática:
// tarea, tiempo, lista de comprobación con los cuatro criterios oficiales
// (Content, Communicative achievement, Organisation, Language), frases útiles
// y respuesta modelo.

const L = (s, en) => ({ s, en });
const q = (q, o, why) => ({ q, o, why });

export const SKILLS = {
  // ═════════════════════════════ B2 FIRST ═════════════════════════════
  B2: {
    listening: [
      {
        id: "L-B2-1",
        part: 1,
        name: "Multiple choice · extractos",
        instr: "Vas a oír seis fragmentos sin relación entre sí. Para cada uno, elige la mejor respuesta (A, B o C). En el examen cada fragmento se oye dos veces.",
        items: [
          {
            context: "You hear a woman talking to a colleague about a training course.",
            lines: [
              L("A", "So, how was the course? You were away for three days, weren't you?"),
              L("B", "Two, in the end. Honestly, I expected it to be a waste of time. The title was 'Customer Excellence', which sounds like something from a poster. But the trainer was brilliant. She didn't just give us rules; she made us act out real situations, including some quite awkward ones. I was terrible at first, but by the second day I felt much more confident about dealing with angry guests."),
            ],
            questions: [
              q("What does the woman say about the course?", ["It was more useful than she had expected.", "It was shorter than it should have been.", "It focused too much on theory."],
                ["Esperaba que fuera una pérdida de tiempo, pero salió con más seguridad.", "Dice que fueron dos días, pero no se queja de ello.", "Al contrario: hacían representaciones de situaciones reales."]),
            ],
          },
          {
            context: "You hear a man leaving a voicemail message for a friend.",
            lines: [
              L("", "Hi Tom, it's Alex. Listen, about Saturday. I know we said we'd meet at the station at ten, but I've just checked and there are engineering works on the line, so the trains are replaced by buses. It'll take forever. Why don't I pick you up in the car instead? I can be at yours by half past nine. Text me if that works, and don't forget your walking boots this time!"),
            ],
            questions: [
              q("Why is Alex calling?", ["To suggest a different way of travelling", "To cancel their plans for Saturday", "To change the place where they will meet"],
                ["Propone ir en coche en lugar de en tren.", "El plan sigue en pie.", "Cambia el medio y la hora, no simplemente el lugar de encuentro."]),
            ],
          },
          {
            context: "You hear a hotel guest talking to a receptionist.",
            lines: [
              L("A", "Excuse me. I don't want to make a fuss, but there's a lot of noise coming from the room next to mine. I think they're having a party."),
              L("B", "I'm so sorry about that. I'll send someone up to speak to them right away."),
              L("A", "That's kind, but they're probably just enjoying their holiday. I'd rather not cause trouble. Is there any chance I could move to a quieter room? I've got an early flight tomorrow."),
              L("B", "Of course. Let me see what we have."),
            ],
            questions: [
              q("What does the guest want the receptionist to do?", ["Give him a different room", "Ask the other guests to be quiet", "Book him an earlier flight"],
                ["«Is there any chance I could move to a quieter room?».", "Prefiere no causar problemas a los vecinos.", "El vuelo es temprano, pero no pide cambiarlo."]),
            ],
          },
          {
            context: "You hear part of a radio programme about food.",
            lines: [
              L("", "When people ask me how to become a better cook, they expect me to recommend an expensive knife or a fancy pan. But in my experience, what makes the biggest difference is much simpler: taste everything, all the time, while you're cooking. Most home cooks follow a recipe exactly and only taste the dish at the end, when it's too late to fix it. Professional chefs taste constantly and adjust as they go. It costs nothing, and it's the habit that will improve your cooking fastest."),
            ],
            questions: [
              q("What is the speaker's main advice?", ["Taste food regularly while cooking", "Buy good-quality equipment", "Follow recipes more carefully"],
                ["Es el hábito que, según él, mejora más rápido la cocina.", "Dice que es lo que la gente espera, pero no lo recomienda.", "Critica justo eso: seguir la receta al pie de la letra."]),
            ],
          },
          {
            context: "You hear two friends talking about a film.",
            lines: [
              L("A", "Did you see that new science fiction film in the end?"),
              L("B", "I did. Visually it was stunning, I'll give it that. The scenes in space were incredible."),
              L("A", "But?"),
              L("B", "But the story was so predictable. Twenty minutes in, I knew exactly how it would end. And it was nearly three hours long! I kept checking my watch."),
              L("A", "That's a shame. The reviews were so good."),
            ],
            questions: [
              q("What did the man dislike about the film?", ["The plot", "The special effects", "The actors"],
                ["La historia era predecible.", "Los efectos le parecieron impresionantes.", "No habla de los actores."]),
            ],
          },
          {
            context: "You hear a woman talking about learning to swim as an adult.",
            lines: [
              L("", "I never learned to swim as a child, and for years I was too embarrassed to admit it. Last year I finally signed up for adult lessons. The first class was terrifying. But what surprised me was the other people in the group. There was a retired doctor, a young dad, a teenager. Everyone had their own reason for being there, and nobody was judging anyone. That's what kept me going back every week, more than the swimming itself."),
            ],
            questions: [
              q("What helped the woman continue with her lessons?", ["The support of the other learners", "Her quick progress in the water", "Encouragement from her doctor"],
                ["Lo que la hacía volver era el grupo, donde nadie juzgaba.", "No habla de progresar rápido.", "El médico jubilado era un compañero, no la animaba él."]),
            ],
          },
        ],
      },
      {
        id: "L-B2-4",
        part: 4,
        name: "Multiple choice · entrevista",
        instr: "Vas a oír una entrevista con una guía de montaña. Elige la mejor respuesta (A, B o C) a cada pregunta.",
        items: [
          {
            context: "You hear an interview with a mountain guide called Nina Kowalski.",
            lines: [
              L("Host", "Nina, you've been a mountain guide for twelve years. How did it all start?"),
              L("Nina", "Almost by accident. I was studying accountancy and spent a summer working in a mountain hut to earn some money. One of the guides there took me on a climb on my day off, and I just knew. I finished my degree, because my parents would never have forgiven me, but I never worked a single day as an accountant."),
              L("Host", "What's the most important quality for a guide?"),
              L("Nina", "People assume it's physical strength, and of course you need to be fit. But the best guides I know are great at reading people. You need to notice when someone is frightened but too proud to say so, or when someone is overconfident. Most accidents happen because of decisions, not because of a lack of fitness."),
              L("Host", "Have you ever had to turn back before reaching the top?"),
              L("Nina", "Many times. Last spring, I was leading a group up a peak they had been dreaming about for years. We were about an hour from the summit when the weather started to change. They were desperate to continue, and I understood that. But I turned us around. Two hours later, a storm hit the mountain. Nobody was very happy with me that afternoon, but they all sent me messages afterwards to say thank you."),
              L("Host", "Has the job changed since you started?"),
              L("Nina", "Enormously. The glaciers are melting, so routes that were safe ten years ago are now dangerous because of falling rocks. We have to plan much more carefully, and some classic climbs are only possible very early in the season. It's sad, but it's the reality."),
              L("Host", "And what advice would you give to someone who wants to start climbing?"),
              L("Nina", "Don't buy lots of expensive equipment straight away. Join a club, go out with experienced people and learn slowly. The mountains will still be there next year."),
            ],
            questions: [
              q("Why did Nina finish her accountancy degree?", ["She didn't want to disappoint her parents.", "She thought she might need it later.", "She enjoyed the subject."],
                ["«my parents would never have forgiven me».", "Nunca trabajó como contable ni lo planteó así.", "No dice que le gustara."]),
              q("According to Nina, what is the most important skill for a guide?", ["Understanding how people are feeling", "Being physically very strong", "Knowing a lot about the weather"],
                ["Los mejores guías saben «leer» a las personas.", "Dice que es lo que la gente supone, pero no lo más importante.", "No lo menciona como cualidad principal."]),
              q("How did the group react when Nina decided to turn back?", ["They were unhappy at first but grateful later.", "They agreed with her immediately.", "They continued without her."],
                ["Nadie estaba contento esa tarde, pero luego le dieron las gracias.", "Querían seguir a toda costa.", "Se dieron la vuelta todos."]),
              q("What does Nina say about how her job has changed?", ["Some routes have become more dangerous.", "There are fewer people climbing.", "Equipment has become cheaper."],
                ["El deshielo provoca desprendimientos de rocas.", "No lo dice.", "No lo dice."]),
              q("What is Nina's advice for beginners?", ["Learn gradually with experienced climbers.", "Buy good equipment before starting.", "Start with the most famous mountains."],
                ["«Join a club, go out with experienced people and learn slowly».", "Aconseja lo contrario.", "No lo recomienda."]),
            ],
          },
        ],
      },
    ],

    writing: [
      {
        id: "W-B2-1",
        part: 1,
        genre: "Essay",
        min: 140,
        max: 190,
        minutes: 40,
        task: [
          "In your English class you have been talking about tourism. Now your English teacher has asked you to write an essay.",
          "Write an essay using all the notes and giving reasons for your point of view.",
          "Do the benefits of tourism for a city outweigh the problems it causes?",
        ],
        notes: { title: "Notes · Write about:", items: ["jobs and the local economy", "the cost of housing", "…………… (your own idea)"] },
        checklist: [
          "Content: hablo de los dos puntos de las notas y añado una idea propia.",
          "Communicative achievement: tono neutro o formal, sin contracciones excesivas; doy mi opinión clara.",
          "Organisation: introducción, 2–3 párrafos de desarrollo y conclusión; uso conectores (However, In addition, On the other hand).",
          "Language: vocabulario variado (boost, afford, overcrowded) y alguna estructura compleja (condicionales, relativas, pasiva).",
          "Extensión entre 140 y 190 palabras.",
        ],
        phrases: [
          ["It is often argued that…", "A menudo se dice que…"],
          ["On the one hand… On the other hand…", "Por un lado… Por otro…"],
          ["A further point to consider is…", "Otro aspecto a tener en cuenta es…"],
          ["This is particularly true of…", "Esto es especialmente cierto en…"],
          ["All things considered, I believe…", "Teniéndolo todo en cuenta, creo que…"],
        ],
        model: [
          "Tourism is one of the fastest-growing industries in the world, and many cities depend on it. However, it also brings serious problems, so it is worth asking whether the advantages are greater than the disadvantages.",
          "On the one hand, tourism creates thousands of jobs, not only in hotels and restaurants but also in shops, transport and culture. The money visitors spend helps local businesses to survive and allows councils to invest in public services.",
          "On the other hand, the cost of housing can rise dramatically. When flats are turned into holiday rentals, there are fewer homes for local people, and many young residents can no longer afford to live in the city where they grew up.",
          "A further problem is overcrowding. In some city centres, the streets are so full of visitors that daily life becomes difficult for residents.",
          "All things considered, I believe tourism is positive for a city, but only if it is properly managed. Limiting holiday rentals and spreading visitors throughout the year would allow cities to enjoy the benefits without losing their character.",
        ],
      },
      {
        id: "W-B2-2",
        part: 2,
        genre: "Review",
        min: 140,
        max: 190,
        minutes: 40,
        task: [
          "You see this announcement on an English-language website for travellers.",
          "Reviews wanted! Have you stayed somewhere special recently, such as a hotel, a hostel or a campsite? Write a review telling us what was good about it and what could be improved. Would you recommend it to other travellers?",
          "Write your review.",
        ],
        checklist: [
          "Content: digo qué estuvo bien, qué se podría mejorar y si lo recomiendo.",
          "Communicative achievement: un título atractivo y un tono cercano que hable al lector (you).",
          "Organisation: párrafos claros (presentación, puntos fuertes, puntos débiles, recomendación).",
          "Language: adjetivos variados (spotless, cosy, breathtaking, overpriced) y alguna frase de opinión.",
          "Extensión entre 140 y 190 palabras.",
        ],
        phrases: [
          ["If you are looking for…, this is the place for you.", "Si buscas…, este es tu sitio."],
          ["What really impressed me was…", "Lo que de verdad me impresionó fue…"],
          ["My only complaint is that…", "Mi única queja es que…"],
          ["It is well worth a visit.", "Merece mucho la pena."],
          ["I would recommend it to anyone who…", "Se lo recomendaría a cualquiera que…"],
        ],
        model: [
          "A hidden gem in the mountains",
          "If you are looking for a peaceful place to escape from city life, the Pine Lodge, a small family-run hotel in the Pyrenees, is the place for you.",
          "What really impressed me was the friendliness of the staff. From the moment we arrived, the owners treated us like old friends, and they were always happy to recommend walks and local restaurants. The rooms were spotless and cosy, and ours had a breathtaking view of the valley.",
          "The food also deserves a special mention. Breakfast included homemade bread and jam, and the dinners were simple but delicious.",
          "My only complaint is that the Wi-Fi was very slow, which could be a problem if you need to work. The hotel is also difficult to reach without a car, so I would advise travellers to hire one.",
          "Overall, I would recommend the Pine Lodge to anyone who loves nature and wants a quiet, relaxing break. It is well worth a visit.",
        ],
      },
    ],

    speaking: [
      {
        id: "S-B2-1",
        part: 1,
        name: "Interview",
        time: 20,
        instr: "El examinador te hace preguntas sobre ti. Responde con 2–3 frases: da un dato y una razón o un ejemplo. Unos 20 segundos por pregunta.",
        task: ["Good morning. Now I'd like to ask you some questions about yourself."],
        prompts: [
          "Where are you from? What do you like about living there?",
          "What do you usually do at the weekend?",
          "Do you prefer spending time indoors or outdoors? Why?",
          "Tell us about a place you would like to visit in the future.",
          "How important is music in your life?",
          "What did you enjoy most about your last holiday?",
        ],
        phrases: [
          ["To be honest, …", "Sinceramente, …"],
          ["It depends, but generally…", "Depende, pero en general…"],
          ["The main reason is that…", "El motivo principal es que…"],
          ["For example, last month I…", "Por ejemplo, el mes pasado…"],
        ],
        model: [
          "I'm from Valencia, on the east coast of Spain. What I like most is that you're never far from the sea, and the weather is mild almost all year round.",
          "It depends, but generally I prefer spending time outdoors. I work in an office all week, so at the weekend I really need some fresh air. For example, last Saturday I went hiking with some friends.",
        ],
      },
      {
        id: "S-B2-2",
        part: 2,
        name: "Long turn",
        time: 60,
        instr: "Hablas tú solo un minuto: compara las dos fotos (no las describas una a una) y responde a la pregunta. Después tu compañero responde brevemente a otra. Aquí las fotos vienen descritas: imagínalas.",
        task: [
          "Here are your photographs. They show people working in different places.",
          "I'd like you to compare the photographs, and say what the people might enjoy about working in these places.",
        ],
        photos: [
          { label: "Photo A", desc: "A busy open-plan office. Several young people are sitting around a large table with laptops, talking and laughing." },
          { label: "Photo B", desc: "A woman working alone at her kitchen table at home, with a cup of coffee and a dog lying at her feet." },
        ],
        followUp: "Which of these places would you prefer to work in? Why?",
        phrases: [
          ["Both photos show…, but…", "Las dos fotos muestran…, pero…"],
          ["In the first picture…, whereas in the second…", "En la primera foto…, mientras que en la segunda…"],
          ["They might enjoy… because…", "Puede que disfruten… porque…"],
          ["It looks as if…", "Parece como si…"],
          ["I imagine that…", "Me imagino que…"],
        ],
        model: [
          "Both photos show people at work, but in very different environments.",
          "In the first picture, a group of young people are working together in a big, busy office, whereas in the second, a woman is working alone at home.",
          "The people in the office might enjoy the social side of their job. It looks as if they're sharing ideas, and I imagine it's easier to solve problems when your colleagues are sitting next to you.",
          "On the other hand, the woman at home probably enjoys the peace and quiet. She doesn't have to travel to work, she can organise her own time, and she has her dog for company.",
          "Personally, I think working from home can be lonely, so the office might be more motivating, at least for part of the week.",
        ],
      },
      {
        id: "S-B2-3",
        part: 3,
        name: "Collaborative task",
        time: 120,
        instr: "Con tu compañero, comentad las ideas durante dos minutos (no hace falta hablar de todas). Luego tenéis un minuto para tomar una decisión juntos. Pregunta su opinión, reacciona y no acapares.",
        task: [
          "Here are some things that can make a holiday memorable. Talk to each other about why these things might make a holiday memorable.",
        ],
        center: "What makes a holiday memorable?",
        prompts: ["the people you travel with", "trying local food", "the weather", "the accommodation", "something unexpected happening"],
        decision: "Now you have about a minute to decide which of these things is the most important for a memorable holiday.",
        phrases: [
          ["Shall we start with…?", "¿Empezamos por…?"],
          ["What do you think about…?", "¿Qué opinas de…?"],
          ["That's a good point, but…", "Buena observación, pero…"],
          ["I see what you mean.", "Entiendo lo que quieres decir."],
          ["So, have we agreed on…?", "Entonces, ¿estamos de acuerdo en…?"],
        ],
        model: [
          "A: Shall we start with the people you travel with? I think that's really important.",
          "B: I agree. Even the most beautiful place can be disappointing if you're with someone you don't get on with.",
          "A: Exactly. What do you think about the weather? Does it matter that much?",
          "B: It depends on the holiday. For a beach holiday, yes, but in a city it's not so important.",
          "A: That's a good point. And what about something unexpected happening? Some of my best memories come from things that went wrong!",
          "B: I see what you mean. Missing a train can turn into a great story later.",
          "A: So, have we agreed that the people you travel with are the most important?",
          "B: Yes, I think so.",
        ],
      },
      {
        id: "S-B2-4",
        part: 4,
        name: "Discussion",
        time: 40,
        instr: "El examinador amplía el tema de la parte 3. Da tu opinión, justifícala y, si puedes, reacciona a lo que dice tu compañero. Unos 40 segundos por pregunta.",
        task: ["Now let's talk a little more about holidays and travel."],
        prompts: [
          "Some people prefer to plan every detail of their holidays. Why do you think that is?",
          "Is it better to travel abroad or to explore your own country?",
          "Do you think people travel too much these days?",
          "How has the internet changed the way people go on holiday?",
          "Would you like to go on holiday on your own? Why or why not?",
        ],
        phrases: [
          ["I'd say that…", "Yo diría que…"],
          ["There are pros and cons.", "Tiene ventajas e inconvenientes."],
          ["I'm not sure I agree with that.", "No sé si estoy de acuerdo."],
          ["That reminds me of…", "Eso me recuerda a…"],
        ],
        model: [
          "I'd say it's a question of personality. Some people feel anxious if they don't know where they're going to sleep or eat, so planning helps them relax. Others, like me, enjoy the freedom of deciding things as they go.",
          "There are pros and cons. Travelling abroad is exciting, but I think we often forget how many amazing places there are close to home, and travelling locally is better for the environment.",
        ],
      },
    ],
  },

  // ═════════════════════════════ C1 ADVANCED ═════════════════════════════
  C1: {
    listening: [
      {
        id: "L-C1-1",
        part: 1,
        name: "Multiple choice · extractos",
        instr: "Vas a oír tres fragmentos distintos. Para cada uno hay dos preguntas: elige la mejor respuesta (A, B o C). En el examen cada fragmento se oye dos veces.",
        items: [
          {
            context: "Extract one. You hear two colleagues discussing a new company policy on remote working.",
            lines: [
              L("A", "So what do you make of the new policy? Three days in the office, two at home."),
              L("B", "On paper, it's a reasonable compromise. My worry is how it's being introduced. Management announced it in an email on a Friday afternoon, with no consultation at all. People feel it's been imposed on them."),
              L("A", "True, but if they'd asked everyone, they'd never have reached a decision. Some people want to be in the office every day; others would happily never come in."),
              L("B", "Maybe. But even a short survey would have made people feel listened to. Now the policy itself is being judged unfairly, simply because of the way it was communicated."),
            ],
            questions: [
              q("What is the woman's main criticism?", ["Staff were not consulted before the decision.", "The policy requires too many days in the office.", "The policy is unfair to some employees."],
                ["Critica la forma: anunciado por email, sin consulta.", "Dice que «sobre el papel» es un compromiso razonable.", "Dice que la política se juzga injustamente, no que sea injusta."]),
              q("What does the man suggest about consulting staff?", ["It would have made a decision harder to reach.", "It would have changed the final policy.", "It is not management's responsibility."],
                ["«they'd never have reached a decision».", "No dice eso.", "No lo plantea así."]),
            ],
          },
          {
            context: "Extract two. You hear part of an interview with a novelist.",
            lines: [
              L("Host", "Your new novel is set in a small fishing village. Did you grow up somewhere like that?"),
              L("Writer", "People always assume so, but no, I'm a city person through and through. I think that's precisely why I could write about the village. When you're from a place, you stop seeing it; everything is normal. As an outsider, I noticed the details locals take for granted: the way conversations stop when a stranger walks into the shop, the rituals around the weather. Of course, the risk is that you turn people into picturesque characters. I spent two years there, listening far more than I talked, to avoid exactly that."),
            ],
            questions: [
              q("Why does the writer think she was able to write about the village?", ["Being an outsider made her notice things.", "She had family connections there.", "She had always wanted to live in the countryside."],
                ["«As an outsider, I noticed the details locals take for granted».", "Dice que es de ciudad.", "No lo dice."]),
              q("What risk was she trying to avoid?", ["Presenting the villagers as stereotypes", "Upsetting people by revealing secrets", "Making the story too similar to her own life"],
                ["«turn people into picturesque characters» = convertirlos en tópicos.", "No habla de secretos.", "No es su vida."]),
            ],
          },
          {
            context: "Extract three. You hear a researcher talking about a study on sleep.",
            lines: [
              L("", "We set out to test a fairly simple idea: that teenagers perform better at school if lessons start later in the morning. Over two years, we compared schools that moved their start time from eight to nine with schools that didn't change anything. Attendance improved, which we expected. What genuinely surprised us was the effect on mood. Students at the later-starting schools reported feeling significantly less anxious. Now, I'd be cautious about claiming that sleep alone explains this; the schools that agreed to take part may have been more progressive in other ways too. But the results are strong enough to justify a much larger trial."),
            ],
            questions: [
              q("What did the researcher find most surprising?", ["The improvement in students' emotional wellbeing", "The rise in attendance", "The number of schools that agreed to take part"],
                ["Lo que de verdad les sorprendió fue la reducción de la ansiedad.", "La asistencia ya la esperaban.", "No lo comenta como sorpresa."]),
              q("Why is the researcher cautious about the results?", ["Other differences between schools might explain them.", "The study lasted too short a time.", "Students may not have reported their feelings honestly."],
                ["Las escuelas participantes podían ser más progresistas en otros aspectos.", "Duró dos años; no lo critica.", "No lo menciona."]),
            ],
          },
        ],
      },
      {
        id: "L-C1-3",
        part: 3,
        name: "Multiple choice · entrevista",
        instr: "Vas a oír una entrevista con un arquitecto especializado en reformar edificios antiguos. Elige la mejor respuesta (A, B o C) a cada pregunta.",
        items: [
          {
            context: "You hear an interview with an architect called Daniel Reyes, who specialises in converting old buildings.",
            lines: [
              L("Host", "Daniel, your practice is known for turning old industrial buildings into homes and hotels. Why not simply build something new?"),
              L("Daniel", "Partly it's environmental. Most of the carbon a building will ever produce is released during construction, so knocking something down and starting again is enormously wasteful. But I'd be lying if I said that was the whole story. Old buildings have a kind of memory. A factory wall that has stood for a hundred and fifty years tells you something about the people who worked there, and I find that far more interesting than a blank site."),
              L("Host", "Isn't it more expensive, though?"),
              L("Daniel", "It can be, and clients need to go in with their eyes open. You always find surprises once you start opening up walls. On our last project, a former textile mill, we discovered that the floors couldn't support the weight of modern bathrooms. That added months to the schedule. The trick is to build that uncertainty into the budget from the start, rather than pretending it won't happen."),
              L("Host", "How do you decide what to keep and what to change?"),
              L("Daniel", "There's a temptation, especially among architects, to preserve everything, to treat the building like a museum. I think that's a mistake. A building that nobody can live in comfortably will simply be abandoned again. So we keep the elements that give the place its character, the brickwork, the large windows, the iron columns, and we're quite ruthless about everything else."),
              L("Host", "Some critics say these conversions are only for the wealthy."),
              L("Daniel", "That criticism is fair, and it's one I take seriously. Many of these projects have ended up as luxury flats. But that's a question of policy as much as architecture. On the mill project, the local council insisted that a third of the apartments were affordable, and that's made it a genuinely mixed community. I'd like to see that become the norm."),
            ],
            questions: [
              q("What does Daniel say about his reasons for converting old buildings?", ["Environmental concerns are not his only motivation.", "He is mainly interested in reducing costs.", "Clients usually ask him to keep old buildings."],
                ["«I'd be lying if I said that was the whole story»: también le atrae su memoria.", "Reconoce que puede ser más caro.", "No lo dice."]),
              q("What does Daniel say about unexpected problems?", ["Budgets should allow for them from the beginning.", "They can usually be avoided with careful surveys.", "They are less common than clients fear."],
                ["«build that uncertainty into the budget from the start».", "Dice que siempre aparecen sorpresas.", "Al contrario."]),
              q("What is Daniel's attitude to preserving original features?", ["Only features that create character should be kept.", "As much of the original building as possible should be kept.", "Modern features should be hidden."],
                ["Conserva lo que da carácter y es «ruthless» con lo demás.", "Lo considera un error: no es un museo.", "No lo dice."]),
              q("Why does he mention the mill's floors?", ["To illustrate the kind of surprise that delays projects", "To explain why the project was cancelled", "To criticise the original builders"],
                ["Es el ejemplo de sorpresa que añadió meses.", "El proyecto siguió.", "No los critica."]),
              q("How does Daniel respond to the criticism about wealthy buyers?", ["He accepts it and thinks rules can solve the problem.", "He rejects it as unfair.", "He says architects are not responsible for prices."],
                ["La acepta y pone el ejemplo de la cuota de vivienda asequible.", "Dice que la crítica es justa.", "Dice que es tanto de política como de arquitectura, pero no se lava las manos."]),
            ],
          },
        ],
      },
    ],

    writing: [
      {
        id: "W-C1-1",
        part: 1,
        genre: "Essay",
        min: 220,
        max: 260,
        minutes: 45,
        task: [
          "Your class has attended a panel discussion on what governments could do to encourage people to lead healthier lives. You have made the notes below.",
          "Write an essay discussing two of the methods in your notes. You should explain which method you think would be more effective, giving reasons in support of your answer.",
          "You may, if you wish, make use of the opinions expressed in the discussion, but you should use your own words as far as possible.",
        ],
        notes: {
          title: "Ways of encouraging healthier lifestyles · Some opinions expressed in the discussion:",
          items: [
            "taxes on unhealthy food — «Raising prices is the only thing that really changes behaviour.»",
            "free public sports facilities — «People won't exercise just because a gym is free.»",
            "information campaigns — «Everybody already knows what is healthy.»",
          ],
        },
        checklist: [
          "Content: trato exactamente dos de los tres métodos y digo cuál es más eficaz y por qué.",
          "Communicative achievement: registro formal y argumentativo; parafraseo las opiniones en vez de copiarlas.",
          "Organisation: introducción, un párrafo por método, conclusión con mi postura; conectores variados (Admittedly, Conversely, Nevertheless).",
          "Language: vocabulario preciso (deterrent, uptake, sedentary) y estructuras complejas (inversión, cláusulas de participio, condicionales mixtos).",
          "Extensión entre 220 y 260 palabras.",
        ],
        phrases: [
          ["It is widely acknowledged that…", "Es ampliamente reconocido que…"],
          ["Admittedly, …", "Hay que reconocer que…"],
          ["This approach has the merit of…", "Este enfoque tiene la ventaja de…"],
          ["Not only does it…, but it also…", "No solo…, sino que también…"],
          ["On balance, I would argue that…", "En conjunto, diría que…"],
        ],
        model: [
          "It is widely acknowledged that unhealthy diets and sedentary lifestyles place an enormous burden on public health systems. Governments have a range of tools at their disposal, but two in particular deserve closer examination: taxing unhealthy food and providing free sports facilities.",
          "Taxes on products high in sugar or fat have the merit of acting directly on everyday choices. When a fizzy drink becomes noticeably more expensive, consumers tend to buy less of it, and manufacturers often respond by reducing the sugar content of their products. Admittedly, such taxes can be regressive, since they hit lower-income households hardest, but this can be offset if the revenue is reinvested in health programmes.",
          "Free sports facilities, by contrast, aim to remove a barrier rather than create a deterrent. Not only do they make exercise accessible to those who cannot afford gym fees, but they also bring communities together. Nevertheless, as was pointed out in the discussion, availability alone does not guarantee uptake; people who have never exercised regularly are unlikely to start simply because a pool is free.",
          "On balance, I would argue that taxation is the more effective of the two, as it influences the behaviour of the whole population rather than only those who are already motivated. Ideally, however, the two measures should complement each other, with the money raised from taxes being used to fund better facilities.",
        ],
      },
      {
        id: "W-C1-2",
        part: 2,
        genre: "Proposal",
        min: 220,
        max: 260,
        minutes: 45,
        task: [
          "The tourist office in your town wants to attract more young visitors aged 18 to 30. It has asked residents to send in proposals.",
          "Write a proposal explaining what currently attracts young people to the town, what discourages them from visiting, and suggesting how the town could become more appealing to this age group.",
          "Write your proposal.",
        ],
        checklist: [
          "Content: explico lo que atrae, lo que echa para atrás y hago propuestas concretas.",
          "Communicative achievement: formato de proposal (título, apartados con encabezados), tono formal y persuasivo dirigido a la oficina de turismo.",
          "Organisation: Introduction · Current strengths · Drawbacks · Recommendations · Conclusion.",
          "Language: lenguaje de recomendación (It is recommended that…, should the office…), vocabulario preciso y variado.",
          "Extensión entre 220 y 260 palabras.",
        ],
        phrases: [
          ["The aim of this proposal is to…", "El objetivo de esta propuesta es…"],
          ["One significant drawback is…", "Un inconveniente importante es…"],
          ["It is recommended that…", "Se recomienda que…"],
          ["This would go a long way towards…", "Esto contribuiría en gran medida a…"],
          ["Should these measures be adopted, …", "Si se adoptaran estas medidas, …"],
        ],
        model: [
          "Attracting young visitors: a proposal",
          "Introduction. The aim of this proposal is to assess the town's appeal to visitors aged 18 to 30 and to suggest practical ways of increasing it.",
          "Current strengths. The town already has several assets that appeal to young people. The old harbour, with its lively bars and restaurants, is popular in the evenings, and the coastline offers excellent conditions for surfing and kayaking. The annual music festival in July also draws a considerable number of young visitors.",
          "Drawbacks. One significant drawback is the lack of affordable accommodation: most hotels are aimed at families or older couples, and there is no youth hostel. Furthermore, public transport stops running before midnight, which discourages visitors from staying out late or travelling between beaches without a car. Finally, the town's online presence is limited and largely out of date.",
          "Recommendations. It is recommended that the council support the opening of a hostel or budget guesthouse near the centre. Extending bus services on weekend nights during the summer would also make a real difference. In addition, the tourist office should invest in a modern social media campaign featuring outdoor activities and local events, ideally created with the help of young residents.",
          "Conclusion. Should these measures be adopted, the town would be well placed to attract a new generation of visitors, which would go a long way towards supporting local businesses outside the traditional family season.",
        ],
      },
    ],

    speaking: [
      {
        id: "S-C1-1",
        part: 1,
        name: "Interview",
        time: 25,
        instr: "Preguntas sobre ti y tus opiniones. Desarrolla un poco más que en B2: opinión + razón + matiz o ejemplo. Unos 20–30 segundos por pregunta.",
        task: ["Good afternoon. First, we'd like to know something about you."],
        prompts: [
          "What do you find most rewarding about your work or studies?",
          "How do you think your town will change over the next ten years?",
          "If you could learn a completely new skill, what would it be?",
          "How important is it for you to have a routine?",
          "Who has had the greatest influence on your life so far?",
        ],
        phrases: [
          ["What I find most rewarding is…", "Lo que más me llena es…"],
          ["I suspect that…", "Sospecho que…"],
          ["I've always been fascinated by…", "Siempre me ha fascinado…"],
          ["Having said that, …", "Dicho esto, …"],
        ],
        model: [
          "What I find most rewarding is the contact with people. I work in hospitality, so every day is different, and there's a real satisfaction in turning a guest's bad experience into a good one. Having said that, the hours can be exhausting.",
          "I suspect it will become much more expensive to live in. A lot of the older flats in the centre are being turned into holiday rentals, so I imagine many young people will have to move out to the suburbs.",
        ],
      },
      {
        id: "S-C1-2",
        part: 2,
        name: "Long turn",
        time: 60,
        instr: "Tienes tres fotos: elige DOS, compáralas y responde a las dos preguntas durante un minuto. Especula (might, could, must) en lugar de describir. Aquí las fotos vienen descritas: imagínalas.",
        task: [
          "In this part of the test, I'm going to give you three pictures. I'd like you to talk about two of them on your own for about a minute.",
          "They show people celebrating in different situations. I'd like you to compare two of the pictures, and say why the people might be celebrating, and how they might be feeling.",
        ],
        photos: [
          { label: "Picture A", desc: "A football team in muddy kit, hugging each other on the pitch after the final whistle." },
          { label: "Picture B", desc: "University graduates in gowns throwing their caps into the air outside an old building." },
          { label: "Picture C", desc: "An elderly couple at a restaurant table with a small cake and candles, surrounded by family." },
        ],
        followUp: "Which of these celebrations do you think the people will remember for longest? Why?",
        phrases: [
          ["I'm going to talk about these two pictures.", "Voy a hablar de estas dos fotos."],
          ["They must have just…", "Seguro que acaban de…"],
          ["There's probably a sense of…", "Probablemente hay una sensación de…"],
          ["Whereas…, the… seems far more…", "Mientras que…, el/la… parece mucho más…"],
          ["It's hard to say for sure, but…", "Es difícil decirlo con seguridad, pero…"],
        ],
        model: [
          "I'm going to talk about the football team and the elderly couple.",
          "The players must have just won an important match, possibly a final, judging by the way they're hugging each other. They're probably feeling a mixture of exhaustion and relief, as well as pure joy, because a victory like that is the result of months of hard work.",
          "The couple, on the other hand, seem to be celebrating something more personal, perhaps a wedding anniversary. Whereas the footballers' celebration is loud and spontaneous, theirs seems far quieter and more reflective.",
          "I imagine they're feeling proud of the life they've built together and grateful to have their family around them.",
          "It's hard to say for sure, but I'd guess the couple's moment is more emotional, while the team's is more intense.",
        ],
      },
      {
        id: "S-C1-3",
        part: 3,
        name: "Collaborative task",
        time: 120,
        instr: "Dos minutos de conversación con tu compañero sobre las ideas; después, un minuto para decidir. Se valora que hagáis avanzar la conversación: proponer, matizar, invitar a opinar y llegar a una conclusión.",
        task: [
          "Here are some things that people often consider when choosing a career. Talk to each other about how these factors might influence people's choices.",
        ],
        center: "How might these factors influence people's career choices?",
        prompts: ["salary", "family expectations", "job security", "personal interests", "work–life balance"],
        decision: "Now you have about a minute to decide which factor will become more important for young people in the future.",
        phrases: [
          ["Shall we kick off with…?", "¿Arrancamos con…?"],
          ["I'd go along with that up to a point.", "Estoy de acuerdo hasta cierto punto."],
          ["That's an interesting way of looking at it.", "Es una forma interesante de verlo."],
          ["Where do you stand on…?", "¿Qué postura tienes sobre…?"],
          ["Shall we settle on…?", "¿Nos quedamos con…?"],
        ],
        model: [
          "A: Shall we kick off with family expectations? I think they're often underestimated.",
          "B: I'd go along with that up to a point. In some cultures, parents have a huge say, but I'd argue it's becoming less influential.",
          "A: That's an interesting way of looking at it. And where do you stand on salary? Is it still the deciding factor?",
          "B: For many people, definitely, especially with housing as expensive as it is. But I think work–life balance is catching up fast.",
          "A: Yes, particularly since the pandemic. People have realised that a high salary isn't worth much if you never have time to enjoy it.",
          "B: So, shall we settle on work–life balance as the factor that will matter most in the future?",
          "A: I think that makes sense, although job security may become more important if automation takes off.",
        ],
      },
      {
        id: "S-C1-4",
        part: 4,
        name: "Discussion",
        time: 45,
        instr: "Preguntas abiertas sobre el tema de la parte 3. Se espera una argumentación desarrollada: postura, razones, contraargumento y matiz. Unos 45 segundos por pregunta.",
        task: ["Let's discuss work and careers in a little more depth."],
        prompts: [
          "Some people say it's unrealistic to expect a job you love. What's your view?",
          "Should schools do more to prepare young people for the world of work?",
          "How might technology change the kind of jobs people do in the future?",
          "Is it better to stay in one company for many years or to change jobs frequently?",
          "To what extent should governments guarantee that everyone has a job?",
        ],
        phrases: [
          ["I'd take issue with that.", "No estoy de acuerdo con eso."],
          ["It's not as simple as that.", "No es tan sencillo."],
          ["The way I see it, …", "Tal y como yo lo veo, …"],
          ["That said, there's a case for…", "Dicho esto, hay argumentos a favor de…"],
        ],
        model: [
          "I'd take issue with the idea that it's unrealistic. Not everyone will find their dream job, of course, but most people can find something they enjoy in their work, whether it's the people, the challenge or the sense of being useful. The way I see it, expecting a job you love is less important than looking for a job you can grow to love.",
          "It's not as simple as that. Changing jobs frequently can help you learn faster and earn more, but staying in one place allows you to build deep expertise and relationships. That said, there's a case for moving at least once early in your career, just to see how other organisations work.",
        ],
      },
    ],
  },
};

// Texto que se oye en cada parte de Listening (para el recolector de audio).
export function listeningTexts() {
  const out = [];
  for (const lv of Object.values(SKILLS)) for (const p of lv.listening) for (const it of p.items) out.push(...it.lines.map((l) => l.en));
  return out;
}

// Frases del Speaking que se pueden escuchar (examinador y modelos).
export function speakingTexts() {
  const out = [];
  for (const lv of Object.values(SKILLS))
    for (const p of lv.speaking) {
      out.push(...p.task, ...(p.prompts || []), ...(p.model || []).map((m) => m.replace(/^[AB]:\s*/, "")));
      if (p.followUp) out.push(p.followUp);
      if (p.decision) out.push(p.decision);
    }
  return out;
}

export const wordCount = (text) => (String(text).trim().match(/[A-Za-zÀ-ÿ0-9’'-]+/g) || []).length;
