# Brief: Cristo Redentor (Río de Janeiro)

Estado: `aprobación 3 dada (2026-11-28)`; ciudad construida; SEO fase C hecha
Aprobado por: Jesús (identidad A · Braços abertos; figura como GLB esculpido, excepción como Nueva York) · Fecha: 2026-11-28
Aprobación 2 (2026-11-28): brief completo, con los niveles equidistantes y los brazos sin vigas, y el GLB esculpido de Sketchfab (excepción como Nueva York).
Aprobación 3 (2026-11-28): página construida aprobada por Jesús.
Decidido por Jesús (2026-11-28): no se le escribe al Santuário por el uso de imagen; se publica y se responde si hay reclamo (§4, "Riesgo de derechos").

Monumento 7 de 10. Reemplaza a Machu Picchu (descartado el 2026-11-27 porque se leía como paisaje y no como objeto). Lección
aplicada en todo el brief: **la figura es el objeto**. Nada de montaña; el Corcovado solo se sugiere con nubes a ras del pedestal.
La silueta en cruz se reconoce en yeso, sin color, desde cualquier pantalla.

## 0. La marca (método de design-principles)

- **Sector**: atlas cultural; aquí, el monumento más reconocible de Sudamérica y una imagen religiosa viva (es santuario católico).
- **Público**: visitante curioso que llega por redes o por búsqueda, sobre todo en el teléfono; mitad en español.
- **Tono**: sereno, artesanal, sorprendente.
- **Promesa**: "no sabía que casi fue otra estatua, ni que su piel son triángulos de piedra pegados a mano".
- **Acción**: recorrer la historia y abrir Explore.

## 1. Identidad (ART-DIRECTION §4)

**Elegida: A · Braços abertos** (2026-11-28). La opción B (Pedra-sabão) se descartó; su momento, el mosaico, queda como capítulo 3.

> **Revisión 2026-12-01 (Jesús):** el acento tiene que evocar el lugar. Fuente **Gabarito** 600 (`@fontsource/gabarito`), fondo azul del globo de la bandera `#0A1838`, acento **amarelo canarinho** `#FFD500` (12,3:1). Los tonos de `rioConfig.ts` que salían del vino pasaron a azul. La tabla de abajo es la identidad original (histórico).

| | A · Braços abertos |
|---|---|
| Fuente de títulos | **Poiret One** 400 (`@fontsource/poiret-one`, OFL 1.1, latin + latin-ext: tildes, ñ, ã, ç) |
| Título de la página | `Cristo Redentor` (subtítulo *Christ the Redeemer*) |
| Fondo (`ground`) · suelo | Noche de quaresma `#1F1119` · `#180D13` (L 0,8 % y 0,5 %) |
| Acento (un solo valor) | Quaresmeira `#A97BDD`: 5,7:1 sobre el fondo, 5,9:1 sobre el suelo; sin `accentStrong` |
| Motivo | Nuevo: **pregas**, una línea horizontal con cinco verticales de largo desigual (los pliegues rectos del manto) |
| Luz y ambiente | Hora azul: foco cenital frío y neutro; relleno cálido y bajo desde el pie (el resplandor de la ciudad bajo las nubes) que tiñe la cara inferior de las nubes |
| Momento compartible | **Los brazos se abren**: el dibujo de 1923 (Cristo con globo y cruz, silueta cerrada) se redibuja en la cruz de brazos abiertos y el yeso llena el dibujo (capítulo 1) |
| Razón | El cambio de diseño es el dato que casi nadie conoce y se ve en 6 s: de una silueta cerrada y recargada a una cruz abierta. El Santuário describe la estatua como art déco (formas simplificadas, líneas del manto); Poiret One es una grotesca geométrica "con un toque de art déco" (descripción de su diseñador) y su trazo fino se lee como dibujo de taller, el de los yesos de Landowski. La quaresmeira es un árbol de la Mata Atlántica de flor morada que debe su nombre a la Cuaresma. |

### Contra los criterios de §7 (medido)

- **Fuente**: en `@fontsource`, OFL, con latin-ext; primera déco de Civitas, distinta de Didot, Cinzel, Bodoni, Caslon, Jost, Rokkitt
  y Fraunces. Renderizada con título, kicker y un titular en español (`¿`, `ñ`, tildes): bien. Solo tiene peso 400 y es fina:
  titulares de capítulo nunca por debajo de 28 px; revisar en 1366×768 y 390×844.
- **Fondo** `#1F1119` (ΔE76): Atenas 12,6 · Roma 10,0 · París 9,7 · Nueva York 13,6 · SF 11,6 · Guiza 14,6 · globo 9,2. Primer
  vino de Civitas (París es violeta azulado).
- **Texto `#EDE7DA`**: 14,8:1; `text-muted` (70 %) sigue por encima de 7:1.
- **Acento** `#A97BDD`: luminancia 28 % contra 87 % del yeso luz (2,8:1 sobre yeso luz; 1,5:1 sobre yeso medio). Es el mismo caso
  que el azul de Guiza: se lee por tono, por ser lo único morado. Acento más cercano: el azul egipcio (ΔE 32).
