# Estado

Fecha: 2 de diciembre de 2026. El diseño está en [ART-DIRECTION.md](ART-DIRECTION.md); si algo de aquí choca con ese archivo, gana él.

## En producción

- **Sitio**: visitcivitas.com. Repo `jesusgabri3l/civitas`, Vercel (proyecto `civitas`, cada push a `main` despliega solo). El dominio se compró en Vercel. `www` → apex con 308 en Vercel → Settings → Domains (no hay `vercel.json`). Todo prerenderizado salvo `/api/suggest`.
- **Suggest a monument**: formulario → `/api/suggest` → Turnstile → Google Sheet (cuenta de servicio `civitas-suggest@civitas-513317`). Detalle en [SUGGEST-SETUP.md](SUGGEST-SETUP.md).
- **Analítica**: Umami, solo en producción (`TheLayout.astro`, helper `src/state/track.ts`). Eventos: `city_open`, `chapter_reached`, `explore_view`, `piece_open`, `suggest_sent`, `author_click` {from: index|monument, city} (atributo `data-umami-event`, sin JS) y `web_vital` (RUM; Umami free no tiene API, se revisa a mano). El back/forward se cuenta a mano en `router.ts`.
- **Las 10 ciudades**, en inglés y español, con SEO fase C hecha. Cada una tiene su brief en `docs/briefs/`, con la identidad aprobada y las fuentes de los datos.

| Ciudad | Ruta | Modelo |
|---|---|---|
| Atenas (Partenón) | `/athens` | Código (la referencia de página y modelo) |
| Roma (Coliseo) | `/rome` | Código |
| París (Torre Eiffel) | `/paris` | Código; el centelleo corre a la hora en punto (Europe/Paris) |
| Nueva York (Estatua de la Libertad) | `/new-york` | `public/models/liberty.glb` (gravityjack, CC BY) + código |
| San Francisco (Golden Gate) | `/san-francisco` | Código |
| Guiza (Gran Pirámide) | `/giza` | Código |
| Río de Janeiro (Cristo Redentor) | `/rio-de-janeiro` | `christ.glb` (parlinsitorus, CC BY); el corte de la figura corre en un worker |
| Djenné (Gran Mezquita) | `/djenne` | Código |
| Agra (Taj Mahal) | `/taj-mahal` | `taj.glb` (kaduappa, CC BY); normales en un worker |
| Pekín (Ciudad Prohibida) | `/forbidden-city` | `forbidden.glb` (feelspecial, CC BY); decode en un worker |

Los GLB llevan crédito en Explore. Sus fuentes `.blend` están en `docs/` y no se suben al repo (están en `.gitignore`).

## Arquitectura

Astro 5 + TypeScript, Three, GSAP ScrollTrigger, Sass 7-1, nanostores y una isla Vue para el overlay del hub. El motor 3D es TS imperativo.

- Rutas estáticas `/`, `/<ciudad>` y `/es/...`. Cada página prerenderiza su historia; la navegación interna es SPA (pushState) y trae la historia prerenderizada de la ruta.
- `src/engine/Engine.ts`: renderer, pipeline de look (`render/`), render bajo demanda, tiers de calidad (`quality/`).
- `src/engine/stage/StageManager.ts`: ciclo load → warm → activate → sleep → dispose, con precarga al abrir el tooltip o al detenerse en el índice.
- `src/engine/transition/`: viaje globo ↔ ciudad. `src/engine/stages/globe/`: el globo.
- `src/engine/stages/shared/monument.ts`: el marco común de toda página de monumento (pedestal, foco, polvo, cámara por capítulo, Explore).
- `src/cities/<ciudad>/`: `meta.ts` (datos, SEO y `theme`), `story.ts` y `story.es.ts`, `fonts.ts` (solo servidor) y `stage/`. Registros: `src/cities/index.ts` (cliente) y `src/cities/server.ts` (servidor).
- `src/state/`: `appStore`, `router`, `globeStore`, `storyStore`, `pageMeta`. `src/story/`: scroll, carga del HTML, línea de tiempo y Explore.

