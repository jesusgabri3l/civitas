// Server only (layout). Giza: the title is in hieroglyphs (Noto Sans Egyptian Hieroglyphs cut to its four signs, see hieroglyphs-name.css);
// Rokkitt 600 stays for the Latin chapter titles (Latin and Latin Extended: accents and ñ).
import '@fontsource/rokkitt/latin-600.css';
import '@fontsource/rokkitt/latin-ext-600.css';
import './hieroglyphs-name.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import hieroglyphs from './hieroglyphs-name.woff2?url';
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url';

/** Files to preload on the page of this city. */
export const fontPreloads = [hieroglyphs, cormorantLatin];
