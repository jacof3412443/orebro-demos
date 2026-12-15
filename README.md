# Örebro-demos

Fem demosajter för lokala bolag i Örebro, plus en översiktssida. Byggda med Astro (statisk sajt, inget JavaScript i webbläsaren) och publicerade på GitHub Pages med GitHub Actions.

## Live

- Översikt: https://jacof3412443.github.io/orebro-demos/
- Kafé Karsbjer: https://jacof3412443.github.io/orebro-demos/kafe-karsbjer/
- Bai Cha: https://jacof3412443.github.io/orebro-demos/bai-cha/
- HairbyKiiba: https://jacof3412443.github.io/orebro-demos/hairbykiiba/
- RS Barber: https://jacof3412443.github.io/orebro-demos/rs-barber/
- Salong Drottninggatan: https://jacof3412443.github.io/orebro-demos/salong-drottninggatan/

Alla sidor har `noindex, nofollow`. Inget är skickat till eller visat för bolagen.

## Struktur

```
site/                      Astro-projektet
  brand/                   brand-pack per bolag (namn, färger, typsnitt, bilder, tjänster, tider)
  src/data/                innehåll som typade TypeScript-filer
  src/components/          sidhuvud, hero, sektioner, sidfot
  src/layouts/             BaseLayout.astro
  src/pages/               översikt, fem bolagssidor, 404
  src/styles/              global.css och brands.css (tokens per varumärke)
  public/fonts/            självhostade woff2-typsnitt
  public/images/           WebP-bilder från bolagens Instagram
.github/workflows/deploy.yml   bygger och publicerar
UNDERLAG.md                källor och uppgifter per bolag
```

## Utveckling

```bash
cd site
npm ci
npm run dev     # lokal server
npm run build   # bygg till site/dist
npm run check   # astro check (TypeScript strict)
```

Varje push till `main` bygger sajten och publicerar `site/dist` till GitHub Pages.

## Innehåll och källor

Alla priser, öppettider, telefonnummer och adresser kommer från `UNDERLAG.md` (Instagram, Google Maps, Bokadirekt, Foodora, Bolagsfakta, december 2026). Uppgifter som inte är publicerade står som platshållare. Kontrollera allt med ägaren innan sidorna visas.

Innehållet ändras i `site/src/data/<slug>.ts`, inte i komponenterna.
