// Fakta- och innehållskontroll för de tio nya v4-sidorna (site/dist/v4/<slug>/).
// Kör: node tools/fakta-kontroll-v4-nya.mjs  (från orebro-demos/, efter npm run build)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const DIST = path.resolve('site/dist');
const BASE_URL = 'https://jacof3412443.github.io/orebro-demos';
const BASE_PATH = '/orebro-demos';
const FOOTER_LINE = 'Demoversion. Uppgifterna är hämtade från publika källor, december 2026.';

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
const forbiddenPhrases = ['brinner för', 'där kvalitet möter', 'nästa nivå', 'välkommen till upplevelsen', 'fyll i'];
const forbiddenChars = ['—', '!', '[', ']'];

const checks = {
  'lalisa-salong': {
    name: 'Lalisa Salong',
    type: 'BeautySalon',
    phone: '+46762875979',
    street: 'Näbbtorgsgatan 3',
    postal: '702 23',
    locality: 'Örebro',
    must: ['Näbbtorgsgatan 3', '702 23 Örebro', '076-287 59 79', '4,5', '916 betyg', 'Singelfransar', '580 kr', 'Volymfransar', '780 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/lalisa_salong/',
      'https://www.bokadirekt.se/places/lalisa-salong-43314',
      'https://www.google.com/maps/search/?api=1&query=N%C3%A4bbtorgsgatan+3%2C+702+23+%C3%96rebro'
    ],
    logo: 'logos/lalisa-salong.png'
  },
  'almstedts-beauty': {
    name: "Almstedt's Beauty",
    type: 'BeautySalon',
    phone: '+46723333593',
    street: 'Ringgatan 20',
    postal: '703 42',
    locality: 'Örebro',
    must: ['Ringgatan 20', '703 42 Örebro', '072-333 35 93', '4,9', '439 betyg', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/almstedtsbeauty/',
      'https://www.bokadirekt.se/places/almstedts-beauty-37996',
      'https://www.google.com/maps/search/?api=1&query=Ringgatan+20%2C+703+42+%C3%96rebro'
    ],
    logo: 'logos/almstedts-beauty.png'
  },
  'erikas-skonhet': {
    name: 'Erikas Skönhet',
    type: 'BeautySalon',
    phone: '+46727324732',
    street: 'Storgatan 28–30',
    postal: '703 61',
    locality: 'Örebro',
    must: ['Storgatan 28–30', '703 61 Örebro', '072-732 47 32', '4,9', '960 betyg', 'Erika Karlsson', 'Josefin Irming'],
    links: [
      'https://www.instagram.com/erikasskonhet/',
      'https://www.bokadirekt.se/places/erikas-skonhet-8363',
      'https://www.google.com/maps/search/?api=1&query=Storgatan+28%E2%80%9330%2C+703+61+%C3%96rebro'
    ],
    logo: 'logos/erikas-skonhet.png'
  },
  'gull-salong': {
    name: 'Gull Salong',
    type: 'HairSalon',
    phone: '+46729648896',
    street: 'Svartå Bangatan 2',
    postal: '702 32',
    locality: 'Örebro',
    must: ['Svartå Bangatan 2', '702 32 Örebro', '072-964 88 96', '4,8', '165 betyg', 'Herrklippning', '350 kr', 'Balayage', '2 000 kr', 'Trådning ögonbryn', '170 kr'],
    links: [
      'https://www.instagram.com/gull.salong/',
      'https://www.bokadirekt.se/places/gull-salong-53791',
      'https://www.google.com/maps/search/?api=1&query=Svart%C3%A5+Bangatan+2%2C+702+32+%C3%96rebro'
    ],
    logo: 'logos/gull-salong.png'
  },
  'the-beauty-shop': {
    name: 'The Beauty Shop',
    type: 'NailSalon',
    phone: '+46720174426',
    street: 'Köpmangatan 49A',
    postal: '702 23',
    locality: 'Örebro',
    must: ['Köpmangatan 49A', '702 23 Örebro', '072-017 44 26', '4,9', '476 betyg', 'Gellack händer', '300 kr', 'Lashlift inkl. färg och keratin', '500 kr', 'Paket manikyr och pedikyr', '950 kr'],
    links: [
      'https://www.instagram.com/thebeautyshop_orebro/',
      'https://www.bokadirekt.se/places/the-beauty-shop-36541',
      'https://www.google.com/maps/search/?api=1&query=K%C3%B6pmangatan+49A%2C+702+23+%C3%96rebro'
    ],
    logo: 'logos/the-beauty-shop.png'
  },
  'cosmos-ink-studio': {
    name: 'Cosmos Ink Studio',
    type: 'LocalBusiness',
    phone: '+46709937853',
    street: 'Järnvägsgatan 20',
    postal: '703 62',
    locality: 'Örebro',
    must: ['Järnvägsgatan 20', '703 62 Örebro', '070-993 78 53', '5,0', '48 betyg', 'Nanobryn', '2 625 kr', 'Kombobryn', '3 000 kr', 'Puderbryn', '2 800 kr', 'Läppigmentering', '2 500 kr', 'Fransmarkering', '2 000 kr', '31 januari 2027'],
    links: [
      'https://www.instagram.com/19_tattoo_19/',
      'https://www.instagram.com/browstudio_19/',
      'https://www.bokadirekt.se/places/cosmos-ink-studio-137027',
      'https://www.google.com/maps/search/?api=1&query=J%C3%A4rnv%C3%A4gsgatan+20%2C+703+62+%C3%96rebro'
    ],
    logo: 'logos/cosmos-ink-studio.png'
  },
  'kabuls-horn': {
    name: 'Kabuls Hörn',
    type: 'Bakery',
    phone: '+46735111131',
    street: 'Järnvägsgatan 30',
    postal: '703 62',
    locality: 'Örebro',
    must: ['Järnvägsgatan 30', '703 62 Örebro', '073-511 11 31', '4,5', '58 omdömen', 'Barbari', 'Bolani', '25 kr', '16.30–19', '10–17'],
    links: [
      'https://www.instagram.com/kabuls.horn/',
      'https://www.google.com/maps/search/?api=1&query=J%C3%A4rnv%C3%A4gsgatan+30%2C+703+62+%C3%96rebro'
    ],
    logo: 'logos/kabuls-horn.png'
  },
  'jennys-bageri': {
    name: 'Jennys Bageri',
    type: 'Bakery',
    phone: null,
    street: 'Storgatan 7',
    postal: '713 30',
    locality: 'Nora',
    must: ['Storgatan 7', '713 30 Nora', '4,5', '67 omdömen', 'Surdegsbröd', 'Kanelbullar', 'Pain au chocolat', 'Mandelcroissant', 'veganska', 'Priser står i disken', '09–21', '10–16'],
    links: [
      'https://www.instagram.com/jennys_bageri/',
      'https://www.facebook.com/jennysbageri/',
      'https://ig.me/m/jennys_bageri',
      'https://www.google.com/maps/search/?api=1&query=Storgatan+7%2C+713+30+Nora'
    ],
    logo: 'logos/jennys-bageri.png',
    noPhone: true
  },
  kavalkad: {
    name: 'Kavalkad',
    type: 'Store',
    phone: '+4619121600',
    street: 'Olaigatan 13',
    postal: '703 61',
    locality: 'Örebro',
    must: ['Olaigatan 13', '703 61 Örebro', '019-12 16 00', 'kavalkad@icloud.com', '4,3', '45 omdömen', 'Möbler', 'lampskärmar', 'Porslin', 'Designklassiker', '50- till 70-talet', 'kort eller Swish', '12–18', '12–16'],
    links: [
      'https://www.instagram.com/kavalkadorebro/',
      'https://www.facebook.com/kavalkadorebro/',
      'mailto:kavalkad@icloud.com',
      'https://www.google.com/maps/search/?api=1&query=Olaigatan+13%2C+703+61+%C3%96rebro'
    ],
    logo: 'logos/kavalkad.png'
  },
  'nya-bananamoon': {
    name: 'Nya Bananamoon',
    type: 'MusicStore',
    phone: '+4619106077',
    street: 'Klostergatan 7',
    postal: '703 39',
    locality: 'Örebro',
    must: ['Klostergatan 7', '703 39 Örebro', '019-10 60 77', '4,5', '252 omdömen', 'vinyl', 'CD', 'DVD', 'Blu-ray', 'Presentkort', 'Tradera', '15 976', '5,0 i betyg'],
    links: [
      'https://www.instagram.com/nyabananamoon/',
      'https://www.facebook.com/nyabananamoon/',
      'https://www.tradera.com/profile/items/5140308/nyabananamoon',
      'https://www.google.com/maps/search/?api=1&query=Klostergatan+7%2C+703+39+%C3%96rebro'
    ],
    logo: 'logos/nya-bananamoon.png'
  }
};

