// Förbereder bilder, logotyper, favicons, apple-touch och OG-bilder för de 20 nya v4-sidorna.
// Källbilderna ligger tillfälligt i /tmp/assets och är hämtade från företagens egna publika kanaler.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(path.resolve('site/package.json'));
const sharp = require('sharp');

const OUT = path.resolve('site/public');
const A = '/tmp/assets';
fs.mkdirSync(path.join(OUT, 'images'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'logos'), { recursive: true });
fs.mkdirSync(path.join(OUT, 'og'), { recursive: true });

const C = (src, name, crop) => ({ src, name, crop });

const sites = [
  {
    slug: 'tt-nails', key: 'tt', initial: 'T', bg: '#e64c8a', ink: '#fff4f7', paper: '#fff4f7', accent: '#ffd84d',
    logo: { src: `${A}/tt-nails/profile`, trim: true },
    hero: C(`${A}/tt-nails/gal04`, 'hero'),
    gallery: [
      C(`${A}/tt-nails/gal01`, 'nails-1'), C(`${A}/tt-nails/gal03`, 'nails-2'), C(`${A}/tt-nails/gal05`, 'nails-3'),
      C(`${A}/tt-nails/gal07`, 'nails-4'), C(`${A}/tt-nails/gal09`, 'nails-5'), C(`${A}/tt-nails/gal12`, 'nails-6')
    ]
  },
  {
    slug: 'gh-nails', key: 'gh', initial: 'G', bg: '#17150f', ink: '#f7f3ea', paper: '#f7f3ea', accent: '#c9a54a',
    logo: { src: `${A}/gh-nails/profile`, trim: false },
    hero: C(`${A}/gh-nails/gal12`, 'hero'),
    about: C(`${A}/gh-nails/gal02`, 'salon'),
    gallery: [
      C(`${A}/gh-nails/gal01`, 'nails-1'), C(`${A}/gh-nails/gal06`, 'nails-2'), C(`${A}/gh-nails/gal08`, 'nails-3'),
      C(`${A}/gh-nails/gal10`, 'nails-4'), C(`${A}/gh-nails/gal16`, 'nails-5'), C(`${A}/gh-nails/gal23`, 'nails-6')
    ]
  },
  {
    slug: 'mia-vu-beauty', key: 'miavu', initial: 'M', bg: '#8c2f39', ink: '#fbeee4', paper: '#fbf1e8', accent: '#e8c7b8',
    logo: null,
    hero: C(`${A}/mia-vu-beauty/gal14`, 'hero'),
    about: C(`${A}/mia-vu-beauty/gal09`, 'hands'),
    gallery: [
      C(`${A}/mia-vu-beauty/gal02`, 'nails-1'), C(`${A}/mia-vu-beauty/gal10`, 'nails-2'), C(`${A}/mia-vu-beauty/gal15`, 'nails-3'),
      C(`${A}/mia-vu-beauty/gal16`, 'nails-4'), C(`${A}/mia-vu-beauty/gal05`, 'lashes'), C(`${A}/mia-vu-beauty/gal18`, 'hands-2')
    ]
  },
  {
    slug: 'skonhetsstuga', key: 'stuga', initial: 'S', bg: '#3f6652', ink: '#f6f4ec', paper: '#f6f4ec', accent: '#f2b9b0',
    logo: null,
    hero: C(`${A}/skonhetsstuga/gal03`, 'hero'),
    about: C(`${A}/skonhetsstuga/gal02`, 'rum'),
    gallery: [
      C(`${A}/skonhetsstuga/gal04`, 'behandling-1'), C(`${A}/skonhetsstuga/gal01`, 'behandling-2', { left: 0, top: 0, width: 0.56, height: 1 })
    ]
  },
  {
    slug: 'sadaf-brows-beauty', key: 'sadaf', initial: 'S', bg: '#0f4c4c', ink: '#fff7ec', paper: '#f8f2ea', accent: '#e6a15c',
    logo: null,
    hero: C(`${A}/sadaf-brows-beauty/ig_C-svqX1IxY8.jpg`, 'hero'),
    gallery: [
      C(`${A}/sadaf-brows-beauty/gal01`, 'fransar'), C(`${A}/sadaf-brows-beauty/gal02`, 'bryn'), C(`${A}/sadaf-brows-beauty/gal03`, 'lappar')
    ]
  },
  {
    slug: 'amazing-orebro', key: 'amazing', initial: 'A', bg: '#141414', ink: '#fff6df', paper: '#f6f1e7', accent: '#ffcf24',
    logo: { src: `${A}/amazing-orebro/profile`, trim: false },
    hero: C(`${A}/amazing-orebro/gal01`, 'hero'),
    about: C(`${A}/amazing-orebro/gal02`, 'salong'),
    gallery: [
      C(`${A}/amazing-orebro/gal03`, 'hands'), C(`${A}/amazing-orebro/gal04`, 'portratt'), C(`${A}/amazing-orebro/gal05`, 'klanning'), C(`${A}/amazing-orebro/gal06`, 'gesallbrev')
    ]
  },
  {
    slug: 'klippstugan-zina', key: 'klipp', initial: 'K', bg: '#b24a2e', ink: '#fbf2e6', paper: '#fbf2e6', accent: '#f0c86a',
    logo: null,
    hero: C(`${A}/klippstugan-zina/gal03`, 'hero'),
    about: C(`${A}/klippstugan-zina/profile`, 'zina'),
    gallery: [
      C(`${A}/klippstugan-zina/gal01`, 'har-1'), C(`${A}/klippstugan-zina/gal05`, 'har-2'), C(`${A}/klippstugan-zina/gal09`, 'har-3'),
      C(`${A}/klippstugan-zina/gal10`, 'har-4'), C(`${A}/klippstugan-zina/gal11`, 'har-5'), C(`${A}/klippstugan-zina/gal04`, 'har-6')
    ]
  },
  {
    slug: 'tarees-barbershop', key: 'tarees', initial: 'T', bg: '#101010', ink: '#f1eee6', paper: '#f1eee6', accent: '#f5d547',
    logo: { src: `${A}/tarees-barbershop/profile`, trim: true },
    hero: C(`${A}/tarees-barbershop/gal02`, 'hero'),
    about: C(`${A}/tarees-barbershop/gal04`, 'salong'),
    gallery: [
      C(`${A}/tarees-barbershop/gal01`, 'klippning-1'), C(`${A}/tarees-barbershop/gal03`, 'klippning-2'), C(`${A}/tarees-barbershop/gal05`, 'klippning-3')
    ]
  },
  {
    slug: 'diyar-barbershop', key: 'diyar', initial: 'D', bg: '#12224a', ink: '#f2f0e8', paper: '#f2f0e8', accent: '#e0b23a',
    logo: { src: `${A}/diyar-barbershop/src01`, trim: true },
    hero: C(`${A}/diyar-barbershop/src09`, 'hero'),
    about: C(`${A}/diyar-barbershop/src04`, 'salong'),
    gallery: [
      C(`${A}/diyar-barbershop/src03`, 'fade'), C(`${A}/diyar-barbershop/src08`, 'skagg'), C(`${A}/diyar-barbershop/src10`, 'fade-2'),
      C(`${A}/diyar-barbershop/src11`, 'portratt'), C(`${A}/diyar-barbershop/src05`, 'butik')
    ]
  },
  {
    slug: 'piercing-orebro', key: 'piercing', initial: 'P', bg: '#0b0b0b', ink: '#eae7df', paper: '#edeae2', accent: '#b8ff3d',
    logo: { src: `${A}/piercing-orebro/profile`, trim: true },
    hero: C(`${A}/piercing-orebro/ig_DIzB5ddohp3.jpg`, 'hero'),
    gallery: [
      C(`${A}/piercing-orebro/gal03`, 'info-1'), C(`${A}/piercing-orebro/gal01`, 'info-2')
    ]
  },
  {
    slug: 'terazza', key: 'terazza', initial: 'T', bg: '#b23a2a', ink: '#fbf3e4', paper: '#fbf3e4', accent: '#2f7a5b',
    logo: null,
    hero: C(`${A}/terazza/wl1`, 'hero'),
    about: C(`${A}/terazza/thumb.jpg`, 'fasad'),
    gallery: [
      C(`${A}/terazza/wl2`, 'bakverk'), C(`${A}/terazza/wl3`, 'frukost')
    ]
  },
  {
    slug: 'wasa-kallarn', key: 'wasa', initial: 'W', bg: '#6a1f2a', ink: '#f5eee1', paper: '#f5eee1', accent: '#d9b25f',
    logo: null,
    hero: C(`${A}/wasa-kallarn/p1.jpg`, 'hero'),
    gallery: [
      C(`${A}/wasa-kallarn/p2.jpg`, 'mat-1'), C(`${A}/wasa-kallarn/p3.jpg`, 'mat-2')
    ]
  },
  {
    slug: 'mona-pizzeria', key: 'mona', initial: 'M', bg: '#d63a2b', ink: '#fff5e4', paper: '#fff5e4', accent: '#f7c948',
    logo: null,
    hero: C(`${A}/mona-pizzeria/fbcover`, 'hero'),
    gallery: [
      C(`${A}/mona-pizzeria/wolt/w01`, 'pizza-1'), C(`${A}/mona-pizzeria/wolt/w03`, 'pizza-2'), C(`${A}/mona-pizzeria/wolt/w17`, 'pizza-3'),
      C(`${A}/mona-pizzeria/wolt/w25`, 'kebab-1'), C(`${A}/mona-pizzeria/wolt/w27`, 'kebab-2'), C(`${A}/mona-pizzeria/wolt/w21`, 'souvlaki')
    ]
  },
  {
    slug: 'cafe-mitt-i-smeten', key: 'smeten', initial: 'M', bg: '#8a4b34', ink: '#fdf1e7', paper: '#fdf1e7', accent: '#f3b7aa',
    logo: { src: `${A}/cafe-mitt-i-smeten/fbcover`, trim: true },
    hero: C(`${A}/cafe-mitt-i-smeten/restate.webp`, 'hero'),
    gallery: [
      C(`${A}/cafe-mitt-i-smeten/restate.webp`, 'smorgas-1', { left: 0, top: 0, width: 0.56, height: 1 }),
      C(`${A}/cafe-mitt-i-smeten/restate.webp`, 'smorgas-2', { left: 0.42, top: 0, width: 0.58, height: 1 })
    ]
  },
  {
    slug: 'fm-bistro', key: 'fm', initial: 'F', bg: '#1f4d3d', ink: '#f7f2e8', paper: '#f7f2e8', accent: '#e7a86b',
    logo: null,
    hero: C(`${A}/fm-bistro/fbpost1.jpg`, 'hero'),
    gallery: [
      C(`${A}/fm-bistro/restrate-hero.webp`, 'salong'), C(`${A}/fm-bistro/thumb.jpg`, 'bistro')
    ]
  },
  {
    slug: 'restaurang-erbil', key: 'erbil', initial: 'E', bg: '#7a2420', ink: '#fff3df', paper: '#fbf0df', accent: '#e8b84a',
    logo: { src: `${A}/restaurang-erbil/fbcover`, trim: true },
    hero: C(`${A}/restaurang-erbil/restate.webp`, 'hero'),
    gallery: [
      C(`${A}/restaurang-erbil/ig_DgxSlRrNPT7.jpg`, 'mat'), C(`${A}/restaurang-erbil/restate.webp`, 'fasad', { left: 0, top: 0.42, width: 1, height: 0.58 })
    ]
  },
  {
    slug: 'levelup', key: 'levelup', initial: 'L', bg: '#34137a', ink: '#f4f0ff', paper: '#f0eefc', accent: '#37f5c0',
    logo: null,
    hero: C(`${A}/levelup/ig_DR-VgKBDtE_.jpg`, 'hero'),
    gallery: [
      C(`${A}/levelup/ig_DUbl_LBAe1V.jpg`, 'entre'), C(`${A}/levelup/ig_DR-VgKBDtE_.jpg`, 'skylt', { left: 0, top: 0, width: 1, height: 0.55 })
    ]
  },
  {
    slug: 'stallbacken-design', key: 'stallbacken', initial: 'S', bg: '#5b3a6e', ink: '#f7f2f5', paper: '#f7f2f5', accent: '#cdb6e8',
    logo: { src: `${A}/stallbacken-design/fbcover`, trim: false, crop: { left: 0.02, top: 0.12, width: 0.96, height: 0.62 } },
    hero: C(`${A}/stallbacken-design/ig_yy5WfWmICJ.jpg`, 'hero'),
    about: C(`${A}/stallbacken-design/fbcover`, 'butik'),
    gallery: [
      C(`${A}/stallbacken-design/ig_rB4F3GmIAe.jpg`, 'inredning'), C(`${A}/stallbacken-design/ig_Dgj4jgDqSRS.jpg`, 'jul')
    ]
  },
  {
    slug: 'aterbruket-lindbacka', key: 'aterbruket', initial: 'A', bg: '#2f5d3a', ink: '#fbf6e8', paper: '#f4efe2', accent: '#d9a441',
    logo: null,
    hero: C(`${A}/aterbruket-lindbacka/ig_DQOebTHiO89.jpg`, 'hero'),
    about: C(`${A}/aterbruket-lindbacka/ig_DdvjXWkxCIt.jpg`, 'butik'),
    gallery: [
      C(`${A}/aterbruket-lindbacka/ig_DeoSraJkUiY.jpg`, 'mobler'), C(`${A}/aterbruket-lindbacka/ig_DdgGu5yOc57.jpg`, 'lampor-1'),
      C(`${A}/aterbruket-lindbacka/ig_DbQJhLyDiTt.jpg`, 'inredning'), C(`${A}/aterbruket-lindbacka/ig_DcX-CSeuUX3.jpg`, 'lampor-2')
    ]
  },
  {
    slug: 'continyou-design-vintage', key: 'continyou', initial: 'C', bg: '#7a3e52', ink: '#f8f0e6', paper: '#f8f0e6', accent: '#c8a85a',
    logo: null,
    hero: C(`${A}/continyou-design-vintage/ig_DJw_ayWof4c.jpg`, 'hero'),
    gallery: [
      C(`${A}/lindbacka/bruk2.jpg`, 'lindbacka-1'), C(`${A}/lindbacka/bruk3.jpg`, 'lindbacka-2')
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
    console.log(cfg.slug, 'hero', `${heroInfo.w}x${heroInfo.h}`, 'gallery', galleryInfo.map((g) => `${g.name}:${g.w}x${g.h}`).join(' '), 'logo', logoInfo ? `${logoInfo.w}x${logoInfo.h}` : 'none');
  }
  fs.writeFileSync('/tmp/prep-summary.json', JSON.stringify(summary, null, 1));
}
build().catch((e) => { console.error(e); process.exit(1); });
