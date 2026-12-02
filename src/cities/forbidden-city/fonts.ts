// Server only (layout). Forbidden City: Ma Shan Zheng (kaishu brush) for the Chinese title and label, cut to six glyphs (see ma-shan-zheng-name.css);
// Noto Serif TC 600 Latin for the chapter titles. Never Ma Shan Zheng's Latin: all Latin stays in Civitas faces.
import '@fontsource/noto-serif-tc/latin-600.css';
import '@fontsource/noto-serif-tc/latin-ext-600.css';
import './ma-shan-zheng-name.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-500.css';
import '@fontsource/cormorant-garamond/latin-400-italic.css';
import cormorantLatin from '@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2?url';

/** Files to preload on the page of this city. The cut Ma Shan Zheng (3.7 KB) is inlined in the CSS by the build, so there is nothing to preload. */
export const fontPreloads = [cormorantLatin];
