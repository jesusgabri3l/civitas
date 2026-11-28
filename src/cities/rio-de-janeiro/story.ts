import type { MonumentStory } from '../types';

/**
 * Rio de Janeiro: the story of Christ the Redeemer, chapter by chapter (states in cities/rio-de-janeiro/stage/rioConfig.ts).
 * Sources and the facts to state exactly are in docs/briefs/christ-the-redeemer.md §7-9 ("about six a year", "fingers of the right hand").
 */
export const story: MonumentStory = {
  city: 'Rio de Janeiro',
  cityLocal: 'Rio de Janeiro',
  cityLocalLang: 'pt',
  motif: 'pregas',
  hero: {
    id: 'prologue',
    year: 'Prologue',
    name: 'The maquette',
    kicker: 'RIO DE JANEIRO · 1922–1931',
    title: 'Cristo Redentor',
    titleLang: 'pt',
    subtitle: 'Christ the Redeemer',
    paragraphs: ['The first design held a globe and a cross. It changed until the arms became the cross. Watch it drawn, carved in Paris and dressed in stone by hand.'],
    cta: 'Begin',
  },
  chapters: [
    {
      id: 'design',
      year: '1922–23',
      name: 'The first design',
      kicker: '02 — The first design',
      title: 'A globe and a cross',
      paragraphs: [
        'The idea gathered strength in 1922, the centenary of Brazil’s independence. The Church launched a national campaign of donations, and that year more than 20,000 women, led by the writer Laurita Lacerda, signed a petition for the monument. Sugarloaf and the Morro Santo Antônio were also considered.',
        'In the first project by the engineer Heitor da Silva Costa, published in the Revista da Semana on 1 September 1923, Christ held a globe and a cross: they called it the “Cristo da bola”. The design kept changing, with the drawing of Carlos Oswald, until the arms opened into a cross.',
      ],
      facts: [
        { label: 'Engineer', value: 'Heitor da Silva Costa' },
        { label: 'Petition', value: '20,000+ women, 1922' },
        { label: 'Published', value: '1 Sep 1923' },
      ],
    },
    {
      id: 'paris',
      year: '1924–30',
      name: 'Paris',
      kicker: '03 — Paris',
      title: 'Carved in plaster',
      paragraphs: [
        'The contract with the sculptor Paul Landowski was signed on 3 November 1924. In his workshop in Boulogne he made a 4 m plaster maquette and carved life-size only the head (3.75 m) and the hands (3.20 m). They were shipped to Rio in pieces and copied there in concrete.',
        'His rule: the taller the statue, the smaller the head. Christ stands at least 12 heads tall.',
      ],
      facts: [
        { label: 'Contract', value: '3 Nov 1924' },
        { label: 'Head', value: '3.75 m' },
        { label: 'Each hand', value: '3.20 m' },
      ],
    },
    {
      id: 'build',
      year: '1926–31',
      name: 'Concrete and stone',
      kicker: '04 — Construction',
      title: 'A skin of soapstone',
      paragraphs: [
        'Work on the summit began in 1926; the Corcovado train, open since 1884, carried up the materials. The reinforced-concrete structure was calculated by Albert Caquot: four pillars on a base of 3.8 × 2.6 m, joined in 12 levels.',
        'The skin is a mosaic of soapstone from Carandaí, in Minas Gerais: triangles about 3 cm on a side and 7 mm thick, glued onto strips of linen by volunteers. Some wrote the names of relatives on the back.',
      ],
      facts: [
        { label: 'Pillars', value: '4' },
        { label: 'Levels', value: '12' },
        { label: 'Tiles', value: '~3 cm' },
      ],
    },
    {
      id: 'inauguration',
      year: '1931',
      name: '12 October',
      kicker: '05 — Inauguration',
      title: 'Arms open over the city',
      paragraphs: [
        'It was inaugurated on 12 October 1931, the day of Our Lady of Aparecida, with the blessing of Cardinal Sebastião Leme and Getúlio Vargas present. It was paid for with donations: it was not a gift from France.',
        'On the chest, the Sacred Heart measures about 1.30 m. Inside, the master builder Heitor Levy and the inspector Pedro Fernandes Viana left a glass vessel with records of their families.',
      ],
      facts: [
        { label: 'Inaugurated', value: '12 Oct 1931' },
        { label: 'Height', value: '38 m with pedestal' },
        { label: 'Paid by', value: 'Donations' },
      ],
    },
    {
      id: 'today',
      year: '2014',
      name: 'Lightning',
      kicker: '06 — Today',
      title: 'Struck, and mended',
      paragraphs: [
        'The lightning rods arrived in 1980. The peak is struck about six times a year. In January 2014 lightning damaged fingers of the right hand; the repair lasted until July, with soapstone, and the rods were extended.',
        'Since 2005 the statue has been protected by IPHAN, and since 2012 it is part of the UNESCO World Heritage site “Rio de Janeiro: Carioca Landscapes between the Mountain and the Sea”.',
      ],
      facts: [
        { label: 'Lightning rods', value: '1980' },
        { label: 'Repair', value: 'Jan – Jul 2014' },
        { label: 'UNESCO', value: '2012' },
      ],
    },
    {
      id: 'explore',
      year: 'You',
      name: 'Explore',
      kicker: '07 — Explore',
      title: 'Now, you',
      paragraphs: ['The whole story fits in one maquette. Turn it, switch between its states and tap its parts.'],
      explore: {
        credit: { text: 'Statue model: parlinsitorus (Sketchfab), CC BY 4.0, modified', href: 'https://sketchfab.com/3d-models/157dbdb9d8654651a5e5c9af7b412398' },
        hint: 'Drag to turn the maquette · tap a part',
        views: [
          { id: 'today', label: 'Today' },
          { id: '1923', label: '1923' },
          { id: 'structure', label: 'Inside' },
        ],
        parts: [
          {
            id: 'head',
            name: 'The head',
            text: '3.75 m. Landowski carved it life-size in his workshop in Boulogne, and it was shipped to Rio in pieces.',
          },
          {
            id: 'hands',
            name: 'The hands',
            text: '3.20 m each, also carved life-size in Paris. Lightning damaged the fingers of the right one in 2014.',
          },
          {
            id: 'heart',
            view: 'today',
            name: 'The Sacred Heart',
            text: 'About 1.30 m. Inside, Heitor Levy and Pedro Fernandes Viana left a glass vessel with records of their families.',
          },
          {
            id: 'mosaic',
            view: 'today',
            name: 'The soapstone skin',
            text: 'Triangles of soapstone from Carandaí (Minas Gerais), about 3 cm, glued onto linen by volunteers; some carry names on the back.',
          },
          {
            id: 'frame',
            view: 'structure',
            name: 'The frame',
            text: 'Four reinforced-concrete pillars joined in 12 levels, calculated by Albert Caquot.',
          },
          {
            id: 'rods',
            view: 'today',
            name: 'Lightning rods',
            text: 'Installed in 1980 and extended in 2014.',
          },
          {
            id: 'pedestal',
            name: 'The pedestal',
            text: '8 m tall; inside is the chapel of Our Lady of Aparecida.',
          },
        ],
      },
    },
  ],
  label: {
    name: 'Cristo Redentor',
    nameLang: 'pt',
    caption: 'Christ the Redeemer · Rio de Janeiro',
    lines: ['1922–1931 · Reinforced concrete, soapstone mosaic', '38 m with pedestal', 'Scale 1:150 · Inv. Nº 1931', '22.9519° S · 43.2105° W'],
  },
};
