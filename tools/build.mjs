import { mkdir, writeFile, cp } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { sites, overview } from "./data.mjs";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, "..", "dist");

const esc = (value = "") =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const FONTS =
  "https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700;800;900&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400;1,9..144,500;1,9..144,600&family=Inter:wght@400;500;600;700&display=swap";

const icons = {
  instagram: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/></svg>`,
  pin: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-5.7 7-11a7 7 0 1 0-14 0c0 5.3 7 11 7 11Z"/><circle cx="12" cy="10" r="2.6"/></svg>`,
  calendar: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>`,
  phone: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.4a12 12 0 0 0 6.1 6.1l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z"/></svg>`,
  clock: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.2 2"/></svg>`,
  arrow: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  arrowDown: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>`,
  arrowUp: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`,
  menu: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  close: `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  star: `<svg class="icon icon-star" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8L3.5 9.8l5.9-.9z"/></svg>`
};

const pad = (n) => String(n).padStart(2, "0");

function markHtml(site, extraClass = "") {
  const m = site.mark;
  if (m.kind === "img") {
    return `<span class="mark mark-logo ${extraClass}"><img src="${esc(m.src)}" alt="${esc(m.alt)}" width="48" height="48" loading="lazy"></span>`;
  }
  return `<span class="mark ${m.cls || ""} ${extraClass}">${esc(m.text)}</span>`;
}

function themeColor(site, name, fallback) {
  const m = site.theme.css.match(new RegExp(`--${name}:(#[0-9a-fA-F]{3,8})`));
  return m ? m[1] : fallback;
}

function favicon(text, bg, fg) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="15" fill="${bg}"/><text x="32" y="43" font-family="Georgia,'Times New Roman',serif" font-size="30" font-weight="700" text-anchor="middle" fill="${fg}">${text}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

function stars(score) {
  const pct = Math.max(0, Math.min(100, (score / 5) * 100));
  const row = icons.star.repeat(5);
  return `<span class="stars" role="img" aria-label="${score.toFixed(1).replace(".", ",")} av 5"><span class="stars-base">${row}</span><span class="stars-fill" style="width:${pct}%">${row}</span></span>`;
}

function splitTitle(title) {
  const i = title.indexOf("<em>");
  if (i === -1) return [title];
  return [title.slice(0, i).trim(), title.slice(i)];
}

