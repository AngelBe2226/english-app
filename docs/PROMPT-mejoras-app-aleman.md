# Prompt: plan de mejora de la app de alemán (equivalente a la app de inglés)

> Pega este texto en una sesión de Claude Code abierta en la carpeta de la app de alemán (`~/Projects/german-index`).
> Está escrito a partir de las mejoras que ya se hicieron en la app de inglés (`~/Projects/english-app`), que puedes usar como referencia de código.

---

Quiero llevar la app de alemán al mismo nivel que la app de inglés (`~/Projects/english-app`). Trabaja **por fases**, en este orden. Al terminar cada fase: compila, compruébalo en la vista previa local (claro, oscuro y móvil de 375 px), haz commit y push, y verifica el despliegue. Antes de cada fase, mira cómo se resolvió en la app de inglés (rutas indicadas) y adáptalo a la estructura de esta app; no copies a ciegas.

## Reglas generales

- **No cambies la identidad visual actual** de la app de alemán; integra las piezas nuevas con sus tokens y su estilo. Usa contornos y sombra dura en las tarjetas solo si encajan con su identidad.
- **No gamificar.** Nada de puntos, vidas ni rachas nuevas.
- **Offline-first**: todo el contenido va en archivos de datos del repo. Nada de llamadas a una IA en tiempo de ejecución.
- **No copiar contenido protegido.** Por ejemplo, de deutsch.lingolia.com, Duden, Goethe-Institut o editoriales. Se pueden usar como referencia de **estructura** (qué apartados tiene una lección, qué temas cubren), pero todos los textos, explicaciones y ejercicios deben ser **originales**. Literatura: solo obras de **dominio público**.
- Responde en español. En los ejemplos, el alemán va en estándar (Hochdeutsch) y la traducción al español al lado.
- Cada frase en alemán nueva debe poder **escucharse**: añádela al recolector de audio de esta app, para que se genere con la voz que ya usa.
- Nunca pidas ni escribas claves o tokens. Las claves van en `.env.local`, que nunca se sube a git.

## Fase 1 · Ejercicios y navegación

1. **Ejercicio respondido**: al contestar, la respuesta correcta se escribe **dentro del hueco** (resaltada) y aparece un botón 🔊 para escuchar la frase completa. Quita el número del ejercicio y las pistas entre paréntesis del texto que se lee. En los recuadros de explicación **no repitas** la palabra de la opción: deja solo ✓/✗, «tu respuesta» y el porqué.
   Referencia: `frontend/src/quizText.js` y `frontend/src/components/Quiz.jsx`.
2. **Epígrafes paginados**: dentro de cada capítulo, muestra **un epígrafe cada vez**:
   - arriba, una tira de chips con todos los epígrafes, que marca con ✓ los terminados;
   - abajo, los botones «← Anterior / Siguiente →»;
   - recuerda el último epígrafe abierto en cada capítulo;
   - el menú y el buscador deben abrir el epígrafe exacto.
   Referencia: `SectionPager` en `frontend/src/components/BlockPage.jsx`.
3. **Menú por apartados**: separa el temario de gramática de lo demás.
   - **Práctica**
   - **Temario** (solo gramática), con un acceso a «Tiempos verbales: mapa y comparaciones»
   - **Vocabulario**
   - **Comunicación y profesión** (alemán profesional por oficio y Pragmática)
   - **Pronunciación y escucha** (pronunciación, Shadowing, Comprensión oral)
   - **Lectura y escritura** (Lectura graduada, Taller de escritura, Literatura)
   - **Anexo** (conjugación y glosario)
   Referencia: `frontend/src/components/Sidebar.jsx` y `frontend/src/data/route.js`.

## Fase 2 · Apuntes con estructura de lección (explicaciones a fondo)

Crea un componente de **apuntes** por epígrafe (un campo `lesson` en el contenido) que admita estas piezas:
- `def` (definición destacada);
- `scene` (mini-escena en contexto con audio);
- `uses` (usos numerados, cada uno con ejemplo y glosa);
- `formula` (fórmula en bloques de color);
- `table` (con cabeceras de fila);
- `signals` (palabras señal en chips);
- `tip` (recuadro ¡ojo! / truco / info);
- `timeline` (línea del tiempo en SVG);
- `bars` (gráfico de barras);
- `compare` (enlaces «Compara con…» a otros epígrafes, también de otros capítulos);
- `model` (texto modelo anotado por partes);
- `cards` (rejilla de fichas, con mini línea del tiempo opcional);
- `phrases` (frases útiles con audio).

Referencia: `frontend/src/components/Lesson.jsx`; estilos en `frontend/src/styles/cards.css`, sección «Apuntes».

**Orden de una lección:**
1. Qué es.
2. Escena.
3. Usos.
4. Forma: tabla de conjugación o declinación.
5. Palabras señal.
6. ¡Ojo! (excepciones y errores típicos del hispanohablante).
7. Compara con…

Específico del alemán: **tablas de declinación** (artículo + adjetivo por caso y género), **posición del verbo** (V2, verbo al final en subordinadas) en forma de fórmula, y **preposiciones por caso** en tabla.

Hazlo primero en **un capítulo piloto**, enséñamelo y, si lo apruebo, sigue capítulo a capítulo con todo el temario.

## Fase 3 · Secciones nuevas

