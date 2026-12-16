# Örebro-demos

Fem demosajter för lokala bolag i Örebro, plus en översiktssida. Byggda med Astro på den öppna mallen
**Chalet** (MIT, se `site/LICENSE-CHALET.txt`) och publicerade på GitHub Pages med GitHub Actions.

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
site/                      Astro-projektet (Chalet-baserad mall)
  brand/                   brand-pack per bolag (namn, färger, typsnitt, bilder, tjänster, tider)
  src/config/sites/        innehåll per bolag som typade TypeScript-objekt
  src/config/              typer, gränssnittstext och typsnittsfamiljer
  src/components/          sidhuvud, logotyp, sidfot och sektioner (Hero, Services, About, Gallery,
                           Proof, PracticalInfo, CtaBanner, Contact)
  src/layouts/             Base.astro
  src/pages/               översikt, fem bolagssidor ([slug]), 404
  src/styles/              tokens.css (palett per varumärke) och global.css
  public/fonts/            självhostade woff2-typsnitt
  public/images/           WebP-bilder per bolag (Instagram, Bokadirekt, Krämarens butikssida)
  public/logos/            logotyper och favicons
  LICENSE-CHALET.txt       mallens MIT-licens
.github/workflows/deploy.yml   bygger och publicerar
tools/fakta-kontroll.mjs   fakta- och innehållskontroll av byggd sajt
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

Kontrollera den byggda sajten från repo-roten:

```bash
node tools/fakta-kontroll.mjs
```

Varje push till `main` bygger sajten och publicerar `site/dist` till GitHub Pages.

## Innehåll och källor

Alla priser, öppettider, telefonnummer och adresser kommer från `UNDERLAG.md` (Instagram, Google Maps,
Bokadirekt, Foodora, Bolagsfakta, december 2026). Uppgifter som inte är publicerade står som platshållare.
Kontrollera allt med ägaren innan sidorna visas.

Innehållet ändras i `site/src/config/sites/<slug>.ts`, inte i komponenterna. Se `site/CLAUDE.md` och
`site/DESIGN.md` för arkitektur och design.
