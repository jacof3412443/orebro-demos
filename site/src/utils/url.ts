// Hjälpare för länkar och resurser när sajten ligger under en bas-URL (GitHub Pages).
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefixar en intern sökväg med bas-URL:en. Externa länkar och ankare lämnas orörda. */
export function url(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  return BASE + (path.startsWith('/') ? path : `/${path}`);
}

/** Absolut adress (används för canonical och Open Graph). */
export function absoluteUrl(path: string): string {
  const site = (import.meta.env.SITE ?? 'https://jacof3412443.github.io').replace(/\/$/, '');
  return site + url(path);
}

/** Dagens öppetstatus går inte att räkna ut utan JS; vi visar bara tabellen. */
export const currentYear = new Date().getFullYear();
