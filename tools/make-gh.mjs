import { mkdir, readFile, writeFile, rm, readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { sites } from "./data.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const DIST = join(ROOT, "dist");
const OUT = join(ROOT, "deploy-gh");
const BASE = "/orebro-demos/";

const map = new Map(
  (await readFile(join(__dirname, "img_urls.txt"), "utf8"))
    .trim()
    .split("\n")
    .map((line) => line.split("|"))
);

const missing = [];
function processHtml(html, label) {
  html = html.replace(/\/assets\/img\/([^"'?#\s]+)/g, (m, p) => {
    const url = map.get(p);
    if (!url) {
      missing.push(`${label}: ${p}`);
      return m;
    }
    return url;
  });
  html = html.replaceAll('"/assets/', `"${BASE}assets/`);
  for (const s of sites) {
    html = html.replaceAll(`href="/${s.slug}/"`, `href="${BASE}${s.slug}/"`);
  }
  html = html.replaceAll('href="/"', `href="${BASE}"`);
  return html;
}

await rm(OUT, { recursive: true, force: true });
await mkdir(join(OUT, "assets", "css"), { recursive: true });
await mkdir(join(OUT, "assets", "js"), { recursive: true });
await writeFile(
  join(OUT, "assets", "css", "style.css"),
  await readFile(join(DIST, "assets", "css", "style.css"), "utf8")
);
await writeFile(
  join(OUT, "assets", "js", "site.js"),
  await readFile(join(DIST, "assets", "js", "site.js"), "utf8")
);
await writeFile(join(OUT, "index.html"), processHtml(await readFile(join(DIST, "index.html"), "utf8"), "index"), "utf8");

for (const s of sites) {
  await mkdir(join(OUT, s.slug), { recursive: true });
  await writeFile(
    join(OUT, s.slug, "index.html"),
    processHtml(await readFile(join(DIST, s.slug, "index.html"), "utf8"), s.slug),
    "utf8"
  );
}

if (missing.length) {
  console.error("MISSING IMAGE URLS:\n" + missing.join("\n"));
  process.exitCode = 1;
} else {
  const files = [];
  async function walk(dir, prefix = "") {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      if (e.isDirectory()) await walk(join(dir, e.name), `${prefix}${e.name}/`);
      else files.push(`${prefix}${e.name}`);
    }
  }
  await walk(OUT);
  console.log("deploy-gh files:", files.join(", "));
}