function demoPage(site) {
  const { slug, name, brandSub, theme, hero, about, offer, gallery, visit, instagram, rating, cta } = site;
  const offerLabel = offer.id === "tjanster" ? "Tjänster" : "Utbud";
  const heroW = slug === "rs-barber" ? 360 : 640;
  const heroH = slug === "rs-barber" ? 300 : 640;
  const isBooking = hero.primary.icon === "calendar";
  const [line1, line2] = splitTitle(hero.title);
  const frames = gallery.items.slice(0, 3);
  const seq = site.seq || frames.map((f) => ({ t: f.caption, d: "" }));

  const facts = about.facts
    .map((f) => `<div class="fact"><dt>${f.label}</dt><dd>${f.value}</dd></div>`)
    .join("\n          ");

  const seqFrames = frames
    .map(
      (g, i) =>
        `<figure class="seq-frame" data-i="${i}">
            <img src="${g.src}" alt="${esc(g.alt)}" width="640" height="640"${i === 0 ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">
          </figure>`
    )
    .join("\n          ");

  const seqCopy = seq
    .map(
      (s, i) =>
        `<div class="seq-slide${i === 0 ? " is-active" : ""}" data-i="${i}">
            <span class="seq-num">${pad(i + 1)}</span>
            <h2>${s.t}</h2>
            <p>${s.d}</p>
          </div>`
    )
    .join("\n            ");

  const swapWords = site.words
    .map((w, i) => `<span class="swap-word${i === 0 ? " is-active" : ""}" data-i="${i}">${esc(w)}</span>`)
    .join("\n            ");

  const railItems = gallery.items
    .map(
      (g, i) =>
        `<figure class="rail-item" data-i="${i}">
            <img src="${g.src}" alt="${esc(g.alt)}" width="640" height="640"${i < 2 ? "" : ' loading="lazy"'} decoding="async">
            <figcaption>${g.caption}</figcaption>
          </figure>`
    )
    .join("\n          ");

  const menuRows = offer.items
    .map(
      (item, i) => `<li class="menu-row rise" style="--d:${i * 55}ms">
            <span class="menu-idx">${pad(i + 1)}</span>
            <div class="menu-body">
              <h3>${item.name}</h3>
              <p>${item.desc}</p>
            </div>
            ${item.price ? `<span class="menu-price">${item.price}</span>` : ""}
          </li>`
    )
    .join("\n          ");

  const hoursRows = visit.hours
    .map(
      (h) =>
        `<tr data-days="${(h.days || []).join(",")}" data-time="${esc(h.time)}"${h.closed ? ' data-closed="1"' : ""}><td>${h.day}</td><td${h.closed ? ' class="closed"' : ""}>${h.time}</td></tr>`
    )
    .join("\n              ");

  const phoneDigits = visit.phone.replace(/[^0-9+]/g, "");

  const actions = visit.actions
    .map(
      (a) =>
        `<a class="btn ${a.style === "primary" ? "btn-primary" : "btn-ghost"}" href="${esc(a.href)}"${
          a.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""
        }>${icons[a.icon] || ""}${a.label}</a>`
    )
    .join("\n            ");

  const otherTrust = site.trust.filter((t) => !/^[\d,]+\s*\/\s*5$/.test(t.strong)).slice(0, 2);

  const statCards = [
    `<div class="stat rise">
            <div class="stat-top"><span class="stat-num" data-count="${rating.score}" data-dec="1">${rating.score.toFixed(1).replace(".", ",")}</span><span class="stat-of">/ 5</span></div>
            <p class="stat-label">${rating.count} omdömen på ${rating.source}</p>
          </div>`,
    ...otherTrust.map(
      (t) => `<div class="stat rise">
            <p class="stat-text">${t.strong}</p>
            <p class="stat-label">${t.span}</p>
          </div>`
    )
  ].join("\n          ");

  const navLinks = [
    `<a href="#om">Om</a>`,
    `<a href="#${offer.id}">${offerLabel}</a>`,
    `<a href="#galleri">Galleri</a>`,
    `<a href="#hitta-hit">Hitta hit</a>`
  ].join("\n        ");

  return `<!doctype html>
<html lang="sv">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(name)} – ${esc(site.category)} i Örebro | Demosida</title>
  <meta name="description" content="${esc(site.seoDescription)}">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="${themeColor(site, "bg", "#0a0a0b")}">
  <meta property="og:title" content="${esc(name)} – demosida">
  <meta property="og:description" content="${esc(site.seoDescription)}">
  <meta property="og:type" content="website">
  <meta property="og:image" content="${hero.image}">
  <link rel="icon" href="${favicon(site.mark.kind === "img" ? "RS" : site.mark.text, themeColor(site, "accent", "#8a642e"), themeColor(site, "bg", "#0a0a0b"))}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="image" href="${hero.image}" fetchpriority="high">
  <link rel="stylesheet" href="${FONTS}">
  <link rel="stylesheet" href="/assets/css/style.css">
  <style>:root{${theme.css}}${theme.extra || ""}</style>
</head>
<body class="${theme.cls}">
  <a class="skip" href="#main">Hoppa till innehåll</a>

  <header class="nav" data-nav>
    <div class="wrap nav-inner">
      <a class="brand" href="/${slug}/">
        ${markHtml(site)}
        <span class="brand-text">
          <span class="brand-name">${esc(name)}</span>
          <span class="brand-sub">${esc(brandSub)}</span>
        </span>
      </a>
      <nav class="nav-links" id="nav-links" aria-label="Huvudmeny">
        ${navLinks}
      </nav>
      <div class="nav-actions">
        <a class="btn btn-primary btn-sm nav-cta" href="${esc(hero.primary.href)}"${hero.primary.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${isBooking ? "Boka tid" : "Instagram"}</a>
        <button class="nav-burger" type="button" aria-expanded="false" aria-controls="nav-links" aria-label="Öppna meny" data-burger>
          <span class="burger-open">${icons.menu}</span>
          <span class="burger-close">${icons.close}</span>
        </button>
      </div>
    </div>
  </header>

  <main id="main">
    <section class="hero" data-hero>
      <div class="hero-pin">
        <div class="hero-glow" aria-hidden="true"></div>
        <div class="hero-word" aria-hidden="true">${esc(name)}</div>
        <div class="hero-stage">
          <figure class="hero-shot">
            <img src="${hero.image}" alt="${esc(hero.alt)}" width="${heroW}" height="${heroH}" fetchpriority="high" decoding="async">
          </figure>
        </div>
        <div class="wrap hero-top">
          <p class="hero-eyebrow"><span class="pip"></span>${site.eyebrow}</p>
          <h1 class="hero-title">
            <span class="line"><span>${line1}</span></span>
            ${line2 ? `<span class="line"><span>${line2}</span></span>` : ""}
          </h1>
        </div>
        <div class="wrap hero-bottom">
          <p class="hero-lead">${hero.lead}</p>
          <div class="hero-actions">
            <a class="btn btn-primary btn-lg" href="${esc(hero.primary.href)}"${hero.primary.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${icons[hero.primary.icon] || ""}${hero.primary.label}</a>
            <a class="btn btn-line" href="${esc(hero.secondary.href)}"${hero.secondary.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${hero.secondary.label}${icons.arrow}</a>
          </div>
        </div>
        <div class="wrap hero-foot">
          <div class="hero-facts">
            <span class="hero-fact">${stars(rating.score)}<strong>${rating.score.toFixed(1).replace(".", ",")}</strong><span>${rating.count} omdömen</span></span>
            <a class="hero-fact" href="#hitta-hit">${icons.clock}<span data-open-text>Se öppettider</span></a>
            <span class="hero-fact hero-fact--hide">${icons.pin}${visit.addressLine1}</span>
          </div>
          <a class="scroll-cue" href="#om"><span>Scrolla</span>${icons.arrowDown}</a>
        </div>
      </div>
    </section>

    <section class="statement" id="om">
      <div class="wrap">
        <span class="kicker rise">${about.kicker}</span>
        <h2 class="statement-title rise">${about.title}</h2>
        <div class="statement-body">
          ${about.paragraphs.map((p, i) => `<p class="rise" style="--d:${i * 90}ms">${p}</p>`).join("\n          ")}
        </div>
        <dl class="facts rise">
          ${facts}
        </dl>
      </div>
    </section>

    <section class="seq" data-seq style="--n:${frames.length}">
      <div class="seq-pin">
        <div class="seq-word" aria-hidden="true">${esc(site.words[0])}</div>
        <div class="seq-stage">
          ${seqFrames}
        </div>
        <div class="wrap seq-ui">
          <div class="seq-copy">
            ${seqCopy}
          </div>
          <div class="seq-meter">
            <span class="seq-of"><b data-seq-num>01</b> / ${pad(frames.length)}</span>
            <span class="seq-bar"><i data-seq-bar></i></span>
          </div>
        </div>
      </div>
    </section>

    <section class="swap" data-swap style="--n:${site.words.length}">
      <div class="swap-pin">
        <div class="swap-glow" aria-hidden="true"></div>
        <div class="wrap swap-inner">
          <span class="kicker">${offer.kicker}</span>
          <div class="swap-words">
            ${swapWords}
          </div>
          <p class="swap-note">${offer.title}</p>
        </div>
      </div>
    </section>

    <section class="rail" id="galleri" data-rail>
      <div class="rail-pin">
        <div class="wrap rail-head">
          <span class="kicker">${gallery.kicker}</span>
          <h2>${gallery.title}</h2>
        </div>
        <div class="rail-track" data-rail-track>
          ${railItems}
        </div>
        <div class="wrap rail-foot">
          <span>Bilder från Instagram ${instagram.handle} – publicerade av kontot.</span>
          <a class="btn btn-line" href="${esc(instagram.url)}" target="_blank" rel="noopener">Se hela flödet${icons.arrow}</a>
        </div>
      </div>
    </section>

    <section class="stats">
      <div class="wrap stats-grid">
          ${statCards}
      </div>
    </section>

    <section class="menu" id="${offer.id}">
      <div class="wrap">
        <div class="menu-head">
          <span class="kicker rise">${offer.kicker}</span>
          <h2 class="rise">${offer.title}</h2>
          <p class="rise">${offer.intro}</p>
        </div>
        <ul class="menu-list">
          ${menuRows}
        </ul>
        ${offer.note ? `<p class="note rise">${offer.note}</p>` : ""}
      </div>
    </section>

    <section class="visit" id="hitta-hit">
      <div class="wrap visit-grid">
        <div class="visit-copy">
          <span class="kicker rise">${visit.kicker}</span>
          <h2 class="rise">${visit.title}</h2>
          <p class="visit-lead rise">Du hittar oss på ${visit.addressLine1}, ${visit.addressLine2}.</p>
          <div class="visit-actions rise">
            ${actions}
          </div>
          <p class="panel-note rise">${visit.contactNote}</p>
        </div>
        <div class="visit-panel rise">
          <h3>Öppettider</h3>
          <table class="hours">
            <tbody>
              ${hoursRows}
            </tbody>
          </table>
          <p class="panel-note">${visit.hoursNote}</p>
          <div class="contact-block">
            <div class="contact-row">
              ${icons.pin}
              <div><small>Adress</small><strong>${visit.addressLine1}<br>${visit.addressLine2}</strong></div>
            </div>
            <div class="contact-row">
              ${icons.phone}
              <div><small>${visit.phoneLabel}</small><a href="tel:${phoneDigits}">${visit.phone}</a></div>
            </div>
            <div class="contact-row">
              ${icons.instagram}
              <div><small>Instagram</small><a href="${esc(instagram.url)}" target="_blank" rel="noopener">${instagram.handle}</a></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="cta">
      <div class="wrap">
        <h2 class="cta-title rise">${cta.title}</h2>
        <p class="cta-text rise">${cta.text}</p>
        <div class="cta-actions rise">
          <a class="btn btn-solid btn-lg" href="${esc(hero.primary.href)}"${hero.primary.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${icons[hero.primary.icon] || ""}${hero.primary.label}</a>
          <a class="btn btn-outline btn-lg" href="${esc(instagram.url)}" target="_blank" rel="noopener">${icons.instagram}${instagram.handle}</a>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div class="footer-col footer-col--brand">
        <a class="footer-brand" href="/${slug}/">
          ${markHtml(site)}
          <strong>${esc(name)}</strong>
        </a>
        <p class="demo-note">${site.demoNote}</p>
      </div>
      <div class="footer-col">
        <h4>Sidan</h4>
        <div class="footer-links">
          <a href="#om">Om</a>
          <a href="#${offer.id}">${offerLabel}</a>
          <a href="#galleri">Galleri</a>
          <a href="#hitta-hit">Hitta hit</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Kontakt</h4>
        <div class="footer-links">
          <a href="${esc(instagram.url)}" target="_blank" rel="noopener">${instagram.handle}</a>
          <a href="tel:${phoneDigits}">${visit.phone}</a>
          <span>${visit.addressLine1}, ${visit.addressLine2}</span>
        </div>
      </div>
    </div>
    <div class="wrap footer-bottom">
      <span>Demosida · ej publicerad av bolaget · noindex</span>
      <div class="footer-bottom-links">
        <a href="/">Alla demos</a>
        <a href="#main">Till toppen ${icons.arrowUp}</a>
      </div>
    </div>
  </footer>

  <div class="mobile-bar">
    <a class="btn btn-primary" href="${esc(hero.primary.href)}"${hero.primary.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${icons[hero.primary.icon] || ""}${hero.primary.label}</a>
    <a class="btn btn-ghost mobile-bar-icon" href="${esc(instagram.url)}" target="_blank" rel="noopener" aria-label="Instagram ${instagram.handle}">${icons.instagram}</a>
  </div>

  <script src="/assets/js/site.js" defer></script>
</body>
</html>
`;
}

