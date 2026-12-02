import type { CityMeta } from '../types';

/**
 * Taj Mahal: a garden at night (deep green), marigold. Gulzar is a nastaliq face, the script of the Mughal court and of Urdu; the
 * Latin title uses its Latin glyphs and the Urdu name goes in the museum label. The maquette is white marble in the normal plaster
 * (docs/briefs/taj-mahal.md).
 */
export const meta = {
  id: 'taj-mahal',
  path: '/taj-mahal',
  name: 'Agra',
  monument: 'Taj Mahal',
  title: 'The Taj Mahal in 3D — Civitas',
  description: 'Why do the Taj Mahal’s minarets lean? Watch the tomb go up in mirrored pairs along its axis from 1632, and find the one piece that breaks the symmetry.',
  ogImage: '/og/taj-mahal.jpg',
  ogImageAlt: 'The Taj Mahal with its four minarets leaning outward, each with a marigold arc showing where it would fall, between the mosque and the guest house.',
  intro: 'Agra, a night of full moon over the garden and the tomb.',
  coordinates: { lat: 27.175, lon: 78.0419 },
  country: 'India',
  timeZone: 'Asia/Kolkata',
  glimpse: 'The Taj Mahal as a marble maquette: its mirrored halves, its leaning minarets and the cenotaph that sits off the axis.',
  date: '1653',
  year: 1653,
  region: 'Asia',
  keywords: ['Taj', 'Mausoleum', 'Mughal', 'Shah Jahan', 'Mumtaz Mahal', 'Agra', 'India', 'Yamuna', 'Ustad Ahmad Lahori', 'Amanat Khan', 'تاج محل', 'ताज महल'],
  es: {
    name: 'Agra',
    monument: 'Taj Mahal',
    title: 'El Taj Mahal en 3D — Civitas',
    description: '¿Por qué se inclinan los minaretes del Taj Mahal? Mira cómo se construyó en pares de espejo desde 1632 y encuentra la pieza que rompe la simetría.',
    ogImageAlt: 'El Taj Mahal con sus cuatro minaretes inclinados hacia afuera, cada uno con un arco de caléndula que marca hacia dónde caería, entre la mezquita y la casa de huéspedes.',
    intro: 'Agra, una noche de luna llena sobre el jardín y la tumba.',
    country: 'India',
    glimpse: 'El Taj Mahal como maqueta de mármol: sus mitades en espejo, sus minaretes inclinados y el cenotafio que queda fuera del eje.',
    date: '1653',
  },
  theme: {
    ground: '#0b1c0e',
    accent: '#f4b41a',
    accentStrong: '#f4b41a',
    fontDisplay: "'Gulzar', 'Noto Nastaliq Urdu', 'Noto Naskh Arabic', Georgia, serif",
    fontBody: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
    displayWeight: 400,
  },
} as const satisfies CityMeta;
