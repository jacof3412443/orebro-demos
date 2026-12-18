# Örebro-demos

Fem demosidor för lokala bolag i Örebro, plus en enkel översiktssida. Byggda med Astro som fem fristående sidor och publicerade på GitHub Pages med GitHub Actions. Varje sida har egen HTML, egen CSS, egna typsnitt, egen layout och eget innehåll. Det finns ingen gemensam mall. Alla sju sidor har en hamburgermeny i sidhuvudets övre högra hörn och bolagssidorna följer samma logiska ordning. Sedan 18 december 2026 finns också variant 2 av alla fem bolagssidor under `/v2/<slug>/` med översikten `/v2/`.

## Live

- Översikt: https://jacof3412443.github.io/orebro-demos/
- Kafé Karsbjer: https://jacof3412443.github.io/orebro-demos/kafe-karsbjer/
- Bai Cha: https://jacof3412443.github.io/orebro-demos/bai-cha/
- HairbyKiiba: https://jacof3412443.github.io/orebro-demos/hairbykiiba/
- RS Barber: https://jacof3412443.github.io/orebro-demos/rs-barber/
- Salong Drottninggatan: https://jacof3412443.github.io/orebro-demos/salong-drottninggatan/

Alla sidor har `noindex, nofollow`. Inget är skickat till eller visat för bolagen.

### Variant 2

- Översikt: https://jacof3412443.github.io/orebro-demos/v2/
- Kafé Karsbjer: https://jacof3412443.github.io/orebro-demos/v2/kafe-karsbjer/
- Bai Cha: https://jacof3412443.github.io/orebro-demos/v2/bai-cha/
- HairbyKiiba: https://jacof3412443.github.io/orebro-demos/v2/hairbykiiba/
- RS Barber: https://jacof3412443.github.io/orebro-demos/v2/rs-barber/
- Salong Drottninggatan: https://jacof3412443.github.io/orebro-demos/v2/salong-drottninggatan/

Den nuvarande versionen, startsidan, 404 och sitemap är oförändrade.

## Variant 2

Variant 2 är en ny layoutidé för varje bolag, med samma fakta, priser, öppettider, adress, bilder, logga, typsnitt och stilfärger som i den nuvarande versionen. Sidorna har samma meny (med grupperna "På sidan", "Kontakt" och "Jämför"), samma snabbvalsrad och samma "Till toppen"-länk. Översikten `/v2/` länkar till alla fem nya sidor och till den nuvarande versionen av varje sida.

Exakt två komponenter från 21st.dev är använda:

- **Minimalist Hero** av ravikatiyar162 (https://21st.dev/@ravikatiyar162/components/minimalist-hero, id 4582) till hero-sektionen: liten ingress och knapp till vänster, bilden centrerad över en stor cirkel i mitten, en stor rubrik i staplade rader till höger och en nederrad med sociala länkar till vänster och ort till höger. Desktop har tre kolumner och full skärmhöjd; på mobil är hero ren med rubrik, en mening, en knapp och bild. Entrén är en mjuk CSS-animation som stängs av vid `prefers-reduced-motion`.
- **Restaurant Menu Block** (`olewandowski1/menu-1`, id 27052) till priser: tvåspaltiga grupper med prickade linjer hos HairbyKiiba, prisbricka med "30 min" och prickade linjer hos RS Barber och tvåspaltig lista hos Salong Drottninggatan. Kafé Karsbjer och Bai Cha har inga priser och använder bara hero-komponenten.

Formen är återanvänd med varje bolags egna färger, typsnitt och text. Inga andra komponenter är hämtade eller använda. Varje sida är fortfarande fristående med egen HTML och egen CSS i samma fil. På mobil har varje sida en ren hero med rubrik, kort mening, en knapp och bild.

## Översikt

Översikten listar de fem demosidorna med typ, adress och verifierade öppettider. Varje bolagssida är byggd för sig med egen typografi, palett, layout och copy. Alla fem visar egna bilder och har länkar till Instagram, karta och bokning eller meny. `STATUS.md` har en kort sammanfattning av alla rundor och kvarvarande frågor.

## Meny och upplägg

Alla sju sidor har en hamburgerknapp i sidhuvudets övre högra hörn på alla bredder, även desktop. Knappen är 48×48 px, har text för skärmläsare ("Öppna meny"/"Stäng meny"), `aria-expanded` och `aria-controls="meny"`. Menyn innehåller sidans sektioner eller de fem sidorna och kontaktvägar (ring, boka, SMS, Foodora, Google Maps och Instagram där de finns). Den stängs med klick utanför, Escape och när en länk väljs, och går att använda med tangentbord. Utan JavaScript döljs knappen och menyn visas som en synlig enkel lista.

Menyn är inline i varje sida och följer sidans egna färger och typsnitt. Det finns inget externt skript. Utöver menyskriptet finns bara JSON-LD och ett litet skript som lägger till klassen `js`.

Alla fem bolagssidor har samma ordning: hero med snabbfakta (Öppet, Adress, Telefon och Boka/Hitta hit/Beställ) → priser eller utbud → om → bilder → hitta hit. Rubriker, sektionsbakgrunder och avgränsare skiljer avsnitten. Inga priser eller tider är ändrade och inga nya fakta är tillagda.

På mobil (max 768 px) har alla fem bolagssidor en mycket enkel hero: rubrik, en kort mening, en tydlig huvudknapp och hero-bilden. Snabbfakta, hero-bildens bildtext och den sekundära textlänken är dolda på mobil, och RS Barbers pristavla ligger efter hero-bilden. Fakta, priser och tider finns kvar i "Hitta hit"-sektionen och efter bilden. Brödtexten är 16 px med radavstånd 1,55, ingressen 17 px och rubrikerna är mindre (cirka 33–35, 26 och 18 px); etiketter och metatexter är 14 px och sidopaddingen 20 px. Hero-bilderna är full innehållsbredd med beskurna proportioner. De fem bolagssidorna har en fast snabbvalsrad längst ner med två 48 px-knappar i sidans färger (till exempel Vägbeskrivning + Ring eller Boka tid + Ring); raden göms under 300 px. Prislistor har tunna avdelarlinjer, textlänkarna i "Hitta"-sektionerna är 48 px rader med pil och öppettiderna bryts bara mellan dag och tid. RS Barber använder normal skrift på mobil utom H1, och pristavlan har tunna linjer. Logotypen eller ordbilden länkar till toppen av sidan, och längst ner finns länken "Till toppen" på mobil. Snabbvalsraden har 10 px mellan knapparna. Layouten över 768 px är oförändrad.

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
    v2/index.astro         översikt för variant 2
    v2/kafe-karsbjer/index.astro
    v2/bai-cha/index.astro
    v2/hairbykiiba/index.astro
    v2/rs-barber/index.astro
    v2/salong-drottninggatan/index.astro
  src/utils/url.ts         hjälpare för basadressen /orebro-demos
  src/utils/images.ts      hjälpare för srcset, sizes och basadress på bilder
  public/fonts/            självhostade woff2-typsnitt
  public/images/           WebP-bilder per bolag med responsiva varianter
  public/logos/            logotyper, favicons, apple-touch-icons och skyltutsnitt
  public/og/               OG-bilder 1200×630
  public/sitemap.xml       sitemap med översikten och fem sidor
  public/robots.txt        pekar på sitemap.xml
.github/workflows/deploy.yml   bygger och publicerar
tools/build-responsive.mjs skapar responsiva WebP-varianter
tools/fakta-kontroll.mjs   fakta-, SEO- och innehållskontroll av byggd sajt
tools/fetch-fonts.mjs      hämtar självhostade typsnitt
tools/slopscore-granskning.md   Slop Score och egen granskning
STATUS.md                  kort status: ändringar och kvar
MORGONRAPPORT.md           kort sammanfattning för Alvin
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

## Sök och delning

Varje sida har unik `title` och meta description, `canonical` mot sin egen adress, `og:locale` sv_SE, `og:site_name`, Open Graph och Twitter-kort (`summary_large_image`). `sitemap.xml` och `robots.txt` ligger i `site/public/`. JSON-LD är ett `LocalBusiness`-objekt per sida med bara uppgifter från `UNDERLAG.md`: namn, adress, telefon, bild, karta och `sameAs`. Öppettider och omdömen är inte med i JSON-LD eftersom tiderna inte är bekräftade av ägarna. Sidorna har fortfarande `noindex, nofollow`.

Bilderna har `width`/`height`, `srcset`/`sizes` och WebP-varianter i bredderna 320–1200 px. Hero och logotyp laddas direkt, övriga bilder har `loading="lazy"`. Första rubriktypsnittet preloadas och hero-bilden preloadas på bolagssidorna. Varje texttypsnitt har en lokal reserv med matchade mått så att layouten inte hoppar när typsnittet laddas. Översikten använder Bree Serif för rubriken, lokalt med preload och reservmått.

## Överlämning till kundens egen domän

Följ stegen i ordning när en sida ska bli kundens skarpa sajt. Varje bolagssida är fristående. Översikten och 404 är demosidor och ska inte med till kunden om inte Alvin vill behålla dem.

1. **Välj sida och kopiera repot.** Bolagssidan ligger i `site/src/pages/<bolag>/index.astro`. Kopiera hela `site/` och `tools/` till kundens repo. Kör `cd site && npm ci`.
2. **Sätt kundens domän.** Öppna `site/astro.config.mjs` och ändra `site` till kundens adress, till exempel `https://kundensdomän.se`, och `base` till `'/'` (eller ta bort raden). `canonical`, Open Graph och JSON-LD byggs med `absoluteUrl()` och följer automatiskt med. Uppdatera även adresserna i `site/public/robots.txt` och `site/public/sitemap.xml`. Lägg kundens domän i `site/public/CNAME` om sajten ska ligga på GitHub Pages, och peka DNS dit.
3. **Ta bort `noindex, nofollow`.** Sök efter `noindex` i `site/src/pages/` och ta bort raden `<meta name="robots" content="noindex, nofollow" />` (eller ändra till `index, follow`) på den sida som ska publiceras. Översikten och 404 behöver inte publiceras. `tools/fakta-kontroll.mjs` kräver `noindex` och kommer att ge fel efter ändringen; uppdatera kontrollen eller hoppa över just den kontrollen.
4. **Byt ut demotexten i sidfoten.** Sidfoten är raden `Demoversion. Uppgifterna är hämtade från publika källor, december 2026.` Byt den mot kundens egen sidfot i sidan (och i `site/src/pages/404.astro` om 404 följer med). `fakta-kontroll.mjs` kontrollerar den gamla raden exakt; uppdatera kontrollen. Om översikten följer med: byt titeln "Örebro-demos" och texten "Sidorna i demon".
5. **Lägg in kundens egna bilder.** Byt filerna i `site/public/images/<bolag>/` och `site/public/logos/`. Använd WebP. Hero bör vara 1400–1600 px bred, galleribilder 540–900 px och logotyper 360–580 px breda. Behåll filnamnen om du inte samtidigt ändrar `src`, `width`, `height` och `sizes` i sidan. Kör sedan `node tools/build-responsive.mjs` från repo-roten så skapas varianterna 320–1200 px (lägg till `--force` för att bygga om alla). OG-bilden ska vara 1200×630 i `site/public/og/`. Favicon är SVG 64×64 och apple-touch-icon är 180×180 PNG i `site/public/logos/`. Kontrollera alt-texter och bildtexter mot bilderna.
6. **Uppdatera fakta.** Ändra priser, öppettider, telefonnummer, adress, betyg och länkar i sidan och i JSON-LD när ägaren har bekräftat dem. Uppdatera `UNDERLAG.md` med källorna. Lägg inte in uppgifter som inte är bekräftade.
7. **Bygg och kontrollera.** Kör `cd site && npm run check && npm run build`, sedan `cd .. && node tools/fakta-kontroll.mjs` (efter att kontrollen av `noindex` och sidfot har uppdaterats). Starta `npm run preview` i `site/` och testa 320, 390, 768 och 1440 px, 200 % textzoom, tangentbord, hamburgermenyn (Escape, klick utanför, länkval och med JavaScript avstängt) och alla länkar. Kör gärna axe-core igen. Menyn ligger inline i varje sida och följer med när sidan kopieras.
8. **Publicera.** GitHub Pages-workflowet `.github/workflows/deploy.yml` bygger och publicerar `site/dist` vid push till `main`. Sajten kan också laddas upp från `site/dist` till valfritt webbhotell. Aktivera HTTPS och kontrollera att domänen svarar.
9. **Efter publicering.** Kontrollera att sidan svarar 200, att `noindex` är borta, att `robots.txt` och `sitemap.xml` pekar på kundens domän, att delningsbilden visas rätt och att telefon, karta, Instagram, bokning och Foodora fungerar. Ta bort eller skydda översikten och 404-demon om de inte ska vara publika.

**Stäm av med ägaren innan publicering:** namn och firmanamn, adress, telefonnummer, e-post om den ska visas, öppettider och avvikelser (till exempel lördag efter överenskommelse), priser och kampanjpriser, betyg och omdömen, boknings- och Foodora-länkar, rättigheter till logotyp och bilder, samt eventuella krav på org.nummer, momsregistrering eller integritetstext.

## Slop Score

Alvins mätning 16 december 2026: Kafé Karsbjer 0 %, HairbyKiiba 0 %, Salong Drottninggatan 0 %, Bai Cha 11 % och RS Barber 4 %. Alla ligger i bandet "Handmade".

Alvins mätning 17 december 2026 (01:50): Bai Cha 3 % (1 tecken: "Cards with a colored stripe"), RS Barber 1 % (1 tecken: "Dark mode with dim gray text") och översikten 18 % i bandet "Has taste" (1 tecken: "The usual typeface"). Alla tre tecknen är åtgärdade i runda 8: Bai Cha har inga färgade kantstreck kvar, RS Barber har ljus text med minst 7,5:1 i kontrast och översikten har Bree Serif som rubriktypsnitt. Runda 9 är en hantverksrunda med copy och layout, runda 10 är en visuell och språklig finslipning och runda 11 är en slutgranskning med test av kantfall och runda 12 är små säkra förbättringar av kantfall, bild och HTML och runda 13 är en sista puts- och slutkontroll, runda 14 lägger till egna favicons och apple-touch-icons, runda 15 är en mobilbesökargranskning med kompletta öppettider, runda 16 är ett blindtest och en överlämningsguide, runda 17 är en städning och slutkontroll, runda 18 lägger till hamburgermeny och tydligare upplägg, runda 19 är en mobilanpassning, runda 20 är en mobilrensning, runda 21 är en mobilgenomgång, runda 22 är en figma-anpassning, runda 23 är en enklare hero på mobil och runda 24 är variant 2 med ny layout, alla utan ny mätning. Ingen ny mätning är gjord av oss. Resultat, åtgärder och granskning finns i `tools/slopscore-granskning.md`, `tools/slopscore-karsbjer.png` och `STATUS.md`.
