import { url } from './url';

type FontDef = {
  file: string;
  weight: string;
  stack: string;
};

const FONTS = {
  'Bree Serif': { file: '/fonts/bree-serif-400-latin.woff2', weight: '400', stack: "'Bree Serif', Georgia, 'Times New Roman', serif" },
  'Karla': { file: '/fonts/karla-400-700-latin.woff2', weight: '400 700', stack: "'Karla', 'Segoe UI', Arial, sans-serif" },
  'Baloo 2': { file: '/fonts/baloo-2-400-800-latin.woff2', weight: '400 800', stack: "'Baloo 2', 'Trebuchet MS', system-ui, sans-serif" },
  'Asap': { file: '/fonts/asap-400-700-latin.woff2', weight: '400 700', stack: "'Asap', 'Segoe UI', Arial, sans-serif" },
  'Bodoni Moda': { file: '/fonts/bodoni-moda-400-900-latin.woff2', weight: '400 900', stack: "'Bodoni Moda', Georgia, 'Times New Roman', serif" },
  'Jost': { file: '/fonts/jost-400-700-latin.woff2', weight: '400 700', stack: "'Jost', 'Segoe UI', Arial, sans-serif" },
  'Big Shoulders Display': { file: '/fonts/big-shoulders-display-100-900-latin.woff2', weight: '100 900', stack: "'Big Shoulders Display', 'Arial Narrow', Impact, sans-serif" },
  'IBM Plex Sans': { file: '/fonts/ibm-plex-sans-400-600-latin.woff2', weight: '400 600', stack: "'IBM Plex Sans', 'Segoe UI', Arial, sans-serif" },
  'Rokkitt': { file: '/fonts/rokkitt-400-700-latin.woff2', weight: '400 700', stack: "'Rokkitt', Georgia, 'Times New Roman', serif" },
  'Cabin': { file: '/fonts/cabin-400-700-latin.woff2', weight: '400 700', stack: "'Cabin', 'Segoe UI', Arial, sans-serif" }
} satisfies Record<string, FontDef>;

export type FontName = keyof typeof FONTS;

/** @font-face för Inter Tight (gränssnitt) plus sidans display- och brödtexttypsnitt. */
export function fontFaceCss(display: FontName, body: FontName): string {
  const faces = [
    `@font-face{font-family:'Inter Tight';src:url('${url('/fonts/inter-tight-400-700-latin.woff2')}') format('woff2');font-weight:400 700;font-style:normal;font-display:swap}`,
    `@font-face{font-family:'${display}';src:url('${url(FONTS[display].file)}') format('woff2');font-weight:${FONTS[display].weight};font-style:normal;font-display:swap}`,
    ...(body === display
      ? []
      : [
          `@font-face{font-family:'${body}';src:url('${url(FONTS[body].file)}') format('woff2');font-weight:${FONTS[body].weight};font-style:normal;font-display:swap}`
        ])
  ];
  return faces.join('\n');
}

/** CSS-stack för en familj, inklusive lokal fallback. */
export function fontStack(name: FontName): string {
  return FONTS[name].stack;
}

/** Filen som ska preloadas för sidans displaytypsnitt. */
export function displayFontFile(name: FontName): string {
  return FONTS[name].file;
}
