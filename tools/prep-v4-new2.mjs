// Förbereder bilder, logotyper, favicons, apple-touch och OG-bilder för de 25 nya v4-sidorna (batch 3).
// Källbilderna ligger tillfälligt i /tmp/assets2 och är hämtade från företagens publika kanaler (Bokadirekt, Wolt, Google Images, Valei).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(path.resolve('site/package.json'));
const sharp = require('sharp');

const OUT = path.resolve('site/public');
const A = '/tmp/assets2';
fs.mkdirSync(path.join(OUT, 'images'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'logos'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'og'), { recursive: true });

const C = (src, name, crop) => ({ src, name, crop });

const sites = [
  {
    slug: 'bara-vara-coffeeshop', key: 'baravara', initial: 'B', bg: '#2f4a3c', ink: '#fbf6ea', paper: '#f7f1e4', accent: '#e7b34c',
    logo: null,
    hero: C(`${A}/bara-vara-coffeeshop/hero`, 'hero'),
    about: C(`${A}/bara-vara-coffeeshop/w02`, 'smorgas'),
    gallery: [
      C(`${A}/bara-vara-coffeeshop/w03`, 'mat-1'), C(`${A}/bara-vara-coffeeshop/w04`, 'mat-2'),
      C(`${A}/bara-vara-coffeeshop/w05`, 'kaffe'), C(`${A}/bara-vara-coffeeshop/w06`, 'bakverk'),
      C(`${A}/bara-vara-coffeeshop/w11`, 'bagel'), C(`${A}/bara-vara-coffeeshop/w08`, 'toast')
    ]
  },
  {
    slug: 'pizzeria-galejan', key: 'galejan', initial: 'G', bg: '#b3261e', ink: '#fff6e6', paper: '#fbf2e2', accent: '#f3c14b',
    logo: null,
    hero: C(`${A}/pizzeria-galejan/hero`, 'hero'),
    about: C(`${A}/pizzeria-galejan/w02`, 'kebabtallrik'),
    gallery: [
      C(`${A}/pizzeria-galejan/w01`, 'pizza'), C(`${A}/pizzeria-galejan/w03`, 'kebabtallrik-2'), C(`${A}/pizzeria-galejan/w04`, 'dip')
    ]
  },
  {
    slug: 'spicy-kitchen', key: 'spicy', initial: 'S', bg: '#7a1f1a', ink: '#fff4df', paper: '#fdf1df', accent: '#f0a13a',
    logo: null,
    hero: C(`${A}/spicy-kitchen/hero`, 'hero'),
    about: C(`${A}/spicy-kitchen/w03`, 'spett'),
    gallery: [
      C(`${A}/spicy-kitchen/w02`, 'curry-1'), C(`${A}/spicy-kitchen/w07`, 'curry-2'), C(`${A}/spicy-kitchen/w10`, 'curry-3'),
      C(`${A}/spicy-kitchen/w11`, 'curry-4'), C(`${A}/spicy-kitchen/w05`, 'curry-5')
    ]
  },
  {
    slug: 'wadkopings-handelsbod', key: 'handelsbod', initial: 'W', bg: '#a33a22', ink: '#fff6e8', paper: '#f8efe0', accent: '#f0c76a',
    logo: null,
    hero: C(`${A}/wadkopings-handelsbod/g01.jpg`, 'hero'),
    about: C(`${A}/wadkopings-handelsbod/g04.jpg`, 'interior'),
    gallery: [
      C(`${A}/wadkopings-handelsbod/g05.jpg`, 'fasad'), C(`${A}/wadkopings-handelsbod/g03.jpg`, 'skylt'), C(`${A}/wadkopings-handelsbod/g02.jpg`, 'gata')
    ]
  },
  {
    slug: 'frokens', key: 'frokens', initial: 'F', bg: '#7a4b5c', ink: '#fbf3ee', paper: '#f9f1ec', accent: '#e8b7c3',
    logo: null,
    hero: C(`${A}/frokens/g01.jpg`, 'hero'),
    about: C(`${A}/frokens/g02.jpg`, 'entré'),
    gallery: [
      C(`${A}/frokens/g03.jpg`, 'logotyp')
    ]
  },
  {
    slug: 'hans-hakanskor', key: 'hanshakan', initial: 'H', bg: '#1f4b33', ink: '#f7f4e8', paper: '#f4f0e4', accent: '#d7a441',
    logo: null,
    hero: C(`${A}/hans-hakanskor/g03.jpg`, 'hero'),
    about: C(`${A}/hans-hakanskor/g05.jpg`, 'skor'),
    gallery: [
      C(`${A}/hans-hakanskor/g02.jpg`, 'sula'), C(`${A}/hans-hakanskor/g04.jpg`, 'känga')
    ]
  },
  {
    slug: 'rocking-retro', key: 'rocking', initial: 'R', bg: '#2d4f6b', ink: '#fdf5e4', paper: '#f7efe0', accent: '#e5a93d',
    logo: null,
    hero: C(`${A}/rocking-retro/g03.jpg`, 'hero'),
    about: C(`${A}/rocking-retro/g04.jpg`, 'interior'),
    gallery: [
      C(`${A}/rocking-retro/g02.jpg`, 'butik'), C(`${A}/rocking-retro/g05.jpg`, 'glas'), C(`${A}/rocking-retro/g06.jpg`, 'lampor')
    ]
  },
  {
    slug: 'milia-jewellery', key: 'milia', initial: 'M', bg: '#141b33', ink: '#fbf1d9', paper: '#f8f1e3', accent: '#d8b25f',
    logo: null,
    hero: C(`${A}/milia-jewellery/g02.jpg`, 'hero'),
    about: C(`${A}/milia-jewellery/g04.jpg`, 'halsband'),
    gallery: [
      C(`${A}/milia-jewellery/g03.jpg`, 'ringar'), C(`${A}/milia-jewellery/g01.jpg`, 'guld')
    ]
  },
  {
    slug: 'stellarum', key: 'stellarum', initial: 'S', bg: '#3c2340', ink: '#fbf1e6', paper: '#f6eee4', accent: '#e9a04a',
    logo: null,
    hero: C(`${A}/stellarum/g01.jpg`, 'hero'),
    about: C(`${A}/stellarum/g03.jpg`, 'entré'),
    gallery: [
      C(`${A}/stellarum/g02.jpg`, 'dubbellampa'), C(`${A}/stellarum/g04.jpg`, 'orange-lampa')
    ]
  },
  {
    slug: 'gerdas-blomster', key: 'gerdas', initial: 'G', bg: '#4d6a3d', ink: '#fbf5e8', paper: '#f8f2e6', accent: '#e5a98b',
    logo: null,
    hero: C(`${A}/gerdas-blomster/g02.jpg`, 'hero'),
    about: C(`${A}/gerdas-blomster/g01.jpg`, 'butik'),
    gallery: [
      C(`${A}/gerdas-blomster/g03.jpg`, 'bukett-1'), C(`${A}/gerdas-blomster/g04.jpg`, 'bukett-2'), C(`${A}/gerdas-blomster/g05.jpg`, 'skylt')
    ]
  },
  {
    slug: 'blommeriet', key: 'blommeriet', initial: 'B', bg: '#5a6b3c', ink: '#fbf6e9', paper: '#f7f2e5', accent: '#d68f86',
    logo: { src: `${A}/blommeriet/g01.jpg`, trim: true },
    hero: C(`${A}/blommeriet/g03.jpg`, 'hero'),
    about: C(`${A}/blommeriet/g05.jpg`, 'butik'),
    gallery: [
      C(`${A}/blommeriet/g02.jpg`, 'bukett-1'), C(`${A}/blommeriet/g04.jpg`, 'skylt')
    ]
  },
  {
    slug: 'gladje-design', key: 'gladje', initial: 'G', bg: '#7b2f2a', ink: '#fbf3e7', paper: '#f8f0e4', accent: '#e6b55c',
    logo: null,
    hero: C(`${A}/gladje-design/g04.jpg`, 'hero'),
    about: C(`${A}/gladje-design/g02.jpg`, 'skylt'),
    gallery: [
      C(`${A}/gladje-design/g01.jpg`, 'dörr'), C(`${A}/gladje-design/g05.jpg`, 'interior'), C(`${A}/gladje-design/g06.jpg`, 'skylt-2')
    ]
  },
  {
    slug: 'showcase-nails-orebro', key: 'showcase', initial: 'S', bg: '#5b2338', ink: '#fff2f5', paper: '#fbf0f2', accent: '#f2a8bd',
    logo: null,
    hero: C(`${A}/showcase-nails-orebro/gal02.jpg`, 'hero'),
    about: C(`${A}/showcase-nails-orebro/gal04.jpg`, 'naglar'),
    gallery: [
      C(`${A}/showcase-nails-orebro/gal03.jpg`, 'naglar-1'), C(`${A}/showcase-nails-orebro/gal08.jpg`, 'naglar-2'),
      C(`${A}/showcase-nails-orebro/gal09.jpg`, 'naglar-3'), C(`${A}/showcase-nails-orebro/gal10.jpg`, 'naglar-4'),
      C(`${A}/showcase-nails-orebro/gal06.jpg`, 'naglar-5')
    ]
  },
  {
    slug: 'mymy-nails', key: 'mymy', initial: 'M', bg: '#8a2f3f', ink: '#fff5f2', paper: '#fbf1ef', accent: '#e7b98b',
    logo: null,
    hero: C(`${A}/mymy-nails/gal01.jpg`, 'hero'),
    about: C(`${A}/mymy-nails/gal03.jpg`, 'naglar'),
    gallery: [
      C(`${A}/mymy-nails/gal02.jpg`, 'naglar-1'), C(`${A}/mymy-nails/gal04.jpg`, 'naglar-2'), C(`${A}/mymy-nails/gal05.jpg`, 'naglar-3')
    ]
  },
  {
    slug: 'studion', key: 'studion', initial: 'S', bg: '#25211f', ink: '#f6f0e6', paper: '#f4efe6', accent: '#d9b36a',
    logo: { src: `${A}/studion/gal02.jpg`, trim: true },
    hero: C(`${A}/studion/gal03.jpg`, 'hero'),
    about: C(`${A}/studion/gal01.jpg`, 'skylt'),
    gallery: [
      C(`${A}/studion/gal04.jpg`, 'behandling')
    ]
  },
  {
    slug: 'kenzai-beauty-clinic', key: 'kenzai', initial: 'K', bg: '#3f4f41', ink: '#f8f4ea', paper: '#f5f1e8', accent: '#c9a86a',
    logo: { src: `${A}/kenzai-beauty-clinic/gal02.jpg`, trim: true },
    hero: C(`${A}/kenzai-beauty-clinic/gal08.jpg`, 'hero'),
    about: C(`${A}/kenzai-beauty-clinic/gal05.jpg`, 'salong'),
    gallery: [
      C(`${A}/kenzai-beauty-clinic/gal09.jpg`, 'terapeut'), C(`${A}/kenzai-beauty-clinic/gal04.jpg`, 'produkter'),
      C(`${A}/kenzai-beauty-clinic/gal03.jpg`, 'skylt'), C(`${A}/kenzai-beauty-clinic/gal07.jpg`, 'hylla')
    ]
  },
  {
    slug: 'beauty-by-s', key: 'beautybys', initial: 'B', bg: '#1c1c1c', ink: '#f7f1e6', paper: '#f4efe6', accent: '#d0a35c',
    logo: { src: `${A}/beauty-by-s/gal02.jpg`, trim: true },
    hero: C(`${A}/beauty-by-s/gal01.jpg`, 'hero'),
    about: C(`${A}/beauty-by-s/gal09.jpg`, 'massage'),
    gallery: [
      C(`${A}/beauty-by-s/gal06.jpg`, 'resultat'), C(`${A}/beauty-by-s/gal07.jpg`, 'behandling'),
      C(`${A}/beauty-by-s/gal08.jpg`, 'produkt'), C(`${A}/beauty-by-s/gal10.jpg`, 'produkter'), C(`${A}/beauty-by-s/gal04.jpg`, 'akne')
    ]
  },
  {
    slug: 'setara-beauty-bar', key: 'setara', initial: 'S', bg: '#7c5f4a', ink: '#fbf5ec', paper: '#f8f2e9', accent: '#e2bd85',
    logo: { src: `${A}/setara-beauty-bar/gal02.jpg`, trim: true },
    hero: C(`${A}/setara-beauty-bar/gal07.jpg`, 'hero'),
    about: C(`${A}/setara-beauty-bar/gal05.jpg`, 'ansikte'),
    gallery: [
      C(`${A}/setara-beauty-bar/gal08.jpg`, 'fransar'), C(`${A}/setara-beauty-bar/gal09.jpg`, 'bryn'),
      C(`${A}/setara-beauty-bar/gal10.jpg`, 'bryn-2'), C(`${A}/setara-beauty-bar/gal06.jpg`, 'modell')
    ]
  },
  {
    slug: 'fix-m-beauty-station', key: 'fixm', initial: 'F', bg: '#2b2622', ink: '#fbf3e3', paper: '#f8f1e6', accent: '#e0b56f',
    logo: { src: `${A}/fix-m-beauty-station/gal02.jpg`, trim: true },
    hero: C(`${A}/fix-m-beauty-station/gal01.jpg`, 'hero'),
    about: C(`${A}/fix-m-beauty-station/gal06.jpg`, 'spa'),
    gallery: [
      C(`${A}/fix-m-beauty-station/gal03.jpg`, 'fransar'), C(`${A}/fix-m-beauty-station/gal04.jpg`, 'naglar-1'),
      C(`${A}/fix-m-beauty-station/gal05.jpg`, 'fransar-2'), C(`${A}/fix-m-beauty-station/gal07.jpg`, 'naglar-2'),
      C(`${A}/fix-m-beauty-station/gal08.jpg`, 'naglar-3'), C(`${A}/fix-m-beauty-station/gal09.jpg`, 'naglar-4'),
      C(`${A}/fix-m-beauty-station/gal10.jpg`, 'naglar-5')
    ]
  },
  {
    slug: 'evinsbeauty', key: 'evins', initial: 'E', bg: '#59514b', ink: '#fbf5ee', paper: '#f6f0e9', accent: '#d9b28d',
    logo: { src: `${A}/evinsbeauty/gal02.jpg`, trim: true },
    hero: C(`${A}/evinsbeauty/gal01.jpg`, 'hero'),
    about: C(`${A}/evinsbeauty/gal07.jpg`, 'salong'),
    gallery: [
      C(`${A}/evinsbeauty/gal03.jpg`, 'bryn'), C(`${A}/evinsbeauty/gal05.jpg`, 'loshar-1'),
      C(`${A}/evinsbeauty/gal06.jpg`, 'loshår-2'), C(`${A}/evinsbeauty/gal08.jpg`, 'utbildning')
    ]
  },
  {
    slug: 'goldfinger-barber', key: 'goldfinger', initial: 'G', bg: '#151310', ink: '#f7f1e3', paper: '#f3eee3', accent: '#d3aa5a',
    logo: { src: `${A}/goldfinger-barber/gal05.jpg`, trim: true },
    hero: C(`${A}/goldfinger-barber/gal01.jpg`, 'hero'),
    about: C(`${A}/goldfinger-barber/gal03.jpg`, 'skägg'),
    gallery: [
      C(`${A}/goldfinger-barber/gal04.jpg`, 'fade')
    ]
  },
  {
    slug: 'ab-barbershop-vaster', key: 'abbarber', initial: 'A', bg: '#141a2b', ink: '#f2efe6', paper: '#f0ede4', accent: '#d8b05a',
    logo: { src: `${A}/ab-barbershop-vaster/gal02.jpg`, trim: true },
    hero: C(`${A}/ab-barbershop-vaster/gal01.jpg`, 'hero'),
    about: C(`${A}/ab-barbershop-vaster/gal03.jpg`, 'klippning'),
    gallery: [
      C(`${A}/ab-barbershop-vaster/gal04.jpg`, 'rakning'), C(`${A}/ab-barbershop-vaster/gal05.jpg`, 'skägg'),
      C(`${A}/ab-barbershop-vaster/gal06.jpg`, 'fade'), C(`${A}/ab-barbershop-vaster/gal07.jpg`, 'klippning-2'),
      C(`${A}/ab-barbershop-vaster/gal08.jpg`, 'salong'), C(`${A}/ab-barbershop-vaster/gal09.jpg`, 'klippning-3')
    ]
  },
  {
    slug: 'studio-svahn', key: 'svahn', initial: 'S', bg: '#2f6f75', ink: '#fbf4ec', paper: '#f7f1e8', accent: '#e8b49a',
    logo: { src: `${A}/studio-svahn/gal02.jpg`, trim: true },
    hero: C(`${A}/studio-svahn/gal07.jpg`, 'hero'),
    about: C(`${A}/studio-svahn/gal03.jpg`, 'rum'),
    gallery: [
      C(`${A}/studio-svahn/gal05.jpg`, 'massage'), C(`${A}/studio-svahn/gal08.jpg`, 'oljor'),
      C(`${A}/studio-svahn/gal09.jpg`, 'terapeut'), C(`${A}/studio-svahn/gal06.jpg`, 'fasad')
    ]
  },
  {
    slug: 'southcut-barbershop', key: 'southcut', initial: 'S', bg: '#1b1b1b', ink: '#f4efe5', paper: '#f1ede4', accent: '#c9553f',
    logo: null,
    hero: C(`${A}/southcut-barbershop/hero.jpg`, 'hero'),
    about: C(`${A}/southcut-barbershop/g02.jpg`, 'inredning'),
    gallery: [
      C(`${A}/southcut-barbershop/g04.jpg`, 'klippning'), C(`${A}/southcut-barbershop/g05.jpg`, 'barberare'),
      C(`${A}/southcut-barbershop/g06.jpg`, 'salong'), C(`${A}/southcut-barbershop/g07.jpg`, 'team'),
      C(`${A}/southcut-barbershop/g01.jpg`, 'svartvitt')
    ]
  },
  {
    slug: 'essenza-clinic-head-spa', key: 'essenza', initial: 'E', bg: '#3a2b33', ink: '#fbf2e8', paper: '#f7f0e7', accent: '#e0a676',
    logo: null,
    hero: C(`${A}/essenza-clinic-head-spa/gal01.jpg`, 'hero'),
    about: C(`${A}/essenza-clinic-head-spa/gal02.jpg`, 'rum'),
    gallery: [
      C(`${A}/essenza-clinic-head-spa/gal03.jpg`, 'salong'), C(`${A}/essenza-clinic-head-spa/gal06.jpg`, 'head-spa'),
      C(`${A}/essenza-clinic-head-spa/gal07.jpg`, 'produkter'), C(`${A}/essenza-clinic-head-spa/gal08.jpg`, 'behandling'),
      C(`${A}/essenza-clinic-head-spa/gal09.jpg`, 'vatten')
    ]
  }
];

