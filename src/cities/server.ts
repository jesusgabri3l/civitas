// Server only (layout and views): what the client must never bundle, the stories and the fonts.
import type { Lang } from '../i18n/lang';
import { fontPreloads as athensFonts } from './athens/fonts';
import { story as athensStory } from './athens/story';
import { story as athensStoryEs } from './athens/story.es';
import { fontPreloads as djenneFonts } from './djenne/fonts';
import { story as djenneStory } from './djenne/story';
import { story as djenneStoryEs } from './djenne/story.es';
import { fontPreloads as forbiddenCityFonts } from './forbidden-city/fonts';
import { story as forbiddenCityStory } from './forbidden-city/story';
import { story as forbiddenCityStoryEs } from './forbidden-city/story.es';
import { fontPreloads as gizaFonts } from './giza/fonts';
import { story as gizaStory } from './giza/story';
import { story as gizaStoryEs } from './giza/story.es';
import type { DestinationId } from './index';
import { fontPreloads as newYorkFonts } from './new-york/fonts';
import { story as newYorkStory } from './new-york/story';
import { story as newYorkStoryEs } from './new-york/story.es';
import { fontPreloads as parisFonts } from './paris/fonts';
import { story as parisStory } from './paris/story';
import { story as parisStoryEs } from './paris/story.es';
import { fontPreloads as rioFonts } from './rio-de-janeiro/fonts';
import { story as rioStory } from './rio-de-janeiro/story';
import { story as rioStoryEs } from './rio-de-janeiro/story.es';
import { fontPreloads as romeFonts } from './rome/fonts';
import { story as romeStory } from './rome/story';
import { story as romeStoryEs } from './rome/story.es';
import { fontPreloads as sanFranciscoFonts } from './san-francisco/fonts';
import { story as sanFranciscoStory } from './san-francisco/story';
import { story as sanFranciscoStoryEs } from './san-francisco/story.es';
import { fontPreloads as tajMahalFonts } from './taj-mahal/fonts';
import { story as tajMahalStory } from './taj-mahal/story';
import { story as tajMahalStoryEs } from './taj-mahal/story.es';
import type { MonumentStory } from './types';

/** The story of each monument that has its page built, per language. A city without one shows its stage alone. */
export const monumentStories: Record<Lang, Partial<Record<DestinationId, MonumentStory>>> = {
  en: { athens: athensStory, rome: romeStory, paris: parisStory, 'new-york': newYorkStory, 'san-francisco': sanFranciscoStory, giza: gizaStory, 'rio-de-janeiro': rioStory, djenne: djenneStory, 'taj-mahal': tajMahalStory, 'forbidden-city': forbiddenCityStory },
  es: { athens: athensStoryEs, rome: romeStoryEs, paris: parisStoryEs, 'new-york': newYorkStoryEs, 'san-francisco': sanFranciscoStoryEs, giza: gizaStoryEs, 'rio-de-janeiro': rioStoryEs, djenne: djenneStoryEs, 'taj-mahal': tajMahalStoryEs, 'forbidden-city': forbiddenCityStoryEs },
};

/** Fonts to preload on the page of each city (all their CSS is imported here, so SPA navigation finds them ready). */
export const fontPreloads: Record<DestinationId, string[]> = {
  athens: athensFonts,
  rome: romeFonts,
  paris: parisFonts,
  'new-york': newYorkFonts,
  'san-francisco': sanFranciscoFonts,
  giza: gizaFonts,
  'rio-de-janeiro': rioFonts,
  djenne: djenneFonts,
  'taj-mahal': tajMahalFonts,
  'forbidden-city': forbiddenCityFonts,
};