- **Color fuera de §6**: ninguno. La maqueta es yeso; la fase de concreto usa el yeso medio que ya existe; nubes y rayo son aire y
  luz (`SKY_LAYER`), como la neblina de Roma.
- **Sin cursiva.**

### Referencias usadas

- *Revista da Semana*, 1 de septiembre de 1923, reproducida por el Santuário (página Curiosidades): el primer proyecto, Cristo con
  globo en la mano derecha y una cruz alta apoyada en la izquierda, sobre un pedestal octogonal escalonado. → Principio: el primer
  diseño es una silueta cerrada y pesada; el final, abierto y simple. El momento compartible cuenta ese paso. **Es también la
  plantilla del dibujo del capítulo 1** (§4).
- Detalle del mosaico (Gustavo de Oliveira, 2010, colección de la Arquidiócesis en Google Arts & Culture, en Curiosidades):
  triángulos irregulares con juntas oscuras, algunos saltados. → Principio: el mosaico es un dibujo de líneas; con la tinta de
  Civitas se cuenta como trama, no como color.
- Interior (*Olhar do Redentor*, en Curiosidades): planos de concreto y el corazón por dentro. → Principio: el esqueleto es una
  pila de pisos, no una torre de hierro como el pilón de Eiffel en NY; se dibuja por niveles.

### Inicio (hero), borrador

- Kicker (mono, acento): `RIO DE JANEIRO · 1922–1931`
- Título (Poiret One): `Cristo Redentor` · motivo: pregas
- Subtítulo (cursiva de lectura): *Christ the Redeemer*
- Párrafo (borrador): "The first design held a globe and a cross. It changed until the arms became the cross. Watch it drawn,
  carved in Paris and dressed in stone by hand."
- CTA: `Begin` + "or scroll ↓"

## 2. Historia: 7 capítulos

| # | id | Línea de tiempo (año · nombre) | Título (borrador, en) | Qué pasa en la maqueta | Cámara |
|---|---|---|---|---|---|
| 0 | prologue | Prologue · The maquette | Cristo Redentor | Reposo: la estatua de hoy (mosaico y pararrayos) sobre su pedestal de 8 m; nubes a ras del pedestal | Hero casi frontal (≤ 25° de giro), un poco baja, para que los brazos se lean como cruz; maqueta a la derecha |
| 1 | design | 1922–23 · The first design | A globe and a cross | La estatua desaparece; queda el pedestal. Sobre él se dibuja en acento el proyecto de 1923 (figura, globo, cruz y pedestal octogonal). Con el scroll, globo, cruz y pedestal octogonal se borran, el contorno de la figura se transforma y los brazos se abren en horizontal. Al final el contorno coincide con la silueta de la estatua. **Momento compartible** | Frontal y plana, centrada en la figura, como un dibujo sobre la mesa |
| 2 | paris | 1924–30 · Paris | Carved in plaster | El dibujo de brazos abiertos queda tenue sobre el pedestal. Al pie, sobre la base de la maqueta, llegan en trozos la cabeza y las dos manos a la escala de la estatua, y se juntan (el trozo que llega en acento); al lado aparece la maqueta de taller, diminuta | 3/4 cerca, a la altura del pedestal, mirando las piezas sobre la base |
| 3 | build | 1926–31 · Concrete and stone | A skin of soapstone | El dibujo se apaga. Suben los cuatro pilares y los 12 niveles (el nivel nuevo en acento); la figura se llena en concreto (yeso medio) de abajo arriba y, al llegar a su altura, cabeza y manos suben a su sitio; luego tiras de teselas cubren la figura por parches hasta la cara (la tira que se posa en acento) | Empieza baja junto al pedestal y sube con los niveles; para el mosaico, cerca del pecho y la cara; al final se aleja a la figura entera |
| 4 | inauguration | 1931 · 12 October | Arms open over the city | La estatua completa, sin pararrayos (llegan en 1980); el Sagrado Corazón se marca en acento y vuelve a yeso; las nubes bajan un poco | Contrapicado frontal: la cruz entera contra el fondo |
| 5 | today | 2014 · Lightning | Struck, and mended | Un rayo (luz blanca, un solo destello) cae en la mano derecha; saltan las puntas de los dedos como escombro en acento; se reponen teselas (acento → yeso) y se dibujan los pararrayos en la cabeza y las manos | 3/4 cerca de la mano derecha con la cabeza en cuadro; al reparar, se aleja a la figura entera |
| 6 | explore | You · Explore | Now, you | Vistas de Explore; la estatua de hoy | Pose libre acotada |

Cada capítulo empieza donde termina el anterior. El salto del prólogo al 1 (la figura desaparece) es el mismo recurso de Atenas,
SF y Guiza.

Texto de cada capítulo (todo con fuente en §7; ✱ = ver §8):

1. **The first design**: la idea cobró fuerza en 1922, con el centenario de la Independencia; la Iglesia lanzó una campaña
   nacional de donaciones, y ese año más de 20.000 mujeres, encabezadas por la escritora Laurita Lacerda, firmaron una petición por
   el monumento. También se pensó en el Pão de Açúcar y el Morro Santo Antônio. En el primer proyecto del ingeniero Heitor da Silva
   Costa (publicado en la *Revista da Semana* el 1 de septiembre de 1923), Cristo sostenía un globo y una cruz: lo llamaron el
   "Cristo da bola". El diseño cambió, con el dibujo de Carlos Oswald, hasta los brazos abiertos en forma de cruz.
