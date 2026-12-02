// Server only (layout). Taj Mahal: the title is in Urdu (Gulzar Arabic cut to the name, see gulzar-arabic-name.css); Latin and Latin Extended stay for the chapter titles.
import '@fontsource/gulzar/latin-400.css';
import '@fontsource/gulzar/latin-ext-400.css';
import './gulzar-arabic-name.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import gulzarArabic from './gulzar-arabic-name.woff2?url';
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url';

/** Files to preload on the page of this city. */
export const fontPreloads = [gulzarArabic, cormorantLatin];
