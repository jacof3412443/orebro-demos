# Projektinstruktioner

## Om sajten

**jacof3412443.github.io/orebro-demos** – fem demosajter för lokala bolag i Örebro, plus en översikt.
Byggd med Astro och publicerad på GitHub Pages via GitHub Actions.

### Syfte

Säljunderlag till Alvin. Varje sida visar hur ett lokalt bolag kan se ut på webben, byggd utifrån
bolagets egen brand-pack. Inget är skickat till eller visat för bolagen.

### Målgrupp

- Alvin (uppdragsgivaren) som ska visa sidorna för bolagen.
- Bolagsägarna själva, som ska känna igen sitt varumärke.

### Sidor

- **Översikt** (`/`): kort om uppdraget och fem kort som länkar till sajterna.
- **Kafé Karsbjer** (`/kafe-karsbjer/`)
- **Bai Cha** (`/bai-cha/`)
- **HairbyKiiba** (`/hairbykiiba/`)
- **RS Barber** (`/rs-barber/`)
- **Salong Drottninggatan** (`/salong-drottninggatan/`)

## Skills

- `.claude/skills/astro-website/` – arkitektur, komponentmallar och konventioner för Astro-sajter (Leon Furze).
- `.claude/skills/frontend-design/` – designprinciper: distinkta val, typografi, undvik generiska standardmönster (Anthropic).

## Innan ändringar

1. Läs befintlig kod innan du ändrar.
2. Följ DESIGN.md och brand-packen i `brand/`.
3. Ändra innehåll i `src/data/<slug>.ts`, inte i komponenterna.
4. Hitta inte på priser, tider eller telefonnummer. Källa är `UNDERLAG.md` i repo-roten.
5. Ta bort kod som blir oanvänd.

## Arkitektur

- **Ramverk:** Astro (statisk generering), `base: '/orebro-demos'`
- **Publicering:** GitHub Actions bygger och publicerar `dist` till GitHub Pages
- **Data:** typade TypeScript-objekt i `src/data/` (inte markdown-collections)
- **Hero-objekt:** `src/components/Showcase.astro`, radio-knappar + CSS, inget JavaScript
- **Designreferenser:** `brand/<bolag>.md` har en lista med referenssajter i samma bransch
- **Stilar:** scoped CSS i komponenterna + `src/styles/global.css` och `brands.css` med CSS-variabler
- **Sitemap:** `@astrojs/sitemap`
- **Typsnitt:** självhostade woff2 i `public/fonts/` (hämtas med `node tools/fetch-fonts.mjs`)
- **Bilder:** WebP i `public/images/<bolag>/`
- **JavaScript:** inget. Mobilmenyn använder `<details>`.

## Vanliga kommandon

```bash
npm run dev      # lokal utveckling
npm run build    # bygg till dist/
npm run check    # astro check (TypeScript strict)
```

## Konventioner

- All text på svenska, `lang="sv"`.
- Alla sidor har `noindex, nofollow` (demosidor).
- Externa länkar: `target="_blank" rel="noopener noreferrer"` och skärmläsartext.
- Håll sidan fri från externa anrop: inga typsnitt, skript eller bilder från andra domäner.
