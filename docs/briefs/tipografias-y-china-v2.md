# Tipografías de las 10 ciudades y Ciudad Prohibida v2

Estado: `propuesta` (2026-12-02). Nada de esto está implementado; Jesús elige.

Visto sobre capturas reales de las 10 páginas (`npm run dev`, 1440×900), muestras de cada fuente candidata renderizadas sobre el
fondo propuesto y una foto de referencia del Salón de la Armonía Suprema a pleno sol (Wikimedia Commons, "Hall of Supreme Harmony
(20241127120000).jpg"), de la que se midieron los tonos.

## 0. El diagnóstico en una línea

Atenas y Roma se sienten propias no por la fuente sino porque **el título está escrito como lo escribe el lugar**: en su alfabeto
(`ΠΑΡΘΕΝΩΝ`) o con su convención de inscripción (`COLOSSEVM`, V por U). La Ciudad Prohibida escribe "Forbidden City" en las latinas
de Noto Serif TC, que son una serif de libro cualquiera: la parte china de la fuente nunca se ve.

**Regla propuesta para ART-DIRECTION §7:** si el lugar tiene escritura propia, el título va en ella y el nombre en inglés pasa al
subtítulo (como Atenas). Si el lugar escribe en latín, la fuente sale de la letra del lugar y de la época del monumento.

## 1. Tipografía del título, ciudad por ciudad

| Ciudad | Actual | ¿Propia? | Propuesta 1 (recomendada) | Propuesta 2 |
|---|---|---|---|---|
| Atenas | GFS Didot, `ΠΑΡΘΕΝΩΝ` | **Sí.** El nombre en su alfabeto | Se queda | — |
| Roma | Cinzel, `COLOSSEVM` | **Sí.** Capitales de la columna de Trajano y V por U | Se queda | — |
| París | Bodoni Moda cursiva, `La Tour Eiffel` | **Sí.** Nombre en francés y didona, la letra de la prensa y la moda parisinas del siglo XIX | Se queda | — |
| Nueva York | Libre Caslon Display, `Liberty Enlightening the World` | **Sí.** Caslon imprimió la Declaración de Independencia; el título es el nombre oficial de la estatua | Se queda | — |
| San Francisco | Jost 500, `Golden Gate Bridge` | **A medias.** Futura es alemana y hoy se lee "app"; además es casi gemela de la Gabarito de Río (ver capturas) | **League Gothic**, en mayúsculas: la gótica condensada estadounidense (Alternate Gothic, 1903) de los periódicos y carteles de los años 30; alta y angosta como las torres | **Overpass 700**: la Highway Gothic de las señales viales de EE. UU.; el puente es la carretera 101 y sus letreros están en esa letra |
| Guiza | Rokkitt 600, `Akhet Khufu` | **No.** La razón (las "Egyptian" del siglo XIX) es un juego europeo; se lee cartel del oeste | **Noto Sans Egyptian Hieroglyphs**: `𓈌𓐍𓅱𓆑𓅱` (*Akhet Khufu*, "Horizonte de Keops") y subtítulo *The Great Pyramid of Giza*. Es el mismo gesto que `ΠΑΡΘΕΝΩΝ`: escritura real, no disfraz. Ojo: los signos son de trazo fino y un solo peso, se ven como grabado; verificar la grafía con un egiptólogo o fuente académica | Dejar Rokkitt (el juego tipográfico sigue siendo válido, solo se lee menos) |
| Río de Janeiro | Gabarito 600, `Cristo Redentor` | **A medias.** Geométrica genérica; la razón (fundidora carioca) no se ve en la letra | **Federo**: art déco de los años 20; el Cristo (1931) es la gran estatua art déco del mundo, la letra es de su estilo y su década | **Poiret One** en mayúsculas: déco geométrica más fina y elegante; frágil en tamaños pequeños (la ficha) |
| Djenné | Alkalami 400, `Djenné` en latinas | **A medias.** El alma de Alkalami es su árabe (estilo de África occidental, de los manuscritos de Djenné y Tombuctú); sus latinas parecen una serif gruesa cualquiera | **Alkalami en árabe**: `جامع جنّي` (o solo `جنّي`), subtítulo *The Great Mosque of Djenné*. Cero costo: la ficha ya baja el árabe. Verificar la grafía | Dejar las latinas |
| Taj Mahal | Gulzar 400, `Taj Mahal` en latinas | **A medias.** Gulzar es un *nastaliq*, la escritura de la corte mogola; en latín se pierde todo lo que la hace propia | **Gulzar en urdu**: `تاج محل`, subtítulo *The Taj Mahal* (en la muestra se ve al nivel de `ΠΑΡΘΕΝΩΝ`). Cero costo: la ficha ya baja el urdu | Dejar las latinas |
| Ciudad Prohibida | Noto Serif TC 600, `Forbidden City` en latinas | **No.** Ver §0 | **Ma Shan Zheng**: `紫禁城` en *kaishu* de pincel grueso, el peso y el carácter de las placas doradas de los salones (太和殿) | **LXGW WenKai TC 700**: `紫禁城` en *kaishu* regular, más sereno y de libro; menos drama, igual de correcta |

Todas las propuestas están en `@fontsource` con OFL 1.1 (comprobado en npm el 2026-12-02).

### China en detalle

- **Por qué kaishu y no otra:** la *kaishu* (escritura regular) es la de la corte y la de las placas de los salones. Zhi Mang Xing
  (*xingshu*, corrida) y Long Cang (cursiva de mano) son escritura de cartas privadas: registro equivocado para el palacio del
  emperador. Noto Serif TC 900 en chino es una Ming de imprenta legítima, pero se lee titular de periódico: descartada.
- **Ma Shan Zheng vs. WenKai:** Ma Shan Zheng tiene el peso de las placas y se reconoce a 3 metros como "caligrafía china";
  WenKai 700 es más pareja y tranquila. Las dos funcionan con el subtítulo latino en Cormorant cursiva (vistas lado a lado).
- **Caracteres:** 紫禁城 y 太和殿 son iguales en chino simplificado y tradicional, así que Ma Shan Zheng (simplificado) sirve. Recortar
  la fuente a esos glifos como ya se hace con `noto-serif-tc-name.css` (pocos KB).
- **Nunca** usar las latinas de Ma Shan Zheng ni de WenKai: son de pincel o de mano. Todo lo latino sigue en las fuentes de Civitas.
- **Composición del hero:** `紫禁城` en una sola línea (3 caracteres caben también en 390 px), a ~1,15× el tamaño del título latino
  actual, tracking 0,04em; debajo el motivo del doble alero; subtítulo *The Forbidden City* (el Salón de la Armonía Suprema pasa
  al párrafo y a la ficha). Escritura horizontal: la vertical rompería la plantilla común de §5.

### Para todas las que pasen a escritura propia (Guiza, Djenné, Taj, China)

- Título con su `lang` (`zh`, `ar`, `ur`, `egy`) y el nombre en inglés en el subtítulo, como Atenas.
- Árabe y urdu: `dir="rtl"` en el título, pero alineado visualmente a la izquierda con el kicker y el párrafo.
- Recorte de glifos como en China y Taj hoy; precargar solo ese archivo.

## 2. Ciudad Prohibida: por qué no se siente China

1. **Fondo púrpura `#26091F`.** La razón (紫, la estrella Ziwei) es intelectual: nadie asocia el morado-magenta con Pekín. Visto
   junto al amarillo limón y el rojo puro, el conjunto se lee "discoteca".
2. **Acento malaquita `#3DD6C0`.** Menta luminosa: sobre oscuro se lee neón y digital, justo lo que Civitas evita.
3. **La maqueta en cuatro colores puros** (amarillo `#E2A91C`, rojo `#B5271D`, cian `#1F7F93`, blanco `#F1EDE3`) a máxima
   saturación y a valores parecidos: se ve de Lego. Djenné y San Francisco funcionan porque son **una familia de color** con
   saturación media y el valor más claro por debajo del texto.
4. **Luz fría (`#DFE8FF`) sobre una maqueta cálida:** el amarillo se agria y el mármol blanco se vuelve lo más brillante de la
   pantalla, así que el ojo va a la terraza y no al salón.
5. **Contexto:** losas amarillas y rojas del mismo brillo que el salón, justo detrás del título.

En la foto de referencia el palacio es **cálido y análogo**: tejas ocre-naranja (`#C7874A` medido), muros rojo óxido desteñido
(`#A66F61` al sol), mármol crema (`#D7C1A5`), y entre los dos tejados una franja casi negra (`#201718`): el *qinglü* vive en sombra.

### Dos alternativas (recomendada: A)

| | A · Laca y jade (recomendada) | B · Palisandro y azurita |
|---|---|---|
| Idea | El fondo es el rojo de los muros cuando cae la noche: la maqueta vive en su propio color (el principio de Djenné). El acento frío es el verde del par rojo-verde con que el palacio pinta columnas y vigas | Conserva la historia de 紫 pero en el morado-café del palisandro *zitan*, la madera de los muebles de la corte Ming y Qing, no en magenta. Acento: el azul de las placas (*shíqīng*) |
| Fondo | Laca nocturna `#2A0B0A` (L 0,8 %) · suelo `#210808` | Palisandro `#26121A` (L 0,9 %) · suelo `#1E0E15` |
| Acento (un solo valor) | Jade `#58C48A` | Azurita `#3FA7D0` |
| Texto `#EDE7DA` sobre el fondo | 14,8:1 | 14,4:1 |
| Texto al 70 % | ≈ 8,1:1 | ≈ 7,8:1 |
| Acento sobre el fondo | **8,4:1** | **6,5:1** |
| ΔE76 fondo más cercano | Guiza 14,0 · Globo 17,5 | Globo 12,4 · París 12,5 |
| ΔE76 acento más cercano | Nueva York 15,0 (más amarillo y más saturado que el verdigrís) | Djenné 16,5 |
| Luz principal | Neutra cálida `#FFF1DE` (reflectores del palacio), misma posición e intensidad | Luna fría pero menos azul `#E3EAF6` |
| Relleno y contraluz | Cielo frío `#7F8FB0` a 0,38 y contraluz fría `#B8C8E8` a 0,12 desde el norte (la Polar) | Contraluz cálida `#F0B070` a 0,25 desde el sur: los faroles del palacio |
| Ambiente | **Nieve fina solo dentro del haz** (el polvo pasa a copos: `#F4F1EA`, tamaño ×2, caída lenta): la imagen de la Ciudad Prohibida que se vuelve viral cada invierno. Se quedan las estrellas y la Polar | Estrellas y la Polar; sin nieve. Bruma tenue a ras del patio |
| Riesgo | El rojo de los muros contrasta poco con el fondo (2,9:1): la línea de tinta lo sostiene; las tejas sí resaltan (6,3:1) | Fondo a 12,4 del globo, por debajo del mínimo informal de 13 que traen las otras ciudades |

En las dos, el acento y las tejas tienen luminancia parecida (contraste 1,0-1,3) pero tono opuesto (ΔE 67-92); como el resto se
atenúa con `DIM` cuando el acento marca algo, se separan bien. Mantener ese `DIM`.

## 3. Paleta de la maqueta (tintes, para las dos opciones)

Principio tomado de Djenné y San Francisco: una familia de color dominante (aquí rojo y ocre, análogos), saturación media, el
valor más claro por debajo del texto, y lo único frío y vivo es el acento.

| Pieza | Actual | Propuesto | Por qué |
|---|---|---|---|
| Tejas (`tile`, `ridge`, bestias) | `#E2A91C` | `#C98B3E` | Ocre-naranja de la teja vidriada medida en la foto; deja de ser amarillo limón |
| Muros (`vermilion`) | `#B5271D` | `#9B4536` | Rojo óxido; el bermellón puro grita |
| Columnas (`column`) | `#BD2F20` | `#A23B2E` | Un poco más vivo que el muro (son de laca), sin llegar al rojo puro |
| Puertas (`door`) | `#7D1D15` | `#5E2620` | Más oscuro, que se lea como hueco |
| Friso entre tejados (`frieze`, qinglü) | `#1F7F93` | `#2A4D4A` | Verde tinta: en la realidad esa franja está en sombra; el cian plano era el mayor ruido de la maqueta |
| Ménsulas (`brackets`, qinglü) | `#1F7F93` | `#2F5566` | Azul tinta: la otra mitad del *qinglü*, apenas distinta del friso |
| Placa (`plaque`) | `#1D3B63` | `#26338A` | El azul ultramar real de la placa (medido `#2B349A`); es diminuta y es la única nota azul |
| Mármol (`marble` / `marbleMid` / `marbleTop`) | `#F1EDE3` / `#E8E3D7` / `#F6F3EC` | `#D6C7AF` / `#CBBDA6` / `#DDD0BA` | Crema gastado, como en la foto; deja de ser lo más brillante de la escena (11,0:1 sobre el fondo A en vez de 15,6) |
| Pedestal (patio) | `#7D7770` | `#6B6763` | Gris de adoquín del patio, más bajo para que no gane la mitad inferior del cuadro |
| Contexto: muros (`wall`) | `#8A2A22` | `#6E3329` | Más oscuro y desteñido que el salón |
| Contexto: tejados (`roof`) | `#B88B1A` | `#8A6537` | Ocre apagado: se lee teja, no compite con el salón |
| Contexto: bases (`base`) | `#A9A398` | `#8A8378` | Piedra en sombra |
| Contexto: nuevo, zócalo de ladrillo | — | `#4A403A` | Ver §4 |
| Contexto: nuevo, caballete | — | `#6B5230` | Ver §4 |

Niebla: probar `far` de 520 a ~420 para que los techos del fondo se disuelvan antes en la laca.

## 4. Casas de contexto menos básicas (sin salirse del presupuesto)

Hoy cada casa es una caja y una pirámide cuadrada estirada: sin caballete, se lee carpa, y las posiciones al azar se leen pueblo.
En orden de impacto:

1. **Tejado chino de verdad:** cambiar la pirámide por una sola geometría unitaria de tejado a cuatro aguas *con caballete* (el
   caballete ocupa ~la mitad del largo) y faldones **cóncavos** (2-3 tramos por faldón que se curvan hacia arriba en el alero).
   Reemplaza a la pirámide en el mismo lote: cero draw calls nuevos. Es el cambio que más "China" da.
2. **Alero más ancho:** sobresale 4-5 m por lado en vez de 1,5, y el tejado un poco más bajo. La sombra del alero sobre el muro es
   la mitad de la silueta china.
3. **Plataforma de piedra** bajo cada casa: caja baja 2 m más ancha que el muro, en `base`. Va al lote de cajas que ya existe.
4. **Dos tonos en el muro:** zócalo de ladrillo gris `#4A403A` en el tercio de abajo y rojo arriba, más una franja oscura de
   sombra en lo alto del muro bajo el alero. Dos cajas más por casa, mismo lote.
5. **Caballete:** una caja delgada `#6B5230` a lo largo de la cumbrera. Mismo lote.
6. **Muros de patio:** muros rojos largos (≈ 1,2 m de ancho, 7-9 m de alto, con remate de teja) que cierran las casas en patios
   (*siheyuan*) y dejan calles entre ellos. Es lo que hace que se lea palacio y no casas sueltas. Mismo lote de cajas.
7. **Orden imperial, no azar:** quitar el `random()` de posiciones; cuadrícula norte-sur estricta, simétrica respecto al eje, con 3
   tamaños fijos (salón lateral, pabellón, galería). El azar se puede quedar solo en saltarse alguna casa lejana.

Costo: ~5 cajas y 1 tejado por casa en los 2 lotes actuales; sigue en 2 draw calls para todo el contexto.

## 5. Qué evitar

- Morado, magenta y cualquier "neón" sobre oscuro en esta ciudad.
- Colores puros en la maqueta: ningún tinte con la saturación al máximo; el acento es lo único vivo.
- Latinas "chinescas" o de pincel para texto latino (eso sí sería disfraz).
- *Xingshu* y cursivas de mano para el título: no son la letra de la corte.
- Escritura vertical en el hero.
- Que el mármol o el contexto brillen más que el salón.

## 6. Recursos generados

No aplica: todo sale de la maqueta en código y de las fuentes.

## 7. Guiza y Djenné: acento y ambientación nuevos (propuesta 2026-12-02)

Visto sobre capturas del build actual (1440×900, hero y capítulo 5 de cada una). Contrastes WCAG y ΔE76 (Lab) medidos con
script, contra los 10 acentos vigentes (China ya con jade `#58C48A`) y el ámbar del hub `#E8A33D`. Texto de Civitas `#EDE7DA`.
Yeso luz `#F4EFE6`; barro luz `#C8A57E` y barro medio `#9C7A58`.

### 7.1 Guiza: se quedan el fondo, la luz y la arena; cambia el acento

**Por qué el azul egipcio `#5B8FD9` no funciona:**
- Es un azul aciano (tono ~215°), el mismo de los enlaces y de la selección en los programas. Es lo único frío en una escena
  de arena y amanecer, así que en el capítulo 5 los bloques que se caen parecen objetos seleccionados en un editor 3D, no piedra.
- El pigmento real es más profundo y más verdoso. Este valor no se parece al azul de Egipto.
- Tiene la misma luminosidad que el yeso con luz (1,5:1 sobre yeso medio), así que en la maqueta solo se separa por el tono.
- Djenné también usa un azul (ΔE 26 entre los dos), y las dos ciudades de tierra terminan con la misma firma.

| | G1 · Turquesa del Sinaí (recomendada) | G2 · Granito de Asuán |
|---|---|---|
| Texto, kicker, CTA, línea de tiempo | `#4BB8B9` · **7,2:1** sobre `#241A0C` | `#E39A93` · **7,6:1** |
| Maqueta (más hondo, como la separación de SF) | `#1F8A8C` · 3,6:1 contra el yeso luz (se separa por luminosidad y por tono) | `#A85A5A` · 4,3:1 contra el yeso luz |
| ΔE con el acento más cercano | Nueva York 18,4 · China 33,1 · el resto más de 65 | Atenas 31,3 · Roma 34,7 · SF 44 |
| Razón cultural | La *mefkat*. Khufu mandó expediciones a Wadi Maghara (Sinaí) por turquesa y cobre, y allá quedó su relieve en la roca. Hathor era la "Señora de la Turquesa". Es el color de la fayenza: turquesa sobre arena es la paleta que cualquiera reconoce como Egipto | El granito rojo que se bajó 800 km por el Nilo para la Cámara del Rey y su sarcófago. Cuenta el capítulo 5 (el corte), y su rosa es el del amanecer (*Akhet*) |
| Riesgo | Es la más cercana a Nueva York, pero es más azul y más fría que el verdigrís. Queda a la misma distancia que ya se aceptó entre China y Nueva York (15,0) | Es cálido sobre cálido: en la maqueta depende del valor hondo. Es la más cercana a la terracota de Atenas |

Si en pantalla la turquesa se ve "piscina", bajar la saturación hacia `#5AB3AE` antes de cambiar de opción.

### 7.2 Djenné: ambientación y acento nuevos

**Qué falla hoy (capturas):**
1. **El fondo oliva `#1B200C`** queda a ΔE 7,0 del verde del Taj (`#0B1C0E`), que llegó después: en el globo son dos verdes
   seguidos. Además, oliva y barro son los dos amarillentos, así que el barro se ve sucio, café sobre caqui, y no cálido sobre frío.
2. **El agua `#8EC3F0`** es un celeste pastel de interfaz. El motivo *toron* y el kicker en celeste se despegan de la escena, y
   es la misma familia que el azul de Guiza.
3. **La luz alta de media mañana** aplana todo. Las sombras son cortas, la fachada se lee como una caja con puntos y los *toron*
   no proyectan las sombras largas que hacen la imagen de la mezquita. Tampoco es la hora del *Crépissage*: la gente se reúne de
   madrugada y la señal la da el maestro albañil con la primera bola de barro (Google Arts & Culture, *A Day in the Life at the
   Great Mosque of Djenné*).

Las dos opciones mantienen la maqueta en tres tonos de barro, el color mojado `#6E5038`, la tinta y el toon.

| | D-A · Alba del *Crépissage* (recomendada) | D-B · La víspera junto al Bani |
|---|---|---|
| Idea | La hora real del rito. La qibla mira al este, así que el primer sol pega de frente en las tres torres y cada *toron* tira una sombra larga | La noche de fiesta de antes (nadie duerme hasta que termina el *Crépissage*). La historia va de noche y, en el capítulo del *Crépissage*, amanece |
| Fondo · suelo | Ciruela de bruma `#381A2E` (L 1,8 %) · `#2C1424`. El cielo de madrugada se ve malva a través del polvo de la estación seca | Noche del Bani, verde azulado `#102B30` (L 2,1 %) · `#0B2024` |
| ΔE fondo más cercano | China 15,4 · París 15,9 (el hueco más libre que queda en la paleta de fondos) | Roma 10,6 · Nueva York 11,2 (pasa, más justo) |
| Texto sobre fondo | 12,6:1 | 12,1:1 |
| Barro sobre fondo (luz · medio) | 6,7:1 · 3,9:1 | 6,5:1 · 3,8:1 |
| Acento (un solo valor) | Verde arroz `#B4D65E` · **9,4:1** | Orquídea de *bazin* `#D98AB5` · **5,9:1** (en la maqueta, más hondo: `#9C3F72`, 2,7:1 contra el barro luz) |
| ΔE acento más cercano | París 31,9 · China 39,0 (amarillo verdoso contra verde azulado) | Granito G2 26,8 si se eligen juntos; el resto más de 49 |
| Razón del acento | El arroz del delta: la cascarilla va mezclada en el *banco* del revoque, y los arrozales rodean la isla. Además es el complementario del barro bajo luz rosada: lo único frío y vivo | El *bazin* teñido de Malí, la ropa de fiesta con la que la gente sale al rito. Contra la luna, el barro se desatura y el rosa es lo único cálido y vivo |
| Luz principal | Sol bajo y rasante desde el este (elevación ~20-25° contra ~45° de hoy), `#FFC9A0` rosado cálido. Sombras largas de los *toron* sobre la fachada | Luna alta y fría `#DCE6F2`, más baja de intensidad. En el capítulo del *Crépissage* pasa a `#FFC9A0` y baja hacia el este (el amanecer, en ~1,2 s, `power2.inOut`) |
| Relleno y contraluz | Cielo malva `#8A6A8C` a ~0,3. Contraluz neutra malva `#C8B4C8` a 0,06 (el comentario del config advierte que una contraluz fría pinta una franja azul en el piso) | Cielo `#5E7A80` a ~0,3. Faroles cálidos `#F0A860` a 0,2, bajos, desde el lado del mercado |
| Efecto atmosférico | **Bruma seca rosada a ras del suelo** (la técnica de la neblina de Roma, en cálido `#C89AA0` y baja opacidad) más polvo en el haz `#FFD2B0` | Estrellas tenues (el cielo seco del Sahel) y polvo fino frío en el haz. Al amanecer el polvo se calienta |
| Qué gana | La imagen más reconocible de Djenné (la fachada este con sombras de puercoespín), a la hora real del rito, sin código nuevo de escena | Un cambio de luz dentro de la historia, que se puede grabar en video corto, y el contraste más fuerte entre barro y fondo por la temperatura |
| Riesgo | El fondo es de la familia del morado que se le sacó a China. Aquí está apagado y tirando a café, y el barro le gana; si se lee "discoteca", bajar a `#30192A` | El fondo queda más cerca de Roma y Nueva York; la orquídea puede verse dulce. Es un poco más de trabajo (pasar la luz de noche al amanecer) |

**Combinaciones:** G1 + D-A es la recomendada: turquesa contra verde arroz queda a ΔE 65 y cada ciudad tiene una familia de
color propia. G2 + D-B funciona, pero el granito y la orquídea quedan a ΔE 26,8: los dos rosas se parecen.

### 7.3 Qué evitar en estas dos

- Otro azul en cualquiera de las dos: ya hay dos ciudades de tierra con azul, y ese es el problema.
- Que el acento iguale la luminosidad de la superficie que marca. En Guiza va el valor hondo en la maqueta; en Djenné el verde va
  más claro que todo el barro.
- Luz alta y pareja en Djenné: sin sombras largas, los *toron* desaparecen.
- Saturar la bruma o el fondo ciruela hasta que se lean neón.
