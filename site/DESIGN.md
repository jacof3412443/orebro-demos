# Design – Örebro-demos

Fem demosidor för lokala bolag i Örebro, plus en enkel översiktssida. Varje sida är fristående: egen HTML, egen CSS, egna typsnitt, egen layout, egna färger och eget innehåll. Det finns ingen gemensam mall, inga gemensamma sektioner, kort, knappar, sidhuvud eller sidfötter.

## Grundprinciper

- **Fem olika händer.** Sidorna ska kännas gjorda av olika människor. Typografi, palett, layout, uttryck och copy skiljer sig åt. Den logiska ordningen är gemensam i stora drag, men rubriker, ytor och rytm är egna per sida.
- **Ingen malllook.** Inga versala etiketter över rubriker, inga ikonrutor, inga tre likadana kort, inga radiala glöder, blobbar, korn, gradientknappar eller glödskuggor, inga scroll-fades.
- **En huvudknapp per skärm.** Sekundära val är textlänkar. Sidhuvudet har bara hamburgermenyn som knapp.
- **Skarpa hörn.** Inga rundade kort eller pillknappar. Inga skuggor.
- **Lite JavaScript, allt inline.** JSON-LD, ett litet skript i `<head>` som lägger till klassen `js` och ett litet skript i `<body>` som öppnar och stänger hamburgermenyn. Inga externa skript eller anrop.
- **Hamburgermeny i sidans stil.** Tre-strecksknapp i sidhuvudets övre högra hörn på alla bredder, 48×48 px, med `aria-expanded`, `aria-controls`, skärmläsartext ("Öppna meny"/"Stäng meny") och tydlig fokusram. Menyn innehåller sidans sektioner eller de fem sidorna och kontaktvägar. Den stängs med klick utanför, Escape och när en länk väljs. Utan JavaScript visas menyvalen som en synlig enkel lista.
- **Självhostade typsnitt.** Woff2 i `public/fonts/`, latinsk delmängd, `font-display: swap`. Rubriktypsnittet preloadas. Varje typsnitt har en lokal reserv med `size-adjust`, `ascent-override` och `descent-override` så att texten inte hoppar när typsnittet byts. Alla bolagssidor har egna typsnittsfiler; översikten använder Bree Serif (samma fil som Kafé Karsbjer) för rubriken.
- **Riktiga bilder.** WebP med responsiva varianter (320–1200 px) och `srcset`/`sizes`, `loading="lazy"` under folden, alltid `alt`, `width` och `height`. Hero har `fetchpriority="high"` och preloadas med `imagesrcset`/`imagesizes`. Bilderna är beskurna för sin plats.
- **Tillgängligt.** WCAG 2.1/2.2 AA: kontrast minst 4,5:1 för text, synlig fokusram, "Hoppa till innehållet", semantisk struktur, en `<h1>` per sida, träffytor minst 44×44 px.
- **Kort sidfot.** Bara raden "Demoversion. Uppgifterna är hämtade från publika källor, december 2026."

## Sidorna

| Sida | Typsnitt (rubrik / text) | Palett | Ordning |
| --- | --- | --- | --- |
| Kafé Karsbjer | Bree Serif / Karla | Linne `#f3ede2`, mörk roster `#2d1c12`, lingonröd `#9a3324`, smörgul `#d9a441` | Hero med snabbfakta → I disken → Om Karsbjer → Från bagarstugan → Hitta till bagarstugan |
| Bai Cha | Baloo 2 / Asap | Nästan svart grönt `#0d1b15`, mint `#a8f0c2`, mango `#f6b94a`, korall `#e8835c`, varm vit `#f7f2e8` | Hero med snabbfakta → Drycker på Foodora → Om Bai Cha → Sött i flödet → Hitta till Krämaren |
| HairbyKiiba | Bodoni Moda / Jost | Ljus sten `#efedea`, espresso `#231b17`, taupe `#8d6f5b`, pudrig rosabeige `#d9c1b6` | Hero med snabbfakta → Priser → Om Kiiba → Lookbook → Hitta hit och boka |
| RS Barber | Big Shoulders Display / IBM Plex Sans | Varm kolsvart `#1c1815`, varm vit `#f7f3eb`, signalröd `#b83a24`, ljus korall `#ffa690`, varmgrå `#2f2a25` | Hero med pristavla och snabbfakta → Om RS Barber → Från stolen → Hitta till Jakobsgatan |
| Salong Drottninggatan | Rokkitt / Cabin | Skyltsvart `#171614`, papper `#f5f1e8`, buttergul `#e3d3a3`, gatstensgrå `#6e6b63` | Hero med snabbfakta → Prislista → Om salongen → Från salongen → Hitta till Drottninggatan |

