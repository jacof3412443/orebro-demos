// Fakta- och innehållskontroll av byggd sajt (site/dist).
// Kör: node tools/fakta-kontroll.mjs  (från orebro-demos/)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const DIST = path.resolve('site/dist');
const read = (rel) => fs.readFileSync(path.join(DIST, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(DIST, rel));
const text = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const FOOTER_LINE = 'Demoversion. Uppgifterna är hämtade från publika källor, december 2026.';

const forbiddenPatterns = [
  [/\boas\b/i, 'oas'],
  [/\bpassion\b/i, 'passion'],
  [/\bupplevelse\b/i, 'upplevelse'],
  [/\bminnesvärd\b/i, 'minnesvärd'],
  [/\bholistisk\b/i, 'holistisk'],
  [/\bskräddarsydd\b/i, 'skräddarsydd'],
  [/\balvin\b/i, 'Alvin'],
  [/\bchalet\b/i, 'Chalet'],
  [/\bdemosida\b/i, 'Demosida'],
  [/\bordbild\b/i, 'ordbild']
];

const forbiddenPhrases = [
  'brinner för',
  'där kvalitet möter',
  'nästa nivå',
  'välkommen till upplevelsen',
  'fyll i'
];

const forbiddenChars = ['—', '!', '[', ']'];

const checks = {
  'kafe-karsbjer': {
    must: [
      'Kafé Karsbjer',
      '072-157 48 73',
      'Bertil Waldéns gata 1A',
      '702 15 Örebro',
      '4,7 av 5',
      '18 omdömen',
      'Tis–sön 10–16',
      'Wadköping',
      'Pennybridge Roasters',
      'Bullar',
      'Wienerbröd',
      'Kondisbitar',
      'Bakelser',
      'Smörgåsar',
      'Smörgåstårta',
      'Priser står i disken'
    ],
    mustNot: ['Foodora'],
    noPrice: true,
    links: [
      'https://www.instagram.com/kafe_karsbjer/',
      'https://www.google.com/maps/search/?api=1&query=Bertil+Wald%C3%A9ns+gata+1A%2C+702+15+%C3%96rebro'
    ],
    og: 'og/kafe-karsbjer.jpg',
    ld: {
      type: 'Bakery',
      name: 'Kafé Karsbjer',
      telephone: '+46721574873',
      streetAddress: 'Bertil Waldéns gata 1A',
      postalCode: '702 15',
      locality: 'Örebro'
    }
  },
  'bai-cha': {
    must: [
      'Bai Cha',
      '073-646 25 38',
      'Drottninggatan 27',
      '702 23 Örebro',
      'Plan 3 i Krämaren',
      '4,2 av 5',
      '169 omdömen',
      'Mån–fre 10–19',
      'Lördag',
      'Söndag',
      '10–17',
      '11–17',
      'Sedan 2020',
      'Matcha Cheese',
      'Boba Milk Tea',
      'Crème Brûlée',
      'Mango',
      'Milk & Tea',
      'Boba Flavored',
      'Hot Drinks',
      'Ice Tea',
      'Laktosfritt',
      'Lemonade',
      'leveranspriser'
    ],
    mustNot: [],
    noPrice: true,
    links: [
      'https://www.instagram.com/baicha.orebro/',
      'https://www.foodora.se/restaurant/futx/bai-cha',
      'https://www.google.com/maps/search/?api=1&query=Drottninggatan+27%2C+702+23+%C3%96rebro'
    ],
    og: 'og/bai-cha.jpg',
    ld: {
      type: 'CafeOrCoffeeShop',
      name: 'Bai Cha',
      telephone: '+46736462538',
      streetAddress: 'Drottninggatan 27',
      postalCode: '702 23',
      locality: 'Örebro'
    }
  },
  hairbykiiba: {
    must: [
      'HairbyKiiba',
      '073-643 11 90',
      'Trädgårdsgatan 22B',
      '702 12 Örebro',
      'FRISÖR&CO',
      '4,9 av 5',
      '114 betyg',
      '10–17',
      '10–18',
      '12–18',
      'Stängt',
      '600 kr',
      '450 kr',
      '250 kr',
      '150 kr',
      '1 410 kr',
      '2 380 kr',
      '3 200 kr',
      '1 500–3 200 kr',
      '1 800 kr',
      'Min styrka ligger i färgbehandlingar, särskilt balayage-tekniker',
      'Boka tid på Bokadirekt',
      'Kampanjpriser',
      '31 december 2026'
    ],
    mustNot: [],
    noPrice: false,
    links: [
      'https://www.bokadirekt.se/places/hairbykiiba-132437',
      'https://www.instagram.com/Hairbykiiba/',
      'https://www.google.com/maps/search/?api=1&query=Tr%C3%A4dg%C3%A5rdsgatan+22B%2C+702+12+%C3%96rebro'
    ],
    logo: 'logos/hairbykiiba-dark.webp',
    og: 'og/hairbykiiba.jpg',
    ld: {
      type: 'HairSalon',
      name: 'HairbyKiiba',
      telephone: '+46736431190',
      streetAddress: 'Trädgårdsgatan 22B',
      postalCode: '702 12',
      locality: 'Örebro'
    }
  },
  'rs-barber': {
    must: [
      'RS Barber',
      '070-047 62 36',
      'Jakobsgatan 23B',
      '703 54 Örebro',
      '5,0 av 5',
      '226 betyg',
      '35 omdömen',
      'Alla dagar',
      '10–20',
      '250 kr',
      '300 kr',
      'Klippning + skägg',
      'Över sex års erfarenhet',
      'Skäggtrim och rakning'
    ],
    mustNot: [],
    noPrice: false,
    links: [
      'https://www.bokadirekt.se/places/rs-barber-134476',
      'https://www.instagram.com/rsbarber.1/',
      'https://www.google.com/maps/search/?api=1&query=Jakobsgatan+23B%2C+703+54+%C3%96rebro'
    ],
    logo: 'logos/rs-barber-light.webp',
    og: 'og/rs-barber.jpg',
    ld: {
      type: 'BarberShop',
      name: 'RS Barber',
      telephone: '+46700476236',
      streetAddress: 'Jakobsgatan 23B',
      postalCode: '703 54',
      locality: 'Örebro'
    }
  },
  'salong-drottninggatan': {
    must: [
      'Salong Drottninggatan',
      '019-611 00 66',
      'Drottninggatan 21',
      '702 10 Örebro',
      '4,8 av 5',
      '391 betyg',
      'Måndag–fredag',
      '10–18',
      'Lördag',
      '10–16',
      'Söndag',
      'Stängt',
      '360 kr',
      '300 kr',
      '340 kr',
      '290 kr',
      '590 kr',
      '250 kr',
      'Från 360 kr',
      '450 kr',
      '490 kr',
      'Rawa',
      'Barn till 12 år',
      'Maskinklippning',
      'Skinfade',
      'Herrklippning extra långt',
      'Klippning med skägg pensionär'
    ],
    mustNot: [],
    noPrice: false,
    links: [
      'https://www.bokadirekt.se/places/salong-drottninggatan-barbershop-55295',
      'https://www.instagram.com/salong_drottninggatan/',
      'https://www.google.com/maps/search/?api=1&query=Drottninggatan+21%2C+702+10+%C3%96rebro'
    ],
    logo: 'logos/salong-skylt.webp',
    og: 'og/salong-drottninggatan.jpg',
    ld: {
      type: 'BarberShop',
      name: 'Salong Drottninggatan',
      telephone: '+46196110066',
      streetAddress: 'Drottninggatan 21',
      postalCode: '702 10',
      locality: 'Örebro'
    }
  }
};

const allowedHosts = [
  'www.instagram.com',
  'www.bokadirekt.se',
  'www.google.com',
  'www.foodora.se',
  'jacof3412443.github.io'
];

let fails = 0;
const fail = (msg) => {
  fails++;
  console.log('  FEL: ' + msg);
};

const BASE_URL = 'https://jacof3412443.github.io/orebro-demos';
const canonicalFor = (label) =>
  label === 'index' ? `${BASE_URL}/` : label === '404' ? `${BASE_URL}/404.html` : `${BASE_URL}/${label}/`;

const meta = (html, property) => {
  const re = new RegExp(`<meta\\s+(?:property|name)="${property}"\\s+content="([^"]*)"`, 'i');
  return (html.match(re) || [])[1] || '';
};

const allowedLdKeys = new Set([
  '@context',
  '@type',
  '@id',
  'name',
  'url',
  'telephone',
  'image',
  'address',
  'hasMap',
  'sameAs'
]);
const allowedAddressKeys = new Set([
  '@type',
  'streetAddress',
  'postalCode',
  'addressLocality',
  'addressCountry'
]);

function validateBusinessLd(html, label, expected, canonical) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (blocks.length !== 1) {
    fail(`${label}: ska ha exakt ett JSON-LD-block, har ${blocks.length}`);
    return;
  }

  let data;
  try {
    data = JSON.parse(blocks[0][1]);
  } catch {
    return;
  }

  if (Array.isArray(data)) {
    fail(`${label}: JSON-LD ska vara ett objekt`);
    return;
  }

  if (data['@type'] !== expected.type) {
    fail(`${label}: JSON-LD @type är "${data['@type']}", ska vara "${expected.type}"`);
  }
  if (data['@id'] !== `${canonical}#business`) fail(`${label}: JSON-LD @id är fel`);
  if (data.name !== expected.name) fail(`${label}: JSON-LD name är "${data.name}"`);
  if (data.url !== canonical) fail(`${label}: JSON-LD url är "${data.url}"`);
  if (!/^\+[1-9]\d{6,14}$/.test(data.telephone || '')) {
    fail(`${label}: JSON-LD telephone har fel format`);
  }
  if (data.telephone !== expected.telephone) {
    fail(`${label}: JSON-LD telephone är "${data.telephone}", ska vara "${expected.telephone}"`);
  }

  const imagePrefix = `${BASE_URL}/images/`;
  if (typeof data.image !== 'string' || !data.image.startsWith(imagePrefix)) {
    fail(`${label}: JSON-LD image saknas eller ligger utanför bilderna`);
  } else if (!exists(data.image.slice(BASE_URL.length + 1))) {
    fail(`${label}: JSON-LD image saknas i dist: ${data.image}`);
  }

  const addr = data.address || {};
  if (addr['@type'] !== 'PostalAddress') fail(`${label}: JSON-LD address saknar @type PostalAddress`);
  if (addr.streetAddress !== expected.streetAddress) fail(`${label}: JSON-LD streetAddress är fel`);
  if (addr.postalCode !== expected.postalCode) fail(`${label}: JSON-LD postalCode är fel`);
  if (addr.addressLocality !== expected.locality) fail(`${label}: JSON-LD addressLocality är fel`);
  if (addr.addressCountry !== 'SE') fail(`${label}: JSON-LD addressCountry är inte SE`);

  if (typeof data.hasMap !== 'string' || !data.hasMap.startsWith('https://www.google.com/maps/')) {
    fail(`${label}: JSON-LD hasMap saknas eller är inte en Google Maps-adress`);
  }
  if (!Array.isArray(data.sameAs) || data.sameAs.length === 0) {
    fail(`${label}: JSON-LD sameAs saknas`);
  }
  for (const u of Array.isArray(data.sameAs) ? data.sameAs : []) {
    try {
      const parsed = new URL(u);
      if (parsed.protocol !== 'https:' || !allowedHosts.includes(parsed.host)) {
        fail(`${label}: JSON-LD sameAs har otillåten adress: ${u}`);
      }
    } catch {
      fail(`${label}: JSON-LD sameAs har ogiltig adress: ${u}`);
    }
  }

  for (const key of Object.keys(data)) {
    if (!allowedLdKeys.has(key)) fail(`${label}: JSON-LD har otillåtet fält "${key}"`);
  }
  for (const key of Object.keys(addr)) {
    if (!allowedAddressKeys.has(key)) fail(`${label}: JSON-LD address har otillåtet fält "${key}"`);
  }
  if ('openingHoursSpecification' in data || 'openingHours' in data) {
    fail(`${label}: JSON-LD innehåller öppettider som inte är bekräftade`);
  }
  if ('aggregateRating' in data || 'review' in data) {
    fail(`${label}: JSON-LD innehåller betyg eller omdömen`);
  }
}

