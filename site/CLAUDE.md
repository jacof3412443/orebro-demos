# Projektinstruktioner

## Om sajten

**jacof3412443.github.io/orebro-demos** – fem demosajter för lokala bolag i Örebro, plus en översikt.
Byggd med Astro på den öppna mallen **Chalet** (MIT © 2026 Antoine Grange, se `LICENSE-CHALET.txt`) och
publicerad på GitHub Pages via GitHub Actions.

### Syfte

Säljunderlag till Alvin. Varje sida visar hur ett lokalt bolag kan se ut på webben, byggd på samma beprövade
mall men med bolagets egen logotyp, färger, typsnitt och bilder. Inget är skickat till eller visat för bolagen.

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
- **404** (`/404.html`): svensk sida med länk till översikten.

## Skills

- `.claude/skills/astro-website/` – arkitektur, komponentmallar och konventioner för Astro-sajter (Leon Furze).
- `.claude/skills/frontend-design/` – designprinciper: distinkta val, typografi, undvik generiska standardmönster (Anthropic).

## Innan ändringar

1. Läs befintlig kod innan du ändrar.
2. Följ DESIGN.md, mallen Chalet och brand-packen i `brand/`.
3. Ändra innehåll i `src/config/sites/<slug>.ts`, inte i komponenterna.
4. Hitta inte på priser, tider eller telefonnummer. Källa är `UNDERLAG.md` i repo-roten.
5. Ta bort kod som blir oanvänd.

## Arkitektur

- **Ramverk:** Astro (statisk generering), `base: '/orebro-demos'`
- **Mall:** Chalet (MIT). Sektioner: Hero, Services, About, Gallery, Proof, PracticalInfo, CtaBanner, Contact.
  `Reviews` är ersatt av `Proof` (bara verkligt aggregerat betyg + verifierade fakta) och `Contact` har inget
  formulär (e-post saknas) utan telefon, Instagram och bokning.
- **Publicering:** GitHub Actions bygger och publicerar `dist` till GitHub Pages
- **Innehåll:** typade TypeScript-objekt i `src/config/sites/` (ett objekt per bolag, `SiteConfig` i
  `src/config/types.ts`). Fast svensk gränssnittstext ligger i `src/config/ui.ts`.
- **Sidor:** `src/pages/[slug]/index.astro` bygger alla fem bolagssajter från samma sektioner.
  `src/pages/index.astro` är översikten och `src/pages/404.astro` är 404-sidan.
- **Layout:** `src/layouts/Base.astro` (Seo, självhostade typsnitt, JSON-LD LocalBusiness, Header/main/Footer).
- **Designreferenser:** `brand/<bolag>.md` har en lista med referenssajter i samma bransch
- **Stilar:** scoped CSS i komponenterna + `src/styles/tokens.css` (palett, typsnitt och form per
  `[data-brand]`) och `src/styles/global.css` (bas, typografi, knappar, kort, sektioner).
- **Sitemap:** `@astrojs/sitemap`
- **Typsnitt:** självhostade woff2 i `public/fonts/`, inbäddade via `fontCssFor()` i `src/utils/fonts.ts`.
- **Bilder:** WebP i `public/images/<bolag>/`. Logotyper och favicons i `public/logos/`.
- **JavaScript:** endast mallens lilla inline-skript för mobilmenyn i `Header.astro` (cirka 12 rader) och
  JSON-LD. Inga externa skript.

## Vanliga kommandon

```bash
npm run dev      # lokal utveckling
npm run build    # bygg till dist/
npm run check    # astro check (TypeScript strict)
```

I repo-roten: `node tools/fakta-kontroll.mjs` kontrollerar fakta, noindex, basadresser och externa värdar i
`site/dist`.

## Konventioner

- All text på svenska, `lang="sv"`.
- Alla sidor har `noindex, nofollow` (demosidor).
- Externa länkar: `target="_blank" rel="noopener noreferrer"` och skärmläsartext.
- Håll sidan fri från externa anrop: inga typsnitt, skript eller bilder från andra domäner.
- Alla bild- och fillänkar ska gå genom `url()` i `src/utils/url.ts` så att basadressen `/orebro-demos` följer med.
