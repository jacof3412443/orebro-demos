// Fakta- och innehållskontroll för de tjugofem nya v4-sidorna (site/dist/v4/<slug>/).
// Kör: node tools/fakta-kontroll-v4-nya2.mjs  (från orebro-demos/, efter npm run build)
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
  'bara-vara-coffeeshop': {
    name: 'Bara Vara',
    type: 'CafeOrCoffeeShop',
    phone: '+4619107832',
    street: 'Köpmangatan 24',
    postal: '702 10',
    locality: 'Örebro',
    must: ['Köpmangatan 24', '702 10 Örebro', '019-10 78 32', 'Bara Vara', 'Torsdag', 'Wolt', 'nymalt kaffe', '10–20', '12–18'],
    links: [
      'https://www.instagram.com/bara_vara_coffeeshop/'
    ],
  },
  'pizzeria-galejan': {
    name: 'Pizzeria Galejan',
    type: 'Restaurant',
    phone: '+46196116341',
    street: 'Ekersgatan 11',
    postal: '703 42',
    locality: 'Örebro',
    must: ['Ekersgatan 11', '703 42 Örebro', '019-611 63 41', 'Margherita', 'Vesuvio', '10:50–20:45', 'Torsdag', 'Wolt'],
    links: [
      'https://www.instagram.com/pizzeria_galejan/'
    ],
  },
  'spicy-kitchen': {
    name: 'Spicy Kitchen',
    type: 'Restaurant',
    phone: '+4619179715',
    street: 'Åstadalsvägen 1H',
    postal: '702 81',
    locality: 'Örebro',
    must: ['Åstadalsvägen 1H', '702 81 Örebro', '019-17 97 15', 'indiska köket', '13–21', 'Wolt'],
    links: [
      'https://www.instagram.com/spicykitchen44/'
    ],
  },
  'wadkopings-handelsbod': {
    name: 'Wadköpings handelsbod',
    type: 'Store',
    phone: '+46706458666',
    street: 'Bertil Waldéns gata 5',
    postal: '702 15',
    locality: 'Örebro',
    must: ['Bertil Waldéns gata 5', '702 15 Örebro', '070-645 86 66', 'Hjortkvarn', '11–16', 'Wadköping', 'glass'],
    links: [
      'https://www.instagram.com/wadkopingshandelsbod/'
    ],
  },
  'frokens': {
    name: 'Fröken S',
    type: 'Store',
    phone: '+46737574547',
    street: 'Södermalmsallén 36',
    postal: '702 44',
    locality: 'Örebro',
    must: ['Södermalmsallén 36', '702 44 Örebro', '073-757 45 47', '4,7', '104 omdömen', 'Första rummet', 'Second hand'],
    links: [
      'https://www.instagram.com/frokens/'
    ],
  },
  'hans-hakanskor': {
    name: 'Hans & Håkan Skor',
    type: 'Store',
    phone: '+4619134105',
    street: 'Storgatan 47',
    postal: '703 63',
    locality: 'Örebro',
    must: ['Storgatan 47', '703 63 Örebro', '019-13 41 05', '4,8', '14 omdömen', '10–13', 'skor'],
    links: [
      'https://www.instagram.com/hanshakanskor/'
    ],
  },
  'rocking-retro': {
    name: 'Rocking Retro',
    type: 'Store',
    phone: '+46702561570',
    street: 'Cajsa Wargs gränd 3',
    postal: '702 15',
    locality: 'Örebro',
    must: ['Cajsa Wargs gränd 3', '702 15 Örebro', '070-256 15 70', '4,8', '16 omdömen', 'Sturegården', 'retro'],
    links: [
      'https://www.instagram.com/rockingretro2/'
    ],
  },
  'milia-jewellery': {
    name: 'Milia Jewellery',
    type: 'Store',
    phone: '+46700226635',
    street: 'Storgatan 8',
    postal: '703 61',
    locality: 'Örebro',
    must: ['Storgatan 8', '703 61 Örebro', '070-022 66 35', '5,0', '31 omdömen', 'guld', 'silver', '11–15'],
    links: [
      'https://www.instagram.com/milia_jewellery/'
    ],
  },
  'stellarum': {
    name: 'Stellarum',
    type: 'Store',
    phone: '+46705913023',
    street: 'Diedens allé 8',
    postal: '703 45',
    locality: 'Örebro',
    must: ['Diedens allé 8', '703 45 Örebro', '070-591 30 23', '4,7', '3 omdömen', '1900-talet', 'Karlslund', 'lampor'],
    links: [
      'https://www.instagram.com/stellarum_lampor/'
    ],
  },
  'gerdas-blomster': {
    name: 'Gerdas Blomster',
    type: 'Store',
    phone: '+46735423447',
    street: 'Bredgatan 4',
    postal: '702 25',
    locality: 'Örebro',
    must: ['Bredgatan 4', '702 25 Örebro', '073-542 34 47', 'Alva Hagerius', 'Mr Willow', '11–14', 'blommor'],
    links: [
      'https://www.instagram.com/gerdasblomster/'
    ],
  },
  'blommeriet': {
    name: 'BLoMMeRieT',
    type: 'Store',
    phone: '+46709240525',
    street: 'Spindelvägen 24',
    postal: '702 30',
    locality: 'Örebro',
    must: ['Spindelvägen 24', '702 30 Örebro', '070-924 05 25', '5,0', '1 omdöme', 'egenodlade', 'bröllop'],
    links: [
      'https://www.instagram.com/blommeriet/'
    ],
    logo: 'logos/blommeriet.png',
  },
  'gladje-design': {
    name: 'Glädje Design',
    type: 'Store',
    phone: '+46730478956',
    street: 'Engelbrektsgatan 12',
    postal: '702 12',
    locality: 'Örebro',
    must: ['Engelbrektsgatan 12', '702 12 Örebro', '073-047 89 56', 'Ola Ohlin', 'Eva Bergström', 'dansk design', '11–15'],
    links: [
      'https://www.instagram.com/gladje_design/'
    ],
  },
  'showcase-nails-orebro': {
    name: 'Showcase Nails Örebro',
    type: 'NailSalon',
    phone: '+46763057889',
    street: 'Järnvägsgatan 9',
    postal: '703 62',
    locality: 'Örebro',
    must: ['Järnvägsgatan 9', '703 62 Örebro', '076-305 78 89', 'Bokadirekt', '10–19', 'naglar'],
    links: [
      'https://www.bokadirekt.se/places/showcase-nails-orebro-55409'
    ],
  },
  'mymy-nails': {
    name: 'Mymy nails',
    type: 'NailSalon',
    phone: '+46762889877',
    street: 'Västra Vintergatan 11',
    postal: '703 44',
    locality: 'Örebro',
    must: ['Västra Vintergatan 11', '703 44 Örebro', '076-288 98 77', '5,0', '24 omdömen', '390 kr', '600 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/mymynails89/',
      'https://www.bokadirekt.se/places/mymy-nails-133648'
    ],
  },
  'studion': {
    name: 'Studio.',
    type: 'BeautySalon',
    phone: '+46703007752',
    street: 'Karlsdalsallén 14C',
    postal: '702 40',
    locality: 'Örebro',
    must: ['Karlsdalsallén 14C', '702 40 Örebro', '070-300 77 52', '4,9', '710 omdömen', '1045 kr', '945 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/studion.se/',
      'https://www.bokadirekt.se/places/studio-59242'
    ],
    logo: 'logos/studion.png',
  },
  'kenzai-beauty-clinic': {
    name: 'KENZAI Beauty Clinic',
    type: 'BeautySalon',
    phone: '+46735338396',
    street: 'Termikgatan 9',
    postal: '702 39',
    locality: 'Örebro',
    must: ['Termikgatan 9', '702 39 Örebro', '073-533 83 96', '4,9', '656 omdömen', 'Dermalogica', '800 kr', '750 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/kenzaibeautyclinic/',
      'https://www.bokadirekt.se/places/kenzai-beauty-clinic-48562'
    ],
    logo: 'logos/kenzai-beauty-clinic.png',
  },
  'beauty-by-s': {
    name: 'Beauty By S',
    type: 'BeautySalon',
    phone: '+46723637941',
    street: 'Rudbecksgatan 52F',
    postal: '702 23',
    locality: 'Örebro',
    must: ['Rudbecksgatan 52F', '702 23 Örebro', '072-363 79 41', '4,9', '543 omdömen', '2195 kr', 'PRX-T33', '1995 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/beauty.spa.2022/',
      'https://www.bokadirekt.se/places/beauty-by-s-49545'
    ],
    logo: 'logos/beauty-by-s.png',
  },
  'setara-beauty-bar': {
    name: 'Setara Beauty Bar',
    type: 'BeautySalon',
    phone: '+46767631995',
    street: 'Köpmangatan 49',
    postal: '702 23',
    locality: 'Örebro',
    must: ['Köpmangatan 49', '702 23 Örebro', '076-763 19 95', '4,8', '138 omdömen', '999 kr', '950 kr', '1349 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/setarabeautybar/',
      'https://www.bokadirekt.se/places/setara-beauty-bar-55601'
    ],
    logo: 'logos/setara-beauty-bar.png',
  },
  'fix-m-beauty-station': {
    name: 'Fix M Beauty Station',
    type: 'BeautySalon',
    phone: '+46760710158',
    street: 'Södra Strandgatan 3',
    postal: '702 10',
    locality: 'Örebro',
    must: ['Södra Strandgatan 3', '702 10 Örebro', '076-071 01 58', '4,9', '209 omdömen', '299 kr', '550 kr', '950 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/fixm_beauty_station/',
      'https://www.bokadirekt.se/places/fix-m-beauty-station-54718'
    ],
    logo: 'logos/fix-m-beauty-station.png',
  },
  'evinsbeauty': {
    name: 'Evin\'s Beauty',
    type: 'BeautySalon',
    phone: '+46707964439',
    street: 'Järnvägsgatan 34',
    postal: '703 62',
    locality: 'Örebro',
    must: ['Järnvägsgatan 34', '703 62 Örebro', '070-796 44 39', '5,0', '122 omdömen', '779 kr', '4000 kr', '1350 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/evinsbeauty/',
      'https://www.bokadirekt.se/places/evinsbeauty-135104'
    ],
    logo: 'logos/evinsbeauty.png',
  },
  'goldfinger-barber': {
    name: 'Goldfinger Barber',
    type: 'HairSalon',
    phone: '+46760559917',
    street: 'Trädgårdsgatan 3B',
    postal: '702 12',
    locality: 'Örebro',
    must: ['Trädgårdsgatan 3B', '702 12 Örebro', '076-055 99 17', '300 kr', '350 kr', '200 kr', '10–18', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/goldfinger_barberr/',
      'https://www.bokadirekt.se/places/goldfinger-barber-140657'
    ],
    logo: 'logos/goldfinger-barber.png',
  },
  'ab-barbershop-vaster': {
    name: 'AB Barbershop Väster',
    type: 'HairSalon',
    phone: '+46736164947',
    street: 'Kilsgatan 8',
    postal: '703 54',
    locality: 'Örebro',
    must: ['Kilsgatan 8', '703 54 Örebro', '073-616 49 47', '4,8', '43 omdömen', '300 kr', '450 kr', '475 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/a.b.barbershop/',
      'https://www.bokadirekt.se/places/ab-barbershop-vaster-130815'
    ],
    logo: 'logos/ab-barbershop-vaster.png',
  },
  'studio-svahn': {
    name: 'Studio Svahn',
    type: 'BeautySalon',
    phone: '+46707955366',
    street: 'Nygatan 38',
    postal: '702 11',
    locality: 'Örebro',
    must: ['Nygatan 38', '702 11 Örebro', '070-795 53 66', '4,9', '358 omdömen', '650 kr', '1200 kr', '200 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/studiosvahn/',
      'https://www.bokadirekt.se/places/studio-svahn-body-mind-48293'
    ],
    logo: 'logos/studio-svahn.png',
  },
  'southcut-barbershop': {
    name: 'Southcut Barbershop',
    type: 'HairSalon',
    phone: '+46706060365',
    street: 'Rudbecksgatan 1',
    postal: '702 11',
    locality: 'Örebro',
    must: ['Rudbecksgatan 1', '702 11 Örebro', '070-606 03 65', '4,9', '134 omdömen', '1937', 'Husqvarna', 'Valei'],
    links: [
      'https://www.instagram.com/southcutbarbershop/',
      'https://southcut.valei.com/'
    ],
  },
  'essenza-clinic-head-spa': {
    name: 'Essenza Clinic & Head Spa',
    type: 'BeautySalon',
    phone: '+46736981008',
    street: 'Vallare Walls gata 22',
    postal: '703 81',
    locality: 'Örebro',
    must: ['Vallare Walls gata 22', '703 81 Örebro', '073-698 10 08', '4,9', '48 omdömen', '1500 kr', '300 kr', 'gratis parkering', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/essenzaclinicheadspa/',
      'https://www.bokadirekt.se/places/essenza-clinic-head-spa-134443'
    ],
  },
};

