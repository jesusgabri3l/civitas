// Server only (layout). Djenné: Alkalami 400 for titles (Latin and Latin Extended: é; Arabic for the museum label, downloaded only when an Arabic glyph is on the page).
import '@fontsource/alkalami/latin-400.css';
import '@fontsource/alkalami/latin-ext-400.css';
import '@fontsource/alkalami/arabic-400.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import alkalami from '@fontsource/alkalami/files/alkalami-latin-400-normal.woff2?url';
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url';

/** Files to preload on the page of this city. */
export const fontPreloads = [alkalami, cormorantLatin];
