// Server only (layout). Taj Mahal: Gulzar 400 for titles (Latin and Latin Extended for the title; the Arabic script is cut to the Urdu name of the museum label, see gulzar-arabic-name.css).
import '@fontsource/gulzar/latin-400.css';
import '@fontsource/gulzar/latin-ext-400.css';
import './gulzar-arabic-name.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import gulzar from '@fontsource/gulzar/files/gulzar-latin-400-normal.woff2?url';
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url';

/** Files to preload on the page of this city. */
export const fontPreloads = [gulzar, cormorantLatin];