const earlier = ['tt-nails','gh-nails','mia-vu-beauty','skonhetsstuga','sadaf-brows-beauty','amazing-orebro','klippstugan-zina','tarees-barbershop','diyar-barbershop','piercing-orebro','terazza','wasa-kallarn','mona-pizzeria','cafe-mitt-i-smeten','fm-bistro','restaurang-erbil','levelup','stallbacken-design','aterbruket-lindbacka','continyou-design-vintage','kafe-karsbjer','bai-cha','hairbykiiba','rs-barber','salong-drottninggatan','lalisa-salong','almstedts-beauty','erikas-skonhet','gull-salong','the-beauty-shop','cosmos-ink-studio','kabuls-horn','jennys-bageri','kavalkad','nya-bananamoon'];
const allowedHosts = ['www.instagram.com', 'www.facebook.com', 'www.bokadirekt.se', 'www.google.com', 'boka.se', 'wolt.com', 'ig.me', 'www.tradera.com', 'southcut.valei.com', 'valei.com'];
const EXTRA_ALLOWED_HOSTS = ['jacof3412443.github.io'];

let fails = 0;
const fail = (msg) => {
  fails++;
  console.log('  FEL: ' + msg);
};

const meta = (html, property) => {
  const re = new RegExp(`<meta\\s+(?:property|name)="${property}"\\s+content="([^"]*)"`, 'i');
  return ((html.match(re) || [])[1] || '').replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'");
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
  for (const other of [...Object.keys(checks), ...earlier]) {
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

// Översikten /v4/ ska nå de tjugo nya sidorna och behålla de tidigare.
console.log('v4/index');
if (!exists('v4/index.html')) {
  fail('v4/index: översikten saknas');
} else {
  const idx = read('v4/index.html');
  checkText(idx, 'v4/index');
  if (!/<meta name="robots" content="noindex, nofollow"/.test(idx)) fail('v4/index: noindex, nofollow saknas');
  for (const slug of [...Object.keys(checks), ...earlier]) {
    if (!idx.includes(`/orebro-demos/v4/${slug}/`)) fail(`v4/index: listan länkar inte till ${slug}`);
  }
  if (idx.includes('Fem bolag. Fem')) fail('v4/index: hero säger fortfarande "Fem bolag"');
  if (!idx.includes('Demoversion. Uppgifterna är hämtade från publika källor, december 2026.')) fail('v4/index: demoraden saknas');
  console.log('  ok: länkar till alla 60 sidor');
  for (const slug of Object.keys(checks)) {
    if (!idx.includes(`/images/${slug}/`)) fail(`v4/index: kortet för ${slug} saknar bild från sin mapp`);
    if (!idx.includes(`Öppna ${checks[slug].name.replace(/&/g, '&amp;')}`)) fail(`v4/index: kortet för ${slug} saknar aria-label`);
  }
}

// V4-layoutens delade CSS och nya bilder ska finnas i dist.
for (const rel of ['images/jennys-bageri/detail-crop-800.webp', 'og/oversikt.jpg']) {
  if (!exists(rel)) fail(`saknar fil i dist: ${rel}`);
}

console.log(fails === 0 ? '\nFAKTAKONTROLL V4 NYA 3: OK (0 fel)' : `\nFAKTAKONTROLL V4 NYA 3: ${fails} fel`);
process.exit(fails === 0 ? 0 : 1);
