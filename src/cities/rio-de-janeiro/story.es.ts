import type { MonumentStory } from '../types';

/**
 * Río de Janeiro: la historia del Cristo Redentor en español (misma forma que `story.ts`; los datos son los de la versión en inglés).
 * Español neutro con tú, sin hablar de la técnica.
 */
export const story: MonumentStory = {
  city: 'Río de Janeiro',
  cityLocal: 'Rio de Janeiro',
  cityLocalLang: 'pt',
  motif: 'pregas',
  hero: {
    id: 'prologue',
    year: 'Prólogo',
    name: 'La maqueta',
    kicker: 'RÍO DE JANEIRO · 1922–1931',
    title: 'Cristo Redentor',
    titleLang: 'pt',
    subtitle: 'El Cristo Redentor',
    paragraphs: ['El primer diseño sostenía un globo y una cruz. Fue cambiando hasta que los brazos se volvieron la cruz. Míralo dibujado, tallado en París y vestido de piedra a mano.'],
    cta: 'Empezar',
  },
  chapters: [
    {
      id: 'design',
      year: '1922–23',
      name: 'El primer diseño',
      kicker: '02 — El primer diseño',
      title: 'Un globo y una cruz',
      paragraphs: [
        'La idea tomó fuerza en 1922, el centenario de la independencia de Brasil. La Iglesia lanzó una campaña nacional de donaciones y ese año más de 20.000 mujeres, encabezadas por la escritora Laurita Lacerda, firmaron una petición por el monumento. También se pensó en el Pan de Azúcar y en el Morro Santo Antônio.',
        'En el primer proyecto del ingeniero Heitor da Silva Costa, publicado en la Revista da Semana el 1 de septiembre de 1923, Cristo sostenía un globo y una cruz: lo llamaron el “Cristo da bola”. El diseño siguió cambiando, con el dibujo de Carlos Oswald, hasta que los brazos se abrieron en forma de cruz.',
      ],
      facts: [
        { label: 'Ingeniero', value: 'Heitor da Silva Costa' },
        { label: 'Petición', value: '+20.000 mujeres, 1922' },
        { label: 'Publicado', value: '1 sep 1923' },
      ],
    },
    {
      id: 'paris',
      year: '1924–30',
      name: 'París',
      kicker: '03 — París',
      title: 'Tallado en yeso',
      paragraphs: [
        'El contrato con el escultor Paul Landowski se firmó el 3 de noviembre de 1924. En su taller de Boulogne hizo una maqueta de yeso de 4 m y talló a tamaño real solo la cabeza (3,75 m) y las manos (3,20 m). Se enviaron a Río en piezas y allí se copiaron en concreto.',
        'Su regla: cuanto más alta la estatua, más pequeña la cabeza. El Cristo mide al menos 12 cabezas de alto.',
      ],
      facts: [
        { label: 'Contrato', value: '3 nov 1924' },
        { label: 'Cabeza', value: '3,75 m' },
        { label: 'Cada mano', value: '3,20 m' },
      ],
    },
    {
      id: 'build',
      year: '1926–31',
      name: 'Concreto y piedra',
      kicker: '04 — La obra',
      title: 'Una piel de piedra jabón',
      paragraphs: [
        'La obra en la cima empezó en 1926; el tren del Corcovado, abierto desde 1884, subía los materiales. La estructura de concreto armado la calculó Albert Caquot: cuatro pilares sobre una base de 3,8 × 2,6 m, unidos en 12 niveles.',
        'La piel es un mosaico de piedra jabón de Carandaí, en Minas Gerais: triángulos de unos 3 cm de lado y 7 mm de espesor, pegados sobre tiras de lino por voluntarias. Algunas escribieron en el reverso los nombres de sus familiares.',
      ],
      facts: [
        { label: 'Pilares', value: '4' },
        { label: 'Niveles', value: '12' },
        { label: 'Teselas', value: '~3 cm' },
      ],
    },
    {
      id: 'inauguration',
      year: '1931',
      name: '12 de octubre',
      kicker: '05 — La inauguración',
      title: 'Brazos abiertos sobre la ciudad',
      paragraphs: [
        'Se inauguró el 12 de octubre de 1931, día de Nuestra Señora Aparecida, con la bendición del cardenal Sebastião Leme y con Getúlio Vargas presente. Se pagó con donaciones: no fue un regalo de Francia.',
        'En el pecho, el Sagrado Corazón mide unos 1,30 m. Dentro, el maestro de obras Heitor Levy y el fiscal Pedro Fernandes Viana dejaron un recipiente de vidrio con registros de sus familias.',
      ],
      facts: [
        { label: 'Inaugurado', value: '12 oct 1931' },
        { label: 'Altura', value: '38 m con pedestal' },
        { label: 'Pagado con', value: 'Donaciones' },
      ],
    },
    {
      id: 'today',
      year: '2014',
      name: 'El rayo',
      kicker: '06 — Hoy',
      title: 'Golpeado y reparado',
      paragraphs: [
        'Los pararrayos llegaron en 1980. En lo alto del pico cae un rayo unas seis veces al año. En enero de 2014 uno dañó dedos de la mano derecha; la reparación duró hasta julio, con piedra jabón, y se ampliaron los pararrayos.',
        'Desde 2005 la estatua está protegida por el IPHAN y desde 2012 es parte del Patrimonio Mundial de la UNESCO «Paisajes cariocas entre la montaña y el mar».',
      ],
      facts: [
        { label: 'Pararrayos', value: '1980' },
        { label: 'Reparación', value: 'ene – jul 2014' },
        { label: 'UNESCO', value: '2012' },
      ],
    },
    {
      id: 'explore',
      year: 'Tú',
      name: 'Explora',
      kicker: '07 — Explora',
      title: 'Ahora, tú',
      paragraphs: ['Toda la historia cabe en una sola maqueta. Gírala, cambia entre sus estados y toca sus partes.'],
      explore: {
        credit: { text: 'Modelo de la estatua: parlinsitorus (Sketchfab), CC BY 4.0, modificado', href: 'https://sketchfab.com/3d-models/157dbdb9d8654651a5e5c9af7b412398' },
        hint: 'Arrastra para girar la maqueta · toca una parte',
        views: [
          { id: 'today', label: 'Hoy' },
          { id: '1923', label: '1923' },
          { id: 'structure', label: 'Por dentro' },
        ],
        parts: [
          {
            id: 'head',
            name: 'La cabeza',
            text: '3,75 m. Landowski la talló a tamaño real en su taller de Boulogne y se envió a Río en piezas.',
          },
          {
            id: 'hands',
            name: 'Las manos',
            text: '3,20 m cada una, también talladas a tamaño real en París. Un rayo dañó los dedos de la derecha en 2014.',
          },
          {
            id: 'heart',
            view: 'today',
            name: 'El Sagrado Corazón',
            text: 'Unos 1,30 m. Dentro, Heitor Levy y Pedro Fernandes Viana dejaron un recipiente de vidrio con registros de sus familias.',
          },
          {
            id: 'mosaic',
            view: 'today',
            name: 'La piel de piedra jabón',
            text: 'Triángulos de piedra jabón de Carandaí (Minas Gerais), de unos 3 cm, pegados sobre lino por voluntarias; algunos llevan nombres en el reverso.',
          },
          {
            id: 'frame',
            view: 'structure',
            name: 'La estructura',
            text: 'Cuatro pilares de concreto armado unidos en 12 niveles, calculados por Albert Caquot.',
          },
          {
            id: 'rods',
            view: 'today',
            name: 'Los pararrayos',
            text: 'Instalados en 1980 y ampliados en 2014.',
          },
          {
            id: 'pedestal',
            name: 'El pedestal',
            text: '8 m de alto; dentro está la capilla de Nuestra Señora Aparecida.',
          },
        ],
      },
    },
  ],
  label: {
    name: 'Cristo Redentor',
    nameLang: 'pt',
    caption: 'Cristo Redentor · Río de Janeiro',
    lines: ['1922–1931 · Concreto armado, mosaico de piedra jabón', '38 m con pedestal', 'Escala 1:150 · Inv. Nº 1931', '22,9519° S · 43,2105° O'],
  },
};
