// Simulacro Cambridge — Reading (B2 First partes 5–7, C1 Advanced partes 5–8).
// Textos originales escritos para la app, con el formato de cada parte:
//  · reading-mc        → texto largo + preguntas de 4 opciones (correcta = 0;
//                        el componente baraja las opciones con semilla)
//  · gapped-text       → texto con huecos {{n}} y frases/párrafos A–G (sobra uno)
//  · multiple-matching → varios textos (A–D) y afirmaciones que se asignan a uno
//  · cross-text        → opiniones de 4 expertos y preguntas que las comparan

export const READING = {
  B2: [
    {
      part: 5,
      type: "reading-mc",
      title: "Behind the concierge desk",
      paragraphs: [
        "When I tell people that I work as a concierge in a large city-centre hotel, they usually imagine someone in a smart uniform handing out maps and booking taxis. That's part of it, of course, but it's a bit like saying that a doctor's job is writing prescriptions. What I actually sell is knowledge — and, if I'm honest, a certain amount of patience.",
        "I didn't plan to end up here. After university I spent two years in an office, translating technical manuals, and I was quietly miserable. The work was well paid, but I could go an entire day without speaking to anyone. When a friend mentioned that the hotel where she worked was looking for someone who spoke three languages, I applied almost as a joke. I was offered the job the same afternoon.",
        "The first months were exhausting. Guests rarely ask the questions you have prepared for. Instead of 'Where is the cathedral?', it's 'Where can my grandmother, who uses a wheelchair, see a flamenco show tonight that isn't full of tourists?' There is no list for that. You learn by walking the city on your days off, by making friends with restaurant owners and, above all, by getting things wrong and remembering how it felt.",
        "What surprised me most was how much the job depends on reading people. A couple who say they want 'somewhere romantic' might mean candlelight and silence, or they might mean live music and dancing until three. The words are the same; the people are not. I've learnt to ask one more question than seems necessary, and to watch faces as much as listen to answers.",
        "There are difficult moments too. Last summer a guest was furious because the restaurant I had recommended was closed. It had shut down that very week, without any announcement. I could have explained that it wasn't my fault, but that would have helped no one. Instead, I found him a table somewhere better and sent a bottle of wine with my apologies. He wrote to the manager a week later — to thank me.",
        "People sometimes ask whether I find the work repetitive. I don't, because the city keeps changing and so do the guests. The day I stop being curious about either of them, I'll know it's time to do something else.",
      ],
      questions: [
        {
          q: "What does the writer suggest in the first paragraph?",
          options: [
            "Most people have a limited idea of what the job involves.",
            "Concierges are underpaid for the work they do.",
            "The job has a lot in common with working in medicine.",
            "Patience is more important in the job than knowledge.",
          ],
          why: "La comparación con el médico («it's a bit like saying…») muestra que la gente solo ve una parte del trabajo. No dice que se parezca a la medicina ni habla de sueldo.",
        },
        {
          q: "Why did the writer leave the office job?",
          options: [
            "It felt isolating despite the good salary.",
            "The salary was not high enough.",
            "A friend persuaded the writer to resign.",
            "The translation work was too technical.",
          ],
          why: "«The work was well paid, but I could go an entire day without speaking to anyone»: el problema era la soledad. El sueldo era bueno; la amiga solo mencionó la oferta.",
        },
        {
          q: "The example in the third paragraph shows that guests' questions are often",
          options: [
            "very specific and hard to predict.",
            "unreasonable and impossible to answer.",
            "mainly about the city's famous sights.",
            "similar to the ones covered in training.",
          ],
          why: "«Guests rarely ask the questions you have prepared for» y el ejemplo es muy concreto. No dice que sean imposibles: aprende a responderlas.",
        },
        {
          q: "What does the writer mean by 'the people are not' in the fourth paragraph?",
          options: [
            "The same request can mean different things to different guests.",
            "Couples often disagree about what they want.",
            "Guests rarely tell the truth about their plans.",
            "Romantic places are not suitable for everyone.",
          ],
          why: "«The words are the same; the people are not»: «somewhere romantic» significa cosas distintas según quién lo pida. No habla de desacuerdos ni de mentiras.",
        },
        {
          q: "How did the writer deal with the guest's complaint?",
          options: [
            "by solving the problem instead of justifying the mistake",
            "by explaining that the restaurant had closed without notice",
            "by asking the manager to apologise to the guest",
            "by offering the guest a refund",
          ],
          why: "«I could have explained that it wasn't my fault, but that would have helped no one. Instead, I found him a table…»: resolvió en lugar de justificarse.",
        },
        {
          q: "What is the writer's attitude to the job in the final paragraph?",
          options: [
            "Enjoying the job depends on remaining curious.",
            "The writer is planning to leave quite soon.",
            "The work can be repetitive at times.",
            "The city has changed for the worse.",
          ],
          why: "«The day I stop being curious… I'll know it's time to do something else»: le gusta mientras siga teniendo curiosidad. Niega expresamente que sea repetitivo.",
        },
      ],
    },
    {
      part: 6,
      type: "gapped-text",
      title: "The comeback of the night train",
      text:
        "Not long ago, night trains in Europe seemed to be heading for extinction. Cheap flights had made them look slow and old-fashioned, and one route after another was quietly cancelled. {{1}} Today, new sleeper services are being launched almost every year, and many of them sell out weeks in advance.\n\n" +
        "Part of the explanation is environmental. A growing number of travellers are worried about the carbon footprint of flying, especially on short routes. {{2}} For a trip of around a thousand kilometres, the train can produce a fraction of the emissions of a plane.\n\n" +
        "But the appeal is not only about the planet. Passengers often describe the experience in surprisingly emotional terms. {{3}} There is something about falling asleep in one country and waking up in another that air travel simply cannot offer.\n\n" +
        "Time is another factor. On paper, a flight is much faster. {{4}} Once you add the journey to the airport, security checks and waiting at the gate, the difference becomes much smaller. A night train, meanwhile, uses hours you would have spent asleep anyway, and drops you in the city centre.\n\n" +
        "That said, the revival faces serious obstacles. Tickets can be expensive, particularly for private compartments. {{5}} Each country has its own rules, its own rail company and sometimes even its own electrical system, which makes cross-border routes complicated to run.\n\n" +
        "Despite these challenges, operators remain optimistic. {{6}} If that happens, the night train may become not just a nostalgic curiosity, but a normal way to travel.",
      options: [
        "In reality, however, the door-to-door time tells a different story.",
        "Then, against all expectations, the trend went into reverse.",
        "Many of them say it feels more like an adventure than a journey.",
        "For them, the night train offers a clear alternative.",
        "Several governments have promised new investment in the coming decade.",
        "Organising a route across several countries is also far from simple.",
        "Most passengers, in fact, still prefer to travel during the day.",
      ],
      gaps: [
        { answer: 1, why: "Antes: las rutas se cancelaban. Después: «Today, new services…». Hace falta un giro: «the trend went into reverse»." },
        { answer: 3, why: "«For them» retoma a los viajeros preocupados por la huella de carbono de la frase anterior." },
        { answer: 2, why: "«Many of them» = los pasajeros que hablan en términos emocionales; «an adventure» enlaza con la frase siguiente." },
        { answer: 0, why: "«On paper… faster» pide un contraste («In reality, however»), que la frase siguiente desarrolla con el tiempo puerta a puerta." },
        { answer: 5, why: "«also far from simple» suma otro obstáculo al precio, y la frase siguiente explica por qué es complicado entre países." },
        { answer: 4, why: "«If that happens» necesita algo futuro y concreto antes: la inversión prometida por los gobiernos." },
      ],
      extraWhy: "La G contradice el texto (habla de una tendencia al alza) y no encaja en ningún hueco.",
    },
    {
      part: 7,
      type: "multiple-matching",
      title: "Changing careers: four people who moved into hospitality",
      texts: [
        {
          label: "A",
          title: "Marta — from bank clerk to guesthouse owner",
          body: "For twelve years I worked in a bank, and I was good at it — but I dreaded Monday mornings. When my aunt decided to sell her guesthouse by the sea, I took the biggest risk of my life and bought it. My family thought I was mad. The first winter was hard: there were weeks with no guests at all, and I seriously wondered whether I'd made a terrible mistake. What saved me was my experience with numbers; I knew exactly how long the money would last. Now the house is full every summer, and I finally look forward to Mondays.",
        },
        {
          label: "B",
          title: "Tom — from teacher to hotel trainer",
          body: "I taught English in a secondary school for almost twenty years. I loved the subject, but I was tired of marking and endless meetings. A hotel chain advertised for someone to train its front-desk staff, and I realised my skills were exactly what they needed: explaining things clearly, keeping people motivated, staying calm in front of a group. The salary was actually lower at first, which I hadn't expected. But I travel to different hotels, and no two weeks are the same. My former colleagues can't believe I don't miss the long summer holidays — but I don't.",
        },
        {
          label: "C",
          title: "Priya — from nurse to spa manager",
          body: "Nursing taught me how to make people feel safe, and that turned out to be the heart of my job in a spa. I left the hospital after I became ill myself from the stress of night shifts. I needed a calmer environment but still wanted to look after people. I had to go back to studying, which wasn't easy at forty, and took a course in wellness management. Some people assume it's a less serious job. It isn't: guests arrive anxious or in pain, and if you don't listen properly, you can do real harm.",
        },
        {
          label: "D",
          title: "Luis — from engineer to restaurant owner",
          body: "I was an engineer in the car industry, designing components I never saw in use. Cooking was always my hobby, and friends kept telling me I should open a restaurant. I ignored them for years. What finally pushed me was being made redundant: suddenly I had some compensation money and no excuse. The engineering mindset helps — a kitchen is a system, and I'm always looking for ways to make it run more smoothly. The hardest part has been managing staff; machines never call in sick.",
        },
      ],
      items: [
        { q: "had a health problem that led to the change", answer: 2, why: "Priya: «I left the hospital after I became ill myself»." },
        { q: "was surprised to earn less at first", answer: 1, why: "Tom: «The salary was actually lower at first, which I hadn't expected»." },
        { q: "was encouraged by others for a long time before acting", answer: 3, why: "Luis: «friends kept telling me I should open a restaurant. I ignored them for years»." },
        { q: "went through a period of serious doubt", answer: 0, why: "Marta: «I seriously wondered whether I'd made a terrible mistake»." },
        { q: "needed to obtain a new qualification", answer: 2, why: "Priya: «I had to go back to studying… took a course»." },
        { q: "lost the previous job unexpectedly", answer: 3, why: "Luis: «being made redundant» = le despidieron." },
        { q: "enjoys the variety of the new job", answer: 1, why: "Tom: «I travel to different hotels, and no two weeks are the same»." },
        { q: "says financial knowledge helped them survive a difficult time", answer: 0, why: "Marta: «What saved me was my experience with numbers»." },
        { q: "feels that others underestimate the importance of the work", answer: 2, why: "Priya: «Some people assume it's a less serious job. It isn't»." },
        { q: "finds dealing with employees the most challenging part", answer: 3, why: "Luis: «The hardest part has been managing staff»." },
      ],
    },
  ],

  C1: [
    {
      part: 5,
      type: "reading-mc",
      title: "The quiet economics of the hotel breakfast",
      paragraphs: [
        "Few things reveal a hotel's personality as clearly as its breakfast. The lobby may be designed by a famous architect and the rooms may smell of expensive candles, but it is at eight in the morning, faced with a lukewarm croissant and a queue for the toaster, that guests decide what kind of place they are really in. Hoteliers know this, which is why breakfast — a meal that rarely makes a profit in its own right — receives so much anxious attention.",
        "The paradox is easily explained. Breakfast is labour-intensive, wasteful and difficult to price. A buffet must look abundant until the very last guest arrives, which means that a considerable share of what is prepared ends up in the bin. Yet removing it, or charging too much for it, carries a hidden cost: online reviews mention breakfast far more often than almost any other service, and a single complaint about stale bread can deter more customers than a dozen compliments about the view attract.",
        "Some hotels have responded by reinventing the meal altogether. Instead of the sprawling buffet, they offer a short menu cooked to order, arguing that it reduces waste and feels more personal. Critics are unconvinced. The buffet, they point out, is not merely about food; it is about choice, and about the small pleasure of being allowed, for once, to eat cake at nine in the morning without anyone raising an eyebrow. Take that away and you remove something guests may not articulate but would certainly miss.",
        "There is also a cultural dimension that international chains ignore at their peril. A traveller from Tokyo, one from Berlin and one from Buenos Aires may share a lobby, but they are unlikely to share an idea of what a proper breakfast looks like. The most successful hotels do not try to please everyone with a little of everything; they decide whom they are cooking for and do that exceptionally well, adding a few thoughtful touches for those who are far from home.",
        "Perhaps the real lesson is that breakfast is less a meal than a message. It tells guests whether the hotel has been paying attention. A perfectly ripe piece of fruit, or a waiter who remembers how someone takes their coffee, costs very little. Its absence, however, is noticed instantly — and, in an age of instant reviews, remembered for a long time.",
      ],
      questions: [
        {
          q: "In the first paragraph, the writer suggests that breakfast",
          options: [
            "shapes guests' judgement of a hotel more than its design does.",
            "is usually the weakest part of a luxury hotel.",
            "is a reliable source of profit for hoteliers.",
            "should receive the same attention as the lobby.",
          ],
          why: "El arquitecto y las velas no deciden: «it is at eight in the morning… that guests decide what kind of place they are really in». Y dice que rara vez da beneficio.",
        },
        {
          q: "According to the second paragraph, why do hotels not simply stop serving breakfast?",
          options: [
            "Doing so could damage their reputation.",
            "Breakfast is the main reason guests choose a hotel.",
            "Guests are willing to pay high prices for it.",
            "Wasted food can be reused in other ways.",
          ],
          why: "«removing it… carries a hidden cost»: las reseñas hablan mucho del desayuno y una queja ahuyenta clientes.",
        },
        {
          q: "What point do the critics make in the third paragraph?",
          options: [
            "A menu overlooks an emotional aspect of the buffet.",
            "Menus produce more waste than buffets.",
            "Food is not really cooked to order.",
            "Guests tend to eat too much at a buffet.",
          ],
          why: "«The buffet… is not merely about food; it is about choice, and about the small pleasure…»: algo emocional que los huéspedes echarían de menos.",
        },
        {
          q: "The phrase 'ignore at their peril' in the fourth paragraph means that chains",
          options: [
            "risk negative consequences if they overlook it.",
            "are generally unaware of it.",
            "deliberately avoid it to save money.",
            "find it too complicated to manage.",
          ],
          why: "«at your peril» = por tu cuenta y riesgo: ignorarlo tiene consecuencias.",
        },
        {
          q: "What does the writer recommend in the fourth paragraph?",
          options: [
            "Hotels should have a clear identity rather than try to satisfy every taste.",
            "Hotels should offer an equal range of national breakfasts.",
            "Hotels should employ staff from different countries.",
            "Hotels should ask guests about their eating habits in advance.",
          ],
          why: "«they decide whom they are cooking for and do that exceptionally well», en lugar de «a little of everything».",
        },
        {
          q: "What is the main point of the final paragraph?",
          options: [
            "Small signs of attention matter far more than their cost suggests.",
            "Waiters are the most important members of hotel staff.",
            "Online reviews of breakfast are often unfair.",
            "Hotels should spend more on high-quality fruit.",
          ],
          why: "«breakfast is less a meal than a message»: detalles baratos que, si faltan, se notan y se recuerdan.",
        },
      ],
    },
    {
      part: 6,
      type: "cross-text",
      title: "Should cities limit the number of tourists?",
      texts: [
        {
          label: "A",
          title: "An urban planner",
          body: "Tourism undeniably brings money into a city, and most residents benefit from it in some way, even if the gains are unevenly spread. The real problem is concentration: a handful of streets absorb most of the visitors. Before reaching for blunt instruments, cities should use the data they already have. Apps that show crowd levels in real time can steer people towards quieter areas, and that alone can make a remarkable difference. Only in the most saturated districts would I accept a cap on numbers — as a last resort, not a first response.",
        },
        {
          label: "B",
          title: "An economist",
          body: "Capping visitor numbers would be an act of economic self-harm. Hundreds of thousands of residents depend on tourism for their jobs, directly or indirectly, and they are the ones who would pay the price. A far better tool is a well-designed tourist tax. Put a price on congestion and behaviour changes: day-trippers think twice, longer stays become more attractive. The key is that the revenue must visibly return to the neighbourhoods that bear the burden; otherwise residents will rightly see it as just another tax.",
        },
        {
          label: "C",
          title: "A residents' association spokesperson",
          body: "People talk about the benefits of tourism, but I struggle to see them in my neighbourhood. Rents have doubled, the baker and the hardware shop have been replaced by souvenir stalls, and the profits go to investors who don't live here. Limits on numbers are not a luxury; they are the only measure that addresses the problem directly. As for technology, crowd-monitoring apps simply move the queue from one street to the next. And the tourist taxes I have seen are far too low to change anyone's plans.",
        },
        {
          label: "D",
          title: "A tourism board director",
          body: "It would be a mistake to see visitors as the enemy. Tourism funds museums, keeps restaurants open and creates thousands of jobs that local people genuinely rely on. Restricting numbers sends the wrong message to the world. I am, however, in favour of tourist taxes, provided the money is ring-fenced for local services — that is what makes them effective and acceptable. We have also had good results with real-time information: when visitors know a site is crowded, many happily choose another one.",
        },
      ],
      items: [
        { q: "Which expert has a different view from the others on whether residents benefit from tourism?", answer: 2, why: "A, B y D dicen que los residentes se benefician (aunque sea de forma desigual). C: «I struggle to see them in my neighbourhood»." },
        { q: "Which expert shares B's opinion on the effectiveness of tourist taxes?", answer: 3, why: "B: funcionan si el dinero vuelve a los barrios. D: a favor «provided the money is ring-fenced for local services»." },
        { q: "Which expert has a different view from A on the usefulness of technology?", answer: 2, why: "A cree que las apps marcan la diferencia; C dice que solo «move the queue from one street to the next». D coincide con A." },
        { q: "Which expert, like C, accepts that limiting visitor numbers can be justified?", answer: 0, why: "A lo admite «as a last resort» en las zonas más saturadas. B y D están en contra." },
      ],
    },
    {
      part: 7,
      type: "gapped-text",
      title: "Learning Japanese at fifty",
      paragraphMode: true,
      text:
        "When I signed up for Japanese classes on my fiftieth birthday, my friends were politely sceptical. Wasn't it a bit late? Didn't children learn languages far more easily? I had read the same articles they had, and I half believed them myself.\n\n{{1}}\n\n" +
        "That turned out to be only partly true. Within a few weeks it became clear that my classmates in their twenties remembered new words faster than I did. What I had, and they often lacked, was a clear reason to be there and the discipline to sit down every evening, whether I felt like it or not.\n\n{{2}}\n\n" +
        "Pronunciation was a different story. However hard I tried, certain sounds refused to come out as my teacher intended. She was kind about it, and eventually I made peace with the idea that I would always sound like a foreigner. Being understood, I decided, mattered more than being mistaken for a native.\n\n{{3}}\n\n" +
        "Those trips changed everything. Ordering a meal, asking for directions, making a terrible joke at a train station: each small success made the hours with textbooks feel worthwhile. The language stopped being a school subject and became a way into other people's lives.\n\n{{4}}\n\n" +
        "Of course, there were setbacks. After a long illness I stopped studying for four months and was horrified by how much I had forgotten. Starting again felt humiliating. But I discovered that relearning is much quicker than learning, and within weeks I was back where I had been.\n\n{{5}}\n\n" +
        "Looking back, the biggest change was not in my Japanese but in me. I became more patient with mistakes — my own and other people's — and more comfortable with not understanding everything immediately.\n\n{{6}}\n\n" +
        "So, is fifty too late? The honest answer is that it depends on what you expect. If you want to pass for a native speaker, perhaps it is. If you want to open a door that has been closed all your life, it is not too late at all.",
      options: [
        "Grammar, to my surprise, was the part I enjoyed most. Years of following procedures at work had given me a taste for rules, and Japanese verb endings, which my younger classmates found tedious, felt like a satisfying puzzle.",
        "The research, it seems, is more nuanced than the headlines suggest. Children have an advantage with accent, but adults often make faster progress at first, because they can study strategically and understand how a language works.",
        "It was a friend who suggested I stop studying only at home and start travelling. Twice a year, I began spending a fortnight in a small town where almost nobody spoke English.",
        "This, I now think, is what learning a language really teaches you: how to live comfortably with uncertainty, which is not a bad skill to acquire at any age.",
        "My teacher insisted from the very first lesson that we should speak only Japanese in class, a rule I found terrifying.",
        "Back home, I started reading children's books and then simple newspapers. My vocabulary grew steadily, and for the first time I could follow a conversation between two native speakers without panicking.",
        "Today I can read a novel with the help of a dictionary and hold a conversation for an hour, though I still get lost in fast dialogue. It is not fluency, but it is far more than I ever imagined possible.",
      ],
      gaps: [
        { answer: 1, why: "«That turned out to be only partly true» necesita una afirmación previa: que los adultos avanzan más rápido al principio. Luego lo matiza." },
        { answer: 0, why: "«Pronunciation was a different story» contrasta con algo que fue bien: la gramática, que le encantaba." },
        { answer: 2, why: "«Those trips» exige que antes se mencionen los viajes." },
        { answer: 5, why: "Progreso positivo al volver a casa, antes de «Of course, there were setbacks»." },
        { answer: 6, why: "Tras recuperar el nivel, el balance de lo que sabe hoy; «Looking back» cierra después." },
        { answer: 3, why: "«This» retoma la paciencia y la comodidad con no entenderlo todo, y prepara la conclusión." },
      ],
      extraWhy: "La E (la norma de hablar solo japonés) no conecta con ningún «that», «those» o contraste del texto.",
    },
    {
      part: 8,
      type: "multiple-matching",
      title: "Four people who write about travel",
      texts: [
        {
          label: "A",
          title: "Helen, guidebook author",
          body: "I visit around forty hotels and restaurants a month, always anonymously, and I pay every bill myself; accepting a free meal would make my opinion worthless. The hardest part is that the facts never stand still. A restaurant I praise in March may have closed by June, and it's me readers write angry emails to. People ask whether the internet has made guidebooks pointless. I don't think so: anyone can find a thousand reviews, but someone has to decide which ten places are actually worth your time.",
        },
        {
          label: "B",
          title: "Marcus, travel blogger",
          body: "I started the blog as a hobby and now it pays my rent, mostly through sponsored trips. I won't pretend that isn't a conflict of interest — when a hotel flies you somewhere, it's harder to be critical. My solution is to label every sponsored post clearly and to always include what didn't work. My readers tell me that's exactly why they trust me. What wears me down is the pressure to post constantly; if I disappear for two weeks, my audience moves on.",
        },
        {
          label: "C",
          title: "Aiko, author of travel books",
          body: "I spend months in one place before I write a word, so my books are slow to appear. I have no interest in writing '10 best beaches' lists — they reduce a place to a ranking and tell you nothing about the people who live there, which for me is what travel writing is really about. My publishers, I must admit, keep asking for shorter books with more photographs. I understand why, but I'm resisting as long as I can.",
        },
        {
          label: "D",
          title: "Javier, hotel inspector",
          body: "Everyone assumes my job is a permanent holiday. In fact I spend my stays checking things against a list of several hundred criteria, from the temperature of the shower to how long it takes to answer the phone. What I value most is consistency: a modest hotel that does everything well every day impresses me more than a luxurious one that is brilliant on Monday and careless on Tuesday. The difficult part is staying objective when the staff are lovely to you — you still have to report the dusty shelf.",
        },
      ],
      items: [
        { q: "admits that commercial relationships could affect their objectivity", answer: 1, why: "Marcus: «I won't pretend that isn't a conflict of interest»." },
        { q: "says readers sometimes blame them for changes beyond their control", answer: 0, why: "Helen: el restaurante cierra «and it's me readers write angry emails to»." },
        { q: "rejects a popular type of travel content", answer: 2, why: "Aiko: «I have no interest in writing '10 best beaches' lists»." },
        { q: "mentions a common misconception about their work", answer: 3, why: "Javier: «Everyone assumes my job is a permanent holiday»." },
        { q: "pays their own expenses in order to remain independent", answer: 0, why: "Helen: «I pay every bill myself; accepting a free meal would make my opinion worthless»." },
        { q: "believes that being honest about weaknesses earns trust", answer: 1, why: "Marcus: incluye siempre lo que no funcionó, «that's exactly why they trust me»." },
        { q: "values reliability above luxury", answer: 3, why: "Javier: «a modest hotel that does everything well every day impresses me more…»." },
        { q: "is under pressure to change the format of their work", answer: 2, why: "Aiko: «My publishers… keep asking for shorter books with more photographs»." },
        { q: "finds it hard to stay detached when people are kind", answer: 3, why: "Javier: «staying objective when the staff are lovely to you»." },
        { q: "thinks expert selection still has value despite the internet", answer: 0, why: "Helen: «someone has to decide which ten places are actually worth your time»." },
      ],
    },
  ],
};
