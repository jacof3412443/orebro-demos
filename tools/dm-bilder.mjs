// Tar DM-skärmbilder (1080x1350) av demosidorna på GitHub Pages och lägger dem i site/dist/dm-bilder.
// Örebro (10-25) ligger direkt i dm-bilder/, Göteborg (01-40) i dm-bilder/gbg/.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const orebro = [
  [10, 'gerdas-blomster', 'Gerdas Blomster', '@gerdasblomster'],
  [11, 'blommeriet', 'BLoMMeRieT', '@blommeriet'],
  [12, 'gladje-design', 'Glädje Design', '@gladje_design'],
  [13, 'showcase-nails-orebro', 'Showcase Nails Örebro', 'Bokadirekt/telefon'],
  [14, 'mymy-nails', 'Mymy nails', '@mymynails89'],
  [15, 'studion', 'Studio.', '@studion.se'],
  [16, 'kenzai-beauty-clinic', 'KENZAI Beauty Clinic', '@kenzaibeautyclinic'],
  [17, 'beauty-by-s', 'Beauty By S', '@beauty.spa.2022'],
  [18, 'setara-beauty-bar', 'Setara Beauty Bar', '@setarabeautybar'],
  [19, 'fix-m-beauty-station', 'Fix M Beauty Station', '@fixm_beauty_station'],
  [20, 'evinsbeauty', "Evin's Beauty", '@evinsbeauty'],
  [21, 'goldfinger-barber', 'Goldfinger Barber', '@goldfinger_barberr'],
  [22, 'ab-barbershop-vaster', 'AB Barbershop Väster', '@a.b.barbershop'],
  [23, 'studio-svahn', 'Studio Svahn', '@studiosvahn'],
  [24, 'southcut-barbershop', 'Southcut Barbershop', '@southcutbarbershop'],
  [25, 'essenza-clinic-head-spa', 'Essenza Clinic & Head Spa', '@essenzaclinicheadspa']
];

const goteborg = [
  [1, 'cafe-rosa-mi', 'Café Rosa Mi'],
  [2, 'brogyllen', 'Brogyllen'],
  [3, 'bhoga', 'Bhoga'],
  [4, 'berzelius-bar-matsal', 'Berzelius Bar & Matsal'],
  [5, 'buenos-aires-steakhouse', 'Buenos Aires Argentine Steakhouse'],
  [6, 'cong-tai', 'Cong Tai'],
  [7, 'contrast-public-house', 'Contrast Public House'],
  [8, 'danilo-restaurang', 'Danilo Restaurang'],
  [9, 'epoque', 'Epoque'],
  [10, 'fiskekrogen', 'Fiskekrogen'],
  [11, 'fontana-di-trevi', 'Fontana Di Trevi'],
  [12, 'la-terrazza', 'La Terrazza'],
  [13, 'piazzarella', 'Piazzarella'],
  [14, 'sjomagasinet', 'Sjömagasinet'],
  [15, 'smultron-tang', 'Smultron & Tång'],
  [16, 'vra', 'VRÅ'],
  [17, 'push', 'PUSH'],
  [18, 'blondify', 'Blondify'],
  [19, 'frisormastarn', "Frisörmästar'n"],
  [20, 'hos-tina', 'Hos Tina'],
  [21, 'joci-hairstudio', 'JoCi HairStudio'],
  [22, 'klipphuset', 'Klipphuset'],
  [23, 'lycka', 'Lycka'],
  [24, 'made-by-individ', 'Made by Individ'],
  [25, 'studio-bonbon', 'Studio Bonbon'],
  [26, 'sultan-barbershop', 'Sultan Barbershop'],
  [27, 'studio-kruna', 'Studio Kruna'],
  [28, 'albrekts-guld', 'Albrekts Guld'],
  [29, 'claessons-tratjara', 'Claessons Trätjära'],
  [30, 'floras', "Flora's i Göteborg"],
  [31, 'farg-tapetspecialisten', 'Färg & Tapetspecialisten'],
  [32, 'goteborgs-zoologiska', 'Göteborgs Zoologiska'],
  [33, 'holmens-marknad', 'Holmens Marknad'],
  [34, 'joakims-mynt-guld', 'Joakims Mynt & Guld'],
  [35, 'la-fleuriste', 'La Fleuriste'],
  [36, 'runerstrand', 'Runerstrand'],
  [37, 'solglantan', 'Solgläntan'],
  [38, 'thorensinterior', 'Thorensinterior'],
  [39, 'remanns', 'Remanns Högtidkläder'],
  [40, 'tinna', 'Tinna']
];

