// Tar DM-skärmbilder (1080x1350) av demosidorna på GitHub Pages och lägger dem i site/dist/dm-bilder.
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const items = [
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

const outDir = path.resolve('dist/dm-bilder');
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();

for (const [n, slug] of items) {
  const url = `https://jacof3412443.github.io/orebro-demos/v4/${slug}/`;
  await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  await page.addStyleTag({ content: '::-webkit-scrollbar{display:none!important} html{scrollbar-width:none!important}' });
  await page.waitForTimeout(900);
  const file = path.join(outDir, `${n}-${slug}.jpg`);
  await page.screenshot({ path: file, type: 'jpeg', quality: 82 });
  console.log('Skärmbild:', file);
}
await browser.close();

const rows = items
  .map(
    ([n, slug, name, ig]) =>
      `<li><div class="t"><b>${n}. ${name}</b><span>${ig}</span></div><a href="${n}-${slug}.jpg" download="${n}-${slug}.jpg"><img src="${n}-${slug}.jpg" alt="${name}" loading="lazy"></a><a class="dl" href="${n}-${slug}.jpg" download="${n}-${slug}.jpg">Ladda ner ${n}-${slug}.jpg</a></li>`
  )
  .join('\n');

const html = `<!doctype html><html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Com4t DM-bilder 10-25</title><style>body{font-family:system-ui,sans-serif;margin:0;background:#f5f1e8;color:#1b1b1b}header{padding:20px;background:#1b1b1b;color:#fff}header p{margin:6px 0 0;font-size:14px;opacity:.8}ul{list-style:none;padding:16px;margin:0;display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}li{background:#fff;border:1px solid #ddd;border-radius:10px;padding:12px}.t{display:flex;flex-direction:column;margin-bottom:8px}.t span{font-size:13px;color:#666}img{width:100%;height:auto;display:block;border-radius:6px}.dl{display:block;margin-top:8px;font-size:14px}</style></head><body><header><h1>Com4t, DM-bilder 10-25</h1><p>Skärmbilder 1080×1350 av demosidorna. Tryck på en bild eller länken för att ladda ner och bifoga i DM.</p></header><ul>${rows}</ul></body></html>`;
fs.writeFileSync(path.join(outDir, 'index.html'), html);
console.log('Klar:', outDir);
