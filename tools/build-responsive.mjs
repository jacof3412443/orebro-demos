import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(path.resolve('site/package.json'));
const sharp = require('sharp');

const ROOT = path.resolve('site/public');
const CONTENT_WIDTHS = [320, 480, 640, 720, 800, 960, 1200];
const FORCE = process.argv.includes('--force');
const LOGO_WIDTHS = {
  'logos/hairbykiiba-dark.webp': [160, 240, 360],
  'logos/rs-barber-light.webp': [80, 120, 180],
  'logos/salong-skylt.webp': [240, 320, 480]
};

async function generate(rel, widths) {
  const src = path.join(ROOT, rel);
  if (!fs.existsSync(src)) throw new Error(`Bilden saknas: ${rel}`);

  const meta = await sharp(src).metadata();
  const base = rel.replace(/\.webp$/, '');
  let count = 0;

  for (const width of widths.filter((w) => w < meta.width)) {
    const out = path.join(ROOT, `${base}-${width}.webp`);
    if (!FORCE && fs.existsSync(out) && fs.statSync(out).mtimeMs >= fs.statSync(src).mtimeMs) continue;
    await sharp(src)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 75, effort: 5 })
      .toFile(out);
    count++;
  }

  console.log(`${rel}: ${meta.width}px, ${count} nya varianter`);
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.webp') && !/-(?:320|480|640|720|800|960|1200)\.webp$/.test(entry.name)) {
      const rel = path.relative(ROOT, full).split(path.sep).join('/');
      files.push(rel);
    }
  }
}

const files = [];
walk(path.join(ROOT, 'images'));

for (const rel of files.sort()) await generate(rel, CONTENT_WIDTHS);
for (const [rel, widths] of Object.entries(LOGO_WIDTHS)) await generate(rel, widths);
