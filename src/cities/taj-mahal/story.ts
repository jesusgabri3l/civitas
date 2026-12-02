import type { MonumentStory } from '../types';

/**
 * Taj Mahal: the story of the tomb, chapter by chapter (states in cities/taj-mahal/stage/tajMahalConfig.ts).
 * Sources and what is still unconfirmed are in docs/briefs/taj-mahal.md §7-8: the text gives no figure or intent for the lean of the
 * minarets, names no enemy of 1942 and does not date the order of the Supreme Court. The cenotaph of Shah Jahan is "the piece that
 * breaks the symmetry" (the site of the Archaeological Survey only says it was added to the west).
 */
export const story: MonumentStory = {
  city: 'Agra',
  cityLocal: 'Agra',
  cityLocalLang: 'hi-Latn',
  motif: 'arch-reflection',
  hero: {
    id: 'prologue',
    year: 'Prologue',
    name: 'The maquette',
    kicker: 'AGRA · 1632–1653',
    title: 'تاج محل',
    titleLang: 'ur',
    subtitle: 'The Taj Mahal',
    paragraphs: ['A white marble tomb on the Yamuna, built so that each half mirrors the other. Watch it rise from its axis, and find the piece that breaks the symmetry.'],
    cta: 'Begin',
  },
  chapters: [
    {
      id: 'axis',
      year: '1631',
      name: 'Mumtaz Mahal',
      kicker: '02 — Mumtaz Mahal',
      title: 'A tomb on the river',
      paragraphs: [
        'On 17 June 1631, Mumtaz Mahal died in Burhanpur giving birth to her fourteenth child. Shah Jahan chose a site on the Yamuna at Agra, acquired from Raja Jai Singh in exchange for property in the city, and laid everything out along one north–south axis. Its foundations are wells sunk by the river and filled with rubble and mortar; by 1633 the river terrace and the tomb’s plinth were finished.',
      ],
      facts: [
        { label: 'Mumtaz Mahal died', value: '17 June 1631' },
        { label: 'River terrace', value: '300 × 112 m' },
        { label: 'Plinth and terrace', value: 'Done by 1633' },
      ],
    },
    {
      id: 'mirror',
      pace: 1.7,
      year: '1632–1648',
      name: 'The construction',
      kicker: '03 — The construction',
      title: 'Built in a mirror',
      paragraphs: [
        'Under the court architect Ustad Ahmad Lahori, an estimated 20,000 workers raised a brick core and faced it with white marble from Makrana, some 400 km away. Every part has its twin across the axis: even the red sandstone building east of the tomb, a guest house, is there to mirror the mosque on the west. The four minarets lean slightly outward. The usual explanation: if one fell, it would fall away from the tomb.',
      ],
      facts: [
        { label: 'Works', value: '1632–1648' },
        { label: 'Workers', value: '≈ 20,000' },
        { label: 'Marble from', value: 'Makrana, 400 km' },
      ],
    },
    {
      id: 'script',
      pace: 1.55,
      year: '1638',
      name: 'Amanat Khan',
      kicker: '04 — Amanat Khan',
      title: 'Letters that grow',
      paragraphs: [
        'The Qur’anic verses that frame the great arches are black marble and jasper set into white marble, the work of the calligrapher Amanat Khan of Shiraz, who signed the south arch in 1638–39. The higher the panel, the slightly larger the script, so that from the ground every line reads at the same size.',
      ],
      facts: [
        { label: 'Calligrapher', value: 'Amanat Khan, Shiraz' },
        { label: 'South arch signed', value: '1638–39' },
        { label: 'Script', value: 'Thuluth, inlaid' },
      ],
    },
    {
      id: 'cenotaph',
      pace: 1.55,
      year: '1666',
      name: 'Shah Jahan',
      kicker: '05 — Shah Jahan',
      title: 'Out of line',
      paragraphs: [
        'In 1658 his son Aurangzeb took the throne and confined Shah Jahan in the Agra Fort. He died there on 31 January 1666 and was laid beside Mumtaz Mahal. Her cenotaph stands at the exact centre of the chamber; his, larger and carved with a small pen box, was added to the west. It is the piece that breaks the symmetry. The real graves lie in a crypt below, in the same order.',
      ],
      facts: [
        { label: 'Confined', value: '1658' },
        { label: 'Shah Jahan died', value: '31 January 1666' },
        { label: 'Chamber', value: 'Octagon, 7.3 m a side' },
      ],
    },
    {
      id: 'scaffold',
      pace: 1.55,
      year: '1942',
      name: 'The war',
      kicker: '06 — The war',
      title: 'Hidden from the air',
      paragraphs: [
        'In 1942, fearing air raids in the Second World War, the government wrapped the dome in scaffolding to hide its outline from the air. Scaffolding went up again in the wars of 1965 and 1971. Today the threat is the air itself: a protected zone of 10,400 km² limits pollution around the Taj, and the yellowed marble is cleaned with packs of clay.',
      ],
      facts: [
        { label: 'Dome wrapped', value: '1942' },
        { label: 'Protected zone', value: '10,400 km²' },
        { label: 'World Heritage', value: '1983' },
      ],
    },
    {
      id: 'explore',
      year: 'You',
      name: 'Explore',
      kicker: '07 — Explore',
      title: 'Now, you',
      paragraphs: ['The whole story fits in one maquette. Turn it, open the chamber, put the scaffolding back and tap its parts.'],
      explore: {
        credit: { text: 'Taj Mahal model: “TAJ MAHAL 02” by kaduappa (Sketchfab), CC BY 4.0, modified', href: 'https://sketchfab.com/3d-models/taj-mahal-02-628d768a3d0c4aa9aa93440b466b1219' },
        hint: 'Drag to turn the maquette · tap a part',
        views: [
          { id: 'night', label: 'Tonight' },
          { id: 'chamber', label: 'The chamber' },
          { id: 'war', label: '1942' },
        ],
        parts: [
          { id: 'terrace', name: 'The terrace', text: 'About 300 m long and 8.7 m high, on the bank of the Yamuna. The tomb, the mosque and the guest house stand on it.', view: 'night' },
          { id: 'plinth', name: 'The plinth', text: 'About 95.5 m on a side; on it stand the tomb and its four minarets.', view: 'night' },
          { id: 'tomb', name: 'The tomb', text: 'About 57 m on a side, with chamfered corners. A brick core faced with white marble from Makrana.', view: 'night' },
          { id: 'dome', name: 'The dome', text: 'The finial reaches 73 m. The original gold finial was replaced in the early 19th century by a copy in gilded bronze.', view: 'night' },
          { id: 'pishtaq', name: 'The great arch', text: 'About 33 m high on every façade, framed by verses of the Qur’an in black marble and jasper.', view: 'night' },
          { id: 'minarets', name: 'The minarets', text: 'More than 40 m high, leaning a little outward.', view: 'night' },
          { id: 'mosque', name: 'The mosque', text: 'To the west, in red sandstone.', view: 'night' },
          { id: 'guesthouse', name: 'The guest house', text: 'To the east, the twin of the mosque: it is there for the symmetry.', view: 'night' },
          { id: 'canal', name: 'The water channel', text: 'The north–south axis of the garden, made to reflect the tomb.', view: 'night' },
          { id: 'jali', name: 'The screen', text: 'Pierced marble inlaid with stones, set in 1643 in place of one of enamelled gold.', view: 'chamber' },
          { id: 'mumtaz', name: 'Mumtaz Mahal', text: 'Her cenotaph stands at the exact centre of the chamber.', view: 'chamber' },
          { id: 'shahjahan', name: 'Shah Jahan', text: 'Larger, with a pen box carved on top; added to the west of hers. It is the piece that breaks the symmetry.', view: 'chamber' },
          { id: 'scaffold', name: 'The scaffolding', text: 'Bamboo poles that in the Second World War wrapped the dome; only the finial showed.', view: 'war' },
        ],
      },
    },
  ],
  label: {
    name: 'تاج محل',
    nameLang: 'ur',
    caption: 'Taj Mahal · Agra',
    lines: ['1632–1653 · White Makrana marble over brick, red sandstone', 'Plinth 95.5 × 95.5 m, 73 m to the finial', 'Scale 1:750 · Inv. Nº 1653', '27.1750° N · 78.0419° E'],
  },
};