const originalFive = ['kafe-karsbjer', 'bai-cha', 'hairbykiiba', 'rs-barber', 'salong-drottninggatan'];
const allowedHosts = ['www.instagram.com', 'www.bokadirekt.se', 'www.google.com', 'ig.me', 'www.facebook.com', 'www.tradera.com'];
const EXTRA_ALLOWED_HOSTS = ['jacof3412443.github.io'];

let fails = 0;
const fail = (msg) => {
  fails++;
  console.log('  FEL: ' + msg);
};

const meta = (html, property) => {
  const re = new RegExp(`<meta\\s+(?:property|name)="${property}"\\s+content="([^"]*)"`, 'i');
  return (html.match(re) || [])[1] || '';
};

const require = createRequire(path.resolve('site/package.json'));
let sharp = null;
try {
  sharp = require('sharp');
} catch {
  sharp = null;
}

const seen = { title: new Map(), description: new Map(), 'og:image': new Map() };

function checkText(html, label) {
  const visible = text(html);
  for (const [re, word] of forbiddenPatterns) if (re.test(visible)) fail(`${label}: förbjudet ord "${word}" i texten`);
  for (const phrase of forbiddenPhrases) if (visible.toLowerCase().includes(phrase)) fail(`${label}: förbjuden fras "${phrase}"`);
  for (const ch of forbiddenChars) if (visible.includes(ch)) fail(`${label}: förbjudet tecken "${ch}" i texten`);

  const attrs = [
    (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '',
    meta(html, 'description'),
    ...Array.from(html.matchAll(/\balt="([^"]*)"/g)).map((m) => m[1]),
    ...Array.from(html.matchAll(/\baria-label="([^"]*)"/g)).map((m) => m[1])
  ].map((s) => s.replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'"));

  for (const value of attrs) {
    for (const [re, word] of forbiddenPatterns) if (re.test(value)) fail(`${label}: förbjudet ord "${word}" i titel, meta eller alt`);
    for (const phrase of forbiddenPhrases) if (value.toLowerCase().includes(phrase)) fail(`${label}: förbjuden fras "${phrase}" i titel, meta eller alt`);
    for (const ch of forbiddenChars) if (value.includes(ch)) fail(`${label}: förbjudet tecken "${ch}" i titel, meta eller alt`);
  }
}

for (const [slug, c] of Object.entries(checks)) {
  console.log(`v4/${slug}`);
  const rel = `v4/${slug}/index.html`;
  if (!exists(rel)) {
    fail(`v4/${slug}: sidan saknas i dist (${rel})`);
    continue;
  }
  const html = read(rel);
  const visible = text(html);
  const canonical = `${BASE_URL}/v4/${slug}/`;

  for (const m of c.must) if (!visible.includes(m)) fail(`v4/${slug}: saknar "${m}"`);
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${`${c.street}, ${c.postal} ${c.locality}`}`;
  const hrefs = Array.from(html.matchAll(/href="([^"]+)"/g)).map((m) => m[1].replace(/&amp;/g, '&'));
  const norm = (s) => {
    try {
      return decodeURIComponent(s.replace(/\+/g, ' '));
    } catch {
      return s;
    }
  };
  const normalizedHrefs = hrefs.map(norm);
  for (const l of [...c.links, mapLink]) {
    if (!normalizedHrefs.includes(norm(l))) fail(`v4/${slug}: länken saknas: ${l}`);
  }
  if (c.logo && !html.includes(c.logo)) fail(`v4/${slug}: logotypen saknas i sidan: ${c.logo}`);
  if (c.logo && !exists(c.logo)) fail(`v4/${slug}: logotypen saknas i dist: ${c.logo}`);

  // Grundmetadata
  if (!/<html lang="sv"/.test(html)) fail(`v4/${slug}: lang="sv" saknas`);
  if (!/<meta name="robots" content="noindex, nofollow"/.test(html)) fail(`v4/${slug}: noindex, nofollow saknas`);
  if (!/<title>[^<]+<\/title>/.test(html)) fail(`v4/${slug}: title saknas`);
  if (!meta(html, 'description')) fail(`v4/${slug}: meta description saknas`);
  if (!/<link rel="canonical" href="([^"]+)"/.test(html) || !html.includes(`<link rel="canonical" href="${canonical}">`)) {
    fail(`v4/${slug}: canonical är fel, ska vara ${canonical}`);
  }
  if (!html.includes(`<meta property="og:url" content="${canonical}">`)) fail(`v4/${slug}: og:url är fel`);
  if (!meta(html, 'og:title') || !meta(html, 'og:description') || !meta(html, 'og:image')) fail(`v4/${slug}: og-taggar saknas`);
  if (meta(html, 'og:locale') !== 'sv_SE') fail(`v4/${slug}: og:locale är inte sv_SE`);
  if (meta(html, 'og:site_name') !== c.name) fail(`v4/${slug}: og:site_name är inte "${c.name}"`);
  if (meta(html, 'twitter:card') !== 'summary_large_image') fail(`v4/${slug}: twitter:card är fel`);
  if (meta(html, 'twitter:image') !== meta(html, 'og:image')) fail(`v4/${slug}: twitter:image skiljer sig från og:image`);

  // Unika titlar, beskrivningar och og-bilder
  const title = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || '';
  for (const [key, value] of [
    ['title', title],
    ['description', meta(html, 'description')],
    ['og:image', meta(html, 'og:image')]
  ]) {
    if (seen[key].has(value)) fail(`v4/${slug}: ${key} är inte unik (samma som ${seen[key].get(value)})`);
    else seen[key].set(value, slug);
  }

  // OG-bild, favicon och apple-touch
  const ogUrl = meta(html, 'og:image');
  const ogRel = ogUrl.replace(`${BASE_URL}/`, '');
  if (!ogUrl.startsWith(`${BASE_URL}/og/`) || !exists(ogRel)) {
    fail(`v4/${slug}: og-bilden saknas i dist eller ligger fel: ${ogUrl}`);
  } else if (sharp) {
    const m = await sharp(path.join(DIST, ogRel)).metadata();
    if (m.width !== 1200 || m.height !== 630) fail(`v4/${slug}: og-bilden är ${m.width}x${m.height}, ska vara 1200x630`);
  }
  const icon = (html.match(/<link rel="icon"[^>]*href="([^"]+)"/) || [])[1] || '';
  const apple = (html.match(/<link rel="apple-touch-icon"[^>]*href="([^"]+)"/) || [])[1] || '';
  for (const [kind, value] of [['favicon', icon], ['apple-touch', apple]]) {
    if (!value.startsWith(`${BASE_PATH}/logos/`)) fail(`v4/${slug}: ${kind} ligger utanför /logos/`);
    else if (!exists(value.replace(`${BASE_PATH}/`, ''))) fail(`v4/${slug}: ${kind} saknas i dist: ${value}`);
  }

  // En h1
  const h1s = (html.match(/<h1\b/g) || []).length;
  if (h1s !== 1) fail(`v4/${slug}: ska ha exakt en h1, har ${h1s}`);

  // Förbjudna ord och tecken
  checkText(html, `v4/${slug}`);

  // Sidfotens demorad
  const footer = (html.match(/<footer[^>]*>([\s\S]*?)<\/footer>/i) || [])[1] || '';
  if (!footer) fail(`v4/${slug}: sidfot saknas`);
  if (!visible.includes(FOOTER_LINE)) fail(`v4/${slug}: demoraden saknas`);
  if (!text(footer).includes(FOOTER_LINE)) fail(`v4/${slug}: demoraden står inte i sidfoten`);
  if ((visible.match(/Demoversion\./g) || []).length !== 1) fail(`v4/${slug}: demoraden förekommer flera gånger eller utanför sidfoten`);

  // Inga länkar till översikten eller andra demos på bolagets sida
  if (/href="[^"]*\/orebro-demos\/(?:v[1-4]\/)?(?:"|#)/.test(html)) fail(`v4/${slug}: länkar till översikt eller annan demo`);
  if (/href="\/orebro-demos\/v[1-4]\//.test(html)) fail(`v4/${slug}: länkar till en versionsöversikt`);
  for (const other of [...Object.keys(checks), ...originalFive]) {
    if (other === slug) continue;
    const re = new RegExp(`(?:href|src|srcset)="[^"]*/orebro-demos/(?:v[1-4]/)?${other}/`);
    if (re.test(html)) fail(`v4/${slug}: länkar eller refererar till annan demo: ${other}`);
  }
  if (/<a\b[^>]*href="\/orebro-demos\//.test(html)) fail(`v4/${slug}: har intern länk till annan sida än ankare`);

  // Alla länkar: externa ska öppnas i ny flik, interna ankare ska finnas
  const ids = new Set(Array.from(html.matchAll(/\bid="([^"]+)"/g)).map((m) => m[1]));
  const allowedHostsAll = [...allowedHosts, ...EXTRA_ALLOWED_HOSTS];
  for (const tag of Array.from(html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g))) {
    const href = tag[1];
    if (href.startsWith('#')) {
      if (!ids.has(href.slice(1))) fail(`v4/${slug}: ankaret ${href} saknar mål`);
    } else if (href.startsWith('tel:') || href.startsWith('mailto:')) {
      // ok
    } else if (/^https?:\/\//.test(href)) {
      if (!allowedHostsAll.includes(new URL(href).host)) fail(`v4/${slug}: extern värd tillåts inte: ${href}`);
      if (!/target="_blank"/.test(tag[0]) || !/rel="noopener noreferrer"/.test(tag[0])) {
        fail(`v4/${slug}: extern länk saknar target/rel: ${href}`);
      }
    } else {
      fail(`v4/${slug}: oväntad länk: ${href}`);
    }
  }
  if (/http:\/\//.test(html)) fail(`v4/${slug}: okrypterad http-länk finns`);
  for (const m of Array.from(html.matchAll(/(?:href|src|srcset)="(\/[^"]*)"/g))) {
    if (!m[1].startsWith('/orebro-demos/')) fail(`v4/${slug}: rotrelativ adress utan bas: ${m[1].slice(0, 80)}`);
  }

  // Telefon: Jennys ska inte ha något telefonnummer eller ringknapp
  if (c.noPhone) {
    if (/href="tel:/.test(html)) fail(`v4/${slug}: har tel-länk trots att telefonnummer saknas`);
    if (visible.includes('Ring ')) fail(`v4/${slug}: nämner "Ring " trots att telefonnummer saknas`);
    if (!/<div class="v4-bar v4-bar--single"/.test(html)) fail(`v4/${slug}: Mobilraden saknar enkolumnsläge utan telefon`);
  }

  // Bilder: alt, width/height, filer och srcset-bredder
  const images = Array.from(html.matchAll(/<img\b[^>]*>/g)).map((m) => m[0]);
  let heroImgCount = 0;
  for (const im of images) {
    if (!/\balt="[^"]+"/.test(im)) fail(`v4/${slug}: img saknar alt: ${im.slice(0, 90)}`);
    if (!/\bwidth="\d+"/.test(im) || !/\bheight="\d+"/.test(im)) fail(`v4/${slug}: img saknar width/height: ${im.slice(0, 90)}`);
    if (/fetchpriority="high"/.test(im)) heroImgCount++;
    const src = (im.match(/\bsrc="([^"]+)"/) || [])[1] || '';
    if (src.startsWith(`${BASE_PATH}/logos/`)) {
      if (!exists(src.replace(`${BASE_PATH}/`, ''))) fail(`v4/${slug}: logotypfil saknas i dist: ${src}`);
      continue;
    }
    if (!src.startsWith(`${BASE_PATH}/images/${slug}/`)) fail(`v4/${slug}: bild utanför bolagets bildmapp: ${src}`);
    if (!exists(src.replace(`${BASE_PATH}/`, ''))) fail(`v4/${slug}: bildfil saknas i dist: ${src}`);
    const srcset = (im.match(/\bsrcset="([^"]+)"/) || [])[1] || '';
    const sizes = (im.match(/\bsizes="([^"]+)"/) || [])[1] || '';
    if (srcset) {
      if (!sizes) fail(`v4/${slug}: img med srcset saknar sizes: ${src}`);
      const parts = srcset.split(',').map((s) => s.trim()).filter(Boolean);
      if (parts.length < 2) fail(`v4/${slug}: srcset har för få kandidater: ${src}`);
      let maxWidth = 0;
      for (const part of parts) {
        const [u, w] = part.split(/\s+/);
        if (!u.startsWith(`${BASE_PATH}/images/${slug}/`)) fail(`v4/${slug}: srcset-bild utanför bolagets bildmapp: ${u}`);
        const file = u.replace(`${BASE_PATH}/`, '');
        if (!exists(file)) {
          fail(`v4/${slug}: srcset-fil saknas: ${file}`);
          continue;
        }
        const declared = parseInt(w, 10);
        maxWidth = Math.max(maxWidth, declared);
        if (sharp) {
          const m = await sharp(path.join(DIST, file)).metadata();
          if (m.width !== declared) fail(`v4/${slug}: srcset-bredd stämmer inte för ${file} (${m.width}px, står ${declared}w)`);
        }
      }
      const wAttr = Number((im.match(/\bwidth="(\d+)"/) || [])[1] || 0);
      if (wAttr && maxWidth !== wAttr) fail(`v4/${slug}: width="${wAttr}" matchar inte största srcset-bredden ${maxWidth}w`);
    }
    // Alla bilder ska vara lazy utom hero
    if (!/fetchpriority="high"/.test(im) && !/loading="lazy"/.test(im)) fail(`v4/${slug}: bild utanför hero saknar loading="lazy": ${src}`);
  }
  if (images.length < 3) fail(`v4/${slug}: har för få bilder (${images.length})`);
  if (heroImgCount !== 1) fail(`v4/${slug}: ska ha exakt en hero-bild med fetchpriority high, har ${heroImgCount}`);

  // Typsnitt och hero-preload
  const preloadFonts = Array.from(html.matchAll(/<link rel="preload"[^>]*as="font"[^>]*>/g));
  if (preloadFonts.length !== 1) fail(`v4/${slug}: ska preloada exakt en typsnittsfil, har ${preloadFonts.length}`);
  for (const tag of preloadFonts) {
    const href = (tag[0].match(/href="([^"]+)"/) || [])[1] || '';
    if (!href.startsWith(`${BASE_PATH}/fonts/`)) fail(`v4/${slug}: typsnittspreload ligger utanför /fonts/: ${href}`);
    else if (!exists(href.replace(`${BASE_PATH}/`, ''))) fail(`v4/${slug}: typsnittsfil saknas: ${href}`);
  }
  const preloadImages = Array.from(html.matchAll(/<link rel="preload"[^>]*as="image"[^>]*>/g));
  if (preloadImages.length !== 1) fail(`v4/${slug}: ska preloada exakt en hero-bild, har ${preloadImages.length}`);
  else {
    const tag = preloadImages[0][0];
    if (!/imagesrcset="/.test(tag) || !/imagesizes="/.test(tag)) fail(`v4/${slug}: hero-preload saknar imagesrcset eller imagesizes`);
    if (!/fetchpriority="high"/.test(tag)) fail(`v4/${slug}: hero-preload saknar fetchpriority high`);
  }
  for (const m of Array.from(html.matchAll(/\/orebro-demos\/fonts\/([^"')]+)/g))) {
    if (!exists(`fonts/${m[1]}`)) fail(`v4/${slug}: typsnittsfil saknas: ${m[1]}`);
  }

  // Skript: bara det egna inline-skriptet och JSON-LD
  const scripts = Array.from(html.matchAll(/<script\b[^>]*>/g)).map((m) => m[0]);
  for (const s of scripts) {
    if (/\bsrc=/.test(s)) fail(`v4/${slug}: externt skript: ${s}`);
    if (!/type="application\/ld\+json"/.test(s) && !/^<script(?: is:inline)?>$/.test(s) && s !== '<script>') {
      fail(`v4/${slug}: oväntat skript: ${s}`);
    }
  }

  // JSON-LD
  const blocks = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g));
  if (blocks.length !== 1) {
    fail(`v4/${slug}: ska ha exakt ett JSON-LD-block, har ${blocks.length}`);
  } else {
    let data = null;
    try {
      data = JSON.parse(blocks[0][1]);
    } catch {
      fail(`v4/${slug}: JSON-LD går inte att tolka`);
    }
    if (data) {
      if (Array.isArray(data)) fail(`v4/${slug}: JSON-LD ska vara ett objekt`);
      else {
        if (data['@context'] !== 'https://schema.org') fail(`v4/${slug}: JSON-LD @context är fel`);
        if (data['@type'] !== c.type) fail(`v4/${slug}: JSON-LD @type är "${data['@type']}", ska vara "${c.type}"`);
        if (data['@id'] !== `${canonical}#business`) fail(`v4/${slug}: JSON-LD @id är fel`);
        if (data.name !== c.name) fail(`v4/${slug}: JSON-LD name är "${data.name}", ska vara "${c.name}"`);
        if (data.url !== canonical) fail(`v4/${slug}: JSON-LD url är fel`);
        if (data.image !== `${BASE_URL}/images/${slug}/hero.webp` && data.image !== `${BASE_URL}/images/${slug}/detail-crop.webp`) {
          fail(`v4/${slug}: JSON-LD image är oväntad: ${data.image}`);
        } else if (!exists(data.image.replace(`${BASE_URL}/`, ''))) fail(`v4/${slug}: JSON-LD image saknas i dist`);
        const addr = data.address || {};
        if (addr['@type'] !== 'PostalAddress') fail(`v4/${slug}: JSON-LD address saknar @type PostalAddress`);
        if (addr.streetAddress !== c.street) fail(`v4/${slug}: JSON-LD streetAddress är "${addr.streetAddress}", ska vara "${c.street}"`);
        if (addr.postalCode !== c.postal) fail(`v4/${slug}: JSON-LD postalCode är fel`);
        if (addr.addressLocality !== c.locality) fail(`v4/${slug}: JSON-LD addressLocality är fel`);
        if (addr.addressCountry !== 'SE') fail(`v4/${slug}: JSON-LD addressCountry är inte SE`);
        if (c.phone) {
          if (data.telephone !== c.phone) fail(`v4/${slug}: JSON-LD telephone är "${data.telephone}", ska vara "${c.phone}"`);
        } else if (data.telephone) {
          fail(`v4/${slug}: JSON-LD har telefon trots att nummer saknas`);
        }
        if (!/^https:\/\/www\.google\.com\/maps\//.test(data.hasMap || '')) fail(`v4/${slug}: JSON-LD hasMap saknas eller är fel`);
        if (!Array.isArray(data.sameAs) || data.sameAs.length === 0) fail(`v4/${slug}: JSON-LD sameAs saknas`);
        for (const u of Array.isArray(data.sameAs) ? data.sameAs : []) {
          try {
            const parsed = new URL(u);
            if (parsed.protocol !== 'https:' || !allowedHostsAll.includes(parsed.host)) fail(`v4/${slug}: JSON-LD sameAs har otillåten adress: ${u}`);
            if (!html.includes(`href="${u}"`)) fail(`v4/${slug}: JSON-LD sameAs-adress saknas som länk på sidan: ${u}`);
          } catch {
            fail(`v4/${slug}: JSON-LD sameAs har ogiltig adress: ${u}`);
          }
        }
      }
    }
  }

  console.log(`  ok: ${c.must.length} faktatexter, ${images.length} bilder, ${c.links.length + 1} kontrollerade länkar`);
}