1. **Tiempos verbales: mapa y comparaciones** (GuidePanel)
   - Mapa de los 6 tiempos (Präsens, Präteritum, Perfekt, Plusquamperfekt, Futur I, Futur II): fichas con mini línea del tiempo y ejemplo.
   - Comparaciones con ejercicios: Perfekt vs Präteritum (oral/escrito), Präsens con valor de futuro vs Futur I, *haben* vs *sein* en el Perfekt, Konjunktiv II (*würde* vs formas propias), voz pasiva (Vorgangs- vs Zustandspassiv).
2. **Vocabulario por nivel** (A1 a C1)
   - **Temas**: lista propia, con nivel, filtro CEFR, modo «tapar el español», «la sé» y ejemplo con audio. Cada sustantivo con **artículo y plural** (*der Tisch, -e*).
   - **Colocaciones** (Funktionsverbgefüge: *eine Entscheidung treffen, in Frage kommen…*).
   - **Verbos separables e inseparables** por prefijo (equivalente a los phrasal verbs).
   - **Formación de palabras**: prefijos, sufijos (-ung, -heit, -keit, -schaft, -lich, -bar…) y compuestos, con reglas del género.
3. **Comprensión oral**: diálogos y anuncios de A1 a C1 en alemán estándar.
   - Escuchar sin leer (botón grande, velocidad lento/natural).
   - Preguntas de opción múltiple.
   - Transcripción oculta hasta que se pida.
4. **Lectura graduada**: textos de A1 a C1 (avisos, emails, reseñas, artículos, opinión), con palabras tocables, glosario en tabla y preguntas.
   Referencia para 3 y 4: `frontend/src/panels/ComprehensionPanel.jsx`.
5. **Taller de escritura**:
   - registro (*du/Sie*, fórmulas formales/informales);
   - email formal (*Sehr geehrte Frau…, Mit freundlichen Grüßen*);
   - respuesta a una queja, email informal, informe, reseña y ensayo de opinión (formato Goethe/telc B2–C1);
   - puntuación: la coma obligatoria antes de *dass/weil/obwohl*, mayúsculas de los sustantivos, comillas „…“.
   Cada tema con modelo anotado por partes, frases útiles con audio y ejercicios.
6. **Pragmática y cultura**:
   - *du* vs *Sie* (cuándo pasar al *du*);
   - cortesía y suavizadores (*könnten Sie, eigentlich, mal, bitte*);
   - el small talk alemán (menos que en EE. UU.);
   - diferencias **Alemania / Austria / Suiza** (vocabulario: *Brötchen/Semmel/Weggli*, *Januar/Jänner*; ß en Suiza; saludos);
   - costumbres: puntualidad, *Ruhezeiten*, reciclaje (*Pfand*), propinas (redondear).
7. **Shadowing**: pasajes graduados de A1 a C1, divididos en frases.
   - Escuchar → pausa del mismo largo → «¡repite!».
   - Velocidad lenta, media o natural; modo guiado.
   - Grabarse con MediaRecorder, en local.
   - Una nota de en qué fijarse: ü/ö, ch, r, acento de palabra, Auslautverhärtung.
   Referencia: `frontend/src/panels/ShadowingPanel.jsx`.
8. **«Dilo tú»: evaluar la pronunciación** con la Web Speech API (`SpeechRecognition`, `lang="de-DE"`).
   - Compara palabra a palabra (alineación LCS) y da una nota en %.
   - Marca en verde y rojo las palabras dichas y las que faltan.
   - Ponlo en Shadowing y en los ejemplos de pronunciación.
   - Necesita conexión: sin soporte, no se muestra.
   Referencia: `frontend/src/components/SpeechCheck.jsx`.
9. **Literatura en alemán**: línea del tiempo y fichas de obras de **dominio público**: Goethe (*Faust*, *Erlkönig*), Schiller (*An die Freude*), los Grimm (un cuento), Heine (*Die Loreley*), Eichendorff, Kafka (*Die Verwandlung*, comienzo), Rilke (*Der Panther*) y Thomas Mann (*Buddenbrooks*, comienzo).
   Cada ficha con contexto, fragmento breve con audio, glosario en tabla, análisis (recursos, estilo y qué gramática aprovechar) y preguntas con respuesta.
   Referencia: `frontend/src/panels/LiteraturePanel.jsx` y `frontend/src/data/literature.js`.
10. **Pronunciación a fondo** (apartado propio):
    - alfabeto fonético;
    - vocales largas y cortas, Umlaute;
    - ich-Laut / ach-Laut;
    - r vocalizada;
    - endurecimiento final;
    - acento de palabra y de frase;
    - entonación.
    Con pares mínimos y «Dilo tú».

## Fase 4 · Audio, despliegue y memoria

- Añade al recolector de audio todo el texto nuevo:
  - frases completadas de los ejercicios;
  - escenas, usos, modelos y frases de los apuntes;
  - comprensión, lectura, vocabulario, shadowing y literatura.
  Después lanza la generación.
- Despliega tras cada fase y comprueba que la PWA sirve la versión nueva (desregistra el service worker en la vista previa).
- Guarda en la memoria del proyecto el formato de `lesson` y el orden del menú, para mantener la coherencia en sesiones futuras.

## Al final

Hazme un resumen con lo que hay en cada apartado (número de temas, ejercicios y audios) y qué falta para estar al nivel de Goethe-Institut, Duolingo y Babbel en alemán.