## Decisiones vigentes

- **Lanzamiento**: con los 10 monumentos. Ya están todos; falta solo la decisión de lanzar.
- **Títulos**: "<Monument> in 3D — Civitas" / "<Monumento> en 3D — Civitas". Jesús rechazó los títulos y encabezados en forma de pregunta porque rompen la experiencia.
- **Monumentos**: un solo objeto reconocible bajo el foco. Machu Picchu se construyó como maqueta topográfica y se descartó (un paisaje no se lee como pieza de museo); no volver a proponerlo.
- **Español**: inglés en la raíz y español en `/es/...`, con i18n nativo de Astro, sin librería y con slugs en inglés.
  - Textos fijos en `src/i18n/ui.ts`; por ciudad, `meta.es` y `story.es.ts`.
  - `middleware.ts` corre solo en `/`. Con la cookie `lang` obedece la cookie; sin ella, manda a `/es` a los países hispanohablantes (Brasil fuera, sin `Accept-Language`). Siempre 307.
  - Cambiar de idioma recarga la página completa. Los componentes Vue reciben `lang` por prop y provide/inject, nunca leyendo `document` (eso rompe la hidratación).
  - Las imágenes OG se reusan; solo se traduce `ogImageAlt`. El 404 es uno solo, bilingüe.
- **Hotspots del globo**: no se agrupan por ahora. Se descartó con 7 ciudades.

## Motor: lo que conviene saber

- **Calidad**: el gobernador baja de tier tras ~2 s bajo 28 fps y sube tras ~8 s a 55 fps o más, sin pasar del nivel detectado. WebGL por software arranca en `low`. El nivel se ve con `__civitas.info().tier`.
- **Sin WebGL**: la historia se lee como texto sobre `--city-ground` (`startWithoutStage`). Se prueba con Chrome `--disable-3d-apis`.
- **Carga**: el trabajo pesado va por partes con `yieldToMain` o en un worker. La textura de piedra compartida se arma por pedazos (`loadStoneTextures`), y el 3D arranca cuando el navegador queda libre (`TheStage.astro`).
- **Dev**: los imports nuevos de `three/examples` o `gsap` van en `optimizeDeps.include` de `astro.config.mjs` (si no, sale el 504 Outdated Optimize Dep).
- **OG**: `npm run build && npm run og && npm run build`. El momento de cada ciudad está en `MOMENTS` de `scripts/build-og.mjs`. Acepta `OG_ONLY`, `OG_MOMENT` y `OG_OUT` para comparar candidatas.
- **Transición**: se afina a ojo con `?scrub` (constantes en `timeline.ts`, `ENTRY` en `monument.ts`, `FrameSnapshots.ts`, `HotspotMarkers.ts` e `INTRO_*` en `globeStage.ts`).

## Rendimiento

Prueba en producción del 2026-12-02 con PageSpeed:
- Móvil: home 76, monumentos 68-69. Escritorio: 67-73. LCP 0,9 s, CLS 0. Accesibilidad, SEO y buenas prácticas en 100.
- El TBT de laboratorio sale alto porque PageSpeed dibuja el 3D sin tarjeta gráfica y el balanceo del hero no deja de pintar. Jesús decidió dejarlo así: solo se revisa si los datos de campo (CrUX o Umami) muestran un problema.
- El "Vercel Security Checkpoint" (403) bloquea Lighthouse y curl locales contra producción. Para medir prod, usar PageSpeed.

## Pendiente

- Decidir el lanzamiento.
- Revisar si hay que agrupar hotspots ahora que están las 10 ciudades.
- Rich Results Test y LinkedIn Post Inspector de Djenné, Taj Mahal y Ciudad Prohibida.
- Opcionales:
  - Tests de `/es` en el router y el buscador.
  - Traducir las etiquetas de los océanos del globo.
  - El centelleo de París no revisa si es de noche (TODO en `EiffelTower.ts`).
  - Apagar el `setInterval` de ScrollTrigger al volver al globo.
  - El heap sube ~0,5 MB por viaje globo ↔ ciudad; viene de antes.
