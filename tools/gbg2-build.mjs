// Bygger Site-objekt för Göteborgslistan 2 från kompakta poster.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PROF, VAR, DECO } from './gbg2-profiles.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function buildAll(RECS) {
  // teman och typsnittspar från befintliga gbg-new.ts
  const oldSrc = fs.readFileSync(path.join(ROOT, 'site/src/data/gbg-new.ts'), 'utf8');
  const OLD = JSON.parse(oldSrc.slice(oldSrc.indexOf('= [') + 2, oldSrc.lastIndexOf(']') + 1));
  const THEMES = OLD.map((o) => o.theme);
  const FONTS = [];
  for (const o of OLD) {
    const k = JSON.stringify([o.fonts.display, o.fonts.body, o.displayWeight, o.displayTrack]);
    if (!FONTS.some((f) => JSON.stringify(f) === k)) FONTS.push([o.fonts.display, o.fonts.body, o.displayWeight, o.displayTrack]);
  }


  function trim(t, max) {
    t = (t || '').replace(/\s+/g, ' ').trim();
    if (t.length <= max) return t;
    const cut = t.slice(0, max);
    const i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
    if (i > 80) return cut.slice(0, i + 1);
    const j = cut.lastIndexOf(' ');
    return cut.slice(0, j).replace(/[,;:]+$/, '') + '.';
  }
  const dot = (t) => (t && !'.!?'.includes(t[t.length - 1]) ? t + '.' : t);
  const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

  function buildSite(r, i) {
    const [slug, name, kind, profile, type, area, ig, street, postal, locality, phoneLabel, phoneHref, rating, reviews, hrs, aboutTxt, , mapsUrl] = r;
    const p = PROF[profile];
    const [titleHtml, chipsStr, cardsStr, para2] = p;
    const chips = chipsStr.split(',');
    const ticker = chips.concat([profile === 'bageri' ? 'Surdeg' : profile === 'gelato' ? 'Bägare' : profile === 'salon' || profile === 'barber' ? 'Barberare' : profile === 'cafe' ? 'Fikabröd' : profile === 'blomster' ? 'Blommor' : profile === 'smycke' ? 'Handgjort' : profile === 'secondhand' ? 'Vintage' : profile === 'bok' ? 'Läsning' : profile === 'papper' ? 'Papper' : profile === 'antik' ? 'Second hand' : profile === 'deli' ? 'Mat' : 'Fika']);
    const hours = hrs.split(';').map((x) => { const [day, time] = x.split('|'); return { day, time }; });
    const hoursTxt = hours.map((h) => (h.time.toLowerCase() === 'stängt' ? `${h.day} stängt` : `${h.day} ${h.time}`)).join(', ');
    const cards = cardsStr.map((c) => { const [title, tag, text] = c.split('|'); return { title, tag, text }; });
    const offerTitle = cards.length > 1 ? `${cards[0].title} och ${cards[1].title.toLowerCase()}.` : `${cards[0].title}.`;
    const about = dot(aboutTxt);
    const lead = dot(trim(aboutTxt, 150));
    const theme = THEMES[(i * 7 + 3) % THEMES.length];
    const f = FONTS[(i * 5 + 1) % FONTS.length];
    const badge = rating && reviews ? { num: rating, strong: 'av 5 på Google', small: `${reviews} omdömen` } : rating ? { num: rating, strong: 'av 5 på Google', small: 'betyg på Google' } : { num: '★', strong: kind, small: locality };
    const igUrl = `https://www.instagram.com/${ig}/`;
    const kindL = kind.toLowerCase();
    const descBase = `${name} – ${kindL} på ${street} i ${locality}. ${chips[0]}, ${chips[1].toLowerCase()} och ${chips[2].toLowerCase()}. Se öppettider, adress och bilder.`;
    const description = descBase.length > 158 ? descBase.slice(0, 155).replace(/[ ,;:]+$/, '') + '.' : descBase;
    const titleLong = `${name} – ${kindL} på ${street} i ${locality}`;
    const title = titleLong.length > 68 ? `${name} – ${kindL} i ${locality}` : titleLong;
    const s = {
      slug, key: slug.replace(/[^a-z0-9]/g, ''), name, type, kind, title, description,
      footerTagline: `${kind} på ${street} i ${locality}.`,
      directions: `Ligger på ${street} i ${locality}. Se öppettiderna ovan eller skicka ett DM på Instagram innan du kommer.`,
      phoneLabel, phoneHref,
      street, postal, locality,
      hours, hoursNote: 'Tider enligt Google Maps, december 2026.',
      instagram: { label: `${name} på Instagram`, href: igUrl },
      links: [{ label: 'Instagram', text: '@' + ig, href: igUrl }],
      fonts: { display: f[0], body: f[1] }, displayWeight: f[2], displayTrack: f[3],
      theme, badge,
      hero: { eyebrow: `${street} · ${locality}`, titleHtml: titleHtml.replace('{street}', street).replace('{area}', area), lead, chips, sticker: area, image: { name: 'hero', w: 1200, h: 1500, alt: `Bild från ${name} på ${street} i ${locality}` }, ratio: '4 / 5' },
      ticker,
      about: { kicker: `Om ${name}`, title: `${kind} i ${locality}.`, paras: [about, para2.replace(/\{n\}/g, name)], image: { name: 'about', w: 1200, h: 900, alt: `Inifrån ${name} i ${locality}` }, sticker: kind },
      offer: { id: 'utbud', kicker: 'Utbudet', title: offerTitle, lead: `Det här finns hos ${name}.`, tint: true, mode: 'cards', cards },
      gallery: { kicker: 'Från stället', title: `Bilder från ${name}.`, lead: `Bilder från ${name} på ${street}.`, tint: true, items: [], note: `Se fler bilder på <a class="text-link" href="${igUrl}" target="_blank" rel="noopener noreferrer">@${ig}<span class="sr"> (öppnas i ny flik)</span></a>.` },
      info: { kicker: 'Bra att veta', title: 'Tider och kontakt.', lead: '', cards: [{ title: 'Öppettider', text: cap(hoursTxt) + '.' }, { title: 'Läge', text: `${street} i ${locality}.` }, phoneLabel ? { title: 'Kontakt', text: `Ring ${phoneLabel} eller skicka ett DM på Instagram.` } : { title: 'Kontakt', text: 'Skicka ett DM på Instagram om du undrar något.' }] },
      cta: { title: `Besök ${name}.`, text: phoneLabel ? `Titta in på ${street} eller ring ${phoneLabel}.` : `Titta in på ${street} eller skicka ett DM på Instagram.`, label: phoneLabel ? `Ring ${name}` : `DM ${name}`, href: phoneLabel ? phoneHref : igUrl, ...(phoneLabel ? {} : { external: true }) },
      variant: VAR[i % VAR.length],
      deco: profile === 'salon' || profile === 'barber' ? '✂' : DECO[(i * 3 + 1) % DECO.length],
      _mapsUrl: mapsUrl, _gal: profile === 'bageri' && slug === 'bageri-glutenco' ? 4 : 5,
    };
    return s;
  }
  const SITES = RECS.map(buildSite);
  const KEYMAP = {};
  for (const s of SITES) KEYMAP[s.slug] = s.key;
  return { SITES, KEYMAP };
}
