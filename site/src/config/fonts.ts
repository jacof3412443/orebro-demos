// Självhostade typsnitt (woff2, latinsk delmängd) i public/fonts.
// Varje bolag laddar bara sina egna filer.
export interface FontFace {
  family: string;
  file: string;
  weight: string;
  style: 'normal' | 'italic';
  brands: string[];
}

export const fontFaces: FontFace[] = [
  { family: 'Fraunces', file: 'fraunces-400-700-latin.woff2', weight: '400 700', style: 'normal', brands: ['karsbjer'] },
  { family: 'Karla', file: 'karla-400-700-latin.woff2', weight: '400 700', style: 'normal', brands: ['karsbjer'] },
  { family: 'Young Serif', file: 'young-serif-400-latin.woff2', weight: '400', style: 'normal', brands: ['baicha'] },
  { family: 'Figtree', file: 'figtree-400-700-latin.woff2', weight: '400 700', style: 'normal', brands: ['baicha'] },
  { family: 'Playfair Display', file: 'playfair-display-400-700-latin.woff2', weight: '400 700', style: 'normal', brands: ['hairbykiiba'] },
  { family: 'Playfair Display', file: 'playfair-display-italic-400-700-latin.woff2', weight: '400 700', style: 'italic', brands: ['hairbykiiba'] },
  { family: 'Mulish', file: 'mulish-400-700-latin.woff2', weight: '400 700', style: 'normal', brands: ['hairbykiiba'] },
  { family: 'Bebas Neue', file: 'bebas-neue-400-latin.woff2', weight: '400', style: 'normal', brands: ['rsbarber'] },
  { family: 'Barlow', file: 'barlow-400-latin.woff2', weight: '400', style: 'normal', brands: ['rsbarber'] },
  { family: 'Barlow', file: 'barlow-500-latin.woff2', weight: '500', style: 'normal', brands: ['rsbarber'] },
  { family: 'Barlow', file: 'barlow-600-latin.woff2', weight: '600', style: 'normal', brands: ['rsbarber'] },
  { family: 'Instrument Serif', file: 'instrument-serif-400-latin.woff2', weight: '400', style: 'normal', brands: ['salong', 'oversikt'] },
  { family: 'Instrument Serif', file: 'instrument-serif-italic-400-latin.woff2', weight: '400', style: 'italic', brands: ['salong', 'oversikt'] },
  { family: 'Albert Sans', file: 'albert-sans-400-700-latin.woff2', weight: '400 700', style: 'normal', brands: ['salong', 'oversikt'] }
];