const goteborg2 = [
  [1, 'bageri-glutenco', 'Bageri Gluten&Co', '@glutenochco'],
  [2, 'bullen-brodet', 'Bullen & Brödet', '@bullenobrodet'],
  [3, 'boulangerie-ducoin', 'Boulangerie Ducoin', '@koopmansgatansbageri'],
  [4, 'skorpan-surdegen', 'Skorpan & Surdegen', '@skorpanosurdegen'],
  [5, 'borgskogs', 'Borgskogs', '@borgskogs'],
  [6, 'cafe-biscotti', 'Café Biscotti', '@cafe._biscotti'],
  [7, 'deli-and-coffee', 'Deli and Coffee', '@deliandcoffee'],
  [8, 'gaetanos-gelato', 'Gaetanos Gelato Italiano', '@gaetanos_gelato_italiano'],
  [9, 'gelaterian-goteborg', 'Gelaterian Göteborg', '@gelateriangoteborg'],
  [10, 'gerd', 'Gerd', '@gerd_gbg'],
  [11, 'rada-gelato', 'Råda Gelato', '@radagelato'],
  [12, 'cafe-hebbe-lelle', 'Café Hebbe Lelle', '@cafehebbelelle'],
  [13, 'cafe-med-mera', 'Café med mera', '@cafemedmera'],
  [14, 'cafe-havanna', 'Café Havanna', '@cafe.havanna.gbg'],
  [15, 'frid-och-frojd', 'Frid & Fröjd', '@fridochfrojdcafe'],
  [16, 'sol-bageri', 'Sol Bageri och Kaffe', '@sol_bageri'],
  [17, 'torps-cafe', 'Torps Café', '@torpscafe'],
  [18, 'noller', 'Nöller', '@nollerespressobar'],
  [19, '3-sma-rum', '3 små rum', '@3smarum'],
  [20, 'blue-brunch', 'Blue Brunch & Bar', '@blue_gbg'],
  [21, 'chicki-chicki', 'Chicki Chicki', '@chickichicki.gbg'],
  [22, 'crippas-cafe', 'Crippas Café', '@crippascafe'],
  [23, 'le-20eme', 'Le 20ème', '@le20eme.gbg'],
  [24, 'akaikoi-sushi', 'Akaikoi Sushi', '@akaikoi_sushi'],
  [25, 'buono-pizza', 'Buono Pizza', '@buonopizzagbg'],
  [26, 'gaetanos-pizza', 'Gaetanos Pizza Italiana', '@gaetanos_sveagatan_goeteborg'],
  [27, 'fadeyard', 'Fadeyard', '@fade_yard'],
  [28, 'pinchers-barbershop', "Pincher's Barbershop", '@pinchersbarbershop'],
  [29, 'reko-barbershop', 'Reko Barbershop', '@reko_barbershop'],
  [30, 'sanaas-hairteam', 'Sanaas Hairteam', '@sanaashairteam'],
  [31, 'vip-hair-design', 'VIP Hair Design', '@viphairdesign'],
  [32, 'vasa-har-stil', 'Vasa Hår & Stil', '@vasa.har.och.stil'],
  [33, 'avi-lena-design', 'Avi & Lena Design', '@aviochlena'],
  [34, 'linnegatans-blomsterhandel', 'Linnégatans Blomsterhandel', '@linnegatansblomsterhandel'],
  [35, 'majornas-saker', 'Majornas Saker Från Förr', '@majornassaker'],
  [36, 'mariaplans-bokhandel', 'Mariaplans Bokhandel', '@mariaplansbokhandel'],
  [37, 'nordic-dressup', 'Nordic Dressup', '@nordicdressup'],
  [38, 'papeterie', 'Papeterie', '@papeterie_nordstan'],
  [39, 'aveny-blommor', 'Aveny Blommor Eriksberg', '@avenyblommoreriksberg'],
  [40, 'gudagott', 'Gudagott', '@gudagott']
];

