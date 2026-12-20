// Fakta- och innehållskontroll för de tjugo nya v4-sidorna (site/dist/v4/<slug>/).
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
  'tt-nails': {
    name: 'T&T Nails',
    type: 'NailSalon',
    phone: '+46720121869',
    street: 'Skolgatan 40',
    postal: '703 64',
    locality: 'Örebro',
    must: ['Skolgatan 40', '703 64 Örebro', '072-012 18 69', '4,9', '456 betyg', 'Manikyr med gellack', '290 kr', 'Paket manikyr och pedikyr', '620 kr', 'Bokadirekt', '09–19'],
    links: [
      'https://www.instagram.com/ttnails.orebro/',
      'https://www.bokadirekt.se/places/tt-nails-orebro-133834'
    ],
    logo: 'logos/tt-nails.png',
  },
  'gh-nails': {
    name: 'GH Nails i Örebro',
    type: 'NailSalon',
    phone: '+46735152274',
    street: 'Åstadalsvägen 1H',
    postal: '702 81',
    locality: 'Örebro',
    must: ['Åstadalsvägen 1H', '702 81 Örebro', '073-515 22 74', '4,9', '273 betyg', 'Elin', 'Alex', 'Gelé nagelförlängning', '745 kr', 'Spa manikyr', '345 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/ghnailsiorebro/',
      'https://www.bokadirekt.se/places/gh-nails-i-orebro-135302'
    ],
    logo: 'logos/gh-nails.png',
  },
  'mia-vu-beauty': {
    name: 'Mia Vu Beauty',
    type: 'BeautySalon',
    phone: '+46700908537',
    street: 'Olaigatan 7',
    postal: '703 39',
    locality: 'Örebro',
    must: ['Olaigatan 7', '703 39 Örebro', '070-090 85 37', '4,9', '109 betyg', 'Betalning sker på plats', 'Volymfransar', '995 kr', 'Browlift', '595 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/miavu.beauty/',
      'https://www.bokadirekt.se/places/mia-vu-beauty-61624'
    ],
  },
  'skonhetsstuga': {
    name: 'Skönhetsstuga',
    type: 'BeautySalon',
    phone: '+46733798182',
    street: 'Fatbursgatan 2',
    postal: '702 43',
    locality: 'Örebro',
    must: ['Fatbursgatan 2', '702 43 Örebro', '073-379 81 82', '4,9', '82 betyg', 'Alla dagar 09–20', 'HydraFacial', '1 299 kr', 'Kemisk peeling', '799 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/skonhetsstuga_orebro/',
      'https://www.bokadirekt.se/places/skonhetsstuga-130118'
    ],
  },
  'sadaf-brows-beauty': {
    name: 'Sadaf Brows&beauty',
    type: 'BeautySalon',
    phone: '+46766489897',
    street: 'Ekersgatan 5',
    postal: '703 42',
    locality: 'Örebro',
    must: ['Ekersgatan 5', '703 42 Örebro', '076-648 98 97', '4,7', '152 betyg', 'certifierad PMU-artist', 'Microblading 3D', '2 800 kr', 'Läpptatuering', '3 290 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/sadaf_browsandbeauty/',
      'https://www.bokadirekt.se/places/sadaf-browsbeauty-58743'
    ],
  },
  'amazing-orebro': {
    name: 'Amazing',
    type: 'BeautySalon',
    phone: '+46734237833',
    street: 'Kungsgatan 29',
    postal: '702 11',
    locality: 'Örebro',
    must: ['Kungsgatan 29', '702 11 Örebro', '073-423 78 33', '4,9', '222 betyg', 'gesällbrev', 'nagelteknolog', 'kvällsklänningar', 'Damklippning', '580 kr', 'Balayage', '2 300 kr', 'Endast bokning'],
    links: [
      'https://www.instagram.com/amazingorebro/',
      'https://www.bokadirekt.se/places/amazing-53229'
    ],
    logo: 'logos/amazing-orebro.png',
  },
  'klippstugan-zina': {
    name: 'Klippstugan – Zina Frisör',
    type: 'HairSalon',
    phone: '+46730280811',
    street: 'Landbotorpsallén 24',
    postal: '702 43',
    locality: 'Örebro',
    must: ['Landbotorpsallén 24', '702 43 Örebro', '073-028 08 11', '4,7', '395 betyg', '24 år', 'Herrklippning', '340 kr', 'Balayage, kort hår', '1 499 kr', 'Makeup', '700 kr', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/frisorzina/',
      'https://www.bokadirekt.se/places/klippstugan-zina-frisor-47197'
    ],
  },
  'tarees-barbershop': {
    name: 'TAREES BARBERSHOP',
    type: 'HairSalon',
    phone: '+46762255255',
    street: 'Folkungagatan 5A',
    postal: '703 42',
    locality: 'Örebro',
    must: ['Folkungagatan 5A', '703 42 Örebro', '076-225 52 55', '5,0', 'Tareq', 'Klippning, kort hår', '299 kr', 'Hår- och skäggklippning', '399 kr', 'Bokadirekt'],
    links: [
      'https://www.bokadirekt.se/places/tarees-barbershop-138570'
    ],
    logo: 'logos/tarees-barbershop.png',
  },
  'diyar-barbershop': {
    name: 'Diyar barbershop',
    type: 'HairSalon',
    phone: '+46760068382',
    street: 'Rudbecksgatan 133',
    postal: '702 80',
    locality: 'Örebro',
    must: ['Rudbecksgatan 133', '702 80 Örebro', '076-006 83 82', '5,0', '375 betyg', 'Diyar', 'Ibrahim', 'Klippning och styling', '350 kr', 'Skäggtrimning', '290 kr', 'Studentklippning', 'Bokadirekt'],
    links: [
      'https://www.instagram.com/barbershopdiyar/',
      'https://www.bokadirekt.se/places/diyar-barbershop-133140'
    ],
    logo: 'logos/diyar-barbershop.png',
  },
  'piercing-orebro': {
    name: 'Piercing Örebro',
    type: 'LocalBusiness',
    phone: '+46724414042',
    street: 'Norrgatan 31C',
    postal: '703 56',
    locality: 'Örebro',
    must: ['Norrgatan 31C', '703 56 Örebro', '072-441 40 42', '4,9', '566 betyg', 'över 20 år', '18-årsgräns', 'vårdnadshavare', 'använder inte piercingpistoler', 'Daith', '650 kr', 'Helix', '575 kr', 'Industrial', '750 kr', 'Kort, Swish och kontant'],
    links: [
      'https://boka.se/piercingorebro',
      'https://www.instagram.com/piercingorebro/',
      'https://www.facebook.com/orebropiercing'
    ],
    logo: 'logos/piercing-orebro.png',
  },
  'terazza': {
    name: 'Terazza',
    type: 'CafeOrCoffeeShop',
    phone: '+46196111410',
    street: 'Drottninggatan 45',
    postal: '702 22',
    locality: 'Örebro',
    must: ['Drottninggatan 45', '702 22 Örebro', '019-611 14 10', '4,2', '199 omdömen', 'allergivänliga alternativ', 'Mån–fre', '09–17', 'Lördag', '08–15', 'konditori'],
    links: [
      'https://www.instagram.com/terazza_orebro/',
      'https://www.facebook.com/konditori.terazza/'
    ],
  },
  'wasa-kallarn': {
    name: "Wasa källar'n",
    type: 'Restaurant',
    phone: '+4619333040',
    street: 'Ringgatan 10',
    postal: '703 42',
    locality: 'Örebro',
    must: ['Ringgatan 10', '703 42 Örebro', '019-33 30 40', '4,6', '224 omdömen', 'Väster', 'Onsdag', '17–22', 'Lördag', '15–23', 'källaren'],
    links: [
      'https://www.instagram.com/wasa_kallarn/'
    ],
  },
  'mona-pizzeria': {
    name: 'Mona Pizzeria',
    type: 'Restaurant',
    phone: '+4619149860',
    street: 'Skolgatan 44B',
    postal: '703 64',
    locality: 'Örebro',
    must: ['Skolgatan 44B', '703 64 Örebro', '019-14 98 60', '4,5', '103 omdömen', 'mona.pizzeria5@gmail.com', 'Pizza', 'Kebab', 'Kyckling', 'Wolt', '11–03'],
    links: [
      'https://wolt.com/sv/swe/orebro/restaurant/mona-pizzeria',
      'https://www.facebook.com/monapizzeria/',
      'mailto:mona.pizzeria5@gmail.com'
    ],
  },
  'cafe-mitt-i-smeten': {
    name: 'Café Mitt i smeten',
    type: 'CafeOrCoffeeShop',
    phone: '+46762067264',
    street: 'Vaktelvägen 2',
    postal: '703 48',
    locality: 'Örebro',
    must: ['Vaktelvägen 2', '703 48 Örebro', '076-206 72 64', 'Haga centrum', 'glutenfri strut', 'mjukglass', 'Räkmacka', 'pannkakor', '09–17'],
    links: [
      'https://www.instagram.com/mittismeten.orebro/',
      'https://www.facebook.com/profile.php?id=61557734446410'
    ],
    logo: 'logos/cafe-mitt-i-smeten.png',
  },
  'fm-bistro': {
    name: 'FM Bistro',
    type: 'Restaurant',
    phone: '+46735260521',
    street: 'Varuvägen 12',
    postal: '702 36',
    locality: 'Örebro',
    must: ['Varuvägen 12', '702 36 Örebro', '073-526 05 21', '4,4', '19 omdömen', 'Marieberg Galleria', 'plan 2', 'Kamal Kashania', 'september 2023', 'Dubai-choklad', 'Närkeråvaror', 'Gratis parkering'],
    links: [
      'https://www.instagram.com/fm.marieberg/'
    ],
  },
  'restaurang-erbil': {
    name: 'Restaurang Erbil',
    type: 'Restaurant',
    phone: '+46195050120',
    street: 'Drottninggatan 39',
    postal: '702 22',
    locality: 'Örebro',
    must: ['Drottninggatan 39', '702 22 Örebro', '019-505 01 20', '4,3', '229 omdömen', 'kurdisk', 'halal', 'Falafel', 'Shawarma', 'Lammssoppa', 'Lamm Bulgur', 'catering', 'hål i väggen'],
    links: [
      'https://www.instagram.com/restaurangerbil/',
      'https://www.facebook.com/restaurangerbil/'
    ],
    logo: 'logos/restaurang-erbil.png',
  },
  'levelup': {
    name: 'LevelUp',
    type: 'Store',
    phone: '+46722375677',
    street: 'Nygatan 19',
    postal: '702 11',
    locality: 'Örebro',
    must: ['Nygatan 19', '702 11 Örebro', '072-237 56 77', '4,7', 'Neo', 'Erik', 'PS4', 'PS5', 'Switch', 'Pokémon-kort', 'Skylanders', 'LEGO', 'Retromässor', 'Cheatcode'],
    links: [
      'https://www.instagram.com/levelup_regaming/'
    ],
  },
  'stallbacken-design': {
    name: 'Stallbacken Design',
    type: 'Store',
    phone: '+46705975331',
    street: 'Kungsgatan 1',
    postal: '702 11',
    locality: 'Örebro',
    must: ['Kungsgatan 1', '702 11 Örebro', '070-597 53 31', 'sedan 1998', 'HKliving', 'Ib Laursen', 'Maileg', 'Liljebergs', 'Solstickan', '2 000 följare', 'Söndagar i advent'],
    links: [
      'https://www.instagram.com/stallbackendesign/',
      'https://www.facebook.com/p/Stallbacken-design-100057300945509/'
    ],
    logo: 'logos/stallbacken-design.png',
  },
  'aterbruket-lindbacka': {
    name: 'Återbruket i Lindbacka',
    type: 'Store',
    phone: '+46702825439',
    street: 'Lindbacka',
    postal: '705 93',
    locality: 'Örebro',
    must: ['Lindbacka', '705 93 Örebro', '070-282 54 39', '4 991 följare', 'Möbler', 'Design', 'Vintage', 'Antik', '11–14', '20 minuter med cykel', '@aterbruket_lindbacka'],
    links: [
      'https://www.instagram.com/aterbruket_lindbacka/'
    ],
  },
  'continyou-design-vintage': {
    name: 'ContinYou Design & Vintage',
    type: 'Store',
    phone: null,
    street: 'Lindbacka bruk',
    postal: '705 93',
    locality: 'Örebro',
    must: ['Lindbacka bruk', '705 93 Örebro', 'Vintage', 'Design', 'Möbler', 'höstmarknaden', 'innergården', 'silversmide', 'keramik', 'Ingen telefon', '@continyoudesignvintage'],
    links: [
      'https://www.instagram.com/continyoudesignvintage/'
    ],
    noPhone: true,
  },
};

