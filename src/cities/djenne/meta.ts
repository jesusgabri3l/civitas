import type { CityMeta } from '../types';

/**
 * Djenné: night of the delta (olive), water blue. Alkalami is the sudani hand of the Arabic script of West Africa; the Latin title
 * uses its Latin glyphs and the Arabic name goes in the museum label. The maquette is painted in three earth tones (docs/briefs/djenne.md).
 * `title`, `description` and `ogImage` are provisional until the SEO phase.
 */
export const meta = {
  id: 'djenne',
  path: '/djenne',
  name: 'Djenné',
  monument: 'Great Mosque of Djenné',
  title: 'The Great Mosque of Djenné in 3D — Civitas',
  description: 'Every year Djenné replasters its mosque with fresh mud. See the Great Mosque rebuilt in 1907, wear down in the rains and get its new coat, from the bottom up.',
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
    description: 'Cada año Djenné vuelve a revocar su mezquita con barro nuevo. Mira la Gran Mezquita de 1907 desgastarse con las lluvias y recibir su capa nueva, de abajo arriba.',
    ogImageAlt: 'La Gran Mezquita de Djenné, con sus torres y sus toron de palma, y una capa nueva de barro que sube por el muro este.',
    intro: 'Djenné, una mañana seca sobre el mercado y la mezquita de barro.',
    country: 'Malí',
    glimpse: 'La Gran Mezquita de Djenné como maqueta de barro: sus torres, sus vigas de palma y la capa nueva que trepa por sus muros.',
    date: '1907',
  },
  theme: {
    ground: '#1b200c',
    accent: '#8ec3f0',
    accentStrong: '#8ec3f0',
    fontDisplay: "'Alkalami', 'Noto Naskh Arabic', 'Roboto Slab', Georgia, serif",
    fontBody: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
    displayWeight: 400,
  },
} as const satisfies CityMeta;
