# Brief: Gran Mezquita de Djenné (Djenné)

Copiar este archivo como `docs/briefs/<ciudad>.md` y llenarlo **antes de escribir código** (ART-DIRECTION §7).

Estado: `publicado` (aprobación 3 el 2026-11-30, SEO fase C y publicada el 2026-12-01)
Aprobado por: Jesús (identidad A · La piel nueva; maqueta en barro; título en latín `Djenné` con Alkalami, el árabe pasa a la ficha) · Fecha: 2026-11-29

## 1. Identidad (ART-DIRECTION §4)

Primer monumento de barro de Civitas y el único que **se rehace cada año**. Su identidad está en tres cosas: la piel de barro
(lisa recién puesta, agrietada y con surcos de lluvia al final del año), los *toron* (haces de palma que salen unos 60 cm del muro
y sirven de andamio) y la cresta de pilastras con remates cónicos, con tres torres en el muro de la qibla (mira al este, sobre el
mercado) y huevos de avestruz en las puntas. La historia la cuenta la superficie, como en Guiza, pero al revés: allá la piel se
perdió para siempre; aquí se pierde y la comunidad la devuelve cada año.

### Decisión común a las dos opciones: la maqueta va en barro, no en yeso

Por la regla de Jesús (2026-11-21: el hero y Explore muestran el monumento en sus colores reales reconocibles), una mezquita de
yeso blanco no se lee como Djenné. Propuesta: **maqueta pintada en tres tonos de barro**, como la excepción de color de San
Francisco, con la misma tinta y el mismo toon. Medido sobre fotos (Wikimedia, ver Referencias), ajustado a 3 bandas:

| Tono | Hex | Luminancia |
|---|---|---|
| Barro luz | `#C8A57E` | 40,7 % |
| Barro medio | `#9C7A58` | 21,7 % |
| Barro sombra | `#3B2C20` | 2,8 % |
| *Toron* (palma gris) | `#5E5246` | — |
| Huevos de avestruz (puntos, sin brillo) | `#EDE6D6` | — |

El pedestal sigue en piedra gris cálida. Esto define los fondos y los acentos de abajo: el fondo tiene que separar el barro (no
puede ser ocre como Guiza) y el acento tiene que ser frío (todos los cálidos ya están tomados y se perderían contra el barro).

**Elegida: A** (2026-11-29), con el título en latín (`Djenné`, latinas de Alkalami) en vez de `الجامع الكبير`; el árabe va en la ficha. B queda solo como registro.

