# Brief: Taj Mahal (Agra)

Copiar este archivo como `docs/briefs/<ciudad>.md` y llenarlo **antes de escribir código** (ART-DIRECTION §7).

Estado: `construido`, aprobación 3 el 2026-12-01 (aprobación 2 el 2026-12-01; datos verificados el 2026-12-01, ver §8)
Aprobado por: Jesús (identidad: Gulzar, jardín nocturno, caléndula, luna, arco con reflejo; título en latín `Taj Mahal`, el urdu va en la ficha; mezquita y casa de huéspedes solo en el capítulo 2 y en Explore; "andamio" en el texto y el bambú solo en la ficha de Explore; subtítulo *The Illumined Tomb* / *La tumba iluminada*; el cenotafio de Shah Jahan se describe como "la pieza que rompe la simetría", no como "la única pieza asimétrica") · Fecha: 2026-12-01

## 1. Identidad (ART-DIRECTION §4)

Primer monumento de Civitas que es **una tumba** y el primero cuya identidad es **una regla de composición**: la simetría bilateral
(*qarina*) a lo largo de un eje central, que el sitio oficial cita como principio del estilo de Shah Jahan. La maqueta se arma en
espejo desde ese eje, pieza con su gemela, y al final aparece la pieza que la rompe: el cenotafio de Shah Jahan (1666), al
oeste del de Mumtaz Mahal. Mármol blanco: **la maqueta va en el yeso normal** (el yeso ya es el color real; no hace falta la
excepción de color de SF y Djenné).

**Elegida** (2026-12-01):

| | Jardín de noche |
|---|---|
| Fuente de títulos | **Gulzar** 400 (`@fontsource/gulzar` 5.3.0, OFL 1.1, subsets arabic + latin + latin-ext, un solo peso): la fuente de un nastaliq, la escritura persa de la corte mogola y la del urdu |
| Título de la página | `Taj Mahal` (latinas de Gulzar, como `Djenné` con Alkalami); subtítulo *The Illumined Tomb* / *La tumba iluminada* (*rauza-i munawwara*, como lo llama el *Padshahnama* en 1636). El urdu `تاج محل` va en la ficha |
| Fondo (`ground`) y suelo | Jardín nocturno `#0B1C0E` (L 0,93 %) · suelo `#081509` (L 0,61 %) |
| Acento | Caléndula `#F4B41A` (guirnaldas indias): **9,6:1** sobre el fondo; un solo valor, sin `accentStrong`. Con el mármol blanco y el fondo verde evoca la bandera sin dibujarla |
| Motivo | Nuevo: **arco con reflejo**, el perfil de un arco mogol apuntado sobre una línea base y su copia invertida debajo, al 35 % de opacidad. 1 px |
| Luz y ambiente | Noche de luna llena: foco cenital **frío** (blanco azulado `#DCE6F2`), relleno hemisférico verde muy tenue, contraluz cálido casi nulo. Motas finas solo en el haz. El canal refleja la maqueta y, con cámara alta, el halo de la luna |
| Momento compartible | La maqueta se arma en espejo, par por par, desde el eje; la cúpula se abre y aparece, fuera del eje y en caléndula, el cenotafio de Shah Jahan |

### Contra los criterios de §7 (medido)

- **Texto `#EDE7DA`**: 14,4:1 sobre el fondo. **Yeso `#F4EFE6`**: 15,5:1: la maqueta salta.
- **Acento**: 9,6:1 sobre el fondo. ΔE76 con los demás acentos: ámbar del hub 17,5 (el más cercano: la caléndula es más amarilla y
  más saturada), París 28,6, SF 48, Atenas 49; los fríos, más de 84.
- **Acento contra el yeso: 1,6:1** (no pasa "se distingue en luminosidad"). **Decisión aprobada**: cuando el acento marca algo sobre
  el mármol (el par que llega en el 2, las letras del 3, el cenotafio del 4), el resto de la maqueta se atenúa hacia el fondo, como
  el foco de Explore (`applyExploreFocus`). Contra el yeso atenuado sube a ~3:1 y contra el interior en sombra a más de 9:1.
- **Fondo** (ΔE76): Djenné 7,0 · Nueva York 9,5 · SF 12,5 · Guiza 13,7 · globo 14,4 · Roma 16,4 · Río 21,2 · Atenas 22,0 · París 24,5.
  Es la pareja más cercana del atlas (Djenné-Guiza es 9,4). Lo separa el tinte: Djenné es oliva amarillento; este es verde hoja,
  más frío. Revisar en el viaje globo → ciudad.
- **Fuente**: Gulzar trae latinas (verificado en la API de Fontsource); son una serif propia que acompaña al nastaliq, distinta de
  Alkalami y de las demás ciudades. El nastaliq de la ficha cae en diagonal y es alto: darle más interlineado (1,6-1,8) para que no
  corte los trazos. Mirar el título latino en pantalla antes de dar la fuente por buena.