async function saveImage(cfg, item, maxWidth) {
  let img;
  if (item.crop) {
    const meta = await sharp(item.src, { pages: 1 }).rotate().metadata();
    img = sharp(item.src, { pages: 1 }).rotate().extract({
      left: Math.round(meta.width * item.crop.left), top: Math.round(meta.height * item.crop.top),
      width: Math.round(meta.width * item.crop.width), height: Math.round(meta.height * item.crop.height)
    });
  } else {
    img = sharp(item.src, { pages: 1 }).rotate();
  }
  const meta = await img.metadata();
  const outW = Math.min(meta.width, maxWidth);
  const dir = path.join(OUT, 'images', cfg.slug);
  fs.mkdirSync(dir, { recursive: true });
  const outPath = path.join(dir, `${item.name}.webp`);
  const info = await img.resize({ width: outW, withoutEnlargement: true }).webp({ quality: 82, effort: 5 }).toFile(outPath);
  return { name: item.name, w: info.width, h: info.height };
}

async function saveLogo(cfg) {
  if (!cfg.logo) return null;
  let img;
  if (cfg.logo.crop) {
    const meta = await sharp(cfg.logo.src, { pages: 1 }).rotate().metadata();
    img = sharp(cfg.logo.src, { pages: 1 }).rotate().extract({
      left: Math.round(meta.width * cfg.logo.crop.left), top: Math.round(meta.height * cfg.logo.crop.top),
      width: Math.round(meta.width * cfg.logo.crop.width), height: Math.round(meta.height * cfg.logo.crop.height)
    });
  } else {
    img = sharp(cfg.logo.src, { pages: 1 }).rotate();
    if (cfg.logo.trim) img = img.trim({ threshold: 12 });
  }
  img = img.resize({ height: 200, withoutEnlargement: true });
  const buf = await img.png().toBuffer({ resolveWithObject: true });
  fs.writeFileSync(path.join(OUT, 'logos', `${cfg.slug}.png`), buf.data);
  return { w: buf.info.width, h: buf.info.height };
}

