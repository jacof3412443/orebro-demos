import { url } from './url';

export type ResponsiveImage = {
  src: string;
  srcset: string;
  sizes: string;
};

/**
 * Bygger src, srcset och sizes för en bild med förgenererade varianter.
 * Varianter heter samma filnamn med -<bredd> före .webp och skapas av tools/build-responsive.mjs.
 */
export function responsiveImage(
  src: string,
  width: number,
  widths: number[],
  sizes: string
): ResponsiveImage {
  const base = src.replace(/\.webp$/, '');
  const candidates = widths
    .filter((w) => w < width)
    .sort((a, b) => a - b)
    .map((w) => `${url(`${base}-${w}.webp`)} ${w}w`);

  candidates.push(`${url(src)} ${width}w`);

  return {
    src: url(src),
    srcset: candidates.join(', '),
    sizes
  };
}