- **Motivo**: una sola línea de 1 px, la copia reflejada con opacidad.
- **Sin cursiva** (salvo el subtítulo, que es de la plantilla).

### Referencias usadas

- Sitio oficial `tajmahal.gov.in` (arquitectura): la mezquita y la casa de huéspedes "comparten simetría de espejo"; simetría
  bilateral a lo largo de un eje central como principio. → Principio: la maqueta se arma por pares; el eje es el primer trazo.
- Foto de c. 1943 del andamio (Wikimedia Commons, *Protective scaffolding over the Taj Mahal, Agra, India, c. 1943*, álbum de la
  Segunda Guerra Mundial, CC BY-SA 2.0): el andamio envuelve **solo la cúpula**, desde el tambor, y la convierte en un **cilindro
  de lados rectos y tope casi plano**; las cúpulas menores, los minaretes y la fachada quedan libres y el remate asoma por arriba.
  → Principio: el andamio no dibuja la cebolla, la borra; su silueta es un bloque cilíndrico con una trama apretada de varas
  verticales y horizontales.
- Pendiente para la construcción: 2 fotos de Wikimedia (marco de inscripciones del arco sur, cámara de los cenotafios) para afinar
  el ritmo de las bandas de letras y la sala.

## 2. Historia: 7 capítulos

| # | id | Línea de tiempo (año · nombre) | Título (en / es) | Qué pasa en la maqueta | Cámara |
|---|---|---|---|---|---|
| 0 | prologue | Prólogo · La maqueta | Taj Mahal | Reposo: la tumba y sus minaretes bajo la luna, reflejados en el canal (sin mezquita ni casa de huéspedes) | Hero 3/4 desde el sur, un poco baja para que se vea el reflejo; maqueta a la derecha |
| 1 | axis | 1631 · Mumtaz Mahal | A tomb on the river / Una tumba junto al río | La tumba se desarma en espejo (al revés del capítulo 2) hasta dejar la terraza vacía; una línea caléndula traza el eje norte-sur sobre el canal; sube el zócalo | Alta, casi cenital desde el sur: el eje queda vertical en pantalla y el halo de la luna aparece en el canal |
| 2 | mirror | 1632–1648 · La construcción | Built in a mirror / Construida en espejo | Las piezas llegan **de a pares** desde el eje: arco central, tramos laterales, esquinas, tambor, cúpula, remate, cúpulas menores; los minaretes por diagonales, y al final la mezquita y la casa de huéspedes juntas, en arenisca. Cada par entra en caléndula (resto atenuado) y se apaga a yeso. Último tiempo: los minaretes se inclinan hacia afuera (exagerado) y un arco fantasma en caléndula marca que caerían fuera del zócalo; vuelven a su sitio | 3/4 desde el sur, que se abre al final para que entren la mezquita y la casa de huéspedes |
| 3 | script | 1638 · Amanat Khan | Letters that grow / Letras que crecen | La mezquita y la casa de huéspedes se van. Las bandas de letras del arco sur se marcan en caléndula (resto atenuado). Primero con la misma letra en todas (desde abajo, las de arriba se ven más chicas); luego crecen con la altura y desde la cámara se leen parejas | Baja, al pie del arco sur, mirando hacia arriba |
| 4 | cenotaph | 1666 · Shah Jahan | Out of line / Fuera del eje | La cúpula y la mitad alta de la tumba pasan a contorno fantasma; aparece la sala octogonal con la celosía y el cenotafio de Mumtaz en el centro exacto. Luego sube el de Shah Jahan, al oeste, en caléndula (resto atenuado): la pieza que rompe la simetría | Alta 3/4, mirando dentro de la sala, con el eje visible |
| 5 | scaffold | 1942 · La guerra | Hidden from the air / Escondida del cielo | La tumba se cierra; un andamio trepa del tambor hacia arriba y convierte la cúpula en un cilindro de tope plano; solo asoma el remate. Frente que crece en caléndula, varas en tono bambú | Lejana y alta, como desde un avión |
| 6 | explore | You · Explore | Now, you / Ahora tú | Vistas de Explore | Pose libre acotada |

Cada capítulo empieza en el estado en que termina el anterior.

Los 7 capítulos en una línea: (1) muere Mumtaz y se traza el eje; (2) todo se construye en espejo, y los minaretes se inclinan
hacia afuera; (3) las letras que crecen con la altura; (4) Shah Jahan, la pieza que rompe la simetría; (5) el andamio de 1942 y el
presente; (6) Explore.

### Textos

Todos los datos tienen fuente en §7 y su verificación en §8.