2. **Paris**: el contrato con el escultor Paul Landowski se firmó el 3 de noviembre de 1924. En su taller de Boulogne hizo una
   maqueta de yeso de 4 m y esculpió a tamaño real solo la cabeza (3,75 m) y las manos (3,20 m); se enviaron a Río en piezas y allí
   se copiaron en concreto. Su regla: cuanto más alta la estatua, más pequeña la cabeza; el Cristo mide al menos 12 cabezas.
3. **Concrete and stone**: la obra en la cima empezó en 1926; el tren del Corcovado (abierto en 1884) subía los materiales. La
   estructura de concreto armado la calculó Albert Caquot: cuatro pilares sobre una base de 3,8 × 2,6 m, unidos en 12 niveles. La
   piel es un mosaico de pedra-sabão de Carandaí (Minas Gerais): triángulos de unos 3 cm de lado y 7 mm de espesor, pegados sobre
   tiras de lino por voluntarias; algunas escribieron en el reverso nombres de familiares.
4. **12 October**: se inauguró el 12 de octubre de 1931, día de Nuestra Señora Aparecida, con la bendición del cardenal Sebastião
   Leme y Getúlio Vargas presente. Se pagó con donaciones: no fue un regalo de Francia. En el pecho, el Sagrado Corazón mide unos
   1,30 m; dentro, el maestro de obras Heitor Levy y el fiscal Pedro Fernandes Viana dejaron un recipiente de vidrio con registros
   de sus familias.
5. **Lightning**: los pararrayos llegaron en 1980. En lo alto del pico, el INPE calcula unos seis rayos al año ✱. En enero de 2014
   un rayo dañó dedos de la mano derecha; la reparación duró hasta julio, con pedra-sabão, y se ampliaron los pararrayos. Desde 2005
   está protegida por el IPHAN (Livro do Tombo Histórico) y desde 2012 es parte del Patrimonio Mundial de la UNESCO "Paisajes
   cariocas entre la montaña y el mar".

## 3. Estado de la maqueta

Números 0..1 con nombre (`ChristState`). `setState` es una función pura del estado, como en Atenas.

| Estado | Qué hace |
|---|---|
| `sketch` | Dibujo del capítulo 1. 0 = proyecto de 1923 completo; 1 = solo el contorno de brazos abiertos. Ver "El dibujo de 1923" en §4 |
| `sketchFade` | Opacidad del dibujo (1 en el capítulo 1, 0,35 en el 2, 0 desde el 3) |
| `pieces` | Cabeza y manos a escala real llegan en trozos y se juntan junto al pedestal; aparece la maqueta de taller |
| `frame` | Suben los pilares y los 12 niveles; el nivel nuevo en acento |
| `body` | La figura se llena en concreto (yeso medio) de abajo arriba; cabeza y manos dejan la base y suben a su sitio cuando el relleno llega a su altura |
| `mosaic` | Las tiras de teselas cubren la figura por parches (orden fijo, la cara al final); la tira que se posa en acento; la figura pasa de yeso medio a yeso luz con la trama |
| `heart` | Pulso del corazón: 0 → 1 (acento) → 0 (yeso) |
| `strike` | 0-0,15 destello del rayo · 0,15-0,45 caen las puntas de los dedos (escombro en acento que se desvanece) · 0,45-0,75 teselas repuestas en acento → yeso |
| `rods` | Pararrayos dibujados como líneas finas (0 → 1) |

Valores por capítulo (inicio → fin; "=" no cambia):

| Estado | 0 prologue | 1 design | 2 paris | 3 build | 4 inauguration | 5 today | 6 explore |
|---|---|---|---|---|---|---|---|
| `sketch` | 0 | 0 → 1 | 1 | 1 | 1 | 1 | según vista |
| `sketchFade` | 0 | 1 | 1 → 0,35 | 0,35 → 0 (primer 10 %) | 0 | 0 | según vista |
| `pieces` | 0 | 0 | 0 → 1 | 1 | 1 | 1 | 1 (ocultas: ya están en la figura) |
| `frame` | 1 (oculto dentro) | 0 | 0 | 0 → 1 (0-0,35) | 1 | 1 | según vista |
| `body` | 1 | 0 | 0 | 0 → 1 (0,35-0,65) | 1 | 1 | 1 |
| `mosaic` | 1 | 0 | 0 | 0 → 1 (0,65-1) | 1 | 1 | 1 |
| `heart` | 0 | 0 | 0 | 0 | 0 → 1 → 0 | 0 | 0 |
| `strike` | 1 (reparado) | 0 | 0 | 0 | 0 | 0 → 1 | 1 |
| `rods` | 1 | 0 | 0 | 0 | 0 | 0 → 1 (0,7-1) | 1 |

