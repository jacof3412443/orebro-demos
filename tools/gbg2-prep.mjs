// Bygger allt för Göteborgslistan 2 (40 bolag utan egen hemsida) före astro build.
// Läser compacta poster i site/src/data/gbg2-src/p*.b64 (gzip + base64), hämtar foton från
// Google Maps med Playwright, skapar webp-varianter, favicon, apple-touch och OG samt
// skriver gbg2-new.ts och sidor under site/src/pages/v4/. Körs av "prebuild".
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(path.resolve(ROOT, 'site/package.json'));
const sharp = require('sharp');
const OUT = path.join(ROOT, 'site/public');
const SRC = path.join(ROOT, 'site/src/data/gbg2-src');

const chunks = fs.readdirSync(SRC).filter((f) => /^p\d+\.b64$/.test(f)).sort();
const b64 = chunks.map((f) => fs.readFileSync(path.join(SRC, f), 'utf8').replace(/\s+/g, '')).join('');
const RECS = JSON.parse(zlib.gunzipSync(Buffer.from(b64, 'base64')).toString('utf8'));
if (RECS.length !== 40) throw new Error('Väntade 40 bolag, fick ' + RECS.length);

import { buildAll } from './gbg2-build.mjs';
import { writeSites } from './gbg2-out.mjs';

const { SITES, KEYMAP } = buildAll(RECS);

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
    } catch (e) { if (i === 2) throw e; await new Promise((r) => setTimeout(r, 1000 * (i + 1))); }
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
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.35" stop-color="${prep.bg}" stop-opacity="0"/><stop offset="1" stop-color="${prep.bg}" stop-opacity="0.92"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/><rect x="${W - 250}" y="-70" width="190" height="190" rx="56" fill="${prep.accent}" transform="rotate(18 ${W - 155} 25)"/><rect x="48" y="${H - 78}" width="${W - 96}" height="14" rx="7" fill="${prep.accent}"/></svg>`);
  const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150"><rect width="150" height="150" rx="40" fill="${prep.ink}"/><circle cx="75" cy="75" r="40" fill="none" stroke="${prep.bg}" stroke-width="12"/><circle cx="75" cy="75" r="15" fill="${prep.accent}"/></svg>`);
  await sharp(photo).composite([{ input: Buffer.from(overlay), left: 0, top: 0 }, { input: tile, left: 64, top: 64 }]).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT, 'og', `${slug}.jpg`));
}
fs.mkdirSync(path.join(OUT, 'images'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'logos'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'og'), { recursive: true });

