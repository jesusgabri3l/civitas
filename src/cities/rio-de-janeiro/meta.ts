import type { CityMeta } from '../types';

/**
 * Rio de Janeiro: the flag of Brazil, canarinho yellow on the blue of its globe. Gabarito, the round geometric of the carioca Naipe Foundry
 * (football-shirt lettering, simplified forms like the art deco of the statue). Identity A of docs/briefs/christ-the-redeemer.md, revised 2026-12-01.
 * SEO (phase C) done 2026-11-28; share image: the lightning (chapter 5).
 */
export const meta = {
  id: 'rio-de-janeiro',
  path: '/rio-de-janeiro',
  name: 'Rio de Janeiro',
  monument: 'Christ the Redeemer',
  title: 'Christ the Redeemer in 3D — Civitas',
  description: 'See how Christ the Redeemer was built: a 1923 drawing of a globe and a cross, plaster carved in Paris and a soapstone skin laid piece by piece.',
  ogImage: '/og/rio-de-janeiro.jpg',
  ogImageAlt: 'Christ the Redeemer with arms open at night, a bolt of lightning striking his right hand.',
  intro: 'Rio de Janeiro, blue hour over the Corcovado and Christ the Redeemer.',
  coordinates: { lat: -22.9519, lon: -43.2105 },
  country: 'Brazil',
  timeZone: 'America/Sao_Paulo',
  glimpse: 'Christ the Redeemer as a plaster maquette: the 1923 drawing, the pieces carved in Paris and the soapstone skin.',
  date: '1931',
  year: 1931,
  region: 'Americas',
  keywords: ['Cristo Redentor', 'Cristo Rei', 'Corcovado', 'Rio', 'Río', 'Brazil', 'Brasil', 'Landowski', 'Heitor da Silva Costa', 'New Seven Wonders'],
  es: {
    name: 'Río de Janeiro',
    monument: 'Cristo Redentor',
    title: 'El Cristo Redentor en 3D — Civitas',
    description: 'Mira cómo se construyó el Cristo Redentor: un dibujo de 1923 con globo y cruz, el yeso tallado en París y una piel de piedra jabón pegada a mano.',
    ogImageAlt: 'El Cristo Redentor con los brazos abiertos de noche, un rayo cayendo sobre su mano derecha.',
    intro: 'Río de Janeiro, hora azul sobre el Corcovado y el Cristo Redentor.',
    country: 'Brasil',
    glimpse: 'El Cristo Redentor como maqueta de yeso: el dibujo de 1923, las piezas talladas en París y la piel de piedra jabón.',
    date: '1931',
  },
  theme: {
    ground: '#0A1838',
    accent: '#FFD500',
    // Flag: canarinho on the globe blue. A single accent value (12.3:1 on the ground, already above 4.5:1 for small text).
    accentStrong: '#FFD500',
    fontDisplay: "'Gabarito', system-ui, sans-serif",
    fontBody: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
    displayWeight: 600,
  },
} as const satisfies CityMeta;
