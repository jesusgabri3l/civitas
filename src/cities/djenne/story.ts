import type { MonumentStory } from '../types';

/**
 * Djenné: the story of the Great Mosque, chapter by chapter (states in cities/djenne/stage/djenneConfig.ts).
 * Sources and what is still unconfirmed are in docs/briefs/djenne.md §7-8: the text does not mention forced labour, takes no side on
 * the French role in the design, does not call it "the largest mud building" and gives no reason for the removal of the old roof.
 */
export const story: MonumentStory = {
  city: 'Djenné',
  cityLocal: 'Djenné',
  cityLocalLang: 'fr',
  motif: 'toron',
  hero: {
    id: 'prologue',
    year: 'Prologue',
    name: 'The maquette',
    kicker: 'DJENNÉ · 1907',
    title: 'جامع جينيه',
    titleLang: 'ar',
    subtitle: 'The Great Mosque of Djenné',
    paragraphs: ['A mosque of earth that the rain takes back every year, and that the whole town gives back. Watch it rise, wear down and get its new coat.'],
    cta: 'Begin',
  },
  chapters: [
    {
      id: 'island',
      year: 'The land',
      name: 'The island',
      kicker: '02 — The island',
      title: 'An island of earth',
      paragraphs: [
        'Djenné lies in the Inner Niger Delta, between the Niger and the Bani. When the flood comes, from July, with its peak in October, the town is left as an island joined by embankments, among rice fields and bourgou, a floating grass.',
        'The mosque stands on a platform of about 75 × 75 m, 3 m above the market.',
      ],
      facts: [
        { label: 'Platform', value: '75 × 75 m' },
        { label: 'Over the market', value: '3 m' },
        { label: 'Flood peak', value: 'October' },
      ],
    },
    {
      id: 'first',
      year: 'c. 1200–1330',
      name: 'The first mosque',
      kicker: '03 — The first mosque',
      title: 'A palace becomes a mosque',
      paragraphs: [
        'The first mosque went up between about 1200 and 1330. According to the Tarikh al-Sudan, the sultan Koi Kunboro converted to Islam and gave up his palace for a mosque.',
        'The material was the same as today: bricks of earth dried in the sun (ferey), earth mortar and a smooth coat of earth mixed with rice husk.',
      ],
      facts: [
        { label: 'Built', value: 'c. 1200–1330' },
        { label: 'Brick', value: 'Ferey, sun-dried' },
        { label: 'Coat', value: 'Earth and rice husk' },
      ],
    },
    {
      id: 'ruin',
      year: '1830',
      name: 'The ruin',
      kicker: '04 — The ruin',
      title: 'The roof comes off',
      paragraphs: [
        'René Caillié saw the old mosque in 1828. Around 1830 Seku Amadu had its roof taken off, and in 1834–1836 another was built.',
        'Without a roof or a coat, earth does not break into blocks: it melts into soft masses. A postcard from the early 1900s still shows the ruins.',
      ],
      facts: [
        { label: 'Seen by Caillié', value: '1828' },
        { label: 'Roof removed', value: 'c. 1830' },
        { label: 'Next mosque', value: '1834–1836' },
      ],
    },
    {
      id: 'rebuilt',
      year: '1907',
      name: 'The mosque of today',
      kicker: '05 — The mosque of today',
      title: 'Between a hedgehog and an organ',
      paragraphs: [
        'The mosque you see was finished in 1907 with funds from the French colonial government, under Ismaila Traoré, head of the masons’ guild of Djenné. On its qibla wall, which faces east over the market, rise three towers and 18 buttresses topped with cones; ostrich eggs sit on the tips of the towers.',
        'From the walls stick out the toron, bundles of rodier palm about 60 cm long that stay in place as scaffolding. In 1910 Félix Dubois called the building something between a hedgehog and a church organ.',
      ],
      facts: [
        { label: 'Finished', value: '1907' },
        { label: 'Buttresses', value: '18' },
        { label: 'Toron stand out', value: '≈ 60 cm' },
      ],
    },
    {
      id: 'crepissage',
      year: 'Every year',
      name: 'The Crépissage',
      kicker: '06 — The Crépissage',
      title: 'A new skin, every year',
      paragraphs: [
        'The rain wears the walls down. At the end of the dry season, in April or May, the whole town replasters the mosque in a few days: men climb the toron and spread the new mud, women and girls carry water to the mixing pits, boys stir the mix.',
        'On 5 November 2009 the upper part of the south tower fell after 75 mm of rain in 24 hours; the Aga Khan Trust for Culture paid for its reconstruction. The old town of Djenné has been World Heritage since 1988, and in danger since 2016.',
      ],
      facts: [
        { label: 'Season', value: 'End of the dry season' },
        { label: 'Rain of 2009', value: '75 mm in 24 h' },
        { label: 'World Heritage', value: '1988' },
      ],
    },
    {
      id: 'explore',
      year: 'You',
      name: 'Explore',
      kicker: '07 — Explore',
      title: 'Now, you',
      paragraphs: ['The whole story fits in one maquette. Turn it, switch between the new coat and the worn walls, and tap its parts.'],
      explore: {
        hint: 'Drag to turn the maquette · tap a part',
        views: [
          { id: 'fresh', label: 'Fresh coat' },
          { id: 'worn', label: 'End of the year' },
        ],
        parts: [
          { id: 'platform', name: 'The platform', text: 'About 75 × 75 m and 3 m above the market: the mosque is raised out of reach of the flood water.', view: 'fresh' },
          { id: 'qibla', name: 'The qibla wall', text: 'About 1 m thick. It faces east, over the market, and carries the three towers.', view: 'fresh' },
          { id: 'pilasters', name: 'The buttresses', text: 'Eighteen on the qibla wall, each one topped with a cone.', view: 'fresh' },
          { id: 'towers', name: 'The towers', text: 'Three on the qibla wall. They are almost certainly from 1907.', view: 'fresh' },
          { id: 'toron', name: 'The toron', text: 'Bundles of rodier palm that stick out about 60 cm. The builders climb them to replaster the walls.', view: 'worn' },
          { id: 'eggs', name: 'The ostrich eggs', text: 'They sit on the tips of the tower tops.', view: 'fresh' },
          { id: 'hall', name: 'The prayer hall', text: 'About 26 × 50 m, with a flat roof. It sits on the east side, against the qibla wall.', view: 'fresh' },
          { id: 'courtyard', name: 'The courtyard', text: 'About 20 × 46 m, on the west side.', view: 'worn' },
        ],
      },
    },
  ],
  label: {
    name: 'الجامع الكبير في جينيه',
    nameLang: 'ar',
    caption: 'The Great Mosque of Djenné · Djenné',
    lines: ['1907 · Earth brick, earth mortar and a coat of earth and rice husk', 'Platform 75 × 75 m, up to ≈ 16 m', 'Scale 1:500 · Inv. Nº 1907', '13.9058° N · 4.5556° W'],
  },
};