- `strike` = 1 significa "ya reparado": la figura de hoy, sin huecos. Los huecos solo existen entre 0,15 y 0,75.
- **`prefers-reduced-motion`**: cada capítulo salta a su estado final; el rayo no destella (aparece la línea fija y tenue) y el
  dibujo se muestra ya transformado. Aun con movimiento, el rayo es **un solo destello** ligado al scroll, nunca un parpadeo
  (WCAG 2.3.1: nada que destelle más de tres veces por segundo).
- **Sin WebGL**: la historia se lee completa como texto sobre `#1F1119` (comportamiento común de Civitas).

## 4. Maqueta

### Medidas (con fuente; ✱ = §8)

- Altura total 38 m: estatua 30 m + pedestal 8 m (Santuário).
- Cabeza 3,75 m; manos 3,20 m; maqueta de taller 4 m (Landowski).
- Proporción: al menos 12 cabezas de alto (Landowski).
- Estructura: cuatro pilares en los vértices de un rectángulo de 3,8 × 2,6 m, un poco inclinados hacia la cabeza y más delgados al
  subir, unidos por vigas que forman 12 niveles con losas que siguen la sección de la estatua en cada altura (IPHAN, proceso
  1478-T-01).
- Teselas: triángulos equiláteros de 3 cm de lado y ~7 mm, sobre lino (IPHAN, proceso 1478-T-01).
- Corazón: ~1,30 m (Santuário).
- Envergadura: ~28 m ✱ (sin fuente oficial; manda la proporción del GLB).
- Pedestal: 8 m de alto (Santuário); planta y molduras ✱ (sin plano oficial; se toman de fotos).

### Escala y pedestal

- **Escala 1:150**: 25 cm de alto con el pedestal; la estatua, 20 cm. En el mundo 3D se trabaja en metros reales, como el GLB de
  NY (pies en y = 0, mirando a +z); la escala solo sale en la ficha.
- **Pedestal del monumento** (8 m, en código): bloque de planta casi cuadrada con esquinas achaflanadas, zócalo y cornisa
  simples, sin relieves (los relieves de la vida de Cristo que Landowski proyectó para la base no se hicieron, según la colección
  Landowski). Una puerta baja en la cara frontal (la capilla está dentro del pedestal, Santuário). Se apoya en el pedestal común
  de piedra de Civitas (`Exhibit`), que hace de mesa del museo.
- **Sin terreno**: nada de roca, mirador ni barandas. Entre el pedestal del monumento y el de Civitas solo están las nubes.

### Nubes (ambiente, no terreno)

- Un anillo de niebla a la altura del tercio inferior del pedestal del monumento: degradado en shader con ruido suave que se
  desplaza lento, en `SKY_LAYER` (como la neblina de Roma; nunca `CanvasTexture`).
- Color: el del fondo, más claro por abajo con el relleno cálido (la ciudad iluminando las nubes desde abajo); arriba se funde en
  `#1F1119`.
- Por capítulo: densas en el prólogo y el 5; casi abiertas en el 1 y el 2 (la mesa de dibujo y las piezas tienen que verse);
  bajan en el 4 para dejar la cruz entera.
- En móvil quedan en el borde inferior de la mitad de la maqueta; no pueden tapar el texto.

### Piezas → primitiva → instancias → estado

| Pieza | Cómo | Draw calls | Estado |
|---|---|---|---|
| Figura | GLB esculpido; un atributo por vértice con la región (cabeza, mano derecha, mano izquierda, cuerpo, corazón, puntas de los dedos de la mano derecha) y la altura normalizada | 1 | `body`, `mosaic`, `heart`, `strike` |
| Cabeza y manos sueltas (capítulo 2) | Los mismos triángulos de las regiones cabeza y manos, partidos en 3-5 trozos cada una por planos, como instancias que se trasladan | 1 | `pieces`, `body` |
| Maqueta de taller (4 m) | El mismo GLB a escala 4/30, sobre un caballete simple (caja) | 1 | `pieces` |
| Esqueleto | Caja unitaria instanciada: 4 pilares inclinados y 12 losas | 1 | `frame` |
| Mosaico: tiras que llegan | ~150-200 láminas instanciadas, curvadas a la superficie por parche, con la trama | 1 | `mosaic` |
| Pedestal del monumento | Geometría fusionada (bloque, chaflanes, zócalo, cornisa, puerta) | 1 | — |
| Dibujo de 1923 y de Oswald | `LineSegments` en `SKY_LAYER` (como `EiffelDrawing.ts` de París) | 1 | `sketch`, `sketchFade` |
| Rayo | Polilínea quebrada, material sin luz, blanco `#EDE7DA`, en `SKY_LAYER` | 1 | `strike` |
| Escombro de los dedos y teselas repuestas | Triángulo instanciado | 1 | `strike` |
| Pararrayos | `LineSegments` finas | 1 | `rods` |
| Nubes | Shader de degradado en `SKY_LAYER` | 1 | — |
| Comunes (pedestal de Civitas, sombra de contacto, haz, polvo) | Marco común | 3-4 | — |

**Presupuesto: ~13-15 draw calls** en el peor capítulo (el 3, con esqueleto, figura, piezas y tiras a la vez). Las demás están
apagadas (`visible = false`) cuando su estado es 0.

