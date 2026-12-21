// Förbereder bilder, logotyper, favicons, apple-touch, OG, datafil och sidfiler
// för Göteborgs-batchen (40 v4-sidor, december 2026).
// Kör från orebro-demos/: node tools/gbg-prep.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(path.resolve('site/package.json'));
const sharp = require('sharp');

const OUT = path.resolve('site/public');
const TMP = path.resolve('..', 'tmp-gbg');
const IMG_SRC = path.join(TMP, 'img');
const DATA_DIR = path.join(TMP, 'data');
const companies = JSON.parse(fs.readFileSync(path.join(TMP, 'companies.json'), 'utf8'));

fs.mkdirSync(path.join(OUT, 'images'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'logos'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'og'), { recursive: true });

const FONT_CSS = {
  'Bree Serif': "'Bree Serif', serif",
  Karla: "'Karla', sans-serif",
  'Baloo 2': "'Baloo 2', sans-serif",
  Asap: "'Asap', sans-serif",
  'Bodoni Moda': "'Bodoni Moda', serif",
  Jost: "'Jost', sans-serif",
  'Big Shoulders Display': "'Big Shoulders Display', sans-serif",
  'IBM Plex Sans': "'IBM Plex Sans', sans-serif",
  Rokkitt: "'Rokkitt', serif",
  Cabin: "'Cabin', sans-serif"
};

async function savePhoto(slug, srcFile, name, maxWidth) {
  const src = path.join(IMG_SRC, slug, srcFile);
  if (!fs.existsSync(src)) throw new Error(`${slug}: bildkällan saknas: ${srcFile}`);
  const img = sharp(src, { pages: 1 }).rotate();
  const meta = await img.metadata();
  const outW = Math.min(meta.width, maxWidth);
  const dir = path.join(OUT, 'images', slug);
  fs.mkdirSync(dir, { recursive: true });
  const info = await img.resize({ width: outW, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(path.join(dir, `${name}.webp`));
  return { w: info.width, h: info.height };
}

async function saveLogo(slug, logoCfg) {
  if (!logoCfg) return null;
  const src = path.join(IMG_SRC, slug, logoCfg.src);
  if (!fs.existsSync(src)) throw new Error(`${slug}: logotypkällan saknas: ${logoCfg.src}`);
  const isSvg = /\.svg$/i.test(logoCfg.src);
  let img;
  if (logoCfg.crop) {
    const meta = await sharp(src, { pages: 1, density: isSvg ? 300 : 72 }).rotate().metadata();
    img = sharp(src, { pages: 1, density: isSvg ? 300 : 72 }).rotate().extract({
      left: Math.round(meta.width * logoCfg.crop.left),
      top: Math.round(meta.height * logoCfg.crop.top),
      width: Math.max(1, Math.round(meta.width * logoCfg.crop.width)),
      height: Math.max(1, Math.round(meta.height * logoCfg.crop.height))
    });
  } else {
    img = sharp(src, { pages: 1, density: isSvg ? 300 : 72 }).rotate();
    if (logoCfg.trim) img = img.trim({ threshold: 12 });
  }
  img = img.resize({ height: 200, withoutEnlargement: true });
  const buf = await img.png().toBuffer({ resolveWithObject: true });
  fs.writeFileSync(path.join(OUT, 'logos', `${slug}.png`), buf.data);
  return { w: buf.info.width, h: buf.info.height };
}

function faviconSvg(slug, prep) {
  const initial = (prep.initial || 'G').replace(/[<>&]/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="${prep.bg}"/><circle cx="52" cy="12" r="7" fill="${prep.accent}"/><text x="31" y="45" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="38" fill="${prep.ink}">${initial}</text></svg>\n`;
}

async function appleTouch(key, prep, logoInfo, slug) {
  const size = 180;
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" fill="${prep.bg}"/><circle cx="150" cy="30" r="42" fill="${prep.accent}" opacity="0.9"/><circle cx="24" cy="164" r="36" fill="${prep.accent}" opacity="0.35"/></svg>`);
  const comps = [];
  if (logoInfo) {
    const lbuf = await sharp(path.join(OUT, 'logos', `${slug}.png`)).resize({ width: 112, height: 112, fit: 'inside' }).png().toBuffer();
    const lm = await sharp(lbuf).metadata();
    const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="136" height="136"><rect width="136" height="136" rx="34" fill="${prep.bg}"/></svg>`);
    comps.push({ input: tile, left: 22, top: 22 }, { input: lbuf, left: 22 + Math.round((136 - lm.width) / 2), top: 22 + Math.round((136 - lm.height) / 2) });
  } else {
    const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="136" height="136"><rect width="136" height="136" rx="34" fill="${prep.ink}"/><circle cx="68" cy="68" r="34" fill="none" stroke="${prep.bg}" stroke-width="10"/><circle cx="68" cy="68" r="12" fill="${prep.accent}"/></svg>`);
    comps.push({ input: tile, left: 22, top: 22 });
  }
  await sharp(bg).composite(comps).png().toFile(path.join(OUT, 'logos', `apple-touch-${key}.png`));
}

async function makeOg(slug, prep, logoInfo, heroInfo) {
  const W = 1200, H = 630;
  const basePath = path.join(OUT, 'images', slug, 'hero.webp');
  const photo = await sharp(basePath).resize(W, H, { fit: 'cover', position: 'attention' }).modulate({ brightness: 0.86 }).toBuffer();
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.35" stop-color="${prep.bg}" stop-opacity="0"/><stop offset="1" stop-color="${prep.bg}" stop-opacity="0.92"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    <rect x="${W - 250}" y="-70" width="190" height="190" rx="56" fill="${prep.accent}" transform="rotate(18 ${W - 155} 25)"/>
    <rect x="48" y="${H - 78}" width="${W - 96}" height="14" rx="7" fill="${prep.accent}"/>
  </svg>`);
  const comps = [{ input: Buffer.from(overlay), left: 0, top: 0 }];
  if (logoInfo) {
    const lbuf = await sharp(path.join(OUT, 'logos', `${slug}.png`)).resize({ height: 130, withoutEnlargement: true }).png().toBuffer();
    const lm = await sharp(lbuf).metadata();
    const tileW = lm.width + 56, tileH = lm.height + 40;
    const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tileW}" height="${tileH}"><rect width="${tileW}" height="${tileH}" rx="30" fill="${prep.ink}"/></svg>`);
    comps.push({ input: tile, left: 64, top: 64 }, { input: lbuf, left: 64 + 28, top: 64 + 20 });
  } else {
    const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150"><rect width="150" height="150" rx="40" fill="${prep.ink}"/><circle cx="75" cy="75" r="40" fill="none" stroke="${prep.bg}" stroke-width="12"/><circle cx="75" cy="75" r="15" fill="${prep.accent}"/></svg>`);
    comps.push({ input: tile, left: 64, top: 64 });
  }
  await sharp(photo).composite(comps).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT, 'og', `${slug}.jpg`));
}