**Hero**
- Kicker: `Agra · 1632–1653`
- Subtítulo: *The Illumined Tomb* / *La tumba iluminada*
- en: A white marble tomb on the Yamuna, built so that each half mirrors the other. Watch it rise from its axis, and find the piece that breaks the symmetry.
- es: Una tumba de mármol blanco junto al Yamuna, hecha para que cada mitad sea el espejo de la otra. Mírala crecer desde su eje y encuentra la pieza que rompe la simetría.

**1 · axis**
- en: On 17 June 1631, Mumtaz Mahal died in Burhanpur giving birth to her fourteenth child. Shah Jahan chose a site on the Yamuna at Agra, acquired from Raja Jai Singh in exchange for property in the city, and laid everything out along one north–south axis. Its foundations are wells sunk by the river and filled with rubble and mortar; by 1633 the river terrace and the tomb's plinth were finished.
- es: El 17 de junio de 1631, Mumtaz Mahal murió en Burhanpur al dar a luz a su hijo número catorce. Shah Jahan eligió un terreno junto al Yamuna, en Agra, que obtuvo del rajá Jai Singh a cambio de otras casas en la ciudad, y lo ordenó todo sobre un solo eje de norte a sur. Los cimientos son pozos cavados junto al río y rellenos de piedra y mortero; en 1633 ya estaban la terraza del río y el zócalo de la tumba.

**2 · mirror**
- en: Under the court architect Ustad Ahmad Lahori, an estimated 20,000 workers raised a brick core and faced it with white marble from Makrana, some 400 km away. Every part has its twin across the axis: even the red sandstone building east of the tomb, a guest house, is there to mirror the mosque on the west. The four minarets lean slightly outward. The usual explanation: if one fell, it would fall away from the tomb.
- es: Bajo el arquitecto de la corte, Ustad Ahmad Lahori, unos 20.000 trabajadores levantaron un núcleo de ladrillo y lo forraron con mármol blanco de Makrana, a unos 400 km. Cada parte tiene su gemela al otro lado del eje: hasta el edificio de arenisca roja al este de la tumba, una casa de huéspedes, está ahí para hacerle espejo a la mezquita del oeste. Los cuatro minaretes se inclinan un poco hacia afuera. La explicación de siempre: si uno se cayera, caería lejos de la tumba.

**3 · script**
- en: The Qur'anic verses that frame the great arches are black marble and jasper set into white marble, the work of the calligrapher Amanat Khan of Shiraz, who signed the south arch in 1638–39. The higher the panel, the slightly larger the script, so that from the ground every line reads at the same size.
- es: Los versos del Corán que enmarcan los grandes arcos son de mármol negro y jaspe incrustados en el mármol blanco, obra del calígrafo Amanat Khan, de Shiraz, que firmó el arco sur en 1638-39. Cuanto más alto el panel, un poco más grande la letra: así, desde el suelo, todas las líneas se leen del mismo tamaño.

**4 · cenotaph**
- en: In 1658 his son Aurangzeb took the throne and confined Shah Jahan in the Agra Fort. He died there on 31 January 1666 and was laid beside Mumtaz Mahal. Her cenotaph stands at the exact centre of the chamber; his, larger and carved with a small pen box, was added to the west. It is the piece that breaks the symmetry. The real graves lie in a crypt below, in the same order.
- es: En 1658 su hijo Aurangzeb tomó el trono y encerró a Shah Jahan en el fuerte de Agra. Murió allí el 31 de enero de 1666 y lo enterraron junto a Mumtaz Mahal. El cenotafio de ella está en el centro exacto de la sala; el de él, más grande y con un pequeño estuche para plumas tallado encima, se añadió al oeste. Es la pieza que rompe la simetría. Las tumbas de verdad están en una cripta debajo, en el mismo orden.

**5 · scaffold**
- en: In 1942, fearing air raids in the Second World War, the government wrapped the dome in scaffolding to hide its outline from the air. Scaffolding went up again in the wars of 1965 and 1971. Today the threat is the air itself: a protected zone of 10,400 km² limits pollution around the Taj, and the yellowed marble is cleaned with packs of clay.
- es: En 1942, por miedo a los bombardeos de la Segunda Guerra Mundial, envolvieron la cúpula en un andamio para borrar su silueta desde el aire. En las guerras de 1965 y 1971 volvieron los andamios. Hoy la amenaza es el aire mismo: una zona protegida de 10.400 km² limita la contaminación alrededor, y el mármol amarillento se limpia con mascarillas de barro.

**6 · explore**
- en: The whole story fits in one maquette. Turn it, open the chamber, put the scaffolding back and tap its parts.
- es: Toda la historia cabe en una maqueta. Gírala, abre la sala, vuelve a poner el andamio y toca sus partes.

## 3. Estado de la maqueta

Números 0..1 con nombre (`TajState`, en `stage/tajMahalConfig.ts`). Cada pieza lleva su **par** (índice de orden desde el eje y
lado: centro, oeste, este) para que el espejo entre de a dos.

