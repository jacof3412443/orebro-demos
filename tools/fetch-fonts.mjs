// Hämtar woff2-filer (endast latinsk delmängd) från Google Fonts och sparar dem i site/public/fonts.
// Kör: node tools/fetch-fonts.mjs
import fs from 'node:fs/promises';
import path from 'node:path';

const OUT = path.resolve('site/public/fonts');
const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';

// name = filnamnsprefix, query = Google Fonts CSS2-familjeparameter
const families = [
  { name: 'bree-serif', query: 'Bree+Serif' },
  { name: 'karla', query: 'Karla:wght@400..700' },
  { name: 'baloo-2', query: 'Baloo+2:wght@400..800' },
  { name: 'asap', query: 'Asap:wght@400..700' },
  { name: 'bodoni-moda', query: 'Bodoni+Moda:opsz,wght@6..96,400..900' },
  { name: 'jost', query: 'Jost:wght@400..700' },
  { name: 'big-shoulders-display', query: 'Big+Shoulders+Display:wght@100..900' },
  { name: 'ibm-plex-sans', query: 'IBM+Plex+Sans:wght@400;500;600' },
  { name: 'rokkitt', query: 'Rokkitt:wght@400..700' },
  { name: 'cabin', query: 'Cabin:wght@400..700' }
];

await fs.mkdir(OUT, { recursive: true });
const report = [];

for (const fam of families) {
  const cssUrl = `https://fonts.googleapis.com/css2?family=${fam.query}&display=swap`;
  const res = await fetch(cssUrl, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`CSS ${fam.name}: ${res.status}`);
  const css = await res.text();
  const blocks = css.split('/*').slice(1);
  let n = 0;
  for (const b of blocks) {
    const subset = b.slice(0, b.indexOf('*/')).trim();
    if (subset !== 'latin') continue;
    const style = /font-style:\s*(\w+)/.exec(b)?.[1] ?? 'normal';
    const weight = /font-weight:\s*([^;]+);/.exec(b)?.[1]?.trim().replace(/\s+/g, '-') ?? '400';
    const url = /url\((https:[^)]+)\)/.exec(b)?.[1];
    if (!url) continue;
    const file = `${fam.name}-${style === 'italic' ? 'italic-' : ''}${weight}-latin.woff2`;
    const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
    await fs.writeFile(path.join(OUT, file), buf);
    n++;
    report.push(`${file}  ${(buf.length / 1024).toFixed(1)} kB`);
  }
  if (n === 0) throw new Error(`Inga latin-block för ${fam.name}`);
}
console.log(report.join('\n'));