const pad = (n) => String(n).padStart(2, '0');
const outDir = path.resolve('dist/dm-bilder');
const gbgDir = path.join(outDir, 'gbg');
const gbg2Dir = path.join(outDir, 'gbg-utan-hemsida');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(gbgDir, { recursive: true });
fs.mkdirSync(gbg2Dir, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();

async function shoot(slug, file) {
  const url = `https://jacof3412443.github.io/orebro-demos/v4/${slug}/`;
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: '::-webkit-scrollbar{display:none!important} html{scrollbar-width:none!important}' });
  await page.waitForTimeout(900);
  await page.screenshot({ path: file, type: 'jpeg', quality: 82 });
  console.log('Skärmbild:', file);
}

for (const [n, slug] of orebro) {
  await shoot(slug, path.join(outDir, `${n}-${slug}.jpg`));
}
for (const [n, slug] of goteborg) {
  await shoot(slug, path.join(gbgDir, `${pad(n)}-${slug}.jpg`));
}
for (const [n, slug] of goteborg2) {
  await shoot(slug, path.join(gbg2Dir, `${pad(n)}-${slug}.jpg`));
}
await browser.close();

function section(id, title, intro, items, prefix, cssClass) {
  const rows = items
    .map(([n, slug, name, extra]) => {
      const label = `${prefix}${cssClass === 'orebro' ? n : pad(n)}-${slug}.jpg`;
      return `<li><div class="t"><b>${n}. ${name}</b>${extra ? `<span>${extra}</span>` : ''}</div><a href="${label}" download="${label}"><img src="${label}" alt="${name}" loading="lazy"></a><a class="dl" href="${label}" download="${label}">Ladda ner ${label}</a></li>`;
    })
    .join('\n');
  return `<section id="${id}"><h2>${title}</h2><p class="intro">${intro}</p><ul>${rows}</ul></section>`;
}

const orebroHtml = section(
  'orebro',
  'Örebro, 10–25',
  'Skärmbilder 1080×1350 av demosidorna. Tryck på en bild eller länken för att ladda ner och bifoga i DM.',
  orebro,
  '',
  'orebro'
);
const gbg2Html = section(
  'goteborg-utan-hemsida',
  'Göteborg utan hemsida, 1–40',
  'Skärmbilder 1080×1350 av demosidorna för bolag som bara finns på Instagram. Tryck på en bild eller länken för att ladda ner och bifoga i DM.',
  goteborg2,
  'gbg-utan-hemsida/',
  'gbg2'
);
const gbgHtml = section(
  'goteborg',
  'Göteborg, 1–40',
  'Skärmbilder 1080×1350 av demosidorna. Tryck på en bild eller länken för att ladda ner och bifoga i DM.',
  goteborg,
  'gbg/',
  'gbg'
);

const html = `<!doctype html><html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Com4t DM-bilder</title><style>body{font-family:system-ui,sans-serif;margin:0;background:#f5f1e8;color:#1b1b1b}header{padding:20px;background:#1b1b1b;color:#fff}header p{margin:6px 0 0;font-size:14px;opacity:.8}header a{color:#ffd489;font-weight:600}section{padding:0 0 8px}h2{margin:24px 16px 4px;font-size:22px}.intro{margin:0 16px 4px;font-size:14px;color:#555}ul{list-style:none;padding:16px;margin:0;display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}li{background:#fff;border:1px solid #ddd;border-radius:10px;padding:12px}.t{display:flex;flex-direction:column;margin-bottom:8px}.t span{font-size:13px;color:#666}img{width:100%;height:auto;display:block;border-radius:6px}.dl{display:block;margin-top:8px;font-size:14px}</style></head><body><header><h1>Com4t, DM-bilder</h1><p>Skärmbilder per bolag. <a href="#orebro">Örebro (10–25)</a> · <a href="#goteborg">Göteborg (1–40)</a> · <a href="#goteborg-utan-hemsida">Göteborg utan hemsida (1–40)</a></p></header>${orebroHtml}${gbgHtml}${gbg2Html}</body></html>`;
fs.writeFileSync(path.join(outDir, 'index.html'), html);
console.log('Klar:', outDir);
