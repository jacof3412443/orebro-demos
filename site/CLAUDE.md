# Projektinstruktioner

## Om sajten

**jacof3412443.github.io/orebro-demos** – fem demosidor för lokala bolag i Örebro, plus en enkel översikt. Byggd med Astro som fem fristående sidor och publicerad på GitHub Pages via GitHub Actions.

### Syfte

Säljunderlag till Alvin. Varje sida visar hur ett lokalt bolag kan se ut på webben, med bolagets egen logotyp, färger, typsnitt och bilder. Inget är skickat till eller visat för bolagen.

### Målgrupp

- Alvin (uppdragsgivaren) som ska visa sidorna för bolagen.
- Bolagsägarna själva, som ska känna igen sitt varumärke.

### Sidor

- **Översikt** (`/`): enkel förteckning med hamburgermeny och länkar till de fem sidorna.
- **Kafé Karsbjer** (`/kafe-karsbjer/`)
- **Bai Cha** (`/bai-cha/`)
- **HairbyKiiba** (`/hairbykiiba/`)
- **RS Barber** (`/rs-barber/`)
- **Salong Drottninggatan** (`/salong-drottninggatan/`)
- **Variant 2:** `/v2/` (översikt), `/v2/kafe-karsbjer/`, `/v2/bai-cha/`, `/v2/hairbykiiba/`, `/v2/rs-barber/` och `/v2/salong-drottninggatan/`. Ny layout per bolag med samma fakta, bilder, logotyper och färger som den nuvarande versionen. Den nuvarande versionen och sitemap är oförändrade.
- **404** (`/404.html`): enkel svensk sida med länk till översikten.

## Skills

- `.claude/skills/astro-website/` – arkitektur, komponentmallar och konventioner för Astro-sajter (Leon Furze).
- `.claude/skills/frontend-design/` – designprinciper: distinkta val, typografi, undvik generiska standardmönster (Anthropic).

## Innan ändringar

1. Läs befintlig kod innan du ändrar.
2. Följ DESIGN.md. Varje sida är fristående. Skapa inte gemensamma komponenter, sektioner, kort, knappar, sidhuvud eller sidfötter.
3. Ändra innehållet i respektive sida under `src/pages/<slug>/index.astro`.
4. Hitta inte på priser, tider, telefonnummer, omdömen eller logotyper. Källa är `UNDERLAG.md` i repo-roten.
5. Ta bort kod som blir oanvänd.

## Arkitektur

- **Ramverk:** Astro (statisk generering), `base: '/orebro-demos'`.
- **Sidor:** `src/pages/kafe-karsbjer/index.astro`, `src/pages/bai-cha/index.astro`, `src/pages/hairbykiiba/index.astro`, `src/pages/rs-barber/index.astro`, `src/pages/salong-drottninggatan/index.astro`, `src/pages/v2/index.astro`, `src/pages/v2/<bolag>/index.astro` (fem sidor), `src/pages/index.astro` och `src/pages/404.astro`.
- **Ingen gemensam mall:** varje bolagssida har egen HTML, egen CSS i samma fil, egna typsnitt och eget innehåll. Det finns inga gemensamma komponenter, layouts, tokens eller globala stilar.
- **Hjälpare:** `src/utils/url.ts` ger `url()` och `absoluteUrl()` så att basadressen `/orebro-demos` följer med.
- **Publicering:** GitHub Actions bygger och publicerar `site/dist` till GitHub Pages.
- **Typsnitt:** självhostade woff2 i `public/fonts/`. Hämtas med `node tools/fetch-fonts.mjs`.
- **Bilder:** WebP i `public/images/<bolag>/`. Logotyper, favicons och skyltutsnitt i `public/logos/`. OG-bilder 1200×630 i `public/og/`.
- **JavaScript:** bara inline: JSON-LD, ett litet skript i `<head>` som lägger till klassen `js` och ett litet skript i `<body>` som öppnar och stänger hamburgermenyn. Inga externa skript eller anrop.
- **Sitemap:** `@astrojs/sitemap`.

## Vanliga kommandon

```bash
npm run dev      # lokal utveckling
npm run build    # bygg till dist/
npm run check    # astro check (TypeScript strict)
```

