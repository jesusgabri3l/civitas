// Server only (layout). San Francisco: League Gothic for titles (Latin and Latin Extended).
import '@fontsource/league-gothic/latin-400.css';
import '@fontsource/league-gothic/latin-ext-400.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import leagueGothic from '@fontsource/league-gothic/files/league-gothic-latin-400-normal.woff2?url';
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url';

/** Files to preload on the page of this city. */
export const fontPreloads = [leagueGothic, cormorantLatin];