// foton från Google Maps
const need = SITES.filter((s) => !fs.existsSync(path.join(OUT, 'images', s.slug, 'hero.webp')) || !fs.existsSync(path.join(OUT, 'images', s.slug, 'about.webp')));
console.log('Sidor som behöver foton:', need.length);
const photoMap = {};
if (need.length) {
  const _pw = await import(pathToFileURL(require.resolve('playwright')).href);
  const chromium = _pw.chromium || _pw.default.chromium;
  const b = await chromium.launch({ executablePath: process.env.PW_CHROME || undefined, headless: true, args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'] });
  const ctx = await b.newContext({ locale: 'sv-SE', viewport: { width: 1360, height: 1000 }, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36' });
  let qi = 0;
  async function w() {
    const p = await ctx.newPage();
    while (true) {
      const i = qi++; if (i >= need.length) break;
      const s = need[i];
      let photos = [];
      for (let attempt = 0; attempt < 4 && photos.length < 6; attempt++) {
        try {
          const u = s._mapsUrl.includes('/maps/place/') ? s._mapsUrl.split('?')[0] + '?hl=sv' : `https://www.google.com/maps/search/${encodeURIComponent(s.name + ' ' + s.street + ' Göteborg')}?hl=sv`;
          await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 40000 });
          await p.waitForTimeout(4000 + attempt * 1500);
          const btn = p.locator('button[jsaction*="heroHeaderImage"]').first();
          if (await btn.count()) await btn.click({ timeout: 5000 });
          else { const alt = p.locator('button').filter({ hasText: /^Se foton$/ }).first(); if (await alt.count()) await alt.click({ timeout: 5000 }); }
          await p.waitForTimeout(3000);
          for (let k = 0; k < 5; k++) { await p.mouse.wheel(0, 1800); await p.waitForTimeout(600); }
          const raw = await p.evaluate(() => {
            const out = new Set();
            for (const el of document.querySelectorAll('img')) { const x = el.currentSrc || el.src; if (x.includes('googleusercontent') && !/grass-cs|branding|mapslogo|gps-cs/.test(x)) out.add(x); }
            for (const d of document.querySelectorAll('div[style*="background-image"]')) { const m = (d.style.backgroundImage || '').match(/https:\/\/lh\d\.googleusercontent\.com\/[^"')]+/); if (m) out.add(m[0]); }
            return [...out];
          });
          photos = raw.map((x) => x.split('=')[0] + '=w1600-h1600-k-no');
          if (photos.length >= 6) break;
        } catch (e) { console.log('fotförsök', attempt + 1, s.slug, String(e).slice(0, 70)); }
      }
      photos = photos.filter((x) => !/grass-cs/.test(x));
      if (photos.length < 6) throw new Error('För få foton för ' + s.slug + ': ' + photos.length);
      photoMap[s.slug] = photos.slice(0, 7);
      console.log('foton', s.slug, photoMap[s.slug].length);
    }
    await p.close();
  }
  await Promise.all([w(), w(), w()]);
  await b.close();
}

// ladda ner och bearbeta bilder
async function processSite(s) {
  const dir = path.join(OUT, 'images', s.slug);
  fs.mkdirSync(dir, { recursive: true });
  const urls = photoMap[s.slug] || [];
  const names = ['hero', 'about', 'g1', 'g2', 'g3', 'g4', 'g5'];
  const count = 2 + s._gal;
  for (let k = 0; k < count; k++) {
    const name = names[k];
    const dst = path.join(dir, `${name}.webp`);
    let width;
    if (fs.existsSync(dst)) width = (await sharp(dst).metadata()).width;
    else {
      const buf = await fetchBuffer(urls[k]);
      const info = await sharp(buf, { pages: 1 }).rotate().resize({ width: MAXW[name] || 1000, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(dst);
      width = info.width;
    }
    for (const w of WIDTHS) {
      if (w >= width) continue;
      const vdst = path.join(dir, `${name}-${w}.webp`);
      if (fs.existsSync(vdst)) continue;
      await sharp(dst).resize({ width: w, withoutEnlargement: true }).webp({ quality: 75, effort: 5 }).toFile(vdst);
    }
  }
  const prep = { bg: s.theme.heroBg, ink: s.theme.heroInk, accent: s.theme.heroHl };
  fs.writeFileSync(path.join(OUT, 'logos', `favicon-${s.key}.svg`), faviconSvg((s.name.match(/[A-Za-zÅÄÖåäö0-9]/) || ['G'])[0].toUpperCase(), prep));
  await appleTouch(path.join(OUT, 'logos', `apple-touch-${s.key}.png`), prep);
  if (!fs.existsSync(path.join(OUT, 'og', `${s.slug}.jpg`))) await makeOg(s.slug, prep);
}
let pi = 0;
const errs = [];
async function pw() {
  while (true) {
    const i = pi++; if (i >= SITES.length) break;
    try { await processSite(SITES[i]); } catch (e) { errs.push(`${SITES[i].slug}: ${String(e).slice(0, 100)}`); console.log('FEL bild', SITES[i].slug, String(e).slice(0, 100)); }
  }
}
await Promise.all([pw(), pw(), pw(), pw()]);
if (errs.length) { console.log(errs.join('\n')); process.exit(1); }

await writeSites(SITES, OUT, ROOT, sharp);
