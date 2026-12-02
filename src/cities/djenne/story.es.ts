import type { MonumentStory } from '../types';

/**
 * Djenné: la historia de la Gran Mezquita en español (misma forma que `story.ts`; los datos son los de la versión en inglés).
 * Español neutro con tú, sin hablar de la técnica.
 */
export const story: MonumentStory = {
  city: 'Djenné',
  cityLocal: 'Djenné',
  cityLocalLang: 'fr',
  motif: 'toron',
  hero: {
    id: 'prologue',
    year: 'Prólogo',
    name: 'La maqueta',
    kicker: 'DJENNÉ · 1907',
    title: 'جامع جينيه',
    titleLang: 'ar',
    subtitle: 'La Gran Mezquita de Djenné',
    paragraphs: ['Una mezquita de tierra que la lluvia se lleva cada año y que todo el pueblo devuelve. Mírala subir, desgastarse y recibir su capa nueva.'],
    cta: 'Empezar',
  },
  chapters: [
    {
      id: 'island',
      year: 'La tierra',
      name: 'La isla',
      kicker: '02 — La isla',
      title: 'Una isla de tierra',
      paragraphs: [
        'Djenné está en el delta interior del Níger, entre el Níger y el Bani. Cuando llega la crecida, desde julio y con su pico en octubre, la ciudad queda como una isla unida por terraplenes, entre arrozales y bourgou, un pasto flotante.',
        'La mezquita se levanta sobre una plataforma de unos 75 × 75 m, 3 m por encima del mercado.',
      ],
      facts: [
        { label: 'Plataforma', value: '75 × 75 m' },
        { label: 'Sobre el mercado', value: '3 m' },
        { label: 'Pico de la crecida', value: 'Octubre' },
      ],
    },
    {
      id: 'first',
      year: 'h. 1200–1330',
      name: 'La primera mezquita',
      kicker: '03 — La primera mezquita',
      title: 'Un palacio se vuelve mezquita',
      paragraphs: [
        'La primera mezquita se levantó entre 1200 y 1330, más o menos. Según el Tarikh al-Sudan, el sultán Koi Kunboro se convirtió al islam y cambió su palacio por una mezquita.',
        'El material era el mismo de hoy: ladrillos de tierra secados al sol (ferey), mortero de tierra y un revoque liso de tierra mezclada con cáscara de arroz.',
      ],
      facts: [
        { label: 'Construida', value: 'h. 1200–1330' },
        { label: 'Ladrillo', value: 'Ferey, secado al sol' },
        { label: 'Revoque', value: 'Tierra y cáscara de arroz' },
      ],
    },
    {
      id: 'ruin',
      year: '1830',
      name: 'La ruina',
      kicker: '04 — La ruina',
      title: 'Le quitan el techo',
      paragraphs: [
        'René Caillié vio la mezquita antigua en 1828. Hacia 1830 Seku Amadu hizo quitarle el techo, y entre 1834 y 1836 se levantó otra.',
        'Sin techo y sin revoque, la tierra no se rompe en bloques: se derrite en masas blandas. Una postal de principios del siglo XX todavía muestra las ruinas.',
      ],
      facts: [
        { label: 'La vio Caillié', value: '1828' },
        { label: 'Sin techo', value: 'h. 1830' },
        { label: 'Otra mezquita', value: '1834–1836' },
      ],
    },
    {
      id: 'rebuilt',
      year: '1907',
      name: 'La mezquita de hoy',
      kicker: '05 — La mezquita de hoy',
      title: 'Entre un erizo y un órgano',
      paragraphs: [
        'La mezquita que ves se terminó en 1907 con fondos del gobierno colonial francés, bajo la dirección de Ismaila Traoré, jefe del gremio de albañiles de Djenné. En su muro de la qibla, que mira al este sobre el mercado, se alzan tres torres y 18 contrafuertes rematados en conos; sobre las puntas de las torres hay huevos de avestruz.',
        'De los muros sobresalen los toron, haces de palma rodier de unos 60 cm que quedan fijos como andamio. En 1910 Félix Dubois dijo que el edificio parecía algo entre un erizo y un órgano de iglesia.',
      ],
      facts: [
        { label: 'Terminada', value: '1907' },
        { label: 'Contrafuertes', value: '18' },
        { label: 'Sobresalen los toron', value: '≈ 60 cm' },
      ],
    },
    {
      id: 'crepissage',
      year: 'Cada año',
      name: 'El Crépissage',
      kicker: '06 — El Crépissage',
      title: 'Una piel nueva, cada año',
      paragraphs: [
        'La lluvia desgasta los muros. Al final de la estación seca, en abril o mayo, todo el pueblo vuelve a revocar la mezquita en pocos días: los hombres suben por los toron y extienden el barro nuevo, las mujeres y las niñas llevan el agua a los pozos de mezcla, los niños revuelven.',
        'El 5 de noviembre de 2009 se desplomó la parte alta de la torre sur tras 75 mm de lluvia en 24 horas; el Aga Khan Trust for Culture pagó su reconstrucción. La ciudad antigua de Djenné es Patrimonio Mundial desde 1988 y está en peligro desde 2016.',
      ],
      facts: [
        { label: 'Época', value: 'Fin de la estación seca' },
        { label: 'Lluvia de 2009', value: '75 mm en 24 h' },
        { label: 'Patrimonio Mundial', value: '1988' },
      ],
    },
    {
      id: 'explore',
      year: 'Tú',
      name: 'Explora',
      kicker: '07 — Explora',
      title: 'Ahora, tú',
      paragraphs: ['Toda la historia cabe en una maqueta. Gírala, cambia entre la capa nueva y los muros gastados, y toca sus partes.'],
      explore: {
        hint: 'Arrastra para girar la maqueta · toca una parte',
        views: [
          { id: 'fresh', label: 'Capa nueva' },
          { id: 'worn', label: 'Fin del año' },
        ],
        parts: [
          { id: 'platform', name: 'La plataforma', text: 'Unos 75 × 75 m y 3 m sobre el mercado: la mezquita queda levantada, lejos del agua de la crecida.', view: 'fresh' },
          { id: 'qibla', name: 'El muro de la qibla', text: 'De cerca de 1 m de grosor. Mira al este, sobre el mercado, y lleva las tres torres.', view: 'fresh' },
          { id: 'pilasters', name: 'Los contrafuertes', text: 'Dieciocho en el muro de la qibla, cada uno rematado en un cono.', view: 'fresh' },
          { id: 'towers', name: 'Las torres', text: 'Tres en el muro de la qibla. Casi con seguridad son de 1907.', view: 'fresh' },
          { id: 'toron', name: 'Los toron', text: 'Haces de palma rodier que sobresalen unos 60 cm. Los albañiles suben por ellos para revocar los muros.', view: 'worn' },
          { id: 'eggs', name: 'Los huevos de avestruz', text: 'Están sobre las puntas de los remates de las torres.', view: 'fresh' },
          { id: 'hall', name: 'La sala de oración', text: 'De unos 26 × 50 m, con techo plano. Está al este, contra el muro de la qibla.', view: 'fresh' },
          { id: 'courtyard', name: 'El patio', text: 'De unos 20 × 46 m, al oeste.', view: 'worn' },
        ],
      },
    },
  ],
  label: {
    name: 'الجامع الكبير في جينيه',
    nameLang: 'ar',
    caption: 'La Gran Mezquita de Djenné · Djenné',
    lines: ['1907 · Ladrillo de tierra, mortero de tierra y revoque de tierra y cáscara de arroz', 'Plataforma de 75 × 75 m, hasta ≈ 16 m', 'Escala 1:500 · Inv. Nº 1907', '13,9058° N · 4,5556° O'],
  },
};