function faviconSvg(cfg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="18" fill="${cfg.bg}"/><circle cx="52" cy="12" r="7" fill="${cfg.accent}"/><text x="31" y="45" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-weight="700" font-size="38" fill="${cfg.ink}">${cfg.initial}</text></svg>\n`;
}

async function appleTouch(cfg, logoInfo) {
  const size = 180;
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" fill="${cfg.bg}"/><circle cx="150" cy="30" r="42" fill="${cfg.accent}" opacity="0.9"/><circle cx="24" cy="164" r="36" fill="${cfg.accent}" opacity="0.35"/></svg>`);
  const comps = [];
  if (logoInfo) {
    const lbuf = await sharp(path.join(OUT, 'logos', `${cfg.slug}.png`)).resize({ width: 112, height: 112, fit: 'inside' }).png().toBuffer();
    const lm = await sharp(lbuf).metadata();
    const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="136" height="136"><rect width="136" height="136" rx="34" fill="${cfg.paper}"/></svg>`);
    comps.push({ input: tile, left: 22, top: 22 }, { input: lbuf, left: 22 + Math.round((136 - lm.width) / 2), top: 22 + Math.round((136 - lm.height) / 2) });
  } else {
    const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="136" height="136"><rect width="136" height="136" rx="34" fill="${cfg.paper}"/><circle cx="68" cy="68" r="34" fill="none" stroke="${cfg.bg}" stroke-width="10"/><circle cx="68" cy="68" r="12" fill="${cfg.accent}"/></svg>`);
    comps.push({ input: tile, left: 22, top: 22 });
  }
  await sharp(bg).composite(comps).png().toFile(path.join(OUT, 'logos', `apple-touch-${cfg.key}.png`));
}