| Estado | Qué hace | Capítulos |
|---|---|---|
| `mirror` | Llegada de las piezas de la tumba por pares, en orden desde el eje (cuerpo, cúpula, menores, minaretes). El par que entra va en acento con el resto atenuado y se apaga a yeso | baja de 1 a 0 al inicio del 1 (desarme al revés); sube en el 2 |
| `wings` | La mezquita (oeste) y la casa de huéspedes (este), juntas, en arenisca | sube al final del 2; baja al inicio del 3; 1 solo en Explore |
| `axis` | La línea del eje sobre la terraza y el canal, en acento; se dibuja de sur a norte | sube en el 1; se apaga al empezar el 2 |
| `plinth` | El zócalo de mármol sobre la terraza | baja con el desarme y vuelve a subir al final del 1 |
| `lean` | Minaretes inclinados hacia afuera (exagerado, ~4°) y arco fantasma de caída en acento. Sube y baja dentro del capítulo | 2 (último 25 %) |
| `script` | Bandas de letras: 0 = misma altura de letra en todas; 1 = crecen con la altura. En acento con el resto atenuado mientras dura el capítulo | 3 |
| `open` | Cúpula y mitad alta de la tumba a contorno fantasma (solo tinta); se ve la sala, la celosía y el cenotafio de Mumtaz | sube en el 4; baja al empezar el 5 |
| `cenotaph` | Sube el cenotafio de Shah Jahan, al oeste, en acento; el resto de la sala atenuada | sube en el 4 |
| `scaffold` | Andamio que trepa del tambor hacia arriba hasta formar un cilindro de tope plano; deja asomar el remate; frente en acento | sube en el 5 |
| `letters` | Las bandas de letras en acento (añadido al construir: `script` solo dice el tamaño, esto dice el color) | sube al inicio del 3; baja al inicio del 4 |
| `focus` | Cuánto se atenúa el resto hacia el fondo mientras el acento marca algo sobre el mármol (añadido al construir, para que la atenuación entre y salga suave) | 2 (llegadas y inclinación), 3, 4 (cenotafio) |

Prólogo: `mirror`, `plinth`, `script`, `cenotaph` en 1; `wings`, `axis`, `lean`, `open`, `scaffold` en 0. Explore: igual, con `wings` en 1.

## 4. Maqueta

> **Cambio (2026-12-01): el tomo es un modelo importado.** `public/models/taj.glb` (225 KB meshopt, solo posiciones; las normales se hacen al cargar): "TAJ MAHAL 02" de kaduappa (Sketchfab, CC BY 4.0, modificado; crédito al pie de Explore; fuente `docs/taj.blend`, no se sube). 11 mallas con el yeso común: zócalo, cuerpo en tres tramos (centro, oeste, este), corona (techo, tambor, cúpula, remate), chhatris (oeste, este) y 4 minaretes. En código siguen la terraza, el canal con reflejo, las letras, la sala, mezquita y casa, el andamio y los cipreses. Las medidas del GLB mandan sobre las de abajo (cuerpo de 48 m, 65 m de alto): ver `TAJ` en `tajMahalConfig.ts`. Mientras abre la sala solo la corona y los chhatris pasan a contorno; los muros y el gran arco se quedan.

- **Medidas reales** (fuentes en §7; las que no coinciden, en §8):
  - Terraza del río: 984 pies (300 m) de largo y 28 pies 6 pulgadas (8,7 m) de alto (sitio oficial); 111,89 m de ancho
    (Wikipedia). Jardín (*charbagh*) de 296,31 m de lado, al sur.
  - Zócalo cuadrado de ~95,5 m de lado y ~6-7 m de alto.
  - Tumba de ~57 m de lado en planta (Getty; Wikipedia 57,3 m), cuadrada con esquinas achaflanadas; arco central (*pishtaq*) de
    ~33 m de alto en cada fachada (Wikipedia 33 m, Archnet 32,6 m).
  - Altura total 73 m hasta el remate. Tambor: ~23 pies (7 m) según el sitio oficial, 12 m según Wikipedia; cúpula de cebolla, con
    remate de 9,6 m. Se modela a 73 m totales con el perfil sacado de foto.
  - Cuatro minaretes de más de 130 pies (40 m) en las esquinas del zócalo, frente a las esquinas achaflanadas, en tres tramos casi
    iguales con dos balcones y una cúpula menor arriba.
  - Sala octogonal perfecta de 24 pies (7,3 m) por lado (~17,7 m de lado a lado). Celosía octogonal, cada lado dividido en tres por
    marcos de mármol. Cenotafio de Mumtaz en el centro exacto; el de Shah Jahan al oeste, más grande; cada uno es un solo bloque.
