// Självhostade typsnitt (woff2, latinsk delmängd). Filerna ligger i public/fonts.
export interface FontFace {
  family: string;
  file: string;
  weight: string;
  style: 'normal' | 'italic';
}

export const fontFaces: FontFace[] = [
  { family: 'Fraunces', file: 'fraunces-400-700-latin.woff2', weight: '400 700', style: 'normal' },
  { family: 'Karla', file: 'karla-400-700-latin.woff2', weight: '400 700', style: 'normal' },
  { family: 'Young Serif', file: 'young-serif-400-latin.woff2', weight: '400', style: 'normal' },
  { family: 'Figtree', file: 'figtree-400-700-latin.woff2', weight: '400 700', style: 'normal' },
  { family: 'Playfair Display', file: 'playfair-display-400-700-latin.woff2', weight: '400 700', style: 'normal' },
  { family: 'Playfair Display', file: 'playfair-display-italic-400-700-latin.woff2', weight: '400 700', style: 'italic' },
  { family: 'Mulish', file: 'mulish-400-700-latin.woff2', weight: '400 700', style: 'normal' },
  { family: 'Bebas Neue', file: 'bebas-neue-400-latin.woff2', weight: '400', style: 'normal' },
  { family: 'Barlow', file: 'barlow-400-latin.woff2', weight: '400', style: 'normal' },
  { family: 'Barlow', file: 'barlow-500-latin.woff2', weight: '500', style: 'normal' },
  { family: 'Barlow', file: 'barlow-600-latin.woff2', weight: '600', style: 'normal' },
  { family: 'Instrument Serif', file: 'instrument-serif-400-latin.woff2', weight: '400', style: 'normal' },
  { family: 'Instrument Serif', file: 'instrument-serif-italic-400-latin.woff2', weight: '400', style: 'italic' },
  { family: 'Albert Sans', file: 'albert-sans-400-700-latin.woff2', weight: '400 700', style: 'normal' }
];
