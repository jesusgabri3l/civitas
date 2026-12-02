import type { MonumentStory } from '../types';

/**
 * Forbidden City: la historia del Salón de la Armonía Suprema en español (misma forma que `story.ts`; los datos son los de la versión
 * en inglés). Español neutro con tú, sin hablar de la técnica.
 */
export const story: MonumentStory = {
  city: 'Pekín',
  cityLocal: '北京',
  cityLocalLang: 'zh-Hant',
  motif: 'double-eave',
  hero: {
    id: 'prologue',
    year: 'Prólogo',
    name: 'La maqueta',
    kicker: 'PEKÍN · 1406–1420',
    title: '紫禁城',
    titleLang: 'zh',
    subtitle: 'La Ciudad Prohibida',
    paragraphs: ['Un palacio hecho como copia, en la tierra, de la casa del emperador del cielo. Mira cómo su salón del trono se levanta sin clavos, arde y vuelve a levantarse.'],
    cta: 'Empezar',
  },
  chapters: [
    {
      id: 'axis',
      year: '1406',
      name: 'Yongle',
      kicker: '02 — Yongle',
      title: 'Bajo la Estrella Polar',
      paragraphs: [
        'En 1406 el emperador Yongle empezó un palacio en Pekín, trazado a lo largo de un solo eje que va de sur a norte. Su nombre lo explica: 紫 (zǐ, púrpura) viene de Ziwei, la región del cielo alrededor de la Estrella Polar, donde se creía que vivía el emperador celestial, y 禁 significa prohibido. El palacio es su copia en la tierra, y su eje mira a la estrella alrededor de la cual giran todas las demás.',
      ],
      facts: [
        { label: 'Comienzo', value: '1406' },
        { label: 'Nombre', value: '紫禁城 · Ciudad Prohibida Púrpura' },
        { label: 'Eje', value: 'De sur a norte' },
      ],
    },
    {
      id: 'build',
      pace: 1.7,
      year: '1406–1420',
      name: 'La obra',
      kicker: '03 — La obra',
      title: 'Catorce años de obra',
      paragraphs: [
        'El palacio tardó de 1406 a 1420. En el centro del eje, el Salón de la Armonía Suprema se levanta sobre una terraza de mármol blanco de tres niveles, con una rampa imperial tallada con dragones en medio de la escalera del frente. Encima: columnas y muros rojos, pintura azul y verde bajo los aleros y un tejado de dos pisos de tejas amarillas vidriadas.',
      ],
      facts: [
        { label: 'Obra', value: '1406–1420' },
        { label: 'Terraza', value: 'Tres niveles de mármol blanco' },
        { label: 'Tejado', value: 'Doble alero, tejas amarillas vidriadas' },
      ],
    },
    {
      id: 'dougong',
      pace: 1.7,
      year: 'Sin clavos',
      name: 'Dougong',
      kicker: '04 — Dougong',
      title: 'Ni un solo clavo',
      paragraphs: [
        'Bajo los aleros el tejado descansa en los dougong: ménsulas de madera que encajan unas en otras sin clavos. Los dou son los bloques, los gong los brazos y los ang las palancas. Reparten el peso del tejado sobre las columnas y pueden ceder un poco cuando la tierra tiembla, en vez de romperse.',
      ],
      facts: [
        { label: 'Piezas', value: 'Dou, gong, ang' },
        { label: 'Uniones', value: 'Madera sobre madera, sin clavos' },
        { label: 'Estudiados', value: 'En mesas vibratorias' },
      ],
    },
    {
      id: 'fire',
      pace: 1.7,
      year: '1421',
      name: 'El rayo',
      kicker: '05 — El rayo',
      title: 'Cayó un rayo',
      paragraphs: [
        'En 1421, unos tres meses después de inaugurado el salón del trono, le cayó un rayo y ardió. Se levantó de nuevo, y volvió a arder una y otra vez a lo largo de los siglos, hasta el salón de 1695–1697: el que está en pie hoy.',
      ],
      facts: [
        { label: 'Incendio', value: '1421' },
        { label: 'Salón de hoy', value: '1695–1697' },
        { label: 'Hecho de', value: 'Madera, ladrillo y mármol' },
      ],
    },
    {
      id: 'beasts',
      pace: 1.55,
      year: '1697',
      name: 'La arista',
      kicker: '06 — La arista',
      title: 'Diez guardianes',
      paragraphs: [
        'Al pie de cada arista de las esquinas va un inmortal montado en un fénix, seguido de una fila de bestias guardianas. El número de bestias marcaba el rango de un edificio, y solo el Salón de la Armonía Suprema lleva diez: ningún otro edificio de China tiene tantas.',
      ],
      facts: [
        { label: 'Figuras', value: 'Un inmortal y diez bestias' },
        { label: 'Su número', value: 'Marcaba el rango' },
        { label: 'Salón reconstruido', value: '1695–1697' },
      ],
    },
    {
      id: 'explore',
      year: 'Tú',
      name: 'Explora',
      kicker: '07 — Explora',
      title: 'Ahora tú',
      paragraphs: ['Toda la historia cabe en una maqueta. Gírala, desarma el tejado, encuentra a los guardianes y toca sus partes.'],
      explore: {
        credit: { text: 'Modelo del salón: “Forbidden city model - 故宫模型” de feelspecial (Sketchfab), CC BY 4.0, modificado', href: 'https://sketchfab.com/3d-models/5d300689fcae47ed980b38f680f59e02' },
        hint: 'Arrastra para girar la maqueta · toca una parte',
        views: [
          { id: 'today', label: 'Hoy' },
          { id: 'apart', label: 'Desarmado' },
          { id: 'beasts', label: 'Guardianes' },
          { id: 'sky', label: 'Estrella Polar' },
        ],
        parts: [
          { id: 'roof', name: 'El tejado', text: 'Un tejado a cuatro aguas con doble alero, cubierto de tejas amarillas vidriadas: el de más rango, solo para los edificios más importantes.', view: 'today' },
          { id: 'dougong', name: 'Dougong', text: 'Ménsulas de madera encajadas que reparten el peso del tejado sobre las columnas y ceden un poco cuando la tierra tiembla.', view: 'apart' },
          { id: 'columns', name: 'Las columnas', text: 'Columnas de madera pintadas de bermellón que sostienen el tejado; entre ellas, los muros y las puertas rojas.', view: 'today' },
          { id: 'terrace', name: 'La terraza', text: 'Tres niveles de mármol blanco, con balaustradas y desagües con cabeza de dragón.', view: 'today' },
          { id: 'ramp', name: 'La rampa imperial', text: 'Una losa de piedra tallada con dragones, entre los dos tramos de la escalera del frente.', view: 'today' },
          { id: 'beasts', name: 'Los guardianes', text: 'Las figuras de la arista: su número marca el rango del edificio.', view: 'beasts' },
        ],
      },
    },
  ],
  label: {
    name: '紫禁城 · 太和殿',
    nameLang: 'zh-Hant',
    caption: 'Salón de la Armonía Suprema · Pekín',
    lines: ['1406–1420 · reconstruido 1695–1697', 'Madera, ladrillo y mármol · salón del trono', 'Inv. Nº 1420', '39,92° N · 116,39° E'],
  },
};