| | A · La piel nueva (*Crépissage*) | B · La ciudad isla (lluvia y crecida) |
|---|---|---|
| Fuente de títulos (`@fontsource`, OFL, glifos necesarios) | **Alkalami** 400 (`@fontsource/alkalami`, OFL 1.1, subsets arabic + latin + latin-ext; un solo peso) | **Harmattan** 700 (`@fontsource/harmattan`, OFL 1.1, arabic + latin + latin-ext; pesos 400-700) |
| Título de la página (en su idioma o escritura) | `الجامع الكبير` (*al-Jāmiʿ al-Kabīr*, "la Gran Mezquita"); subtítulo *The Great Mosque of Djenné*. Nombre completo `الجامع الكبير في جينيه` en la ficha | El mismo título y subtítulo |
| Fondo (`ground`) y suelo | Noche del delta, oliva `#1B200C` (L 1,3 %) · suelo `#151A08` (L 0,9 %). **Cambiado el 2026-12-02 a ciruela de bruma `#381A2E` · suelo `#2C1424` (alba del Crépissage, D-A; el oliva quedaba a ΔE 7 del Taj)** | Noche de tormenta, índigo `#17183A` (L 1,1 %) · suelo `#121530` (L 0,9 %) |
| Acento y acento para texto pequeño (contraste ≥ 4.5:1) | Agua `#8EC3F0`: **8,9:1** sobre el fondo; un solo valor, sin `accentStrong`. **Cambiado el 2026-12-02 a verde arroz `#B4D65E` (9,4:1; el celeste repetía el azul de Guiza)** | Verde de crecida (*bourgou*) `#B6D45E`: **10,2:1** sobre el fondo; un solo valor |
| Motivo (`greek-key`, `double-rule`, `truss` o uno nuevo) | Nuevo: **toron**, una línea fina (el muro) cruzada por palitos cortos en pares, a ritmo regular | Nuevo: **cresta de la qibla**, una sola línea que dibuja las pilastras con remate redondo y las tres torres más altas |
| Luz y ambiente | **Desde 2026-12-02: sol bajo rosado `#FFC9A0` (~22°) desde el este, bruma rosada a ras del suelo (tipografias-y-china-v2.md §7.2).** Antes: media mañana seca: foco cálido y **alto** desde el este (la cara de la qibla), sombras cortas; cada *toron* proyecta su punto de sombra en el muro. Polvo seco de fin de estación solo en el haz | Noche de julio: foco **frío y blanco**, lluvia fina visible solo dentro del haz (como el polvo); una lámina de agua quieta a ras del pedestal (shader, como la neblina de Roma) sugiere la crecida |
| Momento compartible | **El *Crépissage***: la mezquita gastada (aristas blandas, surcos de lluvia, remates romos) recibe la capa nueva de abajo arriba, trepando por los *toron*; el frente húmedo va en acento; detrás queda el muro liso y los remates vuelven a ser puntas | **La torre que se cae y vuelve**: la lluvia ablanda las aristas, el agua sube y deja la plataforma como isla, y la parte alta de la torre sur se desploma (2009, tras 75 mm de lluvia en 24 h); en la estación seca se rehace |
| Razón | El *Crépissage* es el hecho más propio de Djenné: cada año, al final de la estación seca, toda la ciudad recubre la mezquita con barro nuevo; los hombres suben por los *toron*, las mujeres y niñas llevan el agua a los pozos de mezcla. El agua es lo que convierte la tierra en revoque: por eso el acento es agua. Alkalami es la letra **sudani**, la escritura árabe de África occidental; los manuscritos de Djenné están copiados casi todos "en estilo sudani" (British Library, EAP488). Su línea base gruesa y sus verticales finas recuerdan el muro macizo con los remates. La luz alta es la del Sahel y deja dibujar la trama de *toron*, que es la imagen de la mezquita | Cuenta la otra mitad del ciclo: lo que la lluvia le quita cada año. Durante la crecida (julio a octubre) Djenné queda como una isla unida por terraplenes, rodeada de arrozales y *bourgou* (pasto flotante): ese verde es el acento. Harmattan está hecha por SIL para las lenguas de África occidental que se escriben en árabe (ajami, estilo Warsh): más legible y sobria que Alkalami, con cuatro pesos. El índigo es el complemento del barro: la maqueta salta más que en ninguna otra ciudad |

Comprobar para cada opción los criterios de la sección "Criterios de identidad" de ART-DIRECTION §7.

### Contra los criterios de §7 (medido)

- **Fuentes**: las dos en `@fontsource`, OFL 1.1, con árabe y latin-ext (la é de "Djenné" en la ficha y el kicker). Son las
  primeras de escritura árabe de Civitas: no se parecen a ninguna serif o sans de las otras ciudades ni a Fraunces. No son
  "disfraz": son tipos hechos para escribir de verdad las lenguas de la región, no imitaciones.
  - Alkalami tiene un solo peso (400, ya muy negro) y su tradición directa es la de Kano (Nigeria y Níger), la misma familia
    sudani pero no la mano exacta de Djenné. Se dice así en el texto si se elige.
  - Plan B si Jesús no quiere título en árabe: Alkalami trae latinas (una serif robusta); el título puede ser `Djenné` con la
    misma fuente y el árabe pasa a la ficha.
- **Fondos** (ΔE76 contra los demás):
  - A `#1B200C`: Atenas 25,2 · Roma 19,2 · París 27,0 · Nueva York 13,4 · SF 12,2 · Guiza 9,4 · Río 21,3 · globo 16,8. El más cercano
    es Guiza; lo separa el tinte (verde oliva contra ocre), la misma distancia que Guiza-SF (9,6).
  - B `#17183A`: Atenas 14,3 · Roma 19,6 · París 12,7 · Nueva York 26,9 · SF 26,5 · Guiza 33,6 · Río 20,0 · globo 24,6. El más
    cercano es París (violeta); el índigo es más azul y más saturado.