I repo-roten: `node tools/fakta-kontroll.mjs` kontrollerar fakta, noindex, basadresser, interna ankare, länkar, OG-bilder, sidfot, JSON-LD, förbjudna ord och em dashes i `site/dist`.

## Konventioner

- All text på svenska, `lang="sv"`.
- Alla sidor har `noindex, nofollow` (demosidor), även variant 2 under `/v2/`. Variant 2 använder exakt två komponenter från 21st.dev till formen: Minimalist Hero av ravikatiyar162 (https://21st.dev/@ravikatiyar162/components/minimalist-hero, id 4582) till hero-sektionen och Restaurant Menu Block (`olewandowski1/menu-1`, id 27052) till priser hos HairbyKiiba, RS Barber och Salong Drottninggatan. Lägg inte till fler komponenter och ändra inte den nuvarande versionen när du ändrar i `/v2/`.
- Varje sida har en hamburgermeny i sidhuvudets övre högra hörn på alla bredder. Menyn är inline i sidan med sidans färger och typsnitt, och knappen har `aria-expanded`, `aria-controls="meny"`, skärmläsartext ("Öppna meny"/"Stäng meny") och minst 44×44 px. Utan JavaScript visas menyn som en synlig enkel lista.
- Bolagssidorna har samma logiska ordning i stora drag: hero med snabbfakta (Öppet, Adress, Telefon och Boka/Hitta hit/Beställ), priser eller utbud, om, bilder och hitta hit. Rubriker, ytor och rytm är egna per sida.
- På mobil (max 768 px) har alla fem bolagssidor en mycket enkel hero i en egen `@media (max-width: 768px)` sist i CSS:en: rubrik, en kort mening, en tydlig huvudknapp och hero-bilden. Snabbfakta, hero-bildens bildtext och hero-textlänken döljs med CSS, och RS Barbers pristavla står efter hero-bilden. Fakta, priser och tider finns kvar i "Hitta hit"-sektionen. Brödtext 1 rem med radavstånd 1,55, ingress 1,0625 rem, h1 cirka 2,1–2,2 rem, h2 1,625 rem, h3 1,125 rem, etiketter 0,875 rem, sidopadding 1,25 rem. Hero-bilderna är full innehållsbredd med beskurna proportioner. De fem bolagssidorna har en fast snabbvalsrad längst ner (`.mobile-bar`, dold på datorn, gömd under 300 px) med två 48 px-knappar och samma URL:er som sidans övriga knappar. Prislistor har tunna avdelarlinjer, "Hitta"-länkarna är 48 px rader med pil och öppettiderna bryts bara mellan dag och tid. RS Barber använder normal skrift utom H1 och har ingen "30 min"-underrad. Logotypen eller ordbilden länkar till `#topp` och längst ner finns länken "Till toppen" (48 px, dold på datorn). Snabbvalsraden har 10 px mellan knapparna. Ändra inte layouten över 768 px när du gör mobiljusteringar.
- Externa länkar: `target="_blank" rel="noopener noreferrer"` och skärmläsartext.
- Håll sidan fri från externa anrop: inga typsnitt, skript eller bilder från andra domäner.
- Alla bild- och fillänkar ska gå genom `url()` i `src/utils/url.ts` så att basadressen `/orebro-demos` följer med.
- Sidfoten innehåller bara raden "Demoversion. Uppgifterna är hämtade från publika källor, december 2026."
- Inga långa demotexter, ingen "Alvin" och inga platshållare på de synliga sidorna.
- Inga em dashes, inga utropstecken, inga emojis och inga förbjudna AI-ord (brinner för, passion, skräddarsydd, upplevelse, minnesvärd, holistisk, oas, där kvalitet möter, nästa nivå, välkommen till upplevelsen).
- Högst en huvudknapp per skärm. Sekundära val är textlänkar.
- Inga versala etiketter över rubriker, inga ikonrutor, inga tre likadana kort, inga gradienter, glöder, blobbar, korn eller scroll-fades.
- Kafé Karsbjer visar kända varor utan priser och skriver att priser står i disken. Bai Cha visar kända drycker från Foodora och länkar dit utan att blanda leveranspriser med butikspriser.
