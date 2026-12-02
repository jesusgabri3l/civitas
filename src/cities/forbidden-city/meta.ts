import type { CityMeta } from '../types';

/**
 * Forbidden City: lacquer night (the red of the walls when it gets dark), jade (docs/briefs/tipografias-y-china-v2.md, ambiente A).
 * The title is the Chinese name in Ma Shan Zheng (kaishu, the script of the plaques of the halls); Noto Serif TC Latin stays for the chapter
 * titles. The maquette is painted in the muted real colors of the palace in `stage/forbiddenCityConfig.ts` with the common ink and toon.
 * SEO (2026-12-02): description led by "built without nails" (gap in en and es), the roof beasts second; OG on the dougong coming apart.
 */
export const meta = {
  id: 'forbidden-city',
  path: '/forbidden-city',
  name: 'Beijing',
  monument: 'Forbidden City',
  title: 'The Forbidden City in 3D — Civitas',
  description: 'How was the Forbidden City’s throne hall built without a nail? Watch its wooden brackets come apart and lock back, and meet the ten beasts on its roof.',
  ogImage: '/og/forbidden-city.jpg',
  ogImageAlt: 'The Hall of Supreme Harmony of the Forbidden City with its wooden brackets coming apart in jade between the red columns and the yellow roof, on its white marble terrace at night.',
  intro: 'Beijing, a clear winter night over the Hall of Supreme Harmony.',
  coordinates: { lat: 39.9163, lon: 116.3914 },
  country: 'China',
  timeZone: 'Asia/Shanghai',
  glimpse: 'The Hall of Supreme Harmony as a painted maquette: its wooden brackets that come apart without a nail, its roof and the guardians on its ridge.',
  date: '1420',
  year: 1420,
  region: 'Asia',
  keywords: ['Gugong', '故宫', '紫禁城', '太和殿', 'Tàihédiàn', 'Hall of Supreme Harmony', 'Imperial Palace', 'Palace Museum', 'Ming', 'Yongle', 'Dougong', 'Wenshou', 'Beijing', 'Peking', 'Pekín', 'China'],
  es: {
    name: 'Pekín',
    monument: 'Ciudad Prohibida',
    title: 'La Ciudad Prohibida en 3D — Civitas',
    description: '¿Cómo se construyó sin un clavo el salón del trono de la Ciudad Prohibida? Mira sus ménsulas de madera desarmarse y encajar, y los diez animales de su tejado.',
    ogImageAlt: 'El Salón de la Armonía Suprema de la Ciudad Prohibida con sus ménsulas de madera desarmándose en jade entre las columnas rojas y el tejado amarillo, sobre su terraza de mármol blanco de noche.',
    intro: 'Pekín, una noche despejada de invierno sobre el Salón de la Armonía Suprema.',
    country: 'China',
    glimpse: 'El Salón de la Armonía Suprema como maqueta pintada: sus ménsulas de madera que se desarman sin un clavo, su tejado y los guardianes de su arista.',
    date: '1420',
  },
  theme: {
    ground: '#2a0b0a',
    accent: '#58c48a',
    accentStrong: '#58c48a',
    fontDisplay: "'Ma Shan Zheng', 'Noto Serif TC', Georgia, 'Times New Roman', serif",
    fontBody: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
    displayWeight: 600,
  },
} as const satisfies CityMeta;