### El dibujo de 1923 (cómo se hace en código)

- **Fuente del trazo**: la página de la *Revista da Semana* (1 sep 1923) que publica el Santuário (Curiosidades), imagen de 541 × 769 px: https://www.santuariocristoredentor.com.br/assets/img/paginas/img-paginas_20261029_212727_3aeeadaa.jpg (consultada el 2026-11-28; pie: "Projeto original de Heitor da Silva Costa, com a cruz e o globo"). Calcada el 2026-11-28 (contorno, globo, cruz y escalones del pedestal; coordenadas en `scripts/build-christ-sketch.mjs`). Se calca a mano en un SVG de frente,
  en tres grupos:
  1. `figure1923`: el contorno de la figura con manto, sin los objetos (una sola polilínea cerrada desde la coronilla, en sentido
     horario).
  2. `props1923`: el globo (círculo con dos meridianos y el ecuador) y la cruz (contorno de los dos maderos).
  3. `plinth1923`: el pedestal octogonal escalonado, solo los contornos principales.
- **Contorno final**: la silueta frontal del GLB, sacada en Blender con una vista ortográfica de frente y calcada al mismo SVG
  (`oswald`, polilínea cerrada desde la coronilla, horaria). Así el dibujo termina exactamente sobre la estatua.
- **Transformación** (`sketch` 0 → 1):
  - `figure1923` y `oswald` se remuestrean al mismo número de puntos (~400), con la misma salida y el mismo sentido, y se
    interpolan punto a punto. Así los brazos "salen" del manto y se abren.
  - `props1923` se borra trazo a trazo (dibujo al revés, por la longitud de la línea) entre 0 y 0,4.
  - `plinth1923` se desvanece entre 0 y 0,3; debajo queda el pedestal real.
  - La figura de 1923 se escala para que su cabeza y sus pies coincidan con los de la estatua (las proporciones de 1923 son otras;
    eso es parte de lo que se ve cambiar).
- **Plano**: las líneas van en el plano frontal de la figura (z = 0), en acento y sin profundidad, como en el boceto de París.
- **Archivo**: el SVG calcado se guarda con los datos de la ciudad (`src/cities/<ciudad>/stage/sketch.svg` o los puntos ya
  extraídos en un `.ts`); un test comprueba que `figure1923` y `oswald` tienen el mismo número de puntos.

### La estructura de 12 niveles (cómo se hace en código)

- **Pilares**: 4 cajas largas en los vértices del rectángulo de 3,8 × 2,6 m, centrado bajo el eje de la figura, que se inclinan
  hacia la cabeza y se adelgazan al subir (IPHAN). Llegan hasta el cuello.
- **Niveles**: 12 losas delgadas. La forma de cada una es la sección del GLB a esa altura, simplificada a su rectángulo envolvente
  con esquinas recortadas y reducida un 10 % para que quede dentro de la piel. Se calcula una sola vez al cargar (cortando el GLB
  por planos horizontales), como las medidas de la Libertad en `libertyFigure.ts`.
- **Separación**: los 12 niveles se reparten a la misma distancia entre el pie y el cuello ✱ (el proceso no da las alturas).
- **Brazos**: no hay fuente oficial sobre su estructura interna, así que no se inventan vigas. En `frame` solo hay pilares y
  niveles; los brazos aparecen con `body`.
- **Lectura**: con `body` = 0 el esqueleto se ve entero; al subir el relleno queda dentro de la piel (la tinta no lo dibuja) y se
  apaga al llegar `body` a 1. Solo vuelve en la vista `structure` de Explore.

### Mosaico

- **Trama**: en el shader del yeso de la figura, una red de triángulos equiláteros en coordenadas triplanares dibujada con líneas
  de tinta finas, sin color. A 1:150 una tesela real mide 0,2 mm: la trama se agranda hasta que se lea a la distancia del prólogo
  (shortcut de escala, como las ~50 bandas de Guiza).
- **Revelado**: una máscara por parches (celdas fijas sobre la figura, ordenadas de abajo arriba con la cara al final) controla
  dónde ya hay trama. Donde no hay, el yeso queda en el tono medio (concreto).
- **Tiras que llegan**: por cada parche, una lámina instanciada con la trama vuela desde fuera, se posa (en acento) y se apaga
  al encajar.

### Lo demás

- **Detalle de identidad**: la silueta en cruz, los pliegues rectos del manto, el corazón en relieve y las manos abiertas. Todo
  viene del GLB.
- **Qué marca el acento**: el dibujo (1), el trozo que llega (2), el nivel que sube y la tira que se posa (3), el corazón (4), el
  escombro y las teselas repuestas (5). Todo lo asentado vuelve a yeso.
- **Luz**: foco cenital frío y neutro; relleno cálido bajo desde el frente-abajo (la ciudad); contraluz frío leve. Polvo solo en
  el haz. Nada de color en el yeso.
- **Cámara**: cruz casi cuadrada (≈ 28 × 38 m con el pedestal), la figura más ancha de Civitas. La cruz solo se lee de frente o
  casi: en 3/4 los brazos se acortan. En móvil (390×844) cabe en la mitad superior por el ancho de los brazos. Revisar los
  capítulos 2 y 5 (cerca de la base y de la mano) en 1366×768 para que la cabeza no pase bajo el texto.