function overviewPage() {
  const cards = sites
    .map((site, i) => {
      const accent = themeColor(site, "accent", "#8a642e");
      const onAccent = themeColor(site, "on-accent", "#ffffff");
      const mark =
        site.mark.kind === "img"
          ? `<span class="mark mark-logo"><img src="${site.mark.src}" alt="${esc(site.mark.alt)}" width="48" height="48" loading="lazy"></span>`
          : `<span class="mark ${site.mark.cls || ""}" style="background:${accent};color:${onAccent}">${esc(site.mark.text)}</span>`;
      return `<a class="demo-card rise" href="/${site.slug}/" style="--accent:${accent};--on-accent:${onAccent};--d:${i * 70}ms">
            <img class="demo-bg" src="${site.hero.image}" alt="" width="640" height="640" loading="lazy" decoding="async">
            <span class="demo-veil" aria-hidden="true"></span>
            <span class="demo-content">
              <span class="demo-top">
                ${mark}
                <span class="demo-titles">
                  <span class="demo-name">${esc(site.name)}</span>
                  <span class="demo-cat">${esc(site.category)}</span>
                </span>
              </span>
              <span class="demo-sum">${site.overviewSummary}</span>
              <span class="demo-foot">
                <span><strong>${site.instagram.handle}</strong><br>${site.overviewProof}</span>
                <span class="go">Öppna demo ${icons.arrow}</span>
              </span>
            </span>
          </a>`;
    })
    .join("\n          ");

  const chips = overview.meta.map((m) => `<span class="chip">${esc(m)}</span>`).join("\n          ");
  const names = sites.map((s) => `<span class="strip-word">${esc(s.name)}</span><span class="strip-dot" aria-hidden="true">✳</span>`).join("");

  return `<!doctype html>
<html lang="sv">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(overview.title)} | Demos</title>
  <meta name="description" content="${esc(overview.lead)}">
  <meta name="robots" content="noindex, nofollow">
  <meta name="theme-color" content="#0a0908">
  <link rel="icon" href="${favicon("Ö", "#c99a5f", "#0a0908")}">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${FONTS}">
  <link rel="stylesheet" href="/assets/css/style.css">
  <style>
    :root{--bg:#0a0908;--surface:#14110d;--ink:#f4efe6;--muted:#a59c8f;--line:#28221a;--line-strong:#3d3327;--accent:#c99a5f;--on-accent:#160f07;--accent-soft:#221b12;--font-display:'Fraunces',Georgia,'Times New Roman',serif;--font-body:'Inter',system-ui,sans-serif;--shadow:0 40px 90px rgba(0,0,0,.7);}
  </style>
</head>
<body class="overview">
  <a class="skip" href="#bolag">Hoppa till bolagen</a>
  <header class="nav" data-nav>
    <div class="wrap nav-inner">
      <a class="brand" href="/">
        <span class="mark mark-round">Ö</span>
        <span class="brand-text">
          <span class="brand-name">Örebro-demos</span>
          <span class="brand-sub">Säljunderlag · december 2026</span>
        </span>
      </a>
      <div class="nav-actions">
        <a class="btn btn-primary btn-sm nav-cta" href="#bolag">Se bolagen</a>
      </div>
    </div>
  </header>

  <section class="hero hero--overview" data-hero>
    <div class="hero-pin">
      <div class="hero-glow" aria-hidden="true"></div>
      <div class="hero-word" aria-hidden="true">Örebro</div>
      <div class="wrap hero-top">
        <p class="hero-eyebrow"><span class="pip"></span>Lokala bolag · Örebro</p>
        <h1 class="hero-title">
          <span class="line"><span>Fem demosidor för</span></span>
          <span class="line"><span>lokala bolag i <em>Örebro</em></span></span>
        </h1>
      </div>
      <div class="wrap hero-bottom">
        <p class="hero-lead">${overview.lead}</p>
        <div class="hero-actions">
          <a class="btn btn-primary btn-lg" href="#bolag">Se de fem sidorna${icons.arrow}</a>
        </div>
        <div class="ov-meta">
          ${chips}
        </div>
      </div>
    </div>
  </section>

  <div class="strip strip--words" aria-hidden="true">
    <div class="strip-track"><div class="strip-group">${names}</div><div class="strip-group">${names}</div></div>
  </div>

  <main id="bolag" class="wrap">
    <div class="demo-list">
          ${cards}
    </div>

    <div class="ov-note rise">
      <strong>Bra att granska innan sidorna visas för bolagen</strong>
      <p>Alla uppgifter är hämtade från öppna källor i december 2026: Instagram, Google Maps, Bokadirekt, Foodora, Bolagsfakta och Visit Örebro. Kontrollera öppettider, telefonnummer och priser mot bolagen själva. Kaféernas menypriser saknas och är markerade som platshållare på sidorna.</p>
      <p>Logotyperna är tillfälliga ordbilder, utom RS Barbers logotyp som är hämtad från kontots eget inlägg. Bilderna kommer från bolagens Instagram. Kontrollera att bolagen redan är kända av Com4t och att de inte har en hemsida som inte synts i sökningarna.</p>
    </div>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-bottom">
      <span>Demosidor byggda som säljunderlag till Alvin. Inget är skickat till bolagen. Sidorna är märkta med noindex.</span>
      <div class="footer-bottom-links">
        <a href="#bolag">Till toppen ${icons.arrowUp}</a>
      </div>
    </div>
  </footer>

  <script src="/assets/js/site.js" defer></script>
</body>
</html>
`;
}

async function run() {
  await mkdir(DIST, { recursive: true });
  for (const site of sites) {
    const dir = join(DIST, site.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, "index.html"), demoPage(site), "utf8");
    console.log("built", `${site.slug}/index.html`);
  }
  await writeFile(join(DIST, "index.html"), overviewPage(), "utf8");
  console.log("built index.html");

  await mkdir(join(DIST, "assets", "js"), { recursive: true });
  await mkdir(join(DIST, "assets", "css"), { recursive: true });
  await cp(join(__dirname, "site.js"), join(DIST, "assets", "js", "site.js"));
  await cp(join(__dirname, "style.css"), join(DIST, "assets", "css", "style.css"));
  console.log("copied assets/js/site.js and assets/css/style.css");
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
