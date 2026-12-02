import type { CityMeta } from '../types';

/**
 * Djenné: dawn of the Crépissage on a petrol-blue night, rice green. Alkalami is the sudani hand of the Arabic script of West Africa; the title is the Arabic
 * name and the Latin glyphs stay for the chapter titles. The maquette is painted in three earth tones (docs/briefs/djenne.md).
 */
export const meta = {
  id: 'djenne',
  path: '/djenne',
  name: 'Djenné',
  monument: 'Great Mosque of Djenné',
  title: 'The Great Mosque of Djenné in 3D — Civitas',
  description: 'The Great Mosque of Djenné, rebuilt in 1907, is made of mud and replastered every year. See how it was built, wears down in the rains and gets a new coat.',
  ogImage: '/og/djenne.jpg',
  ogImageAlt: 'The Great Mosque of Djenné, its towers and palm toron, with a fresh coat of mud climbing the east wall.',
  intro: 'Djenné, a dry morning over the market and the mud mosque.',
  coordinates: { lat: 13.9058, lon: -4.5556 },
  country: 'Mali',
  timeZone: 'Africa/Bamako',
  glimpse: 'The Great Mosque of Djenné as a maquette in mud: its towers, its palm beams and the new coat that climbs its walls.',
  date: '1907',
  year: 1907,
  region: 'Africa',
  keywords: ['Djenne', 'Jenne', 'Mud mosque', 'Sudano-Sahelian', 'Crépissage', 'Crepissage', 'Mali', 'Toron', 'Sahel', 'الجامع الكبير'],
  es: {
    name: 'Djenné',
    monument: 'Gran Mezquita de Djenné',
    title: 'La Gran Mezquita de Djenné en 3D — Civitas',
    description: 'La Gran Mezquita de Djenné, de 1907, es de barro y se revoca cada año. Mira cómo se construyó, cómo la gastan las lluvias y cómo recibe su capa nueva.',
    ogImageAlt: 'La Gran Mezquita de Djenné, con sus torres y sus toron de palma, y una capa nueva de barro que sube por el muro este.',
    intro: 'Djenné, una mañana seca sobre el mercado y la mezquita de barro.',
    country: 'Malí',
    glimpse: 'La Gran Mezquita de Djenné como maqueta de barro: sus torres, sus vigas de palma y la capa nueva que trepa por sus muros.',
    date: '1907',
  },
  theme: {
    ground: '#102b30',
    accent: '#b4d65e',
    accentStrong: '#b4d65e',
    fontDisplay: "'Alkalami', 'Noto Naskh Arabic', 'Roboto Slab', Georgia, serif",
    fontBody: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
    displayWeight: 400,
  },
} as const satisfies CityMeta;
