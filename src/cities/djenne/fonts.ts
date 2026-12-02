// Server only (layout). Djenné: the title is in Arabic (Alkalami cut to the name, see alkalami-arabic-name.css);
// Alkalami 400 Latin and Latin Extended (é) stays for the chapter titles.
import '@fontsource/alkalami/latin-400.css';
import '@fontsource/alkalami/latin-ext-400.css';
import './alkalami-arabic-name.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import alkalamiArabic from './alkalami-arabic-name.woff2?url';
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url';

/** Files to preload on the page of this city. */
export const fontPreloads = [alkalamiArabic, cormorantLatin];