const earlier = ['kafe-karsbjer', 'bai-cha', 'hairbykiiba', 'rs-barber', 'salong-drottninggatan', 'lalisa-salong', 'almstedts-beauty', 'erikas-skonhet', 'gull-salong', 'the-beauty-shop', 'cosmos-ink-studio', 'kabuls-horn', 'jennys-bageri', 'kavalkad', 'nya-bananamoon'];
const allowedHosts = ['www.instagram.com', 'www.facebook.com', 'www.bokadirekt.se', 'www.google.com', 'boka.se', 'wolt.com', 'ig.me', 'www.tradera.com'];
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
  console.log('  ok: länkar till alla 35 sidor');
  for (const slug of Object.keys(checks)) {
    if (!idx.includes(`/images/${slug}/`)) fail(`v4/index: kortet för ${slug} saknar bild från sin mapp`);
    if (!idx.includes(`Öppna ${checks[slug].name.replace(/&/g, '&amp;')}`)) fail(`v4/index: kortet för ${slug} saknar aria-label`);
  }
}

// V4-layoutens delade CSS och nya bilder ska finnas i dist.
for (const rel of ['images/jennys-bageri/detail-crop-800.webp', 'og/oversikt.jpg']) {
  if (!exists(rel)) fail(`saknar fil i dist: ${rel}`);
}

console.log(fails === 0 ? '\nFAKTAKONTROLL V4 NYA 2: OK (0 fel)' : `\nFAKTAKONTROLL V4 NYA 2: ${fails} fel`);
process.exit(fails === 0 ? 0 : 1);
