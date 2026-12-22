import fs from 'node:fs';
import path from 'node:path';

export async function writeSites(SITES, OUT, ROOT, sharp) {
  // Dimensioner, datafil och sidor för Göteborgslistan 2.
  const outSites = [];
  for (const s of SITES) {
    const hm = await sharp(path.join(OUT, 'images', s.slug, 'hero.webp')).metadata();
    const am = await sharp(path.join(OUT, 'images', s.slug, 'about.webp')).metadata();
    const items = [];
    for (let k = 0; k < s._gal; k++) {
      const gm = await sharp(path.join(OUT, 'images', s.slug, `g${k + 1}.webp`)).metadata();
      const cap = ['Hos ' + s.name, 'I lokalen', 'Detaljer', 'Stämning', 'Från ' + s.name];
      items.push({ name: `g${k + 1}`, w: gm.width, h: gm.height, alt: `Bild från ${s.name} i ${s.locality}`, caption: cap[k], ratio: `${gm.width} / ${gm.height}` });
    }
    const clean = { ...s, hero: { ...s.hero, image: { ...s.hero.image, name: 'hero', w: hm.width, h: hm.height }, ratio: `${hm.width} / ${hm.height}` }, about: { ...s.about, image: { ...s.about.image, name: 'about', w: am.width, h: am.height } }, gallery: { ...s.gallery, items } };
    delete clean.logo; delete clean._mapsUrl; delete clean._gal;
    outSites.push(clean);
    const dir = path.join(ROOT, 'site/src/pages/v4', s.slug);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'index.astro'), `---\nimport V4NewSite from '../../../components/V4NewSite.astro';\nimport { getSite } from '../../../data/v4-new';\n\nconst site = getSite('${s.slug}');\n---\n\n<V4NewSite {site} />\n`);
  }
  fs.writeFileSync(path.join(ROOT, 'site/src/data/gbg2-new.ts'), `import type { Site } from './v4-new';\n\nexport const gbg2Sites: Site[] = ${JSON.stringify(outSites, null, 2)};\n`);
  console.log('Klart: ' + outSites.length + ' sajter, datafil och sidor skrivna.');
}