- **Texto `#EDE7DA`**: 13,5:1 sobre A y 13,9:1 sobre B. **Barro luz sobre el fondo**: 7,3:1 (A) y 7,4:1 (B); barro medio 4,2:1 y
  4,3:1: la maqueta se separa bien del fondo en las dos.
- **Acentos**:
  - A `#8EC3F0`: 8,9:1 sobre su fondo. ΔE con los acentos existentes: Guiza 26 (el más cercano; es más claro y menos saturado que
    el azul egipcio), Nueva York 47, Río 49, ámbar 91.
  - B `#B6D45E`: 10,2:1 sobre su fondo. ΔE: París 30 (el más cercano: champaña es dorado, este es verde), ámbar 45, Nueva York 48.
  - Contra el barro: los dos son más claros que el barro medio (2,1:1 y 2,4:1) y que la sombra (más de 8:1), pero casi igual de
    claros que el barro luz (1,2:1 y 1,4:1). En las caras con luz se leen por temperatura (lo único frío en una maqueta cálida),
    igual que el azul de Guiza sobre el yeso. Si en la prueba no basta, aclarar el acento (`#A6D0F4`, 10,3:1) a costa de acercarlo
    al color del texto.
- **Motivos**: los dos se dibujan con una sola línea de 1 px en SVG (probados en maqueta rápida).
- **Momentos**: los dos se basan en hechos con fuente (Wikipedia con sus citas, §7) y caben en 6 a 10 s.
- **Sin cursiva.**

### Referencias usadas

- Foto de la fachada de la qibla a pleno sol (Wikimedia Commons, *Great Mosque of Djenné 1.jpg*): lo reconocible es el ritmo de
  pilastras con remate redondo y la trama de puntos oscuros de los *toron*; el cielo azul pálido es su complemento natural. →
  Principio: la identidad es un ritmo de verticales y puntos; el acento frío hace saltar el barro (de ahí los dos acentos fríos).
- Postal de 1904 con las ruinas de la mezquita anterior (Wikimedia Commons, *Djenne ruins ancient mosque - H. Danel.jpg*): el
  barro sin mantenimiento no se rompe en bloques, se derrite en masas blandas. → Principio: la erosión se modela como aristas que se
  ablandan y remates que se redondean, nunca como piezas que caen enteras.
- Detalle de torre y muro bajo (Wikimedia Commons, *Detail of Grand Mosque, Djenne (6863672).jpg*): revoque nuevo liso arriba,
  barro agrietado abajo. → Principio: el cambio del *Crépissage* es de superficie (agrietado a liso), como el revestimiento de Guiza.

**Elegida:** A (ver arriba).

## 2. Historia: 7 capítulos

| # | id | Línea de tiempo (año · nombre) | Título | Qué pasa en la maqueta | Cámara |
|---|---|---|---|---|---|
| 0 | prologue | Prólogo · La maqueta | Djenné | Reposo: la mezquita con su capa lisa | Hero 3/4 desde el este (la cara de la qibla), maqueta a la derecha |
| 1 | island | La tierra · La isla | An island of earth | La mezquita de hoy se hunde entera dentro de la plataforma (la plataforma no se mueve); luego sube la crecida alrededor y la deja como isla | Alta, casi cenital |
| 2 | first | c. 1200–1330 · La primera mezquita | A palace becomes a mosque | Baja el agua; los muros suben hilada por hilada hasta media altura y el techo baja en 5 paneles, en ola | 3/4 elevada |
| 3 | ruin | 1830 · La ruina | The roof comes off | Los paneles del techo salen volando e inclinándose, en ola; la lluvia oscurece los muros y cada tramo se derrite en un montículo de altura propia | Desde el patio (oeste), baja |
| 4 | rebuilt | 1907 · La reconstrucción | The mosque of today | Se limpian los montículos; suben los muros por hiladas, el techo, y la cresta de norte a sur: pilastras y torres, remates, *toron* que brotan del muro y huevos que bajan a las puntas | Baja, rasante sobre la fachada de la qibla |
| 5 | crepissage | Cada año · El *Crépissage* | A new skin, every year | Un año de lluvia oscurece por manchas, achata remates y baja las hiladas de arriba; la capa nueva trepa hilada por hilada como una franja de barro húmedo oscuro (toque de acento) | 3/4 cercana a la fachada este |
| 6 | explore | You · Explore | Now, you | Vistas de Explore | Pose libre acotada |

