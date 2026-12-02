// Server only (layout). Rio de Janeiro: Gabarito 600 for titles (Latin and Latin Extended: accents, ñ, ã, ç).
import '@fontsource/gabarito/latin-600.css';
import '@fontsource/gabarito/latin-ext-600.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import gabarito from '@fontsource/gabarito/files/gabarito-latin-600-normal.woff2?url';
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url';

/** Files to preload on the page of this city. */
export const fontPreloads = [gabarito, cormorantLatin];
