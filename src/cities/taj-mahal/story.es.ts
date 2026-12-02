import type { MonumentStory } from '../types';

/**
 * Taj Mahal: la historia de la tumba en español (misma forma que `story.ts`; los datos son los de la versión en inglés).
 * Español neutro con tú, sin hablar de la técnica.
 */
export const story: MonumentStory = {
  city: 'Agra',
  cityLocal: 'Agra',
  cityLocalLang: 'hi-Latn',
  motif: 'arch-reflection',
  hero: {
    id: 'prologue',
    year: 'Prólogo',
    name: 'La maqueta',
    kicker: 'AGRA · 1632–1653',
    title: 'تاج محل',
    titleLang: 'ur',
    subtitle: 'El Taj Mahal',
    paragraphs: ['Una tumba de mármol blanco junto al Yamuna, hecha para que cada mitad sea el espejo de la otra. Mírala crecer desde su eje y encuentra la pieza que rompe la simetría.'],
    cta: 'Empezar',
  },
  chapters: [
    {
      id: 'axis',
      year: '1631',
      name: 'Mumtaz Mahal',
      kicker: '02 — Mumtaz Mahal',
      title: 'Una tumba junto al río',
      paragraphs: [
        'El 17 de junio de 1631, Mumtaz Mahal murió en Burhanpur al dar a luz a su hijo número catorce. Shah Jahan eligió un terreno junto al Yamuna, en Agra, que obtuvo del rajá Jai Singh a cambio de otras casas en la ciudad, y lo ordenó todo sobre un solo eje de norte a sur. Los cimientos son pozos cavados junto al río y rellenos de piedra y mortero; en 1633 ya estaban la terraza del río y el zócalo de la tumba.',
      ],
      facts: [
        { label: 'Murió Mumtaz Mahal', value: '17 de junio de 1631' },
        { label: 'Terraza del río', value: '300 × 112 m' },
        { label: 'Zócalo y terraza', value: 'Listos en 1633' },
      ],
    },
    {
      id: 'mirror',
      pace: 1.7,
      year: '1632–1648',
      name: 'La construcción',
      kicker: '03 — La construcción',
      title: 'Construida en espejo',
      paragraphs: [
        'Bajo el arquitecto de la corte, Ustad Ahmad Lahori, unos 20.000 trabajadores levantaron un núcleo de ladrillo y lo forraron con mármol blanco de Makrana, a unos 400 km. Cada parte tiene su gemela al otro lado del eje: hasta el edificio de arenisca roja al este de la tumba, una casa de huéspedes, está ahí para hacerle espejo a la mezquita del oeste. Los cuatro minaretes se inclinan un poco hacia afuera. La explicación de siempre: si uno se cayera, caería lejos de la tumba.',
      ],
      facts: [
        { label: 'Obras', value: '1632–1648' },
        { label: 'Trabajadores', value: '≈ 20.000' },
        { label: 'Mármol de', value: 'Makrana, a 400 km' },
      ],
    },
    {
      id: 'script',
      pace: 1.55,
      year: '1638',
      name: 'Amanat Khan',
      kicker: '04 — Amanat Khan',
      title: 'Letras que crecen',
      paragraphs: [
        'Los versos del Corán que enmarcan los grandes arcos son de mármol negro y jaspe incrustados en el mármol blanco, obra del calígrafo Amanat Khan, de Shiraz, que firmó el arco sur en 1638-39. Cuanto más alto el panel, un poco más grande la letra: así, desde el suelo, todas las líneas se leen del mismo tamaño.',
      ],
      facts: [
        { label: 'Calígrafo', value: 'Amanat Khan, Shiraz' },
        { label: 'Arco sur firmado', value: '1638-39' },
        { label: 'Escritura', value: 'Thuluth, incrustada' },
      ],
    },
    {
      id: 'cenotaph',
      pace: 1.55,
      year: '1666',
      name: 'Shah Jahan',
      kicker: '05 — Shah Jahan',
      title: 'Fuera del eje',
      paragraphs: [
        'En 1658 su hijo Aurangzeb tomó el trono y encerró a Shah Jahan en el fuerte de Agra. Murió allí el 31 de enero de 1666 y lo enterraron junto a Mumtaz Mahal. El cenotafio de ella está en el centro exacto de la sala; el de él, más grande y con un pequeño estuche para plumas tallado encima, se añadió al oeste. Es la pieza que rompe la simetría. Las tumbas de verdad están en una cripta debajo, en el mismo orden.',
      ],
      facts: [
        { label: 'Encerrado', value: '1658' },
        { label: 'Murió Shah Jahan', value: '31 de enero de 1666' },
        { label: 'Sala', value: 'Octógono de 7,3 m por lado' },
      ],
    },
    {
      id: 'scaffold',
      pace: 1.55,
      year: '1942',
      name: 'La guerra',
      kicker: '06 — La guerra',
      title: 'Escondida del cielo',
      paragraphs: [
        'En 1942, por miedo a los bombardeos de la Segunda Guerra Mundial, envolvieron la cúpula en un andamio para borrar su silueta desde el aire. En las guerras de 1965 y 1971 volvieron los andamios. Hoy la amenaza es el aire mismo: una zona protegida de 10.400 km² limita la contaminación alrededor, y el mármol amarillento se limpia con mascarillas de barro.',
      ],
      facts: [
        { label: 'Cúpula envuelta', value: '1942' },
        { label: 'Zona protegida', value: '10.400 km²' },
        { label: 'Patrimonio Mundial', value: '1983' },
      ],
    },
    {
      id: 'explore',
      year: 'Tú',
      name: 'Explora',
      kicker: '07 — Explora',
      title: 'Ahora, tú',
      paragraphs: ['Toda la historia cabe en una maqueta. Gírala, abre la sala, vuelve a poner el andamio y toca sus partes.'],
      explore: {
        credit: { text: 'Modelo del Taj Mahal: «TAJ MAHAL 02» de kaduappa (Sketchfab), CC BY 4.0, modificado', href: 'https://sketchfab.com/3d-models/taj-mahal-02-628d768a3d0c4aa9aa93440b466b1219' },
        hint: 'Arrastra para girar la maqueta · toca una parte',
        views: [
          { id: 'night', label: 'Esta noche' },
          { id: 'chamber', label: 'La sala' },
          { id: 'war', label: '1942' },
        ],
        parts: [
          { id: 'terrace', name: 'La terraza', text: 'De unos 300 m de largo y 8,7 m de alto, a orillas del Yamuna. Sobre ella están la tumba, la mezquita y la casa de huéspedes.', view: 'night' },
          { id: 'plinth', name: 'El zócalo', text: 'De unos 95,5 m de lado; sobre él, la tumba y los cuatro minaretes.', view: 'night' },
          { id: 'tomb', name: 'La tumba', text: 'De unos 57 m de lado, con las esquinas achaflanadas. Un núcleo de ladrillo forrado con mármol blanco de Makrana.', view: 'night' },
          { id: 'dome', name: 'La cúpula', text: 'El remate llega a 73 m. El remate original de oro se cambió a comienzos del siglo XIX por una copia de bronce dorado.', view: 'night' },
          { id: 'pishtaq', name: 'El gran arco', text: 'De unos 33 m de alto en cada fachada, enmarcado por versos del Corán en mármol negro y jaspe.', view: 'night' },
          { id: 'minarets', name: 'Los minaretes', text: 'De más de 40 m, inclinados un poco hacia afuera.', view: 'night' },
          { id: 'mosque', name: 'La mezquita', text: 'Al oeste, de arenisca roja.', view: 'night' },
          { id: 'guesthouse', name: 'La casa de huéspedes', text: 'Al este, gemela de la mezquita: está ahí por la simetría.', view: 'night' },
          { id: 'canal', name: 'El canal', text: 'El eje norte-sur del jardín, hecho para reflejar la tumba.', view: 'night' },
          { id: 'jali', name: 'La celosía', text: 'Mármol calado y con piedras incrustadas, puesto en 1643 en lugar de uno de oro esmaltado.', view: 'chamber' },
          { id: 'mumtaz', name: 'Mumtaz Mahal', text: 'Su cenotafio está en el centro exacto de la sala.', view: 'chamber' },
          { id: 'shahjahan', name: 'Shah Jahan', text: 'Más grande, con un estuche para plumas tallado encima; se añadió al oeste del de ella. Es la pieza que rompe la simetría.', view: 'chamber' },
          { id: 'scaffold', name: 'El andamio', text: 'Varas de bambú que en la Segunda Guerra Mundial envolvieron la cúpula; solo asomaba el remate.', view: 'war' },
        ],
      },
    },
  ],
  label: {
    name: 'تاج محل',
    nameLang: 'ur',
    caption: 'Taj Mahal · Agra',
    lines: ['1632–1653 · Mármol blanco de Makrana sobre ladrillo, arenisca roja', 'Zócalo de 95,5 × 95,5 m, 73 m hasta el remate', 'Escala 1:750 · Inv. Nº 1653', '27,1750° N · 78,0419° E'],
  },
};