async function makeOg(cfg, logoInfo) {
  const W = 1200, H = 630;
  const basePath = path.join(OUT, 'images', cfg.slug, 'hero.webp');
  const photo = await sharp(basePath).resize(W, H, { fit: 'cover', position: 'attention' }).modulate({ brightness: 0.86 }).toBuffer();
  const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.35" stop-color="${cfg.bg}" stop-opacity="0"/><stop offset="1" stop-color="${cfg.bg}" stop-opacity="0.92"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#g)"/>
    <rect x="${W - 250}" y="-70" width="190" height="190" rx="56" fill="${cfg.accent}" transform="rotate(18 ${W - 155} 25)"/>
    <rect x="48" y="${H - 78}" width="${W - 96}" height="14" rx="7" fill="${cfg.accent}"/>
  </svg>`);
  const comps = [{ input: Buffer.from(overlay), left: 0, top: 0 }];
  if (logoInfo) {
    const lbuf = await sharp(path.join(OUT, 'logos', `${cfg.slug}.png`)).resize({ height: 130, withoutEnlargement: true }).png().toBuffer();
    const lm = await sharp(lbuf).metadata();
    const tileW = lm.width + 56, tileH = lm.height + 40;
    const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${tileW}" height="${tileH}"><rect width="${tileW}" height="${tileH}" rx="30" fill="${cfg.paper}"/></svg>`);
    comps.push({ input: tile, left: 64, top: 64 }, { input: lbuf, left: 64 + 28, top: 64 + 20 });
  } else {
    const tile = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="150" height="150"><rect width="150" height="150" rx="40" fill="${cfg.paper}"/><circle cx="75" cy="75" r="40" fill="none" stroke="${cfg.bg}" stroke-width="12"/><circle cx="75" cy="75" r="15" fill="${cfg.accent}"/></svg>`);
    comps.push({ input: tile, left: 64, top: 64 });
  }
  await sharp(photo).composite(comps).jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(OUT, 'og', `${cfg.slug}.jpg`));
}

async function build() {
  const summary = [];
  for (const cfg of sites) {
    const heroInfo = await saveImage(cfg, cfg.hero, 1400);
    const aboutInfo = cfg.about ? await saveImage(cfg, cfg.about, 1200) : null;
    const galleryInfo = [];
    for (const g of cfg.gallery) galleryInfo.push(await saveImage(cfg, g, 1200));
    const logoInfo = await saveLogo(cfg);
    fs.writeFileSync(path.join(OUT, 'logos', `favicon-${cfg.key}.svg`), faviconSvg(cfg));
    await appleTouch(cfg, logoInfo);
    await makeOg(cfg, logoInfo);
    summary.push({ slug: cfg.slug, key: cfg.key, hero: heroInfo, about: aboutInfo, gallery: galleryInfo, logo: logoInfo });
    console.log(cfg.slug, 'hero', `${heroInfo.w}x${heroInfo.h}`, 'about', aboutInfo ? `${aboutInfo.w}x${aboutInfo.h}` : 'none', 'gallery', galleryInfo.map((g) => `${g.name}:${g.w}x${g.h}`).join(' '), 'logo', logoInfo ? `${logoInfo.w}x${logoInfo.h}` : 'none');
  }
  fs.writeFileSync('/tmp/prep-summary2.json', JSON.stringify(summary, null, 1));
}
build().catch((e) => { console.error(e); process.exit(1); });
