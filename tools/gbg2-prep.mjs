// Förbereder allt för Göteborgslistan 2 (40 bolag utan egen hemsida) före astro build.
// Läser site/src/data/gbg2-src/*.b64 (gzip + base64 JSON), hämtar bilder, skapar varianter,
// favicon, apple-touch och OG, samt skriver gbg2-new.ts och sidor under site/src/pages/v4/.
// Körs automatiskt av "prebuild" i site/package.json.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.resolve(ROOT, 'site/package.json'));
const sharp = require('sharp');
const OUT = path.join(ROOT, 'site/public');
const SRC = path.join(ROOT, 'site/src/data/gbg2-src');

// 1. läs in källfilerna (gzip + base64)
const chunks = fs.readdirSync(SRC).filter((f) => f.endsWith('.b64')).sort();
const META = [];
for (const f of chunks) {
  const raw = fs.readFileSync(path.join(SRC, f), 'utf8').replace(/\s+/g, '');
  const arr = JSON.parse(zlib.gunzipSync(Buffer.from(raw, 'base64')).toString('utf8'));
  META.push(...arr);
}
if (META.length !== 40) throw new Error('Väntade 40 sajter, fick ' + META.length);

const MAXW = { hero: 1400, about: 1200 };
const WIDTHS = [320, 480, 640, 720, 800, 960, 1200];

async function fetchBuffer(url) {
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/126 Safari/537.36' } });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 3000) throw new Error('liten fil ' + buf.length);
      return buf;
    } catch (e) {
      if (i === 2) throw e;
      await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
    }
  }
}

function faviconSvg(initial, prep) {
  const ch = (initial || 'G').replace(/[<>&]/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="${prep.bg}"/><circle cx="52" cy="12" r="7" fill="${prep.accent}"/><text x="31" y="45" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="38" fill="${prep.ink}">${ch}</text></svg>\n`;
}

async function appleTouch(file, prep) {
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180"><rect width="180" height="180" fill="${prep.bg}"/><circle cx="150" cy="30" r="42" fill="${prep.accent}" opacity="0.9"/><circle cx="24" cy="164" r="36" fill="${prep.accent}" opacity="0.35"/></svg>`);
  const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="136" height="136"><rect width="136" height="136" rx="34" fill="${prep.ink}"/><circle cx="68" cy="68" r="34" fill="none" stroke="${prep.bg}" stroke-width="10"/><circle cx="68" cy="68" r="12" fill="${prep.accent}"/></svg>`);
  await sharp(bg).composite([{ input: tile, left: 22, top: 22 }]).png().toFile(file);
}

async function makeOg(slug, prep) {
  const W = 1200, H = 630;
  const photo = await sharp(path.join(OUT, 'images', slug, 'hero.webp')).resize(W, H, { fit: 'cover', position: 'attention' }).modulate({ brightness: 0.86 }).toBuffer();
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.35" stop-color="${prep.bg}" stop-opacity="0"/><stop offset="1" stop-color="${prep.bg}" stop-opacity="0.92"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    <rect x="${W - 250}" y="-70" width="190" height="190" rx="56" fill="${prep.accent}" transform="rotate(18 ${W - 155} 25)"/>
    <rect x="48" y="${H - 78}" width="${W - 96}" height="14" rx="7" fill="${prep.accent}"/>
  </svg>`);
  const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150"><rect width="150" height="150" rx="40" fill="${prep.ink}"/><circle cx="75" cy="75" r="40" fill="none" stroke="${prep.bg}" stroke-width="12"/><circle cx="75" cy="75" r="15" fill="${prep.accent}"/></svg>`);
  await sharp(photo).composite([{ input: Buffer.from(overlay), left: 0, top: 0 }, { input: tile, left: 64, top: 64 }]).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT, 'og', `${slug}.jpg`));
}

fs.mkdirSync(path.join(OUT, 'images'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'logos'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'og'), { recursive: true });