function common(html, label, { requireNoindex = true } = {}) {
  if (requireNoindex && !/<meta name="robots" content="noindex, nofollow"/.test(html)) {
    fail(`${label}: noindex saknas`);
  }
  if (!/<html lang="sv"/.test(html)) fail(`${label}: lang="sv" saknas`);
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`${label}: title saknas`);
  if (!meta(html, 'description')) fail(`${label}: meta description saknas`);
  const canonical = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1] || '';
  const expectedCanonical = canonicalFor(label);
  if (canonical !== expectedCanonical) {
    fail(`${label}: canonical är "${canonical}", ska vara "${expectedCanonical}"`);
  }
  if (!meta(html, 'og:title') || !meta(html, 'og:description') || !meta(html, 'og:image')) {
    fail(`${label}: og-taggar saknas`);
  }
  if (meta(html, 'og:locale') !== 'sv_SE') fail(`${label}: og:locale saknas eller är inte sv_SE`);
  if (!meta(html, 'og:site_name')) fail(`${label}: og:site_name saknas`);
  if (meta(html, 'twitter:card') !== 'summary_large_image') {
    fail(`${label}: twitter:card saknas eller är inte summary_large_image`);
  }
  if (!meta(html, 'twitter:title') || !meta(html, 'twitter:description') || !meta(html, 'twitter:image')) {
    fail(`${label}: twitter-taggar saknas`);
  }
  if (meta(html, 'twitter:image') !== meta(html, 'og:image')) {
    fail(`${label}: twitter:image skiljer sig från og:image`);
  }

  const h1s = (html.match(/<h1\b/g) || []).length;
  if (h1s !== 1) fail(`${label}: ska ha exakt en h1, har ${h1s}`);

  const urls = [...html.matchAll(/(?:href|src)="(https?:\/\/[^"]+)"/g)].map((m) => m[1]);
  for (const u of urls) {
    const host = new URL(u).host;
    if (!allowedHosts.includes(host)) fail(`${label}: extern värd tillåts inte: ${host}`);
  }
  if (/(?:href|src)="http:\/\//.test(html)) fail(`${label}: okrypterad http-länk finns`);

  const scripts = [...html.matchAll(/<script\b[^>]*>/g)].map((m) => m[0]);
  for (const s of scripts) {
    if (/\bsrc=/.test(s)) fail(`${label}: externt skript: ${s}`);
    if (!/type="application\/ld\+json"/.test(s) && !/^<script(?:\s+type="text\/javascript")?>$/.test(s)) {
      fail(`${label}: oväntat skript: ${s}`);
    }
  }
  // Menyn ska finnas med knapp och meny som går att öppna och stänga.
  if (!/<button\b[^>]*class="menu-toggle"[^>]*aria-expanded="false"[^>]*aria-controls="meny"/.test(html)) {
    fail(`${label}: menyknappen saknas`);
  }
  if (!/<nav\b[^>]*id="meny"[^>]*>/.test(html)) {
    fail(`${label}: menyn saknas`);
  }

  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  for (const im of imgs) {
    if (!/\balt="/.test(im)) fail(`${label}: img saknar alt: ${im.slice(0, 80)}`);
    if (!/\bwidth="/.test(im) || !/\bheight="/.test(im)) {
      fail(`${label}: img saknar width/height: ${im.slice(0, 80)}`);
    }
    const src = (im.match(/\bsrc="([^"]+)"/) || [])[1] || '';
    if (!src.startsWith('/orebro-demos/') && !src.startsWith('data:')) {
      fail(`${label}: bild utanför basadressen: ${src}`);
    }
    const srcset = (im.match(/\bsrcset="([^"]+)"/) || [])[1] || '';
    const sizes = (im.match(/\bsizes="([^"]+)"/) || [])[1] || '';
    if (srcset) {
      if (!sizes) fail(`${label}: img med srcset saknar sizes: ${src.slice(0, 80)}`);
      const parts = srcset.split(',').map((s) => s.trim()).filter(Boolean);
      if (parts.length < 2) fail(`${label}: srcset har för få kandidater: ${src.slice(0, 80)}`);
      for (const part of parts) {
        const [u, w] = part.split(/\s+/);
        if (!u.startsWith('/orebro-demos/')) fail(`${label}: srcset-adress utanför basadressen: ${u}`);
        const rel = u.replace(/^\/orebro-demos\//, '');
        if (!exists(rel)) fail(`${label}: srcset-fil saknas: ${rel}`);
        if (!/^\d+w$/.test(w || '')) fail(`${label}: srcset saknar bredd: ${part}`);
      }
    }
  }

  const rootRel = [...html.matchAll(/(?:href|src)="(\/[^"]*)"/g)].map((m) => m[1]);
  for (const r of rootRel) {
    if (!r.startsWith('/orebro-demos/')) fail(`${label}: rotrelativ adress utan bas: ${r}`);
  }

  // Alla interna ankare ska ha en motsvarande id på sidan.
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  for (const m of html.matchAll(/href="#([^"]+)"/g)) {
    if (!ids.has(m[1])) fail(`${label}: ankaret #${m[1]} saknar mål`);
  }

  // Alla interna länkar ska peka på en fil som finns i dist.
  for (const m of html.matchAll(/href="(\/orebro-demos\/[^"#?]*)"/g)) {
    const rel = m[1].replace(/^\/orebro-demos\//, '');
    const target = rel === '' ? 'index.html' : rel.endsWith('/') ? `${rel}index.html` : rel;
    if (!exists(target)) fail(`${label}: intern länk saknar fil: ${m[1]}`);
  }

  // Externa länkar ska öppnas i ny flik med noopener noreferrer.
  for (const m of html.matchAll(/<a\b[^>]*href="https?:\/\/[^"]+"[^>]*>/g)) {
    const tag = m[0];
    if (!/target="_blank"/.test(tag) || !/rel="noopener noreferrer"/.test(tag)) {
      fail(`${label}: extern länk saknar target/rel: ${tag.slice(0, 100)}`);
    }
  }

  // Typsnitt som nämns i sidan ska finnas i dist.
  for (const m of html.matchAll(/\/orebro-demos\/fonts\/([^"')]+)/g)) {
    if (!exists(`fonts/${m[1]}`)) fail(`${label}: typsnittsfil saknas: ${m[1]}`);
  }

  // JSON-LD ska gå att tolka och ha rätt @context.
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const data = JSON.parse(m[1]);
      const items = Array.isArray(data) ? data : [data];
      for (const item of items) {
        if (item['@context'] !== 'https://schema.org') {
          fail(`${label}: JSON-LD saknar @context https://schema.org`);
        }
      }
    } catch {
      fail(`${label}: JSON-LD går inte att tolka`);
    }
  }

  // Sidfoten ska bara innehålla den korta demoraden.
  const footer = (html.match(/<footer[^>]*>([\s\S]*?)<\/footer>/i) || [])[1] || '';
  if (!footer) fail(`${label}: sidfot saknas`);
  else if (text(footer) !== FOOTER_LINE) fail(`${label}: sidfoten innehåller annat än demoraden: "${text(footer)}"`);

  return { urls, imgs, scripts };
}

function checkForbidden(html, label) {
  const t = text(html);
  for (const [re, word] of forbiddenPatterns) {
    if (re.test(t)) fail(`${label}: förbjudet innehåll "${word}"`);
  }
  for (const phrase of forbiddenPhrases) {
    if (t.toLowerCase().includes(phrase.toLowerCase())) fail(`${label}: förbjudet innehåll "${phrase}"`);
  }
  for (const ch of forbiddenChars) {
    if (t.includes(ch)) fail(`${label}: förbjudet tecken "${ch}"`);
  }
}

const seen = { title: new Map(), description: new Map(), image: new Map() };
function checkUnique(html, label, { allowSameImage = false } = {}) {
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
  const description = meta(html, 'description');
  const image = meta(html, 'og:image');
  for (const [key, value] of [
    ['title', title],
    ['description', description],
    ['image', image]
  ]) {
    if (!value) continue;
    if (key === 'image' && allowSameImage) continue;
    if (seen[key].has(value)) fail(`${label}: ${key} är inte unik (samma som ${seen[key].get(value)})`);
    else seen[key].set(value, label);
  }
}

const require = createRequire(path.resolve('site/package.json'));
let sharp = null;
try {
  sharp = require('sharp');
} catch {
  sharp = null;
}

for (const [slug, c] of Object.entries(checks)) {
  console.log(slug);
  const html = read(`${slug}/index.html`);
  const t = text(html);
  for (const m of c.must) if (!t.includes(m)) fail(`${slug}: saknar "${m}"`);
  for (const m of c.mustNot) if (t.includes(m)) fail(`${slug}: ska inte innehålla "${m}"`);
  if (c.noPrice && /\d+\s*kr\b/.test(t)) fail(`${slug}: innehåller pris trots att priser inte är publicerade`);
  for (const l of c.links) if (!html.includes(l)) fail(`${slug}: länken saknas: ${l}`);
  if (c.logo && !html.includes(c.logo)) fail(`${slug}: logotypen saknas: ${c.logo}`);
  if (c.og && !html.includes(c.og)) fail(`${slug}: og-bilden saknas i sidan: ${c.og}`);
  if (c.og && !exists(c.og)) fail(`${slug}: og-bilden saknas i dist: ${c.og}`);
  checkForbidden(html, slug);
  checkUnique(html, slug);

  const { urls, imgs, scripts } = common(html, slug);

  const preloadFonts = html.match(/<link rel="preload"[^>]*as="font"[^>]*>/g) || [];
  const preloadImages = html.match(/<link rel="preload"[^>]*as="image"[^>]*>/g) || [];
  if (preloadFonts.length !== 1) {
    fail(`${slug}: ska preloada exakt en typsnittsfil, har ${preloadFonts.length}`);
  }
  if (preloadImages.length !== 1) {
    fail(`${slug}: ska preloada exakt en hero-bild, har ${preloadImages.length}`);
  }
  const heroPreload = preloadImages[0] || '';
  if (!/imagesrcset="/.test(heroPreload) || !/imagesizes="/.test(heroPreload)) {
    fail(`${slug}: hero-preload saknar imagesrcset eller imagesizes`);
  }
  if (!/fetchpriority="high"/.test(heroPreload)) {
    fail(`${slug}: hero-preload saknar fetchpriority high`);
  }
  validateBusinessLd(html, slug, c.ld, canonicalFor(slug));
  console.log(`  ok: ${c.must.length} faktatexter, ${imgs.length} bilder, ${urls.length} externa länkar, ${scripts.length} skript`);
}

// Variant 2: egna adresser under /v2/. Samma fakta, samma kontroller, samma OG-bild per bolag.
for (const [slug, c] of Object.entries(checks)) {
  const label = `v2/${slug}`;
  console.log(label);
  const html = read(`${label}/index.html`);
  const t = text(html);
  for (const m of c.must) if (!t.includes(m)) fail(`${label}: saknar "${m}"`);
  for (const m of c.mustNot) if (t.includes(m)) fail(`${label}: ska inte innehålla "${m}"`);
  if (c.noPrice && /\d+\s*kr\b/.test(t)) fail(`${label}: innehåller pris trots att priser inte är publicerade`);
  for (const l of c.links) if (!html.includes(l)) fail(`${label}: länken saknas: ${l}`);
  if (c.logo && !html.includes(c.logo)) fail(`${label}: logotypen saknas: ${c.logo}`);
  if (c.og && !html.includes(c.og)) fail(`${label}: og-bilden saknas i sidan: ${c.og}`);
  if (c.og && !exists(c.og)) fail(`${label}: og-bilden saknas i dist: ${c.og}`);
  checkForbidden(html, label);
  checkUnique(html, label, { allowSameImage: true });

  const { urls, imgs, scripts } = common(html, label);

  const preloadFonts = html.match(/<link rel="preload"[^>]*as="font"[^>]*>/g) || [];
  const preloadImages = html.match(/<link rel="preload"[^>]*as="image"[^>]*>/g) || [];
  if (preloadFonts.length !== 1) {
    fail(`${label}: ska preloada exakt en typsnittsfil, har ${preloadFonts.length}`);
  }
  if (preloadImages.length !== 1) {
    fail(`${label}: ska preloada exakt en hero-bild, har ${preloadImages.length}`);
  }
  const heroPreload = preloadImages[0] || '';
  if (!/imagesrcset="/.test(heroPreload) || !/imagesizes="/.test(heroPreload)) {
    fail(`${label}: hero-preload saknar imagesrcset eller imagesizes`);
  }
  if (!/fetchpriority="high"/.test(heroPreload)) {
    fail(`${label}: hero-preload saknar fetchpriority high`);
  }
  validateBusinessLd(html, label, c.ld, canonicalFor(label));
  if (!html.includes(`/orebro-demos/${slug}/`)) fail(`${label}: länkar inte till nuvarande version`);
  if (!html.includes('/orebro-demos/v2/')) fail(`${label}: länkar inte till /v2/`);
  console.log(`  ok: ${c.must.length} faktatexter, ${imgs.length} bilder, ${urls.length} externa länkar, ${scripts.length} skript`);
}

// OG-bildernas storlek.
if (sharp) {
  for (const c of Object.values(checks)) {
    if (!c.og || !exists(c.og)) continue;
    const m = await sharp(path.join(DIST, c.og)).metadata();
    if (m.width !== 1200 || m.height !== 630) {
      fail(`${c.og}: og-bilden är ${m.width}x${m.height}, ska vara 1200x630`);
    }
  }
  for (const f of ['og/oversikt.jpg', 'og/404.jpg']) {
    if (!exists(f)) continue;
    const m = await sharp(path.join(DIST, f)).metadata();
    if (m.width !== 1200 || m.height !== 630) {
      fail(`${f}: og-bilden är ${m.width}x${m.height}, ska vara 1200x630`);
    }
  }

  for (const rel of [
    'index.html',
    '404.html',
    'v2/index.html',
    ...Object.keys(checks).flatMap((slug) => [`${slug}/index.html`, `v2/${slug}/index.html`])
  ]) {
    const html = read(rel);
    for (const im of html.matchAll(/<img\b[^>]*>/g)) {
      const srcset = (im[0].match(/\bsrcset="([^"]+)"/) || [])[1] || '';
      if (!srcset) continue;
      const wAttr = Number((im[0].match(/\bwidth="(\d+)"/) || [])[1] || 0);
      const parts = srcset.split(',').map((s) => s.trim()).filter(Boolean);
      let maxWidth = 0;
      for (const part of parts) {
        const [u, w] = part.split(/\s+/);
        const declared = parseInt(w, 10);
        maxWidth = Math.max(maxWidth, declared);
        const file = path.join(DIST, u.replace(/^\/orebro-demos\//, ''));
        if (!fs.existsSync(file)) continue;
        const m = await sharp(file).metadata();
        if (m.width !== declared) {
          fail(`${rel}: srcset-bredd stämmer inte för ${u} (${m.width}px, står ${declared}w)`);
        }
      }
      if (wAttr && maxWidth !== wAttr) {
        fail(`${rel}: width="${wAttr}" matchar inte största srcset-bredden ${maxWidth}w`);
      }
    }
  }
}

// Översikten
console.log('index');
const idx = read('index.html');
common(idx, 'index');
checkForbidden(idx, 'index');
checkUnique(idx, 'index');
for (const slug of Object.keys(checks)) {
  if (!idx.includes(`/orebro-demos/${slug}/`)) fail(`index: listan länkar inte till ${slug}`);
}
if (!exists('og/oversikt.jpg')) fail('index: og/oversikt.jpg saknas');
console.log('  ok: förteckning med länkar till alla fem');

// Variant 2-översikten
console.log('v2');
const idx2 = read('v2/index.html');
common(idx2, 'v2');
checkForbidden(idx2, 'v2');
checkUnique(idx2, 'v2', { allowSameImage: true });
for (const slug of Object.keys(checks)) {
  if (!idx2.includes(`/orebro-demos/v2/${slug}/`)) fail(`v2: listan länkar inte till v2/${slug}`);
  if (!idx2.includes(`/orebro-demos/${slug}/`)) fail(`v2: listan länkar inte till nuvarande ${slug}`);
}
if (!exists('og/oversikt.jpg')) fail('v2: og/oversikt.jpg saknas');
console.log('  ok: variant 2-översikt med länkar till alla fem och till nuvarande version');

// 404
console.log('404');
const nf = read('404.html');
common(nf, '404');
checkForbidden(nf, '404');
checkUnique(nf, '404');
if (!nf.includes('Sidan hittades inte')) fail('404: text saknas');
if (!nf.includes('/orebro-demos/')) fail('404: länk till översikten saknas');
if (!nf.includes('og/404.jpg')) fail('404: og/404.jpg saknas i sidan');
if (!exists('og/404.jpg')) fail('404: og/404.jpg saknas');
for (const slug of Object.keys(checks)) {
  if (!nf.includes(`/orebro-demos/${slug}/`)) fail(`404: länk saknas till ${slug}`);
}
console.log('  ok: svensk 404 med länkar till översikten och alla fem sidorna samt egen OG-bild');

// Sitemap och robots
for (const f of ['sitemap.xml', 'robots.txt', 'favicon.svg']) {
  if (!exists(f)) fail(`saknar fil i dist: ${f}`);
}
if (exists('sitemap.xml') && exists('robots.txt')) {
  const sitemap = read('sitemap.xml');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expectedLocs = [canonicalFor('index'), ...Object.keys(checks).map((slug) => canonicalFor(slug))];
  if (locs.length !== expectedLocs.length) {
    fail(`sitemap.xml har ${locs.length} adresser, ska ha ${expectedLocs.length}`);
  }
  for (const loc of expectedLocs) if (!locs.includes(loc)) fail(`sitemap.xml saknar ${loc}`);
  for (const loc of locs) if (!expectedLocs.includes(loc)) fail(`sitemap.xml innehåller oväntad adress: ${loc}`);
  const robots = read('robots.txt');
  if (!/User-agent: \*/.test(robots) || !/Allow: \//.test(robots)) {
    fail('robots.txt saknar User-agent eller Allow');
  }
  if (!robots.includes(`Sitemap: ${BASE_URL}/sitemap.xml`)) {
    fail('robots.txt pekar inte på sitemap.xml');
  }
}

console.log(fails === 0 ? '\nFAKTAKONTROLL: OK (0 fel)' : `\nFAKTAKONTROLL: ${fails} fel`);
process.exit(fails === 0 ? 0 : 1);
