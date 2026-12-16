import { fontFaces } from '../config/fonts';
import { url } from './url';

/** @font-face-regler för ett varumärke, med bas-URL:ade filvägar. */
export function fontCssFor(brand: string): string {
  return fontFaces
    .filter((f) => f.brands.includes(brand))
    .map(
      (f) =>
        `@font-face{font-family:'${f.family}';src:url('${url('/fonts/' + f.file)}') format('woff2');font-weight:${f.weight};font-style:${f.style};font-display:swap}`
    )
    .join('');
}
