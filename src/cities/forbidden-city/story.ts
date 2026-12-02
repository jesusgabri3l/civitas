import type { MonumentStory } from '../types';

/**
 * Forbidden City: the story of the Hall of Supreme Harmony, chapter by chapter (states in cities/forbidden-city/stage/forbiddenCityConfig.ts).
 * Sources and what is still unconfirmed are in docs/briefs/forbidden-city.md §7-8: the text gives no measure of the hall, no count of
 * fires or earthquakes (sources disagree) and says nothing about the origin of the original marble or of the wood of the columns.
 */
export const story: MonumentStory = {
  city: 'Beijing',
  cityLocal: '北京',
  cityLocalLang: 'zh-Hant',
  motif: 'double-eave',
  hero: {
    id: 'prologue',
    year: 'Prologue',
    name: 'The maquette',
    kicker: 'BEIJING · 1406–1420',
    title: '紫禁城',
    titleLang: 'zh',
    subtitle: 'The Forbidden City',
    paragraphs: ['A palace built as a copy, on earth, of the home of the celestial emperor. Watch its throne hall go up with no nails, burn, and rise again.'],
    cta: 'Begin',
  },
  chapters: [
    {
      id: 'axis',
      year: '1406',
      name: 'Yongle',
      kicker: '02 — Yongle',
      title: 'Under the Pole Star',
      paragraphs: [
        'In 1406 the Yongle Emperor began a palace in Beijing, laid out along one axis that runs from south to north. Its name says why: 紫 (zǐ, purple) comes from Ziwei, the region of sky around the Pole Star, where the celestial emperor was thought to live, and 禁 means forbidden. The palace is his copy on earth, and its axis faces the star that all the others turn around.',
      ],
      facts: [
        { label: 'Begun', value: '1406' },
        { label: 'Name', value: '紫禁城 · Purple Forbidden City' },
        { label: 'Axis', value: 'South to north' },
      ],
    },
    {
      id: 'build',
      pace: 1.7,
      year: '1406–1420',
      name: 'The works',
      kicker: '03 — The works',
      title: 'Built in fourteen years',
      paragraphs: [
        'The palace took from 1406 to 1420. At the center of the axis, the Hall of Supreme Harmony stands on a terrace of white marble in three levels, with an imperial ramp carved with dragons running up the middle of its front stair. On top of it: red columns and walls, blue and green paint under the eaves, and a roof of two tiers of yellow glazed tiles.',
      ],
      facts: [
        { label: 'Works', value: '1406–1420' },
        { label: 'Terrace', value: 'Three levels of white marble' },
        { label: 'Roof', value: 'Double eave, yellow glazed tiles' },
      ],
    },
    {
      id: 'dougong',
      pace: 1.7,
      year: 'No nails',
      name: 'Dougong',
      kicker: '04 — Dougong',
      title: 'Not a single nail',
      paragraphs: [
        'Under the eaves the roof rests on dougong: brackets of wood that fit into one another without nails. The dou are the blocks, the gong the arms and the ang the levers. They spread the weight of the roof over the columns and can give a little when the ground shakes, instead of breaking.',
      ],
      facts: [
        { label: 'Pieces', value: 'Dou, gong, ang' },
        { label: 'Joints', value: 'Wood on wood, no nails' },
        { label: 'Studied', value: 'On shaking tables' },
      ],
    },
    {
      id: 'fire',
      pace: 1.7,
      year: '1421',
      name: 'Lightning',
      kicker: '05 — Lightning',
      title: 'Struck by lightning',
      paragraphs: [
        'In 1421, about three months after the throne hall opened, lightning struck it and it burned. It was raised again, and it burned again and again over the centuries, until the hall of 1695–1697: the one that stands today.',
      ],
      facts: [
        { label: 'Fire', value: '1421' },
        { label: 'Today’s hall', value: '1695–1697' },
        { label: 'Built of', value: 'Wood, brick and marble' },
      ],
    },
    {
      id: 'beasts',
      pace: 1.55,
      year: '1697',
      name: 'The ridge',
      kicker: '06 — The ridge',
      title: 'Ten guardians',
      paragraphs: [
        'At the foot of each corner ridge rides an immortal on a phoenix, followed by a line of guardian beasts. The number of beasts marked the rank of a building, and only the Hall of Supreme Harmony carries ten: no other building in China has as many.',
      ],
      facts: [
        { label: 'Figures', value: 'An immortal and ten beasts' },
        { label: 'Their number', value: 'Marked the rank' },
        { label: 'Hall rebuilt', value: '1695–1697' },
      ],
    },
    {
      id: 'explore',
      year: 'You',
      name: 'Explore',
      kicker: '07 — Explore',
      title: 'Now, you',
      paragraphs: ['The whole story fits in one maquette. Turn it, take the roof apart, find the guardians and tap its parts.'],
      explore: {
        credit: { text: 'Hall model: “Forbidden city model - 故宫模型” by feelspecial (Sketchfab), CC BY 4.0, modified', href: 'https://sketchfab.com/3d-models/5d300689fcae47ed980b38f680f59e02' },
        hint: 'Drag to turn the maquette · tap a part',
        views: [
          { id: 'today', label: 'Today' },
          { id: 'apart', label: 'Apart' },
          { id: 'beasts', label: 'Guardians' },
          { id: 'sky', label: 'Pole Star' },
        ],
        parts: [
          { id: 'roof', name: 'The roof', text: 'A hip roof with a double eave, covered in yellow glazed tiles: the highest rank, worn only by the most important buildings.', view: 'today' },
          { id: 'dougong', name: 'Dougong', text: 'Interlocking wooden brackets that spread the weight of the roof onto the columns and give a little when the ground shakes.', view: 'apart' },
          { id: 'columns', name: 'The columns', text: 'Wooden columns painted vermilion that carry the roof; between them, the red walls and doors.', view: 'today' },
          { id: 'terrace', name: 'The terrace', text: 'Three levels of white marble, with balustrades and dragon-head spouts.', view: 'today' },
          { id: 'ramp', name: 'The imperial ramp', text: 'A carved stone slab with dragons, between the two flights of the front stair.', view: 'today' },
          { id: 'beasts', name: 'The guardians', text: 'The figures along the ridge: the number of them marks the rank of the building.', view: 'beasts' },
        ],
      },
    },
  ],
  label: {
    name: '紫禁城 · 太和殿',
    nameLang: 'zh-Hant',
    caption: 'Hall of Supreme Harmony · Beijing',
    lines: ['1406–1420 · rebuilt 1695–1697', 'Wood, brick and marble · throne hall', 'Inv. Nº 1420', '39.92° N · 116.39° E'],
  },
};