Cada capítulo empieza en el estado en que termina el anterior.

Los 7 capítulos en una línea: (1) la isla del delta y la plataforma; (2) la primera mezquita, de Koi Kunboro; (3) Seku Amadu le
quita el techo y el barro se derrite; (4) la mezquita de 1907 de Ismaila Traoré; (5) el *Crépissage*, la capa nueva cada año;
(6) Explore.

Texto (hechos, todos con fuente en §7):
1. **island**: Djenné está en el delta interior del Níger, entre el Níger y el Bani; con la crecida (julio a octubre) queda como isla
   con terraplenes, entre arrozales y *bourgou*. La mezquita está sobre una plataforma de ~75 × 75 m, 3 m sobre el mercado.
2. **first**: primera mezquita entre c. 1200 y 1330; según el *Tarikh al-Sudan*, el sultán Koi Kunboro se convirtió y cambió su
   palacio por una mezquita. Ladrillos de barro secados al sol (*ferey*), mortero de tierra, revoque de tierra con cáscara de arroz.
3. **ruin**: René Caillié la vio en 1828; hacia 1830 Seku Amadu hizo quitar el techo y levantó otra en 1834-1836. Sin techo, la
   lluvia derrite el barro en masas blandas (postal de principios del siglo XX).
4. **rebuilt**: la actual se terminó en 1907 con fondos del gobierno colonial francés, dirigida por Ismaila Traoré, jefe del gremio
   de albañiles. Tres torres en el muro de la qibla (mira al este, sobre el mercado), huevos de avestruz en los remates, *toron*
   de palma de ~60 cm. Félix Dubois (1910): "entre un erizo y un órgano de iglesia".
5. **crepissage**: al final de la estación seca (abril o mayo) toda la ciudad recubre la mezquita en pocos días: los hombres suben
   por los *toron*, las mujeres y niñas llevan el agua a los pozos de mezcla, los niños revuelven. 5 de noviembre de 2009: se
   desploma la parte alta de la torre sur tras 75 mm de lluvia en 24 h (reconstrucción pagada por el Aga Khan Trust for Culture).
   Patrimonio Mundial 1988; en Peligro desde 2016.
6. **explore**: vistas y fichas.

## 3. Estado de la maqueta

Números 0..1 con nombre (`DjenneState`, en `stage/djenneConfig.ts`). Todo lo que crece es una pila de hiladas (~1,5 m): tramos de
muro de ~3,6 m, pilastras y torres. Cada pieza lleva su altura relativa para saber si la capa ya la cubrió.

| Estado | Qué hace | Capítulos |
|---|---|---|
| `sink` | Hunde la mezquita entera dentro de la plataforma, en una pieza (la plataforma nunca se mueve) | sube en el 1; vuelve a 0 al empezar el 2, sin nada a la vista |
| `flood` | La crecida alrededor de la plataforma (losa de agua con oleaje, destellos, reflejo del cielo y espuma; fuera del pase de tinta) | sube en el 1; baja al empezar el 2 |
| `rise` | Hiladas de los muros, de abajo arriba, con tramos un poco desfasados: 0,5 = primera mezquita, 1 = la de hoy | 0,5 en el 2; se limpia y sube a 1 en el 4 |
| `roof` | Los 5 paneles del techo de la sala: bajan en ola y salen volando inclinados | sube en el 2; sale en el 3; vuelve en el 4 |
| `melt` | La ruina: cada tramo baja a su propia altura y ensancha el pie (montículo) | sube en el 3; vuelve a 0 en el 4, con los muros limpios |
| `crest` | Pilastras y torres por hiladas de norte a sur, luego remates, *toron* (brotan del muro) y huevos | sube en el 4 |
| `wear` | La lluvia: tinte más oscuro por manchas, remates romos, hiladas de arriba más bajas | sube en el 3; sube en el 5 |
| `coat` | Frente de la capa nueva, hilada por hilada: debajo queda fresco; el frente es barro húmedo oscuro con un toque de acento (no en plataforma, techo ni suelo) | sube en el 5; 1 en el prólogo y en Explore |

