// Simulacro Cambridge C1 Advanced — exámenes 2 y 3 (Reading and Use of
// English completo: partes 1–8). Textos originales. Mismo formato que
// cambridge.js y cambridgeReading.js (correcta = 0 en opción múltiple).

export const C1_MORE = [
  // =====================================================================
  // EXAMEN 2
  // =====================================================================
  [
    {
      part: 1,
      type: "mcq-cloze",
      title: "The attention economy",
      text: "Every app on your phone is {{1}} for the same limited resource: your attention. Designers have become remarkably skilled at keeping users {{2}}, borrowing techniques from casinos such as unpredictable rewards. Critics argue that this has {{3}} a heavy toll on our ability to concentrate, and some claim we are losing the {{4}} to read anything longer than a few paragraphs. The evidence, however, is by no means {{5}}. Several studies suggest that, {{6}} from losing our capacity to focus, we have simply become more selective about what deserves it. What does seem clear is that we need to be more {{7}} about how we use technology, rather than allowing it to {{8}} our habits for us.",
      gaps: [
        { options: ["competing", "rivalling", "opposing", "contesting"], correctIndex: 0, explain: ["Compete for something = competir por algo.", "Rival es transitivo y no va con for.", "Oppose = oponerse a; no expresa competencia por un recurso.", "Contest es transitivo (contest a decision); no va con for."] },
        { options: ["hooked", "caught", "tied", "held"], correctIndex: 0, explain: ["Keep someone hooked = tener a alguien enganchado.", "Caught no se usa con keep en este sentido.", "Tied = atado, literalmente.", "Keep someone held no es natural."] },
        { options: ["taken", "made", "paid", "had"], correctIndex: 0, explain: ["Take a toll on = pasar factura a: colocación fija.", "Make no forma esta colocación.", "Pay a toll es pagar un peaje, literalmente.", "Have no forma esta colocación."] },
        { options: ["patience", "tolerance", "endurance", "persistence"], correctIndex: 0, explain: ["Lose the patience to do something = perder la paciencia para hacerlo.", "Tolerance va con for/of, no con to + infinitivo.", "Endurance es resistencia física.", "Persistence va con in, no con to + infinitivo."] },
        { options: ["conclusive", "ultimate", "eventual", "determined"], correctIndex: 0, explain: ["Conclusive evidence = pruebas concluyentes: colocación típica.", "Ultimate = último, definitivo; no con evidence.", "Eventual = final (falso amigo, no «eventual»).", "Determined describe a personas decididas."] },
        { options: ["far", "apart", "away", "aside"], correctIndex: 0, explain: ["Far from + -ing = lejos de, en vez de (contraste).", "Apart from = además de / excepto: cambia el sentido.", "Away from es espacial.", "Aside from = apart from: no expresa el contraste."] },
        { options: ["deliberate", "intended", "decided", "purposed"], correctIndex: 0, explain: ["Be deliberate about = actuar con intención y conciencia.", "Intended describe cosas, no personas.", "Decided = indudable (a decided advantage); no va con about.", "Purposed no se usa en inglés actual."] },
        { options: ["dictate", "command", "order", "instruct"], correctIndex: 0, explain: ["Dictate our habits = imponer nuestros hábitos.", "Command necesita una persona u orden, no habits.", "Order no se usa con habits.", "Instruct necesita persona: instruct someone to…"] },
      ],
    },
    {
      part: 2,
      type: "open-cloze",
      title: "The case for slow travel",
      text: "Slow travel is less a way of getting from one place to another {{1}} a philosophy. Its followers argue that the journey should be part of the experience, rather than {{2}} to be endured. Instead of trying to see six cities in a week, they spend a fortnight in one, getting to know it {{3}} a local might. This does not necessarily mean avoiding planes altogether, {{4}} many slow travellers do prefer trains. What matters is the attitude: {{5}} rush, no checklist, and a willingness to let plans change. Critics point out that not everyone can afford so much time off, and {{6}} is certainly true. Yet even a weekend can be slow, provided you resist the temptation to fill every hour. {{7}} the end, the idea is simple: the less you try to see, the more you are likely to notice. Few people who have tried it ever go {{8}} to their old habits.",
      gaps: [
        { answers: ["than"], why: "Less… than: es menos una forma de viajar que una filosofía." },
        { answers: ["something"], why: "Rather than something to be endured = en lugar de algo que hay que soportar." },
        { answers: ["as"], why: "As a local might = como lo haría alguien de allí." },
        { answers: ["although", "though", "but"], why: "Concesión: no implica evitar aviones, aunque muchos prefieren el tren." },
        { answers: ["no"], why: "No rush, no checklist: enumeración con no + nombre." },
        { answers: ["this", "that"], why: "This/that retoma la idea anterior." },
        { answers: ["in"], why: "In the end = al fin y al cabo." },
        { answers: ["back"], why: "Go back to = volver a." },
      ],
    },
    {
      part: 3,
      type: "word-formation",
      title: "The disappearing night",
      text: "Artificial light has transformed our cities, but its {{1}} use is now recognised as a form of pollution. Astronomers were the first to raise the alarm, complaining that stars were becoming {{2}} difficult to observe. Biologists have since shown that bright nights cause {{3}} harm to wildlife, confusing migrating birds and nocturnal insects. Humans are affected too: exposure to light at night can disrupt our {{4}} sleep patterns. The good news is that, {{5}} most forms of pollution, this one disappears the moment the lights are switched off. Several towns have introduced {{6}} on outdoor lighting, with {{7}} results. Residents report a renewed {{8}} of the night sky.",
      gaps: [
        { root: "EXCESS", answers: ["excessive"], why: "Adjetivo delante de use: excessive = excesivo." },
        { root: "INCREASE", answers: ["increasingly"], why: "Adverbio delante de difficult: increasingly = cada vez más." },
        { root: "CONSIDER", answers: ["considerable"], why: "Adjetivo delante de harm: considerable = considerable." },
        { root: "NATURE", answers: ["natural"], why: "Adjetivo delante de sleep patterns." },
        { root: "LIKE", answers: ["unlike"], why: "Preposición de contraste: unlike most forms = a diferencia de." },
        { root: "RESTRICT", answers: ["restrictions"], why: "Sustantivo plural: introduce restrictions on." },
        { root: "ENCOURAGE", answers: ["encouraging"], why: "Adjetivo en -ing: encouraging results = resultados alentadores." },
        { root: "APPRECIATE", answers: ["appreciation"], why: "Sustantivo tras a renewed: appreciation of = aprecio por." },
      ],
    },
    {
      part: 4,
      type: "transformations",
      title: "Key word transformations",
      min: 3,
      max: 6,
      items: [
        { lead: "It was only when I got home that I realised I had lost my keys.", keyword: "UNTIL", before: "I didn't realise I had lost my keys", after: "home.", answers: ["until i got"], model: "until I got", why: "Not… until = no… hasta que." },
        { lead: "She is very likely to win the award.", keyword: "CHANCES", before: "Her", after: "the award are very good.", answers: ["chances of winning"], model: "chances of winning", why: "Chances of + -ing." },
        { lead: "People say that the hotel was built in the sixteenth century.", keyword: "SAID", before: "The hotel", after: "in the sixteenth century.", answers: ["is said to have been built"], model: "is said to have been built", why: "Pasiva impersonal: is said to have been + participio (pasado)." },
        { lead: "I didn't know about the change of plan, so I went to the wrong airport.", keyword: "HAD", before: "If I", after: "the change of plan, I wouldn't have gone to the wrong airport.", answers: ["had known about", "had been told about", "had heard about"], model: "had known about", why: "Tercera condicional: if + pasado perfecto." },
        { lead: "The manager didn't apologise at any point.", keyword: "NO", before: "At", after: "apologise.", answers: ["no point did the manager"], model: "no point did the manager", why: "Inversión tras expresión negativa al principio: At no point did…" },
        { lead: "It's possible that the guests didn't receive our email.", keyword: "MAY", before: "The guests", after: "our email.", answers: ["may not have received", "may not have got", "may not have gotten"], model: "may not have received", why: "May not have + participio = posibilidad negativa en el pasado." },
      ],
    },
    {
      part: 5,
      type: "reading-mc",
      title: "Lost in the menu",
      paragraphs: [
        "For eleven years I have earned a living translating restaurant menus, which sounds, I am aware, like the kind of job people invent for characters in light romantic novels. In reality it is closer to diplomacy. A menu is a small act of self-presentation, and restaurateurs are as sensitive about theirs as novelists are about their prose — often more so, since a novelist rarely has to watch a stranger read the first page and walk out.",
        "The difficulty is not vocabulary. Any competent dictionary will tell you what a particular fish is called in English. The difficulty is that a dish is never just its ingredients. A stew that, in its region of origin, carries associations of grandmothers, winter and festivals becomes, in literal translation, a list of things that have been boiled together. My job is to carry some of that weight across, without burying the reader under a paragraph of explanation that nobody waiting for lunch wants to read.",
        "Early in my career I made the mistake of believing that accuracy was the highest virtue. I translated everything, including the names of dishes that have no equivalent, and produced menus that were faithful, informative and almost entirely unappetising. A chef I worked with at the time read one of my drafts in silence and then asked me whether I would order anything on it. I admitted I would not. It was the most useful thing anyone has ever said to me about translation.",
        "These days I leave many names in the original language and add a short, carefully chosen description. The aim is to make a foreign guest curious rather than merely informed. There is a balance to be struck: too much explanation feels patronising, too little feels exclusive. I have also learnt that humour almost never survives the journey between languages, however charming it seems in the original.",
        "Occasionally I am asked whether machine translation will put me out of work. It may well, for the restaurants that only want their menus to be technically correct. But the clients who come to me are usually those who have already tried that route and discovered that being understood is not the same as being wanted. A machine can tell a guest what is on the plate; it is much less good at making them want to eat it.",
        "What I value most about the work is what it has taught me about hospitality in general. Every decision I make on a menu is really a decision about how a guest should feel when they sit down: welcome, a little adventurous, and confident that they will not be embarrassed by what arrives. That, rather than any individual word, is what I am trying to translate.",
      ],
      questions: [
        { q: "In the first paragraph, the writer compares restaurateurs to novelists in order to", options: ["emphasise how personally they take their menus.", "suggest that menus are a form of literature.", "explain why the job is often romanticised.", "show that menus are harder to write than novels."], why: "«restaurateurs are as sensitive about theirs as novelists are about their prose — often more so»: lo viven como algo muy personal." },
        { q: "What does the writer identify as the main challenge of the job?", options: ["conveying the cultural meaning of a dish concisely", "finding the correct names for unusual ingredients", "persuading clients to accept longer descriptions", "avoiding regional differences in vocabulary"], why: "«The difficulty is not vocabulary… My job is to carry some of that weight across, without burying the reader under a paragraph»." },
        { q: "Why does the writer mention the chef's question in the third paragraph?", options: ["It made the writer reconsider what a good translation should achieve.", "It showed that the chef disliked the writer's work.", "It proved that accuracy is the most important quality.", "It led the writer to stop translating dish names altogether."], why: "Fue «the most useful thing anyone has ever said to me about translation»: dejó de ver la exactitud como lo único importante." },
        { q: "According to the fourth paragraph, the writer now tries to", options: ["arouse guests' interest without overwhelming them.", "translate every dish into simple English.", "include jokes to make menus more welcoming.", "give guests as much information as possible."], why: "«make a foreign guest curious rather than merely informed» y el equilibrio entre explicar demasiado y demasiado poco." },
        { q: "What is the writer's view of machine translation?", options: ["It cannot replace the persuasive aspect of the writer's work.", "It will soon replace human translators entirely.", "It is not accurate enough for restaurant menus.", "Clients have no interest in trying it."], why: "«A machine can tell a guest what is on the plate; it is much less good at making them want to eat it»." },
        { q: "In the final paragraph, the writer suggests that the job is essentially about", options: ["creating a particular experience for the guest.", "finding the right word for each dish.", "helping guests avoid embarrassing mistakes.", "teaching restaurateurs about hospitality."], why: "«Every decision… is really a decision about how a guest should feel… That… is what I am trying to translate»." },
      ],
    },
    {
      part: 6,
      type: "cross-text",
      title: "Should short-term holiday rentals be restricted?",
      texts: [
        { label: "A", title: "A housing researcher", body: "The figures are hard to dispute. In the most popular districts, a significant share of flats that once housed families are now let to tourists for most of the year, and rents for local people have risen accordingly. It would be naive to think the market will correct itself; landlords earn more from visitors, so they will keep choosing them. Regulation is therefore unavoidable. That said, outright bans tend to push activity underground. A licensing system with a strict annual limit on letting days would be both fairer and easier to enforce." },
        { label: "B", title: "A host who lets one apartment", body: "I understand why neighbours are frustrated, but people like me are being treated as if we were property speculators. Letting my late mother's flat a few months a year pays for its upkeep; without that income I would have to sell it. The real problem is the companies that own dozens of apartments, and rules should target them. A cap on the number of properties any single owner can let would solve most of the problem without punishing ordinary families. Limiting the number of nights, by contrast, simply hurts small hosts." },
        { label: "C", title: "A city councillor", body: "Our priority must be to keep neighbourhoods liveable for the people who actually live in them. Tourist flats bring noise, rubbish and a constant turnover of strangers, and they have undoubtedly contributed to rising rents. I do not believe a ban is either necessary or desirable — visitors spend money that supports local businesses. What we need is a register of all rentals and a cap on the number of days each property can be let, so that flats return to the long-term market for most of the year." },
        { label: "D", title: "A tourism economist", body: "There is a tendency to blame holiday rentals for problems that have many causes. Rents have also risen in cities with very few tourist flats, which suggests that the main issue is a shortage of new housing. Restrictions may make residents feel listened to, but they are unlikely to bring rents down significantly. If cities want to act, they should build more homes. Where rules are introduced, they should focus on large commercial operators rather than on individuals renting out a spare room or a second property." },
      ],
      items: [
        { q: "Which expert has a different view from the others about the role of holiday rentals in rising rents?", answer: 3, why: "A y C lo afirman claramente; B no lo discute. D: «a tendency to blame holiday rentals for problems that have many causes»." },
        { q: "Which expert shares A's opinion on how rentals should be limited?", answer: 2, why: "A propone un tope anual de días de alquiler; C pide «a cap on the number of days each property can be let». B rechaza limitar las noches." },
        { q: "Which expert, like B, believes rules should be aimed mainly at large companies?", answer: 3, why: "B: «rules should target them [the companies]». D: «focus on large commercial operators rather than on individuals»." },
        { q: "Which expert, like C, rejects a complete ban on holiday rentals?", answer: 0, why: "C: «I do not believe a ban is either necessary or desirable». A: «outright bans tend to push activity underground»." },
      ],
    },
    {
      part: 7,
      type: "gapped-text",
      title: "Inheriting a vineyard",
      paragraphMode: true,
      text:
        "I was thirty-four, living in a rented flat and working in marketing, when my uncle died and left me eleven hectares of vines in a valley I had visited perhaps three times in my life. My first instinct, I am slightly ashamed to admit, was to sell.\n\n{{1}}\n\n" +
        "He had kept detailed notebooks for forty years, recording the weather, the date of every harvest and the quality of each wine in a small, careful hand. Reading them on the train back to the city, I realised that the vineyard was not simply a piece of land. It was the record of a life spent paying attention.\n\n{{2}}\n\n" +
        "The first harvest was chaotic. I had underestimated how much the timing matters: pick a few days too early and the wine is thin and sour; a few days too late and it is heavy and flat. Our neighbours, who had watched my arrival with polite scepticism, came to help without being asked.\n\n{{3}}\n\n" +
        "It took me three years to make a wine I was genuinely proud of. In the meantime I made a great many mistakes, most of which could have been avoided if I had read my uncle's notebooks more carefully, rather than trying to reinvent everything.\n\n{{4}}\n\n" +
        "Financially, it has never been easy. A single hailstorm in late spring can destroy half a year's work in twenty minutes, and there is no amount of skill that can prevent it. I have learnt to keep a reserve, and to accept that some years will simply be bad.\n\n{{5}}\n\n" +
        "People who visit often tell me how peaceful my life must be. It is, in a sense, though not in the way they imagine. The work is relentless, the worries are constant, and yet I have never once woken up wishing I were somewhere else.\n\n{{6}}\n\n" +
        "I sometimes wonder what my uncle would think of the wine I make now. I suspect he would find a great deal to criticise. But I also suspect he would recognise something of himself in the way I have learnt to watch the sky.",
      options: [
        "Marketing, it turns out, was useful after all. I designed the labels myself, started selling directly to restaurants in the city and, within two years, was no longer dependent on the local cooperative.",
        "I changed my mind in my uncle's kitchen, where the estate agent had asked to meet me to discuss a price.",
        "Their help taught me something no course could have done. Farming in a small valley is not an individual activity; it depends on favours given and returned, on borrowed equipment and shared advice.",
        "That is the real difference between the life I had and the life I have now. Then, I was always looking forward to the weekend. Now, there is no part of the week I would want to skip.",
        "Within a month I had resigned from my job, given up the flat and moved into the farmhouse, with no experience and a great deal of misplaced confidence.",
        "In the end, I sold the farmhouse and kept only the vines, which I now manage from the city.",
        "Even in the bad years, though, there is a satisfaction in the work that my old job never gave me.",
      ],
      gaps: [
        { answer: 1, why: "Tras «My first instinct… was to sell» viene el cambio de idea; «He had kept…» se refiere al tío, mencionado en la cocina." },
        { answer: 4, why: "Después de descubrir los cuadernos, la decisión: deja el trabajo y se muda. Luego «The first harvest»." },
        { answer: 2, why: "«Their help» retoma a los vecinos que vinieron a ayudar." },
        { answer: 0, why: "Tras conseguir un vino del que estaba orgulloso, cómo lo vendió; antes de «Financially, it has never been easy»." },
        { answer: 6, why: "«Even in the bad years» continúa la idea de aceptar años malos." },
        { answer: 3, why: "«That is the real difference» retoma «never once woken up wishing I were somewhere else»." },
      ],
      extraWhy: "La F contradice el texto: sigue viviendo allí («People who visit…», «watch the sky»).",
    },
    {
      part: 8,
      type: "multiple-matching",
      title: "Designing hotels: four architects",
      texts: [
        { label: "A", title: "Ingrid Solberg", body: "The first thing I do on any project is spend a few nights in the cheapest hotels in the area, not the best ones. You learn far more from what goes wrong — the light switch nobody can find, the shower that floods the bathroom. Clients sometimes expect grand gestures from me, a spectacular lobby or an unusual façade. I try to persuade them that guests remember comfort far longer than they remember architecture. Not all of them are convinced." },
        { label: "B", title: "Rafael Mendes", body: "For me, a hotel should feel as though it could only exist in that particular place. I use local materials and local craftspeople wherever possible, even when it is more expensive and slower. It frustrates me when international chains produce identical rooms in Lisbon and Singapore. The irony is that guests travel thousands of kilometres and then sleep in a room that could be anywhere. I have turned down well-paid projects because the client wanted exactly that." },
        { label: "C", title: "Yuki Tanaka", body: "Most of my work now involves converting old buildings — factories, schools, even a prison — into hotels. It is far more complicated than building from scratch, because every wall has a history and many of them cannot be moved. But those limitations are often what make the result interesting. I have learnt to treat problems as starting points. The biggest mistake is to hide the building's past; guests are fascinated by it." },
        { label: "D", title: "Tom Barrett", body: "People underestimate how much a hotel is a machine for staff, not only for guests. If the kitchen is too far from the restaurant, or the laundry is badly placed, the building will be expensive to run for the rest of its life. I always involve housekeepers and porters in the design process. They notice things architects miss entirely. Early in my career I designed a beautiful hotel that was a nightmare to clean, and I have never forgotten it." },
      ],
      items: [
        { q: "has refused work that conflicted with their principles", answer: 1, why: "Rafael: «I have turned down well-paid projects because the client wanted exactly that»." },
        { q: "regards the constraints of a project as an advantage", answer: 2, why: "Yuki: «those limitations are often what make the result interesting»." },
        { q: "learnt an important lesson from an early failure", answer: 3, why: "Tom: diseñó un hotel bonito «that was a nightmare to clean, and I have never forgotten it»." },
        { q: "studies poor examples in order to improve their own designs", answer: 0, why: "Ingrid: duerme en los hoteles más baratos porque «You learn far more from what goes wrong»." },
        { q: "criticises uniformity in hotel design", answer: 1, why: "Rafael: «identical rooms in Lisbon and Singapore»." },
        { q: "consults people who will work in the building", answer: 3, why: "Tom: «I always involve housekeepers and porters in the design process»." },
        { q: "admits failing to persuade some clients", answer: 0, why: "Ingrid: «Not all of them are convinced»." },
        { q: "thinks guests are interested in a building's history", answer: 2, why: "Yuki: «guests are fascinated by it»." },
        { q: "considers the long-term operating costs of a design", answer: 3, why: "Tom: «expensive to run for the rest of its life»." },
        { q: "accepts higher costs to achieve a sense of place", answer: 1, why: "Rafael: materiales y artesanos locales «even when it is more expensive and slower»." },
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
      title: "Letting nature take over",
      text: "Rewilding, the practice of allowing land to return to a natural state, has gone from a fringe idea to a {{1}} topic in conservation. Rather than managing every hectare, its supporters argue, we should step back and let natural processes {{2}} their course. In some projects this has meant reintroducing species that had been {{3}} out centuries ago. The results can be striking: rivers {{4}} their natural shape, forests regenerate and wildlife returns in numbers few had thought possible. Not everyone is enthusiastic, however. Farmers fear that predators will {{5}} a threat to their livestock, and some rural communities feel that decisions are being {{6}} on them from outside. Advocates {{7}} that rewilding can bring new income through tourism, but they also accept that projects only succeed when local people feel they have a genuine {{8}} in them.",
      gaps: [
        { options: ["mainstream", "mainland", "mainstay", "mainframe"], correctIndex: 0, explain: ["Mainstream = convencional, aceptado por la mayoría.", "Mainland = tierra firme (frente a islas).", "Mainstay = pilar, sostén principal.", "Mainframe = ordenador central."] },
        { options: ["run", "take", "follow", "make"], correctIndex: 0, explain: ["Let something run its course = dejar que algo siga su curso.", "Take its course no es la expresión.", "Follow a course es seguir un curso o ruta.", "Make its course no existe."] },
        { options: ["wiped", "rubbed", "cleared", "swept"], correctIndex: 0, explain: ["Wipe out = exterminar, hacer desaparecer.", "Rub out = borrar (con goma).", "Clear out = vaciar, desalojar.", "Sweep out = barrer."] },
        { options: ["regain", "restore", "repair", "renew"], correctIndex: 0, explain: ["Regain = recuperar por sí mismo: el sujeto es el río.", "Restore necesita un agente: someone restores the river.", "Repair = reparar algo roto; necesita un agente.", "Renew = renovar (un contrato, un permiso)."] },
        { options: ["pose", "set", "lay", "place"], correctIndex: 0, explain: ["Pose a threat = suponer una amenaza: colocación fija.", "Set no forma esta colocación.", "Lay no forma esta colocación.", "Place no forma esta colocación."] },
        { options: ["imposed", "enforced", "compelled", "obliged"], correctIndex: 0, explain: ["Impose something on someone = imponer algo a alguien.", "Enforce = hacer cumplir (una ley); no va con on someone.", "Compel necesita persona + to: compel someone to do.", "Oblige necesita persona + to: oblige someone to do."] },
        { options: ["counter", "oppose", "object", "deny"], correctIndex: 0, explain: ["Counter that = replicar que.", "Oppose no va con that.", "Object that = objetar, pero indica desacuerdo con una propuesta, no una réplica a favor.", "Deny that = negar que; cambia el sentido."] },
        { options: ["stake", "share", "part", "role"], correctIndex: 0, explain: ["Have a stake in something = tener intereses en algo, sentirlo propio.", "Have a share in = tener una participación, sobre todo económica.", "Have a part in = participar en; no expresa interés propio.", "Have a role in = desempeñar un papel."] },
      ],
    },
    {
      part: 2,
      type: "open-cloze",
      title: "How memory champions do it",
      text: "Competitors at memory championships can recall the order of a shuffled pack of cards in {{1}} than thirty seconds. Most of them insist, however, that they were not born {{2}} exceptional memories. What they have is a technique, and one that is surprisingly old. Known as the memory palace, it involves imagining a familiar building and placing vivid images {{3}} specific locations within it. To recall the information, you simply walk through the building in your mind. The stranger and more absurd the images are, {{4}} better they tend to work. {{5}} the technique is easy to learn, it takes months of practice to use at competition speed. Researchers {{6}} studied champions have found that their brains are not structurally different from {{7}} of ordinary people. The difference lies in how they use them, which suggests that most of us could improve our memories considerably, {{8}} only we were willing to put in the effort.",
      gaps: [
        { answers: ["less", "under"], why: "In less than / under thirty seconds = en menos de." },
        { answers: ["with"], why: "Be born with something = nacer con algo." },
        { answers: ["in", "at"], why: "Placing images in/at specific locations = colocar en lugares concretos." },
        { answers: ["the"], why: "The + comparativo…, the + comparativo: the stranger…, the better." },
        { answers: ["although", "though", "while", "whilst"], why: "Concesión: aunque es fácil de aprender, lleva meses." },
        { answers: ["who", "that"], why: "Relativo de persona: researchers who have studied." },
        { answers: ["those"], why: "Those of = los de (sustituye a brains, plural)." },
        { answers: ["if"], why: "If only = si tan solo." },
      ],
    },
    {
      part: 3,
      type: "word-formation",
      title: "What makes customers loyal?",
      text: "Businesses spend {{1}} sums on loyalty schemes, yet research suggests that points and discounts are a {{2}} weak way of keeping customers. People who join such schemes often show little real {{3}}; they simply collect points from several competing brands. What genuinely builds loyalty is harder to measure: {{4}} service, a sense of being recognised, and the confidence that problems will be solved quickly. A single {{5}} experience can undo years of goodwill, whereas a complaint handled well can make a customer more loyal than before. This apparent {{6}} is well known in hospitality. The {{7}} of a business to admit its mistakes, it seems, matters more than never making any — provided the apology is swift and {{8}} meant.",
      gaps: [
        { root: "SUBSTANCE", answers: ["substantial"], why: "Adjetivo delante de sums: substantial = considerable." },
        { root: "SURPRISE", answers: ["surprisingly"], why: "Adverbio delante de weak: surprisingly weak." },
        { root: "LOYAL", answers: ["loyalty"], why: "Sustantivo tras little real: loyalty = lealtad." },
        { root: "CONSIST", answers: ["consistent"], why: "Adjetivo delante de service: consistent = constante, fiable." },
        { root: "SATISFY", answers: ["unsatisfactory", "dissatisfying"], why: "Adjetivo negativo delante de experience: unsatisfactory." },
        { root: "CONTRADICT", answers: ["contradiction"], why: "Sustantivo tras this apparent: contradiction." },
        { root: "WILLING", answers: ["willingness"], why: "Sustantivo tras the: the willingness of a business to…" },
        { root: "SINCERE", answers: ["sincerely"], why: "Adverbio delante del participio: sincerely meant = dicho con sinceridad." },
      ],
    },
    {
      part: 4,
      type: "transformations",
      title: "Key word transformations",
      min: 3,
      max: 6,
      items: [
        { lead: "I'd never seen such a beautiful view before.", keyword: "MOST", before: "It was", after: "I had ever seen.", answers: ["the most beautiful view"], model: "the most beautiful view", why: "Superlativo + present/past perfect con ever." },
        { lead: "We postponed the launch because the weather was bad.", keyword: "PUT", before: "The launch", after: "because of the bad weather.", answers: ["was put off", "was put back"], model: "was put off", why: "Pasiva de put off = aplazar." },
        { lead: "He was so nervous that he couldn't speak.", keyword: "SUCH", before: "He was in", after: "he couldn't speak.", answers: ["such a state that", "such a nervous state that"], model: "such a state that", why: "Be in such a state that = estar tan alterado que." },
        { lead: "You must not, under any circumstances, open this door.", keyword: "ACCOUNT", before: "On", after: "open this door.", answers: ["no account must you", "no account should you"], model: "no account must you", why: "On no account + inversión = bajo ningún concepto." },
        { lead: "I'm sure she didn't mean to offend you.", keyword: "INTENTION", before: "I'm sure it", after: "to offend you.", answers: ["was not her intention", "wasn't her intention"], model: "wasn't her intention", why: "It wasn't her intention to = no era su intención." },
        { lead: "They think the fire was caused by a cigarette.", keyword: "THOUGHT", before: "The fire", after: "caused by a cigarette.", answers: ["is thought to have been"], model: "is thought to have been", why: "Pasiva impersonal con infinitivo perfecto." },
      ],
    },
    {
      part: 5,
      type: "reading-mc",
      title: "The difficult art of saying no",
      paragraphs: [
        "Anyone who has worked in a service industry knows the moment. A guest asks for something that is not possible — a late checkout on a fully booked day, a table by the window that has already been promised to someone else — and you can see, in their face, that they are not expecting refusal. What happens in the next thirty seconds will determine whether they leave disappointed or furious.",
        "Most training focuses, understandably, on saying yes. Staff are taught to anticipate needs, to go the extra mile, to find solutions. Far less attention is paid to the equally important skill of saying no well. Yet a badly delivered refusal can undo hours of excellent service, while a graceful one can actually increase a guest's trust in the establishment.",
        "The first mistake, according to the hotel managers I spoke to, is apologising too much. It seems counter-intuitive, but a long, anxious apology suggests that the request was reasonable and that the refusal is the business's failure. Guests then feel entitled to push harder. A brief, warm acknowledgement — 'I completely understand why you'd want that' — followed by a clear explanation is far more effective.",
        "The second mistake is to stop at the refusal. A no without an alternative feels like a closed door. Even when the original request is impossible, there is almost always something that can be offered: a later checkout the following morning, a quiet table in another part of the room, somewhere to leave luggage and a shower before a late flight. The alternative does not have to be equivalent; it has to show that the guest's underlying need has been taken seriously.",
        "There is also the question of who says no. Several managers insisted that refusals should come from the person the guest first spoke to, rather than being passed up the hierarchy. Being sent to a supervisor merely to hear the same answer makes guests feel that their time has been wasted. It also undermines junior staff, who learn that they cannot be trusted with difficult conversations.",
        "None of this means that rules should never be bent. The best establishments give staff some discretion precisely so that they can make exceptions when an exception genuinely matters. But discretion only works if refusals, when they do come, are delivered with the same care as everything else. A guest can forgive a no. What they rarely forgive is the feeling that nobody was listening.",
      ],
      questions: [
        { q: "What point does the writer make in the first paragraph?", options: ["The way staff respond immediately to a refusal is decisive.", "Guests often make unreasonable requests.", "Late checkouts are the most common source of conflict.", "Most guests expect their requests to be refused."], why: "«What happens in the next thirty seconds will determine whether they leave disappointed or furious»." },
        { q: "According to the second paragraph, training in the service industry", options: ["neglects an important aspect of the job.", "focuses too much on solving problems.", "encourages staff to refuse requests.", "has improved guests' trust considerably."], why: "«Far less attention is paid to the equally important skill of saying no well»." },
        { q: "Why do managers advise against apologising too much?", options: ["It may encourage guests to insist.", "It makes staff seem insincere.", "It takes too much time.", "It suggests that staff are poorly trained."], why: "«Guests then feel entitled to push harder»." },
        { q: "What does the writer say about offering alternatives?", options: ["They should address what the guest really needs.", "They must be as good as the original request.", "They are only possible in large hotels.", "They should be offered before refusing."], why: "«The alternative does not have to be equivalent; it has to show that the guest's underlying need has been taken seriously»." },
        { q: "What problem with involving supervisors is mentioned?", options: ["It can damage junior staff's confidence.", "Supervisors are often too busy to help.", "Supervisors tend to change the original decision.", "Guests prefer to speak to senior staff."], why: "«It also undermines junior staff, who learn that they cannot be trusted with difficult conversations»." },
        { q: "What is the writer's main conclusion?", options: ["Guests mind not being heard more than being refused.", "Staff should always be free to break the rules.", "Exceptions should be avoided whenever possible.", "Refusals are less important than good service."], why: "«A guest can forgive a no. What they rarely forgive is the feeling that nobody was listening»." },
      ],
    },
    {
      part: 6,
      type: "cross-text",
      title: "Can we trust online reviews?",
      texts: [
        { label: "A", title: "A consumer journalist", body: "Online reviews have transformed how we choose where to eat and stay, and on balance the change has been positive: businesses can no longer hide poor service behind glossy brochures. The problem is fake reviews, which are more widespread than platforms admit. Until platforms are legally responsible for what they publish, consumers should treat any single review with suspicion and look instead for patterns across dozens of them." },
        { label: "B", title: "A restaurant owner", body: "Reviews can destroy a small business in a week. One angry customer, perhaps having a bad day, can write something that stays at the top of the page for months. I don't think the system is fair, and I'm not convinced it helps consumers either: the people who write reviews are rarely typical customers. Platforms should verify that reviewers have actually visited before allowing them to post. Only then would reviews carry real weight." },
        { label: "C", title: "A marketing academic", body: "Research consistently shows that reviews influence decisions, and that consumers are better informed than they were before. Fake reviews exist, but their effect tends to be overestimated; readers are quite good at spotting them, especially when they look at the overall pattern rather than individual comments. If anything needs regulating, it is the practice of businesses offering discounts in exchange for positive reviews, which is far harder to detect." },
        { label: "D", title: "A hotel manager", body: "I was sceptical at first, but reviews have made us better. They tell us about problems guests would never mention to our face. Of course some are unfair, but readers generally ignore extreme comments. What worries me more is the pressure to respond to every single review within hours, which takes staff away from the guests who are actually in the building. Requiring proof of a stay before posting would remove most fake reviews at a stroke." },
      ],
      items: [
        { q: "Which expert has a different view from the others on whether reviews benefit consumers?", answer: 1, why: "A, C y D creen que ayudan al consumidor. B: «I'm not convinced it helps consumers either»." },
        { q: "Which expert shares B's view on how platforms should deal with reviewers?", answer: 3, why: "B: verificar que el autor ha estado allí. D: «Requiring proof of a stay before posting»." },
        { q: "Which expert has a different opinion from A about how serious the problem of fake reviews is?", answer: 2, why: "A: «more widespread than platforms admit». C: «their effect tends to be overestimated»." },
        { q: "Which expert agrees with A that readers should look at patterns rather than individual reviews?", answer: 2, why: "A: «look instead for patterns across dozens». C: «the overall pattern rather than individual comments»." },
      ],
    },
    {
      part: 7,
      type: "gapped-text",
      title: "Crossing the Atlantic under sail",
      paragraphMode: true,
      text:
        "I had sailed for twenty years before I crossed an ocean, but only ever along coasts, never more than a day from a harbour. The Atlantic was something I talked about the way some people talk about learning the piano: an ambition comfortably postponed.\n\n{{1}}\n\n" +
        "We left the Canary Islands in late November, four of us on a twelve-metre boat, with enough food for five weeks and a list of everything that could go wrong. For the first few days, nobody slept well. Every unfamiliar noise sounded like a disaster.\n\n{{2}}\n\n" +
        "By the second week a rhythm had settled over the boat. We took turns on watch, three hours on and six off, and life shrank to a handful of simple concerns: the wind, the next meal, the condition of the sails. I had expected to be bored. Instead I found that there was always something to do, or something to look at.\n\n{{3}}\n\n" +
        "Not everything went smoothly. Halfway across, the steering failed in the middle of the night. It took us six hours, working by torchlight, to fit the emergency system, and for a while I genuinely wondered whether we would have to call for help.\n\n{{4}}\n\n" +
        "What I had not anticipated was how much the crossing would change our relationships. Four people in a small space for three weeks either become very close or stop speaking altogether. We were fortunate. The disagreements we had were small, and they were settled quickly, perhaps because everyone knew there was nowhere to walk away to.\n\n{{5}}\n\n" +
        "When land finally appeared, a thin grey line on the horizon, my feelings were more mixed than I had expected. There was relief, certainly, and pride. But there was also a sense of loss.\n\n{{6}}\n\n" +
        "I have been asked many times whether I would do it again. The honest answer is yes, though not for the reasons people assume. It was not the adventure that mattered most, but the discovery of how little I actually needed.",
      options: [
        "That changed when a friend announced she had bought a boat and needed crew. She gave me a week to decide; I needed about ten minutes.",
        "The night sky, without any artificial light for a thousand kilometres, was unlike anything I had seen. On calm nights we lay on deck and simply watched it.",
        "Gradually, though, we learnt which sounds mattered and which could be ignored, and exhaustion did the rest.",
        "Afterwards, oddly, the incident gave us more confidence rather than less. We had faced a real problem and solved it ourselves.",
        "For three weeks the world had been reduced to the boat, the sea and the four of us, and part of me did not want it to end.",
        "Looking back, I think the shared routine helped as much as anyone's personality. When everyone has a clear role, there is less to argue about.",
        "We had hoped to reach the Caribbean in two weeks, but the wind was weaker than forecast.",
      ],
      gaps: [
        { answer: 0, why: "«an ambition comfortably postponed» → «That changed when…» y la decisión de embarcarse." },
        { answer: 2, why: "Tras no dormir por los ruidos, «Gradually, though, we learnt which sounds mattered»." },
        { answer: 1, why: "Desarrolla «something to look at»: el cielo nocturno." },
        { answer: 3, why: "«the incident» = el fallo del timón; tras la duda de pedir ayuda, salen reforzados." },
        { answer: 5, why: "Sigue la reflexión sobre las relaciones y los desacuerdos pequeños." },
        { answer: 4, why: "Explica «a sense of loss» al ver tierra." },
      ],
      extraWhy: "La G no encaja: el texto no habla de retrasos y dice que la travesía duró tres semanas.",
    },
    {
      part: 8,
      type: "multiple-matching",
      title: "Four chefs on failure",
      texts: [
        { label: "A", title: "Marco Bellini", body: "My first restaurant closed after eighteen months, and for a long time I blamed everyone except myself — the landlord, the economy, the critics. It took me years to accept that the menu was simply too ambitious for the neighbourhood. Now, before opening anywhere, I spend weeks eating in the local cafés and talking to people. A restaurant has to fit the place it's in, not the chef's ego." },
        { label: "B", title: "Amara Osei", body: "I worked under a chef who shouted at anyone who made a mistake, and I learnt to hide errors rather than fix them. When I opened my own kitchen I promised myself it would be different. Mistakes are discussed openly, without blame, at the end of each service. Some older cooks find this strange at first. But dishes improve faster when people aren't afraid." },
        { label: "C", title: "Lena Hoffmann", body: "The failure that taught me most wasn't a closure but a success. We won a prestigious award, bookings tripled overnight and the kitchen simply couldn't cope. Quality fell, regular customers stopped coming, and within a year we were struggling. I learnt that growth has to be managed as carefully as decline. These days I limit the number of covers, even when demand is high." },
        { label: "D", title: "Diego Ramos", body: "I think people romanticise failure in this industry. Losing a restaurant means staff losing their jobs and suppliers going unpaid; it isn't a character-building adventure. I'm cautious about money now in a way some colleagues find boring. I won't expand until a place has been profitable for three years. Creativity matters, of course, but it's no use if you can't pay the people who make it possible." },
      ],
      items: [
        { q: "took a long time to recognise their own responsibility", answer: 0, why: "Marco: «for a long time I blamed everyone except myself»." },
        { q: "was negatively influenced by a former employer", answer: 1, why: "Amara: con un jefe que gritaba «I learnt to hide errors rather than fix them»." },
        { q: "experienced problems as a result of sudden popularity", answer: 2, why: "Lena: el premio triplicó las reservas «and the kitchen simply couldn't cope»." },
        { q: "objects to the way failure is often presented", answer: 3, why: "Diego: «people romanticise failure in this industry»." },
        { q: "now researches a location carefully before opening", answer: 0, why: "Marco: «I spend weeks eating in the local cafés and talking to people»." },
        { q: "deliberately restricts how many customers they serve", answer: 2, why: "Lena: «I limit the number of covers, even when demand is high»." },
        { q: "has introduced a practice some staff initially find unusual", answer: 1, why: "Amara: «Some older cooks find this strange at first»." },
        { q: "emphasises the consequences of failure for other people", answer: 3, why: "Diego: «staff losing their jobs and suppliers going unpaid»." },
        { q: "follows a strict financial rule before expanding", answer: 3, why: "Diego: «I won't expand until a place has been profitable for three years»." },
        { q: "says their original concept did not suit the area", answer: 0, why: "Marco: «the menu was simply too ambitious for the neighbourhood»." },
      ],
    },
  ],
];