- **Escala**: 1:750 en la ficha; en la escena, la que deje el zócalo con el mismo peso en pantalla que el templo de Atenas.
- **Piezas** → primitiva → instancias → estado:
  - Terraza, zócalo, muros de la tumba, marcos de los arcos, mezquita y casa de huéspedes (volúmenes simples), cenotafios, bandas de
    letras → caja unitaria → 1 `InstancedMesh` → `mirror`, `wings`, `plinth`, `script`, `open`, `cenotaph`
  - Nichos de arco apuntado (fachadas, mezquita) → `ExtrudeGeometry` del perfil mogol → 1 → `mirror`, `wings`, `open`
  - Cúpula principal → torno (`LatheGeometry`) con el perfil de cebolla → 1 → `mirror`, `open`
  - Cúpulas menores (4 de la tumba, 4 de los minaretes, las de mezquita y casa) → torno → 1 → `mirror`, `wings`, `open`
  - Fustes y balcones de los minaretes, tambor → cilindro → 1 → `mirror`, `lean`
  - Remates → torno fino → 1 → `mirror`
  - Celosía → prisma octogonal con trama (textura procedural cacheada o caja calada) → 1 → `open`
  - Andamio → caja fina (varas verticales y horizontales en trama apretada, en cilindro) → 1 → `scaffold`
  - Agua del canal → losa fuera del pase de tinta (`SKY_LAYER`) + reflejo → 1-2 → siempre
- **Detalle de identidad**: el perfil de cebolla de la cúpula, el arco apuntado hundido de cada fachada, las esquinas achaflanadas,
  los cuatro minaretes sueltos en las esquinas y el reflejo en el canal.
- **Color**: yeso normal (el mármol). Mezquita y casa de huéspedes en arenisca roja apagada `#A8664F` (aprobado; solo se ven en el 2
  y en Explore). Bandas de letras en tinta oscura (son mármol negro y jaspe) fuera del capítulo 3. Andamio en bambú seco `#8C7B55`.
- **Qué marca el acento (caléndula)**: el eje (1), el par que llega y el arco de caída (2), las letras (3), el cenotafio de Shah Jahan
  (4), el frente del andamio (5). Siempre con el resto atenuado cuando cae sobre el mármol. Nunca superficies grandes: el andamio
  entero va en tono bambú, solo su frente en acento.
- **Reflejo**: la idea pide que la maqueta se vea doble en el canal. Técnica a decidir por tech-lead (espejo de la escena o
  maqueta invertida con fundido), dentro del presupuesto.
- **Presupuesto**: ~10-12 draw calls de la maqueta + agua y reflejo + marco.
- **Cámara**: la tumba es compacta y casi cuadrada; con la mezquita y la casa el conjunto es horizontal (300 m de terraza). Por eso
  solo entran en el 2 (la cámara se abre) y en Explore. En móvil (390×844), la maqueta arriba encuadra tumba y minaretes; en el 2 la
  apertura llega hasta donde quepan la mezquita y la casa sin achicar demasiado la tumba.

## 5. Explore

- **Vistas** (id · etiqueta · estado):
  - `night` · Tonight / Esta noche · reposo, con `wings` 1
  - `chamber` · The chamber / La sala · `open` 1, `cenotaph` 1 (cenotafio en acento)
  - `war` · 1942 · `scaffold` 1
- **Partes con ficha** (id · nombre en / es · texto):
  - `terrace` · The terrace / La terraza · ~300 m de largo y 8,7 m de alto, a orillas del Yamuna (añadida al construir: la terraza es una pieza que se puede tocar).
  - `tomb` · The tomb / La tumba · ~57 m de lado, esquinas achaflanadas, núcleo de ladrillo forrado de mármol (añadida al construir: las paredes necesitan su ficha).
  - `plinth` · The plinth / El zócalo · ~95,5 m de lado; sobre él, la tumba y los cuatro minaretes.
  - `dome` · The dome / La cúpula · el remate llega a 73 m; el remate original de oro se cambió a comienzos del siglo XIX por una copia de bronce dorado.
  - `pishtaq` · The great arch / El gran arco · unos 33 m de alto en cada fachada, enmarcado por versos del Corán en mármol negro y jaspe.
  - `minarets` · The minarets / Los minaretes · más de 40 m, inclinados un poco hacia afuera.
  - `mosque` · The mosque / La mezquita · al oeste, de arenisca roja.
  - `guesthouse` · The guest house / La casa de huéspedes · al este, gemela de la mezquita: está ahí por la simetría.
  - `jali` · The screen / La celosía · mármol calado y con piedras incrustadas, puesto en 1643 en lugar de uno de oro esmaltado.
  - `mumtaz` · Mumtaz Mahal · su cenotafio está en el centro exacto de la sala.
  - `shahjahan` · Shah Jahan · más grande, con un estuche para plumas tallado; se añadió al oeste: la pieza que rompe la simetría.
  - `scaffold` · The scaffolding / El andamio · varas de bambú que en la Segunda Guerra Mundial envolvieron la cúpula; solo asomaba el remate. (Solo en la vista `war`.)
  - `canal` · The water channel / El canal · eje norte-sur del jardín, hecho para reflejar la tumba.