Prólogo y Explore: todo construido y cubierto (`rise`, `roof`, `crest`, `wear`, `coat` en 1). Vista `worn` de Explore: `coat` 0.

## 4. Maqueta

- **Medidas reales** (Wikipedia, *Great Mosque of Djenné*, citando a Bourgeois 1987 y Maas y Mommersteeg 1992; ver §7):
  - Plataforma ~75 × 75 m, 3 m sobre el mercado; altura máxima ~16 m (se toma desde la plataforma: ver §8).
  - Sala de oración ~26 × 50 m (al este); patio ~20 × 46 m (al oeste); muro de la qibla ~1 m de grosor con 18 contrafuertes
    rematados; tres torres en la qibla; *toron* que sobresalen ~60 cm.
  - Estimadas por foto (no tienen fuente): altura de muros (sala 9 m, patio 6 m), de pilastras (11,5 m) y de torres (13 a 14 m
    más el remate).
- **Escala**: 1:500 en la ficha; en la escena, 0,8 unidades por metro.
- **Piezas** → primitiva → instancias → estado:
  - Plataforma, hiladas de muros, pilastras y torres, 5 paneles del techo, suelo del patio → caja unitaria → 1 `InstancedMesh` → `sink`, `rise`, `roof`, `melt`, `crest`, `wear`
  - Remates de pilastras, torres y esquinas → cono → 1 → `crest`, `wear` (se achatan)
  - Huevos de avestruz → esfera → 1 → `crest`
  - *Toron* (qibla, torres y muros norte y sur) → caja chica → 1 → `crest`
- **Detalle de identidad**: el ritmo de pilastras con remate cónico, las tres torres, la trama de puntos oscuros de los *toron*.
- **Maqueta en barro** (decisión de §1): material blanco y tintes por instancia en barro luz `#C8A57E`; el desgaste mezcla hacia
  barro medio `#9C7A58`; la sombra sale de las bandas del toon. *Toron* `#5E5246`, huevos `#EDE6D6`. Pedestal en piedra gris.
- **Qué marca el acento (agua)**: solo un toque en el frente húmedo del *Crépissage* (Jesús no quiere superficies grandes en azul).
  El agua de la crecida es su propio color, un verde azulado de río más oscuro que el acento.
- **Presupuesto**: 4 draw calls de la maqueta (cajas, conos, huevos, *toron*) + 1 del agua + los del marco.
- **Cámara**: horizontal y compacta (~50 × 50 m sobre la plataforma de 75); la fachada de la qibla (este) es el lado que cuenta.

## 5. Explore

- **Vistas** (id · etiqueta · estado): `fresh` · Fresh coat · `coat` 1; `worn` · End of the year · `coat` 0 (todo desgastado).
- **Partes con ficha** (id · nombre · texto): `platform` · The platform · ~75 × 75 m, 3 m sobre el mercado; `qibla` · The qibla wall ·
  ~1 m de grosor, mira al este sobre el mercado; `pilasters` · The buttresses · 18 contrafuertes con remate cónico; `towers` ·
  The towers · tres, casi seguro de 1907; `toron` · The *toron* · palma rodier, ~60 cm, andamio fijo; `eggs` · The ostrich eggs ·
  en la punta de los remates de las torres; `hall` · The prayer hall · ~26 × 50 m, techo plano; `courtyard` · The courtyard · ~20 × 46 m.

## 6. Ficha del museo

- Nombre (y su idioma): `الجامع الكبير في جينيه` (árabe; sin confirmar con fuente maliense, ver §8)
- Leyenda: The Great Mosque of Djenné · Djenné
- 4 líneas: 1907 · Earth brick, earth mortar and a coat of earth and rice husk | Platform 75 × 75 m, up to ≈ 16 m | Scale 1:500 · Inv. Nº 1907 | 13.9058° N · 4.5556° W


## 7. Fuentes

