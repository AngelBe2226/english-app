# Calidad: cómo se mantiene

Esta guía resume el diagnóstico de diciembre de 2026, qué se corrigió y, sobre todo, **cómo seguir así** al añadir contenido, pantallas o estilos.

## Antes de publicar

```bash
cd frontend
npm run build      # genera el contenido (prebuild) y la build
npm run check      # contraste, CSS, contenido, peso y tests
```

El CI (`.github/workflows/deploy-pages.yml`) ejecuta `npm run check` después del build. **Si falla, GitHub Pages no se actualiza.**

| Comprobación | Qué vigila | Dónde |
|---|---|---|
| Contraste | Pares de tokens de texto/fondo ≥ 4,5:1 (AA), en claro y oscuro | `scripts/check/contrast.mjs` |
| CSS (trinquete) | `!important`, hex fuera de `tokens.css`, tamaños y duraciones sin token, selectores redefinidos: **no pueden subir**. Texto < 12 px: error | `scripts/check/css.mjs` + `baseline.json` |
| Contenido | Ids únicos (un id repetido pisa el progreso), `correctIndex` en rango, huecos `{{n}}` = gaps, `_index.json` al día, idioms con ejemplo válido, objetivo de 6 piezas por nivel | `scripts/check/content.mjs` |
| Peso | JS inicial ≤ 120 KB gzip, CSS ≤ 40 KB, fragmentos diferidos ≤ 60 KB (aviso) | `scripts/check/budget.mjs` |
| Tests | SRS, cola de sincronización, rutas, orden de opciones, formato, idioms | `tests/*.test.mjs` (`npm test`) |

Si un contador de CSS **baja**, fija el nuevo tope con `npm run check -- --update-baseline` y haz commit de `baseline.json`.

## Añadir contenido

- **Temario** (`backend/app/content/block_XX.json`): los ids de pregunta siguen `bNN-sNqN` y nunca se reutilizan, porque el progreso guardado va por id. `_index.json` solo fija el **orden**: el título y el número de epígrafes se derivan solos (lo hacen tanto `bundle-content.mjs` como `content.py`).
- **Paneles** (`src/data/*.js`): cada pieza lleva un `id` único y estable, y su nivel en A1–C2. Las preguntas usan `{ options, correctIndex, explain? }`, con tantas explicaciones como opciones. En Trivia la correcta es la opción 0 (se baraja al mostrar).
- **Objetivo editorial:** 6 piezas por nivel (A1–C1) en comprensión oral, lectura y shadowing. Está cumplido (30 de cada); `npm run check` avisa si alguna baja. En lectura, cada término del glosario tiene que aparecer en su texto (se admite otra forma: «to soar» encaja con «soared»).
- **Simulacro Cambridge:** Reading y Use of English en `cambridge*.js`; Listening, Writing y Speaking en `cambridgeSkills.js` (ids con prefijo `L-`, `W-`, `S-`). En Listening la correcta es la opción 0. Claves de progreso: `cam:L-<nivel>-<parte>` (mejor %, cuenta para los logros), `camw:<id>` (borrador) y `cams:<id>` (practicada).
- **Voz real:** todo lo que se escucha debe estar en `scripts/audio/collect.mjs` (listening, lectura, shadowing, trivia, Cambridge…). Tras añadir contenido, `node scripts/audio/generate.mjs --dry-run` tiene que listar lo pendiente sin error; el agente de audio lo genera solo.
- **Textos de la interfaz:** en español. Para los números usa `fmtNum()` de `src/format.js`, que da «1.000» y no «1000».

## Añadir una pantalla

1. Crea el panel en `src/panels/` con `export default`.
2. Regístralo en `src/views.jsx` con `id → { title, load, render }`. Se descarga solo al abrirlo, y su título va a la pestaña, al `<h1>` oculto y a la barra móvil.
3. Si va en el menú, añade su pin en `components/Sidebar.jsx`.
4. La URL queda `#/<id>`, así que el botón atrás y los enlaces directos funcionan sin hacer nada más.

No importes datos pesados desde componentes que se cargan siempre (`App`, `Sidebar`, `BlockPage`, `MiniPlayer`). Si los necesitas, usa `import()` o una vista diferida. El presupuesto de peso lo detecta.

## Estilos: el sistema

Los tokens viven en `src/styles/tokens.css`. Usa siempre estos; no escribas valores sueltos:

- **Color:** `--ink`, `--ink-soft`, `--ink-faint`, `--surface*`, `--bg`, `--iris`, `--tone-*`, `--a1…--c2`, `--ok` y `--no` (los únicos verde y rojo de estado). Para texto sobre un relleno de acento o nivel, `--on-accent`: blanco en claro y azul noche en oscuro.
- **Tipografía:** `--fs-2xs` (12 px, el mínimo) · `--fs-xs` 13 · `--fs-sm` 14 · `--fs-md` 15 · `--fs-base` 16 · `--fs-lg` 18 · `--fs-xl` 20 · `--fs-2xl` 24 · `--fs-3xl` 32.
- **Espaciado:** `--sp-1` (4 px) … `--sp-12` (48 px).
- **Radios:** `--r-2xs` … `--r-2xl` y `--r-full`.
- **Movimiento:** `--dur-1` (micro) · `--dur-2` (controles) · `--dur-3` (fichas) · `--dur-4` (vistas), con `--ease*`. `prefers-reduced-motion` ya los anula de forma global.
- **Tema oscuro:** un solo bloque, `:root[data-theme="dark"]`. `index.html` fija `data-theme` antes de pintar, ya sea el tema guardado o el del sistema. Un token nuevo de color se declara en `:root` y en ese bloque.

Reglas:

- **Seleccionado:** un único estilo (relleno `--grad-iris` y texto blanco) en `identity.css`. Si creas un chip o segmento nuevo, añade su clase a esa regla; no inventes otro.
- **Zona táctil:** 44 px como mínimo. Para un control pequeño, añade su clase a la lista de «ACCESIBILIDAD» en `polish.css`, o usa la clase `tap-44`.
- **Foco:** `:focus-visible` usa `outline`. No lo quites ni lo tapes con `box-shadow`.
- **Iconos:** usa `components/Icon.jsx` (SVG). Nada de emojis en botones ni contadores. Los sellos de logros sí son emoji por diseño.
- **Ampliar antes que repetir:** antes de escribir `.clase {…}`, busca si ya existe y amplía esa regla. El trinquete de duplicados lo vigila.
- **Orden de los CSS** (`main.jsx`): tokens, app, identity, learn, cards, route, mobile, flight, trivia y polish.

## Accesibilidad: patrones

- **Correcciones y guardados:** llama a `announce("Correcto.")` (de `src/a11y.js`). Es una única región `aria-live` que existe desde el arranque.
- **Escape por capas:** la capa de arriba (menú, definición, búsqueda) hace `e.preventDefault()`. Las capas de fondo, como el mini reproductor, comprueban `escHandledByOtherLayer(e)`.
- **Campos:** todo `input`, `select` o `textarea` necesita una etiqueta visible o un `aria-label`.

## Fiabilidad

- **Barrera de errores:** si una pantalla falla al pintar o no se puede descargar, se muestra una tarjeta con «Recargar / Ir al inicio» (`ViewBoundary`). Las piezas accesorias van dentro de `QuietBoundary`.
- **Copias de `progress.db`:** se hacen al arrancar el servidor y cada 12 h en `backend/data/backups/`, y se conservan las 14 últimas (configurable con `BACKUP_KEEP` y `BACKUP_EVERY_H`). Para restaurar, para el servicio y copia una sobre `backend/data/progress.db`.
- **Sincronización (Supabase):** la librería se carga solo al usarla. Si el proyecto no existe o está pausado, la app lo dice claramente y el progreso sigue en el dispositivo. La URL y la clave se configuran con las variables del repositorio `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`, o con `.env.local` (que nunca va a git).

## Diagnóstico de diciembre de 2026: estado

| Hallazgo | Antes | Ahora |
|---|---|---|
| JS inicial (gzip) | 287 KB, un único archivo | ~80 KB; vistas y datos se cargan al abrirlos |
| Supabase | En el arranque; host inexistente sin aviso | Bajo demanda; mensaje claro si el servidor no existe |
| `/api/*` 404 en la PWA | 3 en el arranque y 1–2 por bloque | 0 (modo estático detectado por la base) |
| Rutas | Sin URL: no había atrás ni enlaces | `#/vista` y `#/bloque/epígrafe` |
| `h1` y título | Ninguno | `h1` y pestaña por pantalla |
| Errores | Pantalla en blanco | Barrera con recuperación |
| `--ink-faint` | 3,2–3,6:1 | 5,3–6,3:1 (claro) y 5,2–6,7:1 (oscuro) |
| Sello A1 y tonos | 2,0:1 | ≥ 4,5:1 (comprobado en el CI) |
| Texto < 12 px | 39 casos | 0 (error en el CI) |
| Zonas táctiles < 44 px | 30 tipos | Área ampliada en táctil |
| `aria-live` y etiquetas | 0 y 9 campos sin etiqueta | Anunciador global y etiquetas |
| Foco invisible | `nav-pin.current` | `outline` global |
| CLS en escritorio | 0,098 | Índice incluido en el bundle; el menú no salta |
| `!important` | 13 | 5 (solo movimiento reducido y `select` de iOS) |
| Selectores redefinidos | 188 | 128, con tope en el CI |
| Tema oscuro | Dos bloques duplicados | Uno |
| Vulnerabilidades npm | 12 | 4 moderadas, solo de herramientas de build |
| Copias de seguridad | Ninguna | Al arrancar y cada 12 h |
| `_index.json` | Desfasado (bloque 14: 8 frente a 13) | Derivado de los bloques |

Pendiente editorial: llegar a 6 piezas por nivel en comprensión oral, lectura y shadowing (ahora hay 2 por nivel).