- **Por detrás** (`orbit.yaw: Infinity`): el GLB tiene espalda; el pedestal es simétrico salvo la puerta.

## 5. Plan del GLB

**Modelo**: *Christ the Redeemer*, de McKinneyPublicLibrary, en Sketchfab, **CC BY 4.0**, 195 k caras:
https://sketchfab.com/3d-models/d76206f318d14425ad12c18bf0d02ccc. Plan B: *Christ the Redeemer (Cristo Redentor)*, de parlinsitorus,
CC BY 4.0, 56 k caras: https://sketchfab.com/3d-models/157dbdb9d8654651a5e5c9af7b412398. Descartados: juang3d (brazos muy
levantados, manto mal proporcionado) y archeomatique (CC BY-NC).

Pasos (siguen el camino de `liberty.glb`):

1. **Descarga**: Jesús lo baja de Sketchfab con su cuenta (glTF). Fuente de trabajo: `docs/christ.blend`.
2. **Revisar en Blender** antes de seguir: brazos horizontales, espalda completa, corazón en relieve, manos abiertas, sin
   agujeros. Si falla algo grave, pasar al plan B.
3. **Limpiar**: quitar su pedestal, texturas y materiales (el yeso es de Civitas); unir en una sola malla; aplicar
   transformaciones.
4. **Escala y orientación**: metros reales, 30 m del pie a la coronilla, pies en y = 0, mirando a +z (como `newYorkConfig.ts`).
5. **Reducir**: Decimate hasta ~50-60 k triángulos, cuidando cara, manos y pliegues (si se pierden, subir a 70 k). Normales
   suaves recalculadas.
6. **Regiones**: grupos de vértices para cabeza, mano derecha, mano izquierda, corazón y puntas de los dedos de la mano derecha;
   se exportan como un atributo por vértice (o se calculan en carga por cajas, como hace `libertyFigure.ts`).
7. **Exportar**: `public/models/christ.glb` con compresión meshopt (el `MeshoptDecoder` ya se usa en NY); objetivo ≤ 400 KB
   (la Libertad pesa 222 KB).
8. **Comprobar**: un script como `scripts/check-liberty-glb.mjs` que falle si faltan normales, regiones o la altura de 30 m.
9. **Crédito CC BY 4.0** visible al pie de Explore, en los dos idiomas, con enlace al modelo y a la licencia, y anotado en §7:
   - en: "Statue model: McKinneyPublicLibrary (Sketchfab), CC BY 4.0"
   - es: "Modelo de la estatua: McKinneyPublicLibrary (Sketchfab), CC BY 4.0"
   - CC BY 4.0 pide indicar si hubo cambios: añadir "modified" / "modificado" (se recortó, redujo y reorientó).

