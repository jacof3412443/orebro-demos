# Örebro-demos

Fem demosidor för lokala bolag i Örebro, plus en enkel översiktssida. Byggda med Astro som fem fristående sidor och publicerade på GitHub Pages med GitHub Actions. Varje sida har egen HTML, egen CSS, egna typsnitt, egen layout och eget innehåll. Det finns ingen gemensam mall.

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
  src/pages/
    index.astro            enkel förteckning
    404.astro              enkel svensk 404-sida
    kafe-karsbjer/index.astro
    bai-cha/index.astro
    hairbykiiba/index.astro
    rs-barber/index.astro
    salong-drottninggatan/index.astro
  src/utils/url.ts         hjälpare för basadressen /orebro-demos
  public/fonts/            självhostade woff2-typsnitt
  public/images/           WebP-bilder per bolag
  public/logos/            logotyper, favicons och skyltutsnitt
  public/og/               OG-bilder 1200×630
.github/workflows/deploy.yml   bygger och publicerar
tools/fakta-kontroll.mjs   fakta- och innehållskontroll av byggd sajt
tools/fetch-fonts.mjs      hämtar självhostade typsnitt
tools/slopscore-granskning.md   Slop Score och egen granskning
STATUS.md                  kort status: ändringar och kvar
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

Alla priser, öppettider, telefonnummer och adresser kommer från `UNDERLAG.md` (Instagram, Google Maps, Bokadirekt, Foodora, Krämaren, Bolagsfakta, december 2026). Inga priser, tider, telefonnummer, omdömen eller logotyper är påhittade.

- Kafé Karsbjer visar kända varor utan priser och skriver att priser står i disken.
- Bai Cha visar kända drycker från Foodora och länkar dit. Leveranspriser blandas inte med butikspriser.
- HairbyKiiba och RS Barber visar priser från Bokadirekt.
- Salong Drottninggatan visar priser från Bokadirekt.

Sidfoten innehåller bara raden "Demoversion. Uppgifterna är hämtade från publika källor, december 2026." Källor och osäkra uppgifter finns i `UNDERLAG.md`. Kontrollera allt med ägaren innan sidorna visas.

Innehållet ändras i respektive sida under `site/src/pages/`, inte i någon gemensam komponent. Se `site/CLAUDE.md` och `site/DESIGN.md` för arkitektur och design.

## Slop Score

Alvins mätning 16 december 2026: Kafé Karsbjer 0 %, HairbyKiiba 0 %, Salong Drottninggatan 0 %, Bai Cha 11 % och RS Barber 4 %. Alla ligger i bandet "Handmade". Tecknen på Bai Cha och RS Barber är åtgärdade och ska mätas om. Resultat, åtgärder och granskning finns i `tools/slopscore-granskning.md`, `tools/slopscore-karsbjer.png` och `STATUS.md`.