const sites = [];
const overview = [];
const checks = {};
const summary = [];

for (const c of companies) {
  const slug = c.slug;
  const file = path.join(DATA_DIR, `${slug}.json`);
  if (!fs.existsSync(file)) {
    console.log('SAKNAS data:', slug);
    continue;
  }
  const d = JSON.parse(fs.readFileSync(file, 'utf8'));
  if (d.slug !== slug) throw new Error(`${slug}: fältet slug är "${d.slug}"`);

  const heroInfo = await savePhoto(slug, d.hero.src, 'hero', 1400);
  const aboutInfo = await savePhoto(slug, d.about.src, 'about', 1200);
  const galleryItems = [];
  for (let i = 0; i < d.gallery.items.length; i++) {
    const g = d.gallery.items[i];
    const info = await savePhoto(slug, g.src, `g${i + 1}`, 1000);
    galleryItems.push({ name: `g${i + 1}`, w: info.w, h: info.h, alt: g.alt, ...(g.caption ? { caption: g.caption } : {}), ...(g.ratio ? { ratio: g.ratio } : {}) });
  }
  const logoInfo = await saveLogo(slug, d.prep.logo);
  fs.writeFileSync(path.join(OUT, 'logos', `favicon-${d.key}.svg`), faviconSvg(slug, d.prep));
  await appleTouch(d.key, d.prep, logoInfo, slug);
  await makeOg(slug, d.prep, logoInfo, heroInfo);

  const t = d.theme;
  const site = {
    slug,
    key: d.key,
    name: d.name,
    ...(d.wordmark ? { wordmark: d.wordmark } : {}),
    type: d.type,
    kind: d.kind,
    title: d.title,
    description: d.description,
    footerTagline: d.footerTagline,
    directions: d.directions,
    ...(d.phoneLabel ? { phoneLabel: d.phoneLabel } : {}),
    ...(d.phoneHref ? { phoneHref: d.phoneHref } : {}),
    street: d.street,
    postal: d.postal,
    locality: d.locality || 'Göteborg',
    ...(d.mapQuery ? { mapQuery: d.mapQuery } : {}),
    ...(d.mapUrl ? { mapUrl: d.mapUrl } : {}),
    hours: d.hours,
    ...(d.hoursNote ? { hoursNote: d.hoursNote } : {}),
    ...(d.instagram ? { instagram: d.instagram } : {}),
    links: d.links,
    fonts: d.fonts,
    ...(d.displayWeight ? { displayWeight: d.displayWeight } : {}),
    ...(d.displayTrack ? { displayTrack: d.displayTrack } : {}),
    ...(d.brandSize ? { brandSize: d.brandSize } : {}),
    ...(d.brandCase ? { brandCase: d.brandCase } : {}),
    logo: logoInfo,
    ...(d.logoH ? { logoH: d.logoH } : {}),
    theme: t,
    badge: d.badge,
    hero: {
      eyebrow: d.hero.eyebrow,
      titleHtml: d.hero.titleHtml,
      lead: d.hero.lead,
      ...(d.hero.chips ? { chips: d.hero.chips } : {}),
      sticker: d.hero.sticker,
      image: { name: 'hero', w: heroInfo.w, h: heroInfo.h, alt: d.hero.alt },
      ratio: d.hero.ratio,
      ...(d.hero.frame ? { frame: d.hero.frame } : {})
    },
    ticker: d.ticker,
    about: {
      kicker: d.about.kicker,
      title: d.about.title,
      paras: d.about.paras,
      image: { name: 'about', w: aboutInfo.w, h: aboutInfo.h, alt: d.about.alt },
      ...(d.about.sticker ? { sticker: d.about.sticker } : {})
    },
    offer: {
      id: d.offer.id,
      kicker: d.offer.kicker,
      title: d.offer.title,
      ...(d.offer.lead ? { lead: d.offer.lead } : {}),
      ...(d.offer.note ? { note: d.offer.note } : {}),
      ...(d.offer.tint ? { tint: true } : {}),
      mode: d.offer.mode,
      ...(d.offer.prices ? { prices: d.offer.prices } : {}),
      ...(d.offer.cards ? { cards: d.offer.cards } : {})
    },
    gallery: {
      kicker: d.gallery.kicker,
      title: d.gallery.title,
      ...(d.gallery.lead ? { lead: d.gallery.lead } : {}),
      ...(d.gallery.tint ? { tint: true } : {}),
      items: galleryItems,
      ...(d.gallery.note ? { note: d.gallery.note } : {})
    },
    ...(d.info ? { info: d.info } : {}),
    cta: { ...d.cta, ...(d.cta.external ? { external: true } : {}) },
    variant: d.variant,
    deco: d.deco
  };
  sites.push(site);

  overview.push({
    name: d.name,
    kind: d.kind,
    address: d.street,
    hours: d.cardHours,
    href: `/v4/${slug}/`,
    bg: t.heroBg,
    ink: t.heroInk,
    accent: t.heroHl,
    btnInk: t.heroBg,
    font: FONT_CSS[d.fonts.display] || "'Bree Serif', serif",
    fontClass: d.fontClass || '',
    image: `responsiveImage('/images/${slug}/hero.webp', ${heroInfo.w}, imageWidths, cardSizesNewest)`,
    width: heroInfo.w,
    height: heroInfo.h,
    alt: d.hero.alt
  });

  const local = d.locality || 'Göteborg';
  const must = [d.name, d.street, `${d.postal} ${local}`, ...(d.phoneLabel ? [d.phoneLabel] : []), ...(d.must || [])];
  checks[slug] = {
    name: d.name,
    type: d.type,
    phone: d.phoneHref ? d.phoneHref.replace('tel:', '') : null,
    street: d.street,
    postal: d.postal,
    locality: local,
    must,
    links: d.links.map((l) => l.href),
    ...(logoInfo ? { logo: `logos/${slug}.png` } : {}),
    ...(d.noPhone || !d.phoneHref ? { noPhone: true } : {})
  };

  summary.push(`${slug}: hero ${heroInfo.w}x${heroInfo.h}, about ${aboutInfo.w}x${aboutInfo.h}, gallery ${galleryItems.length}, logo ${logoInfo ? `${logoInfo.w}x${logoInfo.h}` : 'none'}`);
}

for (const s of sites) {
  const dir = path.join('site/src/pages/v4', s.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.astro'), `---\nimport V4NewSite from '../../../components/V4NewSite.astro';\nimport { getSite } from '../../../data/v4-new';\n\nconst site = getSite('${s.slug}');\n---\n\n<V4NewSite {site} />\n`);
}

fs.writeFileSync('site/src/data/gbg-new.ts', `import type { Site } from './v4-new';\n\nexport const gbgSites: Site[] = ${JSON.stringify(sites, null, 2)};\n`);
fs.writeFileSync(path.join(TMP, 'overview.json'), JSON.stringify(overview, null, 1));
fs.writeFileSync(path.join(TMP, 'check-data.json'), JSON.stringify(checks, null, 1));
fs.writeFileSync(path.join(TMP, 'prep-summary.txt'), summary.join('\n'));
console.log(summary.join('\n'));
console.log(`\nKlart: ${sites.length} sidor.`);