**Riesgo de derechos (pendiente de Jesús, no de diseño)**: Landowski murió en 1961; su obra pasa a dominio público en 2032 (70
años). El Santuário gestiona el uso de la imagen del Cristo con una curaduría y, para proyectos culturales o educativos, pide que se
le informe la finalidad (https://www.santuariocristoredentor.com.br/uso-de-imagem). Ninguna otra ciudad de Civitas tenía esto.
Sugiero escribirles antes de publicar, sobre todo si la ciudad sale en reels de venta.

**Modelo usado (2026-11-28)**: el de McKinneyPublicLibrary se bajó con el MCP de Blender y se descartó tras revisarlo: la malla tiene una capa doble con huecos y normales invertidas (parches negros en espalda y pecho; al fusionarla con voxel remesh queda ruido). Se usó el **plan B, parlinsitorus** (55.600 caras, CC BY 4.0): limpio, con espalda completa y manos abiertas. Sin corazón en relieve: se le levantó 14 cm por código (`FIGURE.heart.relief`). Brazos simétricos tras centrarlo (±14,8 m). Pedestal quitado (corte en z = 6,35), escalado a 30 m, 50.930 triángulos, `public/models/christ.glb` con meshopt (325 KB). Fuente de trabajo: `docs/christ.blend` (en `.gitignore`, como `liberty.blend`). Crédito: parlinsitorus, "modified" / "modificado".

## 6. Explore

- **Vistas** (id · etiqueta · estado):
  - `today` · Today · la estatua de hoy, con mosaico y pararrayos.
  - `1923` · 1923 · la estatua atenuada y, delante, el dibujo del "Cristo da bola" en acento (`sketch` 0, `sketchFade` 1): las dos
    siluetas juntas.
  - `structure` · Inside · solo los pilares y los 12 niveles, con la cabeza y las manos en su sitio (`body` 0, `frame` 1).
- **Foco**: `applyExploreFocus` y `EXPLORE_FOCUS` sin cambios (yeso con acento: el caso normal).
- **Partes con ficha** (id · nombre · texto; todo verificado en §7):
  - `head` · The head: 3,75 m. Landowski la esculpió a tamaño real en su taller de Boulogne y se envió a Río en piezas.
  - `hands` · The hands: 3,20 m cada una, también esculpidas a tamaño real en París. Un rayo dañó los dedos de la derecha en 2014.
  - `heart` · The Sacred Heart: unos 1,30 m. Dentro, Heitor Levy y Pedro Fernandes Viana dejaron un recipiente de vidrio con
    registros de sus familias.
  - `mosaic` · The soapstone skin: triángulos de pedra-sabão de Carandaí (Minas Gerais), de unos 3 cm, pegados sobre lino por
    voluntarias; algunos llevan nombres en el reverso.
  - `frame` · The frame: cuatro pilares de concreto armado unidos en 12 niveles, calculados por Albert Caquot.
  - `rods` · Lightning rods: instalados en 1980 y ampliados en 2014.
  - `pedestal` · The pedestal: 8 m; dentro está la capilla de Nuestra Señora Aparecida.

## 7. Ficha del museo

- Nombre: `Cristo Redentor` (portugués)
- Leyenda (cursiva): Christ the Redeemer · Rio de Janeiro
- Líneas: 1922–1931 · Reinforced concrete, soapstone mosaic · 38 m with pedestal · Scale 1:150 · Inv. Nº 1931 · 22.9519° S · 43.2105° W

## 8. Fuentes

Oficiales y primarias, consultadas el 2026-11-27 y el 2026-11-28:

- **Santuário Cristo Redentor** (Arquidiócesis de Río), *Curiosidades*: https://www.santuariocristoredentor.com.br/curiosidades
  - 38 m = 30 m de estatua + 8 m de pedestal; obra desde 1926; inauguración el 12 oct 1931; financiada con donaciones, no fue un
    regalo de Francia.
  - Proyecto de Heitor da Silva Costa; Carlos Oswald en el dibujo de brazos abiertos; Landowski, parte escultórica y moldes de cabeza
    y manos; Pedro Fernandes Viana (fiscalización) y Heitor Levy (maestro de obras).
  - Primer proyecto con cruz y globo, "Cristo da bola" (*Revista da Semana*, 1 sep 1923, imagen reproducida); Pão de Açúcar y Morro
    Santo Antônio considerados; padre Pierre-Marie Boss.
  - Rasgos art déco; concreto armado con mosaico de pedra-sabão; voluntarias, nombres en el reverso; 1922, más de 20.000 mujeres con
    Laurita Lacerda; *O Cruzeiro*, 10 oct 1931.
  - Corazón de ~1,30 m con el recipiente de vidrio; tren del Corcovado para los materiales; capilla de N. S. Aparecida en el
    pedestal; el interior es solo para mantenimiento.
- **Santuário Cristo Redentor**, *Localização*: mapa con 22.9519° S, 43.2105° W: https://www.santuariocristoredentor.com.br/localizacao
- **Santuário / Arquidiócesis en Google Arts & Culture** (texto del libro de Mons. Maurílio Cesar Lima):
  https://artsandculture.google.com/story/_wVRd1us2c-sLg
  - Pedra-sabão de la región de Carandaí (Minas Gerais), triángulos sobre tiras de tela; 1926–1931; inauguración en el día de
    Aparecida; elegido entre las New 7 Wonders en julio de 2007.
- **Arquidiócesis de Río**, revista de los 94 años del Santuário (2025):
  https://arqrio.org.br/wp-content/uploads/2025/12/Revista-de-94-anos-Santuario-Cristo-Redentor.pdf
  - 1922, centenario y campaña nacional de donaciones; 12 oct 1931, bendición del cardenal Leme; mosaico pegado por mujeres.
- **IPHAN**, Centro Lucio Costa: disertación de Eduardo Moura (2025), que cita el proceso de tombamento 1478-T-01:
  https://www.gov.br/iphan/pt-br/unidades-especiais/centro-lucio-costa/mestrado-profissional/dissertacoes-1/arquivos/EDUARDOMOURA.pdf
  - Cuatro pilares sobre 3,8 × 2,6 m, inclinados hacia la cabeza y más delgados al subir, y 12 niveles con losas que siguen la
    sección; teselas de 3 cm y ~7 mm sobre lino, voluntarias, nombres grabados con estilete.
  - Inauguración con Getúlio Vargas; tren del Corcovado desde octubre de 1884.
  - Restauraciones: 1980 (limpieza y pararrayos), antes de ECO-92, 1999-2003 (escaleras mecánicas), 2019 (teselas sueltas).
  - Tombamento individual el 10 de marzo de 2005, Livro do Tombo Histórico; Penhasco do Corcovado tombado aparte (869-T-73).
- **Paul Landowski** (sitio de la familia): https://www.paul-landowski.com/en/?p=381
  - Maqueta de yeso de 4 m en Boulogne; cabeza de 3,75 m y manos de 3,20 m; estructura interna de Albert Caquot; teselas sobre
    bandas de tela.
- **Paul Landowski Collection** en Google Arts & Culture: https://artsandculture.google.com/story/FAWBuAa4ZltQLQ
  - Contrato del 3 nov 1924; cabeza y manos enviadas a Río en piezas y copiadas en concreto; regla de las 12 cabezas (7½ en tamaño
    natural); el proyecto de base con friso de la vida de Cristo no se hizo por falta de fondos.
- **UNESCO**, *Rio de Janeiro: Carioca Landscapes between the Mountain and the Sea* (n.º 1100, inscrito en 2012), que incluye
  "Corcovado mountain with its celebrated statue of Christ": https://whc.unesco.org/en/list/1100/
- **Agência Brasil**, 11 jul 2014: https://agenciabrasil.ebc.com.br/en/geral/noticia/2014-07/maintenance-work-christ-redeemer-done
  - Restauración terminada el 11 jul 2014; pararrayos ampliados; INPE: unos seis rayos al año.
  - Pie de foto: dedo medio de la mano derecha, la noche del 16 de enero; obra desde el 21.
- **Modelo 3D**: Sketchfab, McKinneyPublicLibrary, *Christ the Redeemer*, CC BY 4.0 (licencia y caras consultadas en la API de
  Sketchfab el 2026-11-27).
- **Identidad**:
  - Google Fonts, descripción de Poiret One ("hint of Art Deco and constructivism"): https://github.com/google/fonts (`ofl/poiretone`).
  - Fontsource API (licencia y subsets).
  - SEMIL-SP, *A quaresmeira* (nativa de la Mata Atlántica, flores moradas de febrero a abril, nombre por la Cuaresma):
    https://semil.sp.gov.br/02/15/a-quaresmeira/

## 9. Por verificar (sin fuente oficial; el texto ya lo evita o lo matiza)

- **Rayos al año**: "unos seis" viene del INPE citado por Agência Brasil; no abrí el dato del INPE. El texto dice "about six a year".
- **Dedo del rayo de 2014**: Agência Brasil dice "thumbs" en el texto y "dedo medio" en el pie de foto; otros medios hablan de
  pulgar, índice y medio. El texto dice "dedos de la mano derecha" y la maqueta rompe las puntas de los dedos, sin elegir uno.
- **Envergadura de 28 m**: solo New7Wonders y medios. No sale en el texto; la maqueta usa la proporción del GLB.
- **Planta y molduras del pedestal**: sin plano oficial; se toman de fotos. Solo los 8 m tienen fuente.
- **Altura de cada uno de los 12 niveles**: el proceso no la da; se reparten a la misma distancia (decisión de maqueta, no dato).
- **Estructura interna de los brazos**: sin fuente; no se modela.
- **Peso** (635 t, 1.145 t o 1.200 t según la fuente): no se usa.
- **"Seis millones de teselas"**: sin fuente. No se usa.
- **Gheorghe Leonida y la cara**: lo dicen Wikipedia y medios; el Santuário atribuye a Landowski los moldes de cabeza y manos. No se usa.
- **Pedra fundamental del 4 de abril de 1922**: solo en una nota de la ALESP. No se usa.
- **Padre Boss en 1859 y la princesa Isabel en 1888**: la disertación del IPHAN dice "teria sido" (1859) y la Arquidiócesis cuenta lo de
  1888; ninguno es un documento de la época. Fuera del texto.
- **Marconi y la iluminación de la inauguración**: sin fuente. No se usa.
- **Obra de 2010** (cuatro meses, patrocinio de Vale): solo prensa. No se usa.
- **Quaresmeira** es razón de identidad, no dato de la historia: SEMIL confirma lo básico.

## 10. SEO

Se llena en la fase C, después de la aprobación 3.

- **Title**: Christ the Redeemer in 3D — Civitas / El Cristo Redentor en 3D — Civitas
- **Meta description** (en): See how Christ the Redeemer was built: a 1923 drawing of a globe and a cross, plaster carved in Paris and a soapstone skin laid piece by piece.
- **Meta description** (es): Mira cómo se construyó el Cristo Redentor: un dibujo de 1923 con globo y cruz, el yeso tallado en París y una piel de piedra jabón pegada a mano.
- **Búsquedas** (SERP 2026-11-28): principal "how was christ the redeemer built" / "cómo se construyó el cristo redentor"; secundaria "what is christ the redeemer made of" / "de qué está hecho el cristo redentor".
- **Imagen OG**: el rayo cayendo sobre la mano derecha (capítulo 5, t 0,4), elegida por Jesús el 2026-11-28.

## 11. Qué evitar en este monumento

- Montaña, roca, mirador, ciudad, bahía o vegetación: el Corcovado solo se sugiere con nubes (lección de Machu Picchu).
- Verde y amarillo de bandera, samba o carnaval: Civitas habla del monumento, no del cliché del país.
- Las proyecciones de colores de hoy (campañas): son del santuario y cambian cada mes, no de la estatua.
- El mito del "regalo de Francia", el peso, los "seis millones" de teselas y Leonida (ver §9).
- Rayo de neón o azul eléctrico, o un rayo que parpadee: es un solo destello de luz blanca; el acento solo marca escombro y teselas.
- Cámaras de 3/4 cerrado en el prólogo y en el 4: si los brazos se acortan, se pierde la cruz.
- Vigas inventadas en los brazos o relieves en el pedestal: no hay fuente.

No hay recursos que generar (imagen, video): la escena es código más el GLB.