Lo investigado para la identidad (consultado 2026-11-29). Lo de la historia completa se añade en el paso 5.

- Wikipedia, *Great Mosque of Djenné* (con sus fuentes entre paréntesis): https://en.wikipedia.org/wiki/Great_Mosque_of_Djenn%C3%A9
  - Primera mezquita entre c. 1200 y 1330 (Bourgeois 1987); según el *Tarikh al-Sudan*, el sultán Koi Kunboro se convirtió y
    cambió su palacio por una mezquita.
  - Seku Amadu quitó el techo de la mezquita anterior hacia 1830 (Prussin) y levantó otra en 1834-1836; René Caillié la vio en 1828.
  - Mezquita actual: terminada en 1907 con fondos franceses y trabajo forzado, dirigida por Ismaila Traoré, jefe del gremio de
    albañiles de Djenné. Las tres torres de la qibla son casi seguro nuevas de 1907. Félix Dubois (1910): "entre un erizo y un
    órgano de iglesia".
  - Plataforma de ~75 × 75 m, 3 m sobre el mercado; altura máxima ~16 m; muro de la qibla de ~1 m de grosor con 18 contrafuertes
    rematados; sala de oración ~26 × 50 m con unos 90 pilares; patio ~20 × 46 m.
  - Ladrillos de barro secados al sol (*ferey*), mortero de tierra, revoque liso. *Toron*: haces de palma *rodier* (*Borassus
    aethiopum*) que sobresalen ~60 cm y sirven de andamio. Huevos de avestruz en la punta de los remates de las torres.
  - Reparación anual: los hombres suben por los *toron* y extienden el revoque; mujeres y niñas llevan el agua a los pozos de
    mezcla y a los que trabajan; los niños revuelven la mezcla; una carrera al inicio decide quién lleva el primer barro; dirige el
    gremio de albañiles; los mayores miran desde la plaza del mercado.
  - 5 de noviembre de 2009: se desploma la parte alta de la torre sur tras 75 mm de lluvia en 24 h; la reconstrucción la paga el
    Aga Khan Trust for Culture.
  - Patrimonio Mundial en 1988 con las "Ciudades antiguas de Djenné".
- Wikipedia, *Djenné*: Inner Niger Delta, entre el Níger y el Bani; en la crecida (empieza en julio, pico en octubre) la ciudad
  queda como isla con terraplenes; arrozales y *bourgou* (*Echinochloa stagnina*) en la llanura; el revoque es tierra con cáscara
  de arroz; nombre en bambara *Jɛ̀nɛ́*, en djenné chiini *Jenne*. https://en.wikipedia.org/wiki/Djenn%C3%A9
- British Library, Endangered Archives Programme, EAP488: los manuscritos de Djenné están copiados "en papel, en el tipo sudani de
  escritura árabe", algunos en lenguas locales con letra árabe. https://eap.bl.uk/node/3036
- Batiweb (30 abril 2019): *Crépissage* del domingo 28 de abril de 2019 con varios miles de habitantes.
  https://www.batiweb.com/actualites/insolite/a-djenne-au-mali-les-habitants-crepissent-eux-meme-la-grande-mosquee-2019-04-30-34570
- UN News: las Ciudades antiguas de Djenné entran a la Lista del Patrimonio Mundial en Peligro en julio de 2016 por la
  inseguridad. https://news.un.org/en/node/534352
- SIL: *Harmattan* ("Warsh style… languages using the Arabic script in West Africa"), https://software.sil.org/harmattan/ ;
  *Alkalami* (Rubutun Kano, ajami de Kano, Nigeria y Níger), https://software.sil.org/alkalami/
- AKDN, programa de arquitectura de tierra de Malí (consultada 2026-11-30): estudio previo de 2006; ~500 t de *banco* sobre techo y
  muros. https://the.akdn/en/where-we-work/west-africa/mali/earthen-architecture-programme-mali
- Africanews, *Crépissage* de 2019 (29 abril) y de 2024 (13 mayo): https://www.africanews.com/2024/05/13/mali-residents-re-plaster-great-mosque-of-djenneto-save-heritage-site
- Fotos de referencia: Wikimedia Commons, *Great Mosque of Djenné 1.jpg*, *Djenne ruins ancient mosque - H. Danel.jpg*,
  *Detail of Grand Mosque, Djenne (6863672).jpg*.

