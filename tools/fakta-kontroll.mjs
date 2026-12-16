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
    og: 'og/kafe-karsbjer.jpg'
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
    og: 'og/bai-cha.jpg'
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
    og: 'og/hairbykiiba.jpg'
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
    og: 'og/rs-barber.jpg'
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
    og: 'og/salong-drottninggatan.jpg'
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

const meta = (html, property) => {
  const re = new RegExp(`<meta\\s+(?:property|name)="${property}"\\s+content="([^"]*)"`, 'i');
  return (html.match(re) || [])[1] || '';
};

function common(html, label, { requireNoindex = true } = {}) {
  if (requireNoindex && !/<meta name="robots" content="noindex, nofollow"/.test(html)) {
    fail(`${label}: noindex saknas`);
  }
  if (!/<html lang="sv"/.test(html)) fail(`${label}: lang="sv" saknas`);
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`${label}: title saknas`);
  if (!meta(html, 'description')) fail(`${label}: meta description saknas`);
  if (!/<link rel="canonical" href="https:\/\/jacof3412443\.github\.io\/orebro-demos\//.test(html)) {
    fail(`${label}: canonical saknas`);
  }
  if (!meta(html, 'og:title') || !meta(html, 'og:description') || !meta(html, 'og:image')) {
    fail(`${label}: og-taggar saknas`);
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
    if (!/type="application\/ld\+json"/.test(s)) fail(`${label}: oväntat skript: ${s}`);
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
    const target = rel.endsWith('/') ? `${rel}index.html` : rel;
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

  // JSON-LD ska gå att tolka.
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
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
function checkUnique(html, label) {
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
  const description = meta(html, 'description');
  const image = meta(html, 'og:image');
  for (const [key, value] of [
    ['title', title],
    ['description', description],
    ['image', image]
  ]) {
    if (!value) continue;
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
console.log('  ok: svensk 404 med länk till översikten och egen OG-bild');

// Sitemap och robots
for (const f of ['sitemap-index.xml', 'robots.txt', 'favicon.svg']) {
  if (!exists(f)) fail(`saknar fil i dist: ${f}`);
}

console.log(fails === 0 ? '\nFAKTAKONTROLL: OK (0 fel)' : `\nFAKTAKONTROLL: ${fails} fel`);
process.exit(fails === 0 ? 0 : 1);