Översikten `/` använder Bree Serif för rubriken (lokalt, med preload och reservmått) och systemtypsnitt för texten i en enkel dokumentlayout med sidhuvud och hamburgermeny. `404.html` använder systemtypsnitt och har också sidhuvud och hamburgermeny.

## Variant 2

Variant 2 är en andra, fristående layout per bolag under `/v2/<slug>/` med översikten `/v2/`. Sidorna behåller varje bolags fakta, priser, öppettider, adress, bilder, logga, typsnitt och stilfärger. Den nuvarande versionen, startsidan, 404 och sitemap är oförändrade. Varje v2-sida har egen HTML och CSS i samma fil, samma meny med grupperna "På sidan", "Kontakt" och "Jämför", samma snabbvalsrad och samma "Till toppen"-länk.

**Två komponenter från 21st.dev (exakt två):**

- **Minimalist Hero** av ravikatiyar162 (https://21st.dev/@ravikatiyar162/components/minimalist-hero, id 4582) till hero-sektionen: liten ingress och knapp till vänster, bilden centrerad över en stor cirkel i mitten, en stor rubrik i staplade rader till höger och en nederrad med sociala länkar till vänster och ort till höger. Desktop har tre kolumner och full skärmhöjd; på mobil är hero ren med rubrik, en mening, en knapp och bild. Entrén är en mjuk CSS-animation som stängs av vid `prefers-reduced-motion`.
- **Restaurant Menu Block** (`olewandowski1/menu-1`, id 27052) till priser: tvåspaltiga grupper med prickade linjer hos HairbyKiiba, prisbricka med "30 min" och prickade linjer hos RS Barber och tvåspaltig lista hos Salong Drottninggatan. Kafé Karsbjer och Bai Cha har inga priser och använder bara hero-komponenten.

| Sida | Layoutidé i variant 2 |
| --- | --- |
| Kafé Karsbjer | Minimalist Hero: mörk roster med smörgul cirkel, bild i 66 %, tre rader Bree Serif till höger, nederrad Instagram + Google Maps, "Wadköping, Örebro". Efter hero: smörgul "I disken", tre bilder, lingonröd "Om" med stort betyg, mörk "Hitta hit" |
| Bai Cha | Minimalist Hero: mint med mangogul cirkel, bild i 68 %, fyra rader Baloo 2 till höger, nederrad Foodora + Instagram, "Krämaren, Örebro". Efter hero: mörk dryckesmeny, korall "Om", förskjuten 4-bildsrad, mörk "Hitta hit" med mint-tabell |
| HairbyKiiba | Minimalist Hero: rosabeige med taupefärgad cirkel, bild i 64 % och bildtext under, tre rader Bodoni Moda till höger, nederrad Instagram + Bokadirekt, "Trädgårdsgatan 22B, Örebro". Efter hero: Lookbook först i tolv kolumner, mörk prislista med prickade linjer, stort citat, rosabeige "Hitta hit" med entréfoto |
| RS Barber | Svart-vit-röd affisch med svart sidhuvud och Minimalist Hero: kolsvart med röd cirkel, bild 5/4 i 72 % och bildtext, två rader versal Big Shoulders "KLIPPNING & SKÄGG" till höger, nederrad Instagram + Bokadirekt + Google Maps, "Jakobsgatan 23B, Örebro". Efter hero: vit prisbricka, varmgrå "Om" med två betyg, ljust galleri, röd "Hitta hit" |
| Salong Drottninggatan | Svart skylt-sidhuvud och Minimalist Hero: buttergul med svart cirkel, bild 3/4 i 62 % och bildtext, två rader Rokkitt till höger, nederrad Instagram + Bokadirekt + Google Maps, "Drottninggatan 21, Örebro". Efter hero: mörk prislista med prickade linjer, buttergul "Om", ljust kontaktblad, mörk "Hitta hit" med buttergul öppettidsbricka |

På mobil har varje v2-sida en ren hero med rubrik, kort mening, en knapp och bild. Snabbvalsraden och "Till toppen" fungerar som i den nuvarande versionen. Utan JavaScript visas menyn som en synlig lista. Alla v2-sidor har `noindex, nofollow`, unik titel och beskrivning (med "(variant 2)") och `canonical` mot sin egen `/v2/`-adress. `sitemap.xml` är oförändrad.

## Logotyper

- **Kafé Karsbjer:** textordbild i Bree Serif med platsraden Wadköping.
- **Bai Cha:** textordbild i Baloo 2 med platsraden Örebro.
- **HairbyKiiba:** bolagets egen logotyp, `hairbykiiba-dark.webp` på ljus botten.
- **RS Barber:** bolagets egen logotyp, `rs-barber-light.webp` på mörk botten.
- **Salong Drottninggatan:** utsnitt av butiksskylten från fasadfotot, `salong-skylt.webp`.

## Innehåll

- **Kafé Karsbjer:** kända varor utan priser. Sidan skriver att priser står i disken.
- **Bai Cha:** kända drycker från Foodora och länk dit. Leveranspriser visas inte och blandas inte med butikspriser.
- **HairbyKiiba:** priser från Bokadirekt, riktigt citat från Kiiba och betyg i Om Kiiba, lookbook med fem bilder och öppettider i besökssektionen.
- **RS Barber:** pristavla i hero med klippning 250 kr och klippning + skägg 300 kr; öppettider i snabbfakta och besökssektionen.
- **Salong Drottninggatan:** alla tio tjänster med priser från Bokadirekt, Om salongen med Rawa-raden och båda betygen, galleri och besöksinformation.

Inga recensionstexter visas. Bara aggregerat betyg med källa och länk. Inga påhittade priser, tider, telefonnummer, omdömen eller logotyper.

## Typografi och avstånd

Varje sida har egna CSS-variabler för typstorlekar och avstånd. Inga Tailwind-standardvärden. Rubriker använder `clamp()` och egna skalor. Brödtext ligger på 17–20 px med radavstånd 1.45–1.65.

Alla bolagssidor har en rad snabbfakta i hero (Öppet, Adress, Telefon och Boka/Hitta hit/Beställ) i sidans egen stil. Sidorna har olika rytm: Kafé Karsbjer har varugrupper i disken och en enkel öppettidstabell i besökssektionen, Bai Cha har en lös kategorilista och ett tvåkolumnigt fotogalleri, HairbyKiiba har en grupperad prislista och en lookbook i tre kolumner, RS Barber har en pristavla och ett galleri i tre kolumner och Salong Drottninggatan har en tvåkolumnig prislista och ett eget galleri. Rubrikerna är skrivna för varje firma, till exempel "Hitta till bagarstugan", "Hitta till Krämaren", "Hitta till FRISÖR&CO", "Hitta till Jakobsgatan" och "Hitta till Drottninggatan".

På mobil (max 768 px) har alla sidor en lugnare första skärm i en `@media (max-width: 768px)` sist i CSS:en: rubrik, kort ingress, en tydlig huvudknapp och snabbfakta som tre enkla rader (Öppet, Adress, Telefon) utan rutor eller linjer. Den fjärde snabbfaktarutan och den sekundära textlänken i hero är dolda på mobil eftersom innehållet finns i knappen, menyn eller längre ner på sidan. Brödtext 16 px med radavstånd 1,55, ingress 17 px, h1 cirka 33–35 px, h2 26 px, h3 18 px och etiketter och metatexter 14 px. Sidopadding 20 px. Hero-bilderna är full innehållsbredd med beskurna proportioner (Kafé Karsbjer 4/3, Bai Cha, RS Barber och HairbyKiiba 16/10, Salong Drottninggatan 5/4 med `object-position: center top`). De fem bolagssidorna har en fast snabbvalsrad längst ner (`.mobile-bar`, `display: none` på datorn, rollen `group` med `aria-label="Snabbval"`): två 48 px-knappar i sidans färger med sidans viktigaste handlingar (Vägbeskrivning + Ring, Se menyn + Ring, Boka tid + Skicka SMS eller Boka tid + Ring). Raden är 70 px hög, har `env(safe-area-inset-bottom)` och göms under 300 px. Sidfoten syns ovanför raden. Prislistor har tunna avdelarlinjer, textlänkarna i "Hitta"-sektionerna är 48 px rader med pil, Kafé Karsbjers story-foton har samma höjd och Bai Chas drycker är kategorichips i två kolumner. Öppettiderna bryts bara mellan dag och tid. RS Barber använder normal skrift på mobil utom H1, och pristavlan har tunna linjer. Logotypen eller ordbilden länkar till toppen av sidan (`#topp`). Längst ner finns länken "Till toppen" med uppåtpil och 48 px höjd, dold på datorn. Enligt Figma-guiden för mobil webbdesign är hierarkin, radlängden, tryckytorna, navigeringen och sektionsindelningen redan tydliga. Layouten över 768 px är oförändrad. På mobil är Bai Chas fotogalleri, HairbyKiibas lookbook och gallerierna hos RS Barber och Salong Drottninggatan två kolumner i stället för en lång kolumn. På bred skärm är Bai Chas fotogalleri 2×2 med 4:5-bilder så att bilderna inte förstoras. Inga versala småetiketter finns kvar; platsrader, hero-fakta och citatets namn står i normal skrift. Kafé Karsbjer, RS Barber och Salong Drottninggatan har bildtext under hero-fotot. Rubriker använder `text-wrap: balance` och brödtext `text-wrap: pretty`. Länkar och knappar har en kort färgövergång på 0,18 s. `prefers-reduced-motion` stänger av alla övergångar och all animation.

## Sök och delning

- Varje sida har unik `title` och meta description, `canonical` mot sin egen adress, `og:locale` sv_SE, `og:site_name`, Open Graph och Twitter-kort (`summary_large_image`).
- `public/sitemap.xml` innehåller översikten och fem sidor. `public/robots.txt` pekar på sitemap.xml. 404 är inte med i sitemap.
- JSON-LD är ett `LocalBusiness`-objekt per sida med `Bakery`, `CafeOrCoffeeShop`, `HairSalon` eller `BarberShop`. Bara verifierade fält är med: namn, adress, telefon, bild, karta och `sameAs`. Öppettider, betyg och priser är utelämnade eftersom tiderna inte är bekräftade av ägarna.
- Sidorna fortsätter att ha `noindex, nofollow`.

## Tillgänglighet

- Kontrast: alla textpar är mätta mot WCAG AA (≥ 4,5:1). Stora rubriker och stora prissiffror får använda 3:1.
- Fokusram: 3 px med 3 px offset. Ringen har alltid minst 3:1 mot ytan bakom och byter färg mot sektionens bakgrund: ljus ring på mörka ytor, mörk ring på ljusa och färgade ytor.
- Fristående textlänkar (telefon, karta, Instagram, betyg) har min-höjd 44 px.
- Externa länkar öppnas i ny flik med `rel="noopener noreferrer"` och skärmläsartext.
- `prefers-reduced-motion` stänger av mjuk scrollning.
- Alla interna ankare har ett mål på sidan.
- Hamburgermenyn: knappen 48×48 px med skärmläsartext, `aria-expanded` och `aria-controls`, stängs med klick utanför, Escape och länkval, och går att använda med tangentbord. Med JavaScript avstängt visas menyvalen som en synlig lista.

## Kontroller

- `npm run check` – Astro och TypeScript (strict).
- `npm run build` och `node tools/fakta-kontroll.mjs` i repo-roten – fakta, noindex, basadresser, interna ankare, länkar, OG-bilder 1200×630, sidfot, canonical, og:locale, og:site_name, Twitter-kort, JSON-LD-fält utan öppettider/betyg, inline-skript och meny (`button.menu-toggle` med `aria-expanded`/`aria-controls` och `nav#meny`), srcset/sizes/preloads, sitemap/robots, 404-länkar, förbjudna ord och em dashes.
- axe-core (WCAG 2.0/2.1/2.2 A och AA) körd mot alla fem sidor, översikten och 404 vid 320, 360, 375, 390, 430, 768 och 1440 px samt med menyn öppen vid 360, 390 och 768 px med 0 fel. På mobil (max 768 px) visar hero på bolagssidorna bara rubrik, en kort mening, en huvudknapp och bild; snabbfakta, bildtext och RS Barbers pristavla (efter bilden) hanteras i mobil-CSS:en.
- Mobil 320, 360, 375, 390, 430 och 768 px samt 1440 px utan horisontell överflytning och utan brutna bilder. 195 px (200 % sidzoom) och 390 px + 200 % textzoom utan överflytning. Snabbvalsraden syns på mobil (flex, två 48 px-knappar med 10 px mellanrum) och är dold på 1440 px. Logotypen länkar till `#topp` och länken "Till toppen" längst ner är 48 px hög på mobil och dold på 1440 px.
- Fokusringar och träffytor kontrollerade med tangentbordsnavigering i Playwright: alla fokuserbara element har synlig ring med minst 3:1 mot underlaget och alla träffytor är minst 44×44 px.
- Hamburgermenyn kontrollerad i Playwright: Enter/Space öppnar, Tab går in i menyn, Escape stänger och sätter fokus tillbaka på knappen, klick utanför och länkval stänger, och med JavaScript avstängt är menyvalen synliga och minst 44 px höga.
- OG-bilder 1200×630 i `public/og/` för fem sidor, översikt och 404 (egen bild).
- Prestandamätning i Playwright med mobil emulering (360×800, DPR 2, 4× CPU, 150 ms RTT, 1,6 Mbit/s): LCP och CLS mätta per sida. Se `STATUS.md`.
- Variant 2 är kontrollerad med samma `fakta-kontroll` (alla 13 HTML-filer) och med axe 0 fel vid 390 och 1440 px samt med menyn öppen vid 390 px, ingen horisontell överflytning vid 320–1440 px eller 390 px + 200 % textzoom, och fungerande meny med och utan JavaScript.
- `tools/build-responsive.mjs` skapar och uppdaterar WebP-varianterna i `public/images/` och `public/logos/`.