## 8. Por verificar

Verificado el 2026-11-30 (WebSearch/WebFetch; UNESCO y Wikipedia bloquean la descarga directa, así que lo de Wikipedia se leyó vía
su texto y sus citas). Resultado:

- **Confirmado con fuente**: la mezquita de hoy es de 1906-1907 bajo Ismaila Traoré (Wikipedia citando a Bourgeois 1987 y Prussin 1986;
  varios espejos coinciden); la torre sur se desplomó el 5 nov 2009 tras 75 mm de lluvia en 24 h (Wikipedia, cita [36]) y el Aga Khan
  Trust for Culture pagó la reconstrucción; AKTC empezó en Djenné en 2006 con un estudio previo (AKDN, página del programa de
  arquitectura de tierra de Malí); *Crépissage* de 2019 el 28 de abril (Batiweb, Africanews) y de 2024 el domingo ~12 de mayo
  (Africanews, AP): por eso el texto dice "abril o mayo". Nunca se halló una suspensión comprobada de ningún año: el texto no la menciona.
- **1907 o 1909**: Wikipedia da 1907 (Bourgeois) y 1909 (Prussin p. 182) en pasajes distintos. El texto usa 1907 y no dice más.
  Pendiente de fuente primaria (Prussin, Bourgeois).
- **Trabajo forzado en 1907**: aparece en Wikipedia citando a Bourgeois 1987 y Prussin 1986 p. 184, pero no se leyó ninguno de los
  dos. **Se dejó fuera del texto**; el texto dice solo "con fondos del gobierno colonial francés".
- **Papel de los franceses en el diseño**: discutido (Prussin: símbolo del colonialismo; Bourgeois: improbable). El texto no toma partido.
- **"El edificio de adobe más grande del mundo"**: no se usa.
- **Roles del *Crépissage*** (hombres en los *toron*, mujeres y niñas con el agua, niños en los pozos, gremio dirige): pasaje sin cita en
  Wikipedia, pero coincide con la prensa (Batiweb). La carrera del inicio y los mayores en la plaza quedaron fuera por no tener cita.
- **Quitó el techo Seku Amadu hacia 1830** (Prussin, vía Wikipedia): no se leyó Prussin. El texto no da el motivo. "Postal de 1904":
  el año sale del título de archivo en Commons; el texto dice solo "a principios del siglo XX".
- **Título y nombre árabe** `الجامع الكبير في جينيه`: sale del `native_name` de Wikipedia; sin confirmar con una fuente maliense.
  Vive solo en la ficha.
- **Altura "~16 m"**: Wikipedia no aclara si es desde el mercado o desde la plataforma; la maqueta la toma desde la plataforma.
  Alturas de muros, pilastras y torres: estimadas por foto, sin fuente (§4).
- **Félix Dubois (1910)**: el nombre de pila sale de Wikipedia/un solo espejo; confirmar. La frase es "entre un erizo y un órgano de iglesia".
- **Colores del barro**: medidos de fotos con luz de día; ajustar a ojo con `npm run dev`.
- **Cámaras, `framingX` y bandas del toon**: puestos sin ver la escena; afinar con `npm run dev` (1440×900, 1366×768, 390×844).

## 9. SEO

Fase C hecha el 2026-12-01 (búsquedas de Google Suggest: made of, how was it built, replastering, when was it built).

- **Title**: The Great Mosque of Djenné in 3D — Civitas / La Gran Mezquita de Djenné en 3D — Civitas
- **Meta description** (154 / 150 caracteres): The Great Mosque of Djenné, rebuilt in 1907, is made of mud and replastered every year. See how it was built, wears down in the rains and gets a new coat. / La Gran Mezquita de Djenné, de 1907, es de barro y se revoca cada año. Mira cómo se construyó, cómo la gastan las lluvias y cómo recibe su capa nueva.
- **Imagen OG**: capítulo 5 (Crépissage) al 60 %, la capa nueva subiendo por el muro este (`public/og/djenne.jpg`).