// Översikten /v4/ ska nå de tio nya sidorna och behålla de fem gamla.
console.log('v4/index');
if (!exists('v4/index.html')) {
  fail('v4/index: översikten saknas');
} else {
  const idx = read('v4/index.html');
  checkText(idx, 'v4/index');
  if (!/<meta name="robots" content="noindex, nofollow"/.test(idx)) fail('v4/index: noindex, nofollow saknas');
  for (const slug of [...Object.keys(checks), ...originalFive]) {
    if (!idx.includes(`/orebro-demos/v4/${slug}/`)) fail(`v4/index: listan länkar inte till ${slug}`);
  }
  if (idx.includes('Fem bolag. Fem')) fail('v4/index: hero säger fortfarande "Fem bolag"');
  if (!idx.includes('Demoversion. Uppgifterna är hämtade från publika källor, december 2026.')) fail('v4/index: demoraden saknas');
  console.log('  ok: länkar till alla femton sidor');
}

// V4-layoutens delade CSS och nya bilder ska finnas i dist.
for (const rel of ['images/jennys-bageri/detail-crop-800.webp', 'og/oversikt.jpg']) {
  if (!exists(rel)) fail(`saknar fil i dist: ${rel}`);
}

console.log(fails === 0 ? '\nFAKTAKONTROLL V4 NYA: OK (0 fel)' : `\nFAKTAKONTROLL V4 NYA: ${fails} fel`);
process.exit(fails === 0 ? 0 : 1);