## 6. Ficha del museo

- Nombre (y su idioma): `تاج محل` (urdu, en el nastaliq de Gulzar)
- Leyenda: Taj Mahal · Agra
- 4 líneas: 1632–1653 · White Makrana marble over brick, red sandstone | Plinth 95.5 × 95.5 m, 73 m to the finial | Scale 1:750 · Inv. Nº 1653 | 27.1750° N · 78.0419° E

## 7. Fuentes

Consultado 2026-12-01. Primarias o académicas primero.

- **Sitio oficial del Taj** (Gobierno de la India; https://www.tajmahal.gov.in):
  - Interior (`the-taj-interiors.aspx`): cada cenotafio es un solo bloque de piedra, con flores incrustadas en piedras
    semipreciosas (reservado a la familia imperial); el de Mumtaz "exactamente en el centro de la sala"; "el cenotafio más grande de
    Shah Jahan se añadió en su lado oeste"; el estuche para plumas lo marca como tumba de hombre; epitafio de Shah Jahan: murió "la
    noche del veintiséis del mes de Rajab del año 1076" [31 de enero de 1666]; epitafio de Mumtaz: murió en 1631. Celosía octogonal,
    cada lado dividido en tres por marcos, puesta en 1643 en lugar de una de oro esmaltado. Sala: octógono perfecto de 24 pies por
    lado. Cripta: sala rectangular forrada de mármol con los dos cenotafios sobre las tumbas reales.
  - Exterior (`the-taj-exteriors.aspx`): terraza de 984 pies de largo y 28 pies 6 pulgadas de alto; tambor de ~23 pies; minaretes de
    más de 130 pies, "construidos un poco por fuera del zócalo para que, si colapsaban, el material cayera lejos de la tumba".
  - Caligrafía (`calligraphy.aspx`): "los paneles más altos están escritos con letra un poco más grande para reducir la deformación
    vista desde abajo"; *thuluth* de jaspe o mármol negro incrustado en mármol blanco; Amanat Khan, de Shiraz.
  - Arquitectura (`architecture.aspx`): simetría bilateral (*qarina*) a lo largo de un eje central; la mezquita y la casa de
    huéspedes "comparten simetría de espejo".
- **Getty, Cultural Objects Name Authority** (CONA 700000214, citando a Brown, Harle, Fletcher, Grove y Britannica): obras desde 1632,
  mausoleo terminado en 1648; Mumtaz murió de parto en 1631; mausoleo de 57 m de lado en planta; minaretes en cada esquina del zócalo
  frente a las esquinas achaflanadas; coordenadas +27.175, +78.041944. https://www.getty.edu/cona/CONAFullSubject.aspx?subid=700000214
- **Archnet** (resumen de búsqueda; el sitio devolvió 429): *pishtaq* de 32,6 m; zócalo de 93 m; los minaretes se inclinan un poco
  hacia afuera, "se cree" que para proteger la tumba. https://archnet.org/sites/1557
- **Britannica** (resumen de búsqueda; el sitio bloquea la descarga): la letra crece según su altura y distancia para verse pareja
  desde la terraza; inscripciones bajo la dirección de Amanat Khan; zócalo de ~7 m; 73 m hasta la punta del remate; Shah Jahan muere
  el 22 de enero de 1666. https://www.britannica.com/topic/Taj-Mahal , https://www.britannica.com/biography/Shah-Jahan
- **Wikipedia, *Taj Mahal*** (texto fuente leído con sus citas): https://en.wikipedia.org/wiki/Taj_Mahal
  - Mumtaz muere el 17 de junio de 1631 al dar a luz a su hijo número 14 (Asher 1992, p. 210); la nota del 12.º aniversario (6 feb
    1643 = 17 Dhu al-Qadah 1052) confirma el 17 de junio. Encargo 1631, obras desde 1632, mausoleo 1648, conjunto 1653 (Sarkar 1919).
  - Ustad Ahmad Lahori; "se cree" que más de 20.000 trabajadores; mármol de Makrana; núcleo de ladrillo y mortero de cal; la mezquita y
    los demás edificios en arenisca roja.
  - Zócalo de 6 m y 95,5 m de lado; tumba de ~57,3 m; *pishtaq* de 33 m; cúpula de 23 m sobre tambor de 12 m, remate de 9,6 m (Ahuja y
    Rajani 2016); altura 73 m; remate de oro cambiado a comienzos del siglo XIX por bronce dorado.
  - 1658: Aurangzeb lo depone y lo encierra en el fuerte de Agra. Epitafio de Shah Jahan (cita al sitio oficial): 26 de Rajab de 1076
    [31 de enero de 1666]. "Los paneles más altos…" (cita al sitio oficial).
  - 1942: el gobierno levanta un andamio para disfrazarlo ante ataques aéreos de la aviación japonesa (DuTemple 2003, p. 96); otra vez
    en las guerras de 1965 y 1971 (sin cita).
  - Contaminación: el mármol amarillea; desde 2020 restauración con mascarillas de barro; Zona del Trapecio del Taj de 10.400 km² tras
    las órdenes de la Corte Suprema (caso M. C. Mehta). Patrimonio Mundial en 1983.
  - *Padshahnama* (1636) lo llama *rauza-i munawwara*, "la tumba iluminada" (Tillotson 2008, p. 14).
- **Wikipedia, *Origins and architecture of the Taj Mahal***: terreno obtenido del rajá Jai Singh a cambio de cuatro mansiones (el
  artículo principal dice "un gran palacio", Chaghtai 1938); cimientos de pozos rellenos de piedra, hierro y mortero; en el segundo
  *Urs* (1633) ya estaban la terraza, el zócalo y la cripta; marco firmado del arco sur: 1638/39; Makrana a ~400 km; terraza 300 ×
  111,89 m; *charbagh* de 296,31 m; "único elemento asimétrico de todo el conjunto". https://en.wikipedia.org/wiki/Origins_and_architecture_of_the_Taj_Mahal
- **Wikipedia, *Shah Jahan***: preso en el fuerte de Agra desde julio de 1658; muere el 22 de enero de 1666; enterrado el 1 de febrero.
  https://en.wikipedia.org/wiki/Shah_Jahan
- **ASI, inclinación medida**: D. Dayalan, arqueólogo superintendente del ASI en Agra (*The Pioneer*, citado en varnam.org, 21 oct
  2004): un minarete delantero se inclina 8,5 pulgadas (~22 cm) hacia afuera, "o un rasgo deliberado del arquitecto o efecto de un
  sismo"; tiras de vidrio en la base sin romperse. https://www.varnam.org/2004/10/21/the_leaning_taj_mahal/
- **Foto del andamio**: Wikimedia Commons, *Protective scaffolding over the Taj Mahal, Agra, India, c. 1943* (John Atherton, álbum de
  la Segunda Guerra Mundial, CC BY-SA 2.0). https://commons.wikimedia.org/wiki/File:Protective_scaffolding_over_the_Taj_Mahal,_Agra,_India,_c._1943_(3687753113).jpg
  Bambú: Outlook Traveller, https://www.outlooktraveller.com/travelnews/the-taj-mahal-under-camouflage
- **Fontsource API** (`api.fontsource.org/v1/fonts/gulzar`): Gulzar 400, OFL-1.1, subsets arabic, latin, latin-ext; npm 5.3.0.

## 8. Por verificar

Verificación del 2026-12-01. UNESCO y Britannica bloquean la descarga (403); Archnet devolvió 429; lo de ellos se leyó en resúmenes
de búsqueda. Wikipedia se leyó en su texto fuente, con las citas.

**Confirmado con fuente primaria o académica**
- **Muerte de Shah Jahan: 31 de enero de 1666.** El epitafio de su tumba real dice la noche del 26 de Rajab de 1076 de la hégira, y el
  sitio oficial lo da como 31 de enero de 1666. El "22 de enero" de Britannica y de Wikipedia *Shah Jahan* es el mismo día en el
  calendario juliano (el que usaban los ingleses de la época): la conversión del 26 de Rajab de 1076 da 22 de enero juliano = 31 de
  enero/1 de febrero gregoriano. Como todas las demás fechas del texto son gregorianas, el texto pasa al **31 de enero**.
- **Cenotafio de Shah Jahan**: un solo bloque de mármol con flores de piedras semipreciosas incrustadas, más grande que el de Mumtaz,
  con estuche para plumas, **añadido** al oeste del de ella, que está en el centro exacto (sitio oficial). El texto ahora dice "se
  añadió al oeste".
- **Celosía**: octogonal, cada lado partido en tres por marcos, de 1643, reemplazó a una de oro esmaltado (sitio oficial). Se
  corrigió "8 paneles".
- **Sala**: octógono de 24 pies por lado (sitio oficial).
- **Letras de Amanat Khan**: los paneles altos llevan letra "un poco más grande" para verse parejos desde abajo (sitio oficial;
  Britannica igual). Firma de 1638/39 en el arco sur (Wikipedia, cita [43]).
- **Minaretes**: más de 130 pies / 40 m (sitio oficial). La razón "para que cayeran lejos de la tumba" está en el sitio oficial.
- **Terraza**: 984 × 28,5 pies (300 m, 8,7 m) (sitio oficial).
- **Mumtaz**: 17 de junio de 1631, hijo número 14 (Wikipedia citando a Asher 1992; coincide con la nota del aniversario). El texto
  ahora da el día.
- **Gulzar**: trae latin y latin-ext (API de Fontsource). El título latino es posible.
- **Coordenadas**: 27°10′30″ N, 78°2′31″ E = **27.1750° N · 78.0419° E** (Wikipedia y Getty coinciden). Se corrigió la ficha
  (decía 27.1751 · 78.0421).

**Cambios hechos al verificar**
- Muerte de Shah Jahan: 22 → 31 de enero de 1666.
- "Bought from Raja Jai Singh" → "acquired… in exchange for property in the city": fue un cambio por casas, no una compra.
- "More than 20,000 workers" → "an estimated 20,000" / "unos 20.000": Wikipedia lo da como creencia.
- Celosía (sin "8 paneles"), coordenadas, cenotafio "añadido". Andamio de 1942 redibujado según la foto de c. 1943: cilindro de tope
  plano que asoma el remate.

**Sigue sin fuente firme**
- **Inclinación de los minaretes**: el sitio oficial dice "construidos un poco por fuera del zócalo", no "inclinados", y el ASI
  (2004) no sabe si los 22 cm de un minarete delantero son intencionales o de un sismo; hay cifras de 1940 y 1965 que no cuadran. El
  texto dice "se inclinan" y "la explicación de siempre", sin cifra ni intención, y así puede quedarse.
- **Cuánto crecen las letras**: ninguna fuente da la proporción. La maqueta usa ~1,3× de abajo arriba. Begley y Desai (1989) o Koch
  (2006) lo tendrían; el PDF de Begley (1979) en Zenodo es un escaneo sin texto.
- **Zócalo**: 95,5 m × 6 m (Wikipedia, sin cita en esa frase) frente a 93 m (Archnet) y ~7 m (Britannica). La ficha dice 95,5.
- **Cúpula y tambor**: tambor de 7 m (sitio oficial) frente a 12 m (Wikipedia, Ahuja y Rajani 2016). Solo la altura total de 73 m
  coincide. Se modela por foto.
- **"Única pieza asimétrica"**: lo afirman Wikipedia (sin cita) y muchas guías; el sitio oficial solo dice que se añadió al oeste.
  Jesús decidió (2026-12-01) no afirmarlo: el texto dice "la pieza que rompe la simetría".
- **Bambú** (1942): la foto de c. 1943 muestra varas que parecen de bambú, y la prensa dice bambú; Wikipedia (DuTemple 2003) dice
  solo "andamio". Por eso el bambú va solo en la ficha de Explore. **Contra quién**: Wikipedia dice la aviación japonesa; el texto
  dice solo "Segunda Guerra Mundial".
- **Andamios de 1965 y 1971**: en Wikipedia sin cita; algunos medios lo repiten.
- **Zona del Trapecio**: la orden de la Corte Suprema es de 1996 o 1997 según la fuente; el texto no da el año. 10.400 km² sí coincide.
- **Mascarillas de barro**: Wikipedia (sin cita en esa frase); su uso es conocido, pero no se leyó un comunicado del ASI.
- **Pozos de los cimientos** y **1633** (terraza y zócalo listos): Wikipedia *Origins* citando a Koch; no se leyó a Koch.
- **Volúmenes de la mezquita y la casa de huéspedes**: sin medidas con fuente; sacarlas de un plano o de foto.
- **Cámaras, `framingX`, tono del canal y fuerza del reflejo**: puestos sin ver la escena; afinar con `npm run dev`.
- **Mil elefantes** y **andamio de ladrillo**: dudosos; quedan fuera del texto.

## 9. SEO

Se llena en la fase C (ART-DIRECTION §7), después de que Jesús apruebe la página construida.

- **Title** (60 caracteres o menos, monumento + ciudad + "3D", termina en "— Civitas"): en `The Taj Mahal in 3D — Civitas` · es `El Taj Mahal en 3D — Civitas` (sin ciudad, como las demás).
- **Meta description** (140 a 160 caracteres, qué hace el visitante con el monumento, sin hablar de la técnica): en `Why do the Taj Mahal’s minarets lean? Watch the tomb go up in mirrored pairs along its axis from 1632, and find the one piece that breaks the symmetry.` (151) · es `¿Por qué se inclinan los minaretes del Taj Mahal? Mira cómo se construyó en pares de espejo desde 1632 y encuentra la pieza que rompe la simetría.` (146). Búsqueda principal: los minaretes inclinados (hueco en en y es); secundaria: cómo se construyó.
- **Imagen OG**: elegida C (cap. 2, t 0,88, minaretes inclinados con zoom 1,5 vía `frame` en `MOMENTS`); candidatas descartadas: (cap. 4 t 0,8 cenotafio · prólogo t 1 tumba con reflejo · cap. 2 t 0,88 minaretes inclinados). Al elegir: añadir a `MOMENTS`, ajustar `ogImageAlt` en/es y correr `npm run build && npm run og && npm run build`.
