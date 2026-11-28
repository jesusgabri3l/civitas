// Server only (layout). Rio de Janeiro: Poiret One 400 for titles (Latin and Latin Extended: accents, ñ, ã, ç).
import '@fontsource/poiret-one/latin-400.css';
import '@fontsource/poiret-one/latin-ext-400.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import poiret from '@fontsource/poiret-one/files/poiret-one-latin-400-normal.woff2?url';
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url';

/** Files to preload on the page of this city. */
export const fontPreloads = [poiret, cormorantLatin];
