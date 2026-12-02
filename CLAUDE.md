# Civitas

Atlas interactivo de monumentos en 3D: un globo que lleva a cada monumento, donde la historia se cuenta armando y desarmando su
maqueta con el scroll.

## Antes de diseñar o construir algo

- **Lee `docs/ART-DIRECTION.md` primero.** Es la fuente de verdad del diseño: capas compartidas y por ciudad, tokens, plantilla de página, dirección de arte de los modelos 3D y el checklist para añadir un monumento.
- Si te piden "implementa <monumento>", sigue el checklist de la sección 7 de ese archivo. **Nunca elijas la identidad (fuente, colores, motivo, momento) ni la historia por tu cuenta**: propón 2 o 3 opciones en un brief (`docs/briefs/_PLANTILLA.md`) y espera la aprobación de Jesús antes de escribir código. Hay tres aprobaciones: identidad, brief completo y página construida.
- **Lee `docs/STATUS.md` antes de proponer trabajo**: ahí está lo hecho (deploy, dominio, Suggest, analítica) y lo pendiente. No pidas ni rehagas lo que figura como hecho. Ahí también están la arquitectura y las decisiones vigentes (español, títulos, lanzamiento). Si chocan con `ART-DIRECTION.md`, gana `ART-DIRECTION.md`.

## Stack y comandos

Astro 5 (estático + adaptador Vercel para `/api/suggest`) · TypeScript · Three · GSAP · Sass (7-1) · nanostores · isla Vue para el overlay del hub.

- `npm run dev`, `npm run check`, `npm test`, `npm run build` (`npm run preview` no sirve con el adaptador de Vercel).
- Imágenes OG: `npm run build && npm run og && npm run build` (el momento de cada ciudad está en `MOMENTS` de `scripts/build-og.mjs`).

## Convenciones

- Contenido del sitio en inglés y español (textos, metas, aria-labels): inglés en la raíz y español en `/es/...` (slugs en inglés, `/es/rome`). Textos fijos en `src/i18n/ui.ts`; por ciudad, `meta.es` y `story.es.ts`. Español neutro con tú. Decisiones: `docs/STATUS.md`. Documentación y comentarios de diseño en español.
- En el contenido de la página nunca se habla de la técnica (ni "3D", "built in code", "real-time", "WebGL", "low-poly"…): solo del monumento y lo que el visitante hace con él. En el SEO (title, meta description, OG) se permite solo "3D" / "interactive 3D" como palabra de búsqueda; el resto sigue prohibido (ART-DIRECTION §5, "Voz del contenido").
- Datos históricos verificados con fuente antes de publicar.
- **Regla: toda página de monumento nueva queda indexada en el buscador del índice.** El índice sale solo del registro (`src/cities/index.ts` → `src/data/monumentIndex.ts`); al crear la ciudad: quitar su fila de `soon` en `monumentIndex.ts` y añadir `keywords` (nombre local, alias) en su `meta.ts`. `tests/monumentIndex.test.ts` falla si la ciudad no aparece, está duplicada o no se encuentra por monumento y ciudad.
- **Regla: toda ciudad nueva sale en inglés y español.** Además de `meta.ts` y `story.ts`, lleva `meta.es` (mismos campos de texto) y `story.es.ts` (misma forma), y su fila de `soon` en `monumentIndex.ts` ya tiene `es`. Una ciudad sin la versión en español no está terminada; el SEO de la fase C se hace en los dos idiomas (title, description y `ogImageAlt`).
- **SEO obligatorio en cada monumento nuevo, como fase aparte**: se hace solo después de que Jesús apruebe la página construida (fase C del checklist, ART-DIRECTION §7): title, description, OG en JPG y presencia en sitemap y JSON-LD. Una ciudad sin eso no está terminada.
- Colores y fuentes solo desde tokens: `src/styles/abstracts/_variables.scss` (CSS) y `src/engine/stages/globe/palette.ts` (globo). Los colores y fuentes de cada ciudad viven solo en `theme` de `src/cities/<ciudad>/meta.ts`: de ahí salen el CSS (`--city-*`, emitido por `TheLayout`) y el 3D (`stage/<ciudad>Config.ts`).
- Modelos 3D 100 % en código, con instancing y presupuesto de draw calls (sección 6 de `ART-DIRECTION.md`).
- Nada se queda pegado entre viajes globo ↔ ciudad: las clases de entrada se quitan al asentar el estado, todo lo que se prende se apaga en `deactivate`/`onBeforeUnmount` y las cargas async llevan token de generación (ART-DIRECTION §6, "Estado y limpieza").
- La referencia de página y modelo es Atenas (`src/cities/athens/`); el marco común está en `src/engine/stages/shared/monument.ts`. Ver la tabla de la sección 6 de `ART-DIRECTION.md`.
- "Suggest a monument": formulario + `/api/suggest` (única ruta no prerenderizada). Ya en producción; credenciales y variables en `docs/SUGGEST-SETUP.md`.