// 2. bilder
const photosList = META.map((m) => ({ slug: m.site.slug, key: m.site.key, initial: m.prep.initial, ...m.prep, photos: m.photos }));
let idx = 0, made = 0, skipped = 0;
const errors = [];
async function worker() {
  while (true) {
    const i = idx++;
    if (i >= photosList.length) break;
    const c = photosList[i];
    try {
      const dir = path.join(OUT, 'images', c.slug);
      fs.mkdirSync(dir, { recursive: true });
      for (const [name, url] of Object.entries(c.photos)) {
        const dst = path.join(dir, `${name}.webp`);
        let width;
        if (fs.existsSync(dst)) {
          skipped++;
          width = (await sharp(dst).metadata()).width;
        } else {
          const buf = await fetchBuffer(url);
          const maxw = MAXW[name] || 1000;
          const info = await sharp(buf, { pages: 1 }).rotate().resize({ width: maxw, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(dst);
          made++;
          width = info.width;
        }
        for (const w of WIDTHS) {
          if (w >= width) continue;
          const vdst = path.join(dir, `${name}-${w}.webp`);
          if (fs.existsSync(vdst)) continue;
          await sharp(dst).resize({ width: w, withoutEnlargement: true }).webp({ quality: 75, effort: 5 }).toFile(vdst);
          made++;
        }
      }
      fs.writeFileSync(path.join(OUT, 'logos', `favicon-${c.key}.svg`), faviconSvg(c.initial, c));
      await appleTouch(path.join(OUT, 'logos', `apple-touch-${c.key}.png`), c);
      if (!fs.existsSync(path.join(OUT, 'og', `${c.slug}.jpg`))) await makeOg(c.slug, c);
    } catch (e) {
      errors.push(`${c.slug}: ${String(e).slice(0, 120)}`);
      console.log('FEL', c.slug, String(e).slice(0, 120));
    }
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
console.log(`Bilder: ${made} nya, ${skipped} fanns redan, ${errors.length} fel.`);
if (errors.length) process.exit(1);

// 3. dims, datafil och sidor
const sites = [];
for (const m of META) {
  const s = m.site;
  const hm = await sharp(path.join(OUT, 'images', s.slug, 'hero.webp')).metadata();
  const am = await sharp(path.join(OUT, 'images', s.slug, 'about.webp')).metadata();
  const items = [];
  for (let i = 0; i < m.gallery; i++) {
    const gm = await sharp(path.join(OUT, 'images', s.slug, `g${i + 1}.webp`)).metadata();
    items.push({ name: `g${i + 1}`, w: gm.width, h: gm.height, alt: `Bild från ${s.name} i ${s.locality}`, caption: i === 0 ? `Hos ${s.name}` : i === 1 ? 'I lokalen' : i === 2 ? 'Detaljer' : i === 3 ? 'Stämning' : `Från ${s.name}`, ratio: `${gm.width} / ${gm.height}` });
  }
  const hero = { ...s.hero, image: { ...s.hero.image, name: 'hero', w: hm.width, h: hm.height }, ratio: `${hm.width} / ${hm.height}` };
  const about = { ...s.about, image: { ...s.about.image, name: 'about', w: am.width, h: am.height } };
  const gallery = { ...s.gallery, items };
  const clean = { ...s, hero, about, gallery };
  delete clean.logo;
  sites.push(clean);
  const dir = path.join(ROOT, 'site/src/pages/v4', s.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.astro'), `---\nimport V4NewSite from '../../../components/V4NewSite.astro';\nimport { getSite } from '../../../data/v4-new';\n\nconst site = getSite('${s.slug}');\n---\n\n<V4NewSite {site} />\n`);
}
fs.writeFileSync(path.join(ROOT, 'site/src/data/gbg2-new.ts'), `import type { Site } from './v4-new';\n\nexport const gbg2Sites: Site[] = ${JSON.stringify(sites, null, 2)};\n`);
console.log('Klart: 40 sajter, datafil och sidor skrivna.');
