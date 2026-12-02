// Server only (layout). Rio de Janeiro: Federo for titles (Latin only: the accents of ã, ç and é are in it).
import '@fontsource/federo/latin-400.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import federo from '@fontsource/federo/files/federo-latin-400-normal.woff2?url';
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url';

/** Files to preload on the page of this city. */
export const fontPreloads = [federo, cormorantLatin];
