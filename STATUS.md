# Status 18 december 2026

## Live

Alla fem sidor, översikten och 404 ligger på samma adresser under `https://jacof3412443.github.io/orebro-demos/`. Sidorna har `noindex, nofollow`. Inget är skickat till bolagen. Senaste publiceringen är runda 25: Minimalist Hero i hero-sektionen på alla fem v2-sidor. Den nya varianten ligger under `https://jacof3412443.github.io/orebro-demos/v2/` med undersidor `/v2/kafe-karsbjer/`, `/v2/bai-cha/`, `/v2/hairbykiiba/`, `/v2/rs-barber/` och `/v2/salong-drottninggatan/`. Den nuvarande versionen, `/`, `/404.html`, `sitemap.xml` och `robots.txt` är oförändrade. Senaste sajtcommit är `5f9a03bfff27648c5addc711a5648fd787dddc17` (Minimalist Hero på v2-sidorna, runda 25). Alla nya sidor matchar GitHub Pages byte för byte och den nuvarande versionen är också byte för byte oförändrad live. Publiceringscommiten `43fd2adfe3647d257e4c8ee6f5c9b99efa80190a` tar bort det tillfälliga importflödet; dokumentcommitar efter den ändrar bara dokumentationen.

## Sammanfattning för morgonrapporten

### Vad som ändrades per sida, runda 1–11
- **Kafé Karsbjer:** Egen linne-, roströd- och lingonpalett med Bree Serif och Karla. Hero med kanelbulle och kaffe, varugrupper i disken utan priser, bildtexter i storyn, öppettider som tabell och omdelen kortad. Runda 11: platsraden och hero-fakta i normal skrift i stället för versala småetiketter.
- **Bai Cha:** Egen mörkgrön, mint och mangopalett med Baloo 2 och Asap. Drycker från Foodora utan leveranspriser, betyg med källa, omdel och adress. Mobil navigering 3 + 2, mobil fotogrid i två kolumner. Runda 11: platsraden i normal skrift, skarp 2×2-fotogrid på bred skärm och rubrikstorlek så att "Drottninggatan 27" inte lämnar "27" ensam.
- **HairbyKiiba:** Egen sten-, espresso- och rosabeigepalett med Bodoni Moda och Jost. Priser och tider från Bokadirekt, riktigt citat från Kiiba, lookbook med fem bilder, boknings- och SMS-rad. Mobil lookbook i två kolumner. Runda 11: citatets namn i normal skrift och skarpare bildvariant i lookbooken.
- **RS Barber:** Egen varm kolsvart, korall och röd palett med Big Shoulders Display och IBM Plex Sans. Pristavla i hero, galleri, betyg från Bokadirekt och Google, erfarenhet och tjänster. Mobil navigering 2 + 2, mobil galleri i två kolumner. Runda 11: inga ändringar, bara kontrollerad.
- **Salong Drottninggatan:** Egen skyltsvart, papper och buttergul palett med Rokkitt och Cabin. Tio tjänster från Bokadirekt, Rawa-raden, betyg från Bokadirekt och Google, galleri. Mobil navigering 2 + 2, mobil galleri i två kolumner. Runda 11: mindre hero-rubrik under 380 px så att 320 px inte får horisontell överflytning.
- **Översikten och 404:** Enkel dokumentlayout med Bree Serif-rubrik på översikten och 404, verifierade öppettider per rad, länkar till alla sidor och samma korta sidfot. Runda 11: inga ändringar, bara kontrollerad.

### Runda 12 i korthet
- **Alla fem bolagssidor:** skydd för textzoom 200 %: text och rutnät får krympa och bryta ord i stället för att ge horisontell överflytning. Bai Cha, RS Barber och Salong Drottninggatan har fått flexibla navkolumner; RS Barber och Salong Drottninggatan kan bryta pristavla och prislista på ny rad. 390 px + 200 % textzoom är nu ren på alla sju sidor.
- **RS Barber:** galleri bild 1 visas i 376 px på bred skärm, 541 px på tablet och 343 px på mobil, så den inte förstoras. Bilden står kvar först. Pristavlan har `role="group"` för giltig `aria-label`.
- **W3C HTML-validator:** alla sju sidorna utan fel och varningar.
- **MORGONRAPPORT.md:** skriven för Alvin med live-URL:er, det unika per sida, Slop Score, kontroller och beslut som behövs.

### Runda 13 i korthet
- **Inga ändringar i sidorna:** hero-rubriker, första skärmen på mobil, bildskärpa, bildbeskärning, avstånd och sidfot granskades på nytt. Inga verkliga svagheter hittades och strukturen är oförändrad.
- **Delningsbilder:** alla sju OG-bilder är 1200×630 och visar firmanamn eller sidtitel. Översikten och 404 har egna bilder. JSON-LD och fakta kontrollerade igen; inga påhittade fakta.
- **Slutkontroll live:** alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar, `npm run check` 0 fel och `fakta-kontroll` 0 fel.
- **MORGONRAPPORT.md:** kontrollerad mot dagens läge och uppdaterad med slutresultatet.

### Runda 14 i korthet
- **Favicon och apple-touch-icon:** alla sju sidor har egen favicon i SVG och apple-touch-icon i 180×180 PNG. Monogrammen är gjorda i sidans eget rubriktypsnitt och färg: K (Karsbjer), B (Bai Cha), H (HairbyKiiba), RS (RS Barber), S (Salong Drottninggatan), Ö (översikten) och 404 (404). Länkade i `<head>` på alla sidor.
- **Färsk granskning:** tre verkliga svagheter åtgärdade. Salong Drottninggatans hero-rubrik bröt ordet "Drottninggatan" vid 1440 px; rubrikens maxstorlek är sänkt så ordet håller ihop. RS Barbers galleri hade en tom ruta; de två nedersta bilderna är nu centrerade. HairbyKiibas logotyp är större i sidhuvudet (74 px desktop, 54 px mobil).
- **Omdömescitat:** `UNDERLAG.md` har inga verifierade korta citat ur Google-omdömen. Inga citat är tillagda.
- **Slutkontroll live:** alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar, `npm run check` 0 fel och `fakta-kontroll` 0 fel.

### Runda 15 i korthet
- **Mobilbesökargranskning:** alla sidor, knappar och länkar genomgångna. Alla externa länkar svarar 200 (även Foodora nu), telefon- och SMS-länkar pekar rätt, alla interna ankare har mål. Tonen är konsekvent, firmanamnen stämmer och priser och tider stämmer inom varje sida.
- **Översikten:** kompletta öppettider för Bai Cha (mån–fre 10–19, lör 10–17, sön 11–17), HairbyKiiba (mån–tors 10–17, fre 10–18, lör 12–18) och Salong Drottninggatan (mån–fre 10–18, lör 10–16). Tiderna får bryta rad i stället för att överflyta.
- **Bai Cha:** hero visar nu även lör 10–17 och sön 11–17.
- **Slutkontroll live:** alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar, `npm run check` 0 fel och `fakta-kontroll` 0 fel.

### Runda 16 i korthet
- **Blintest:** en färsk granskare tittade bara på skärmbilder av alla sidor (390 och 1440 px) utan kod och utan chatt. Alla fem bolagssidor bedömdes se ut som riktiga småföretag i Örebro och inte som AI-byggda. Det enda som avslöjade demo var de avsiktliga demotexterna i sidfoten, översiktens titel och 404:ans text. Inga visuella svagheter åtgärdades.
- **Överlämningsguide:** `README.md` har nu en steg-för-steg-guide för Alvin: välja sida, sätta kundens domän, ta bort `noindex, nofollow`, byta sidfot, lägga in kundens bilder och köra `build-responsive.mjs`, uppdatera fakta, bygga och kontrollera, publicera och stämma av med ägaren.
- **Slutkontroll live:** alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar, `npm run check` 0 fel och `fakta-kontroll` 0 fel.

### Runda 19 i korthet
- **Bara mobilen (max 768 px):** text, rubriker, avstånd, kort och knappar är mindre och tightare. Datorlayouten över 768 px är oförändrad.
- **Hero:** snabbfakta i två kolumner står före hero-bilden på mobil, så Öppet, Adress, Telefon och Boka/Hitta hit/Beställ syns på första skärmen. Bilden är mindre och centrerad.
- **Behållet:** hamburgermenyn i övre högra hörnet, samma ordning på sektionerna, samma fakta, priser, färger och typsnitt. Inga nya fakta.
- **Kontroller:** se runda 19 nedan.

### Runda 20 i korthet
- **Lugnare första skärm (max 768 px):** hero har rubrik, kort ingress, en tydlig huvudknapp och tre enkla snabbfakta-rader (Öppet, Adress, Telefon). Den fjärde rutan (Boka/Hitta hit/Beställ) och den sekundära textlänken i hero är dolda på mobil eftersom samma sak finns i knappen eller längre ner.
- **Mindre versaler och färre linjer:** RS Barber använder normal skrift på mobil för allt utom H1, och underraden "30 min" är dold. Snabbfakta, prislistor, öppettider och foton har färre ramar och linjer; betygskortet hos Kafé Karsbjer är ren text på mobil.
- **Större bilder blir mindre:** hero-bild och innerbilder är mindre och centrerade, och hero-bilden ligger efter snabbfakta och pris på RS Barber.
- **Kontroller:** se runda 20 nedan.

### Runda 21 i korthet
- **Mobilgenomgång i 375, 390 och 430 px:** alla sju sidor öppnade och helsidesbilder granskade före ändringarna. Fynden: trånga prislistor utan luft, lösa textlänkar i "Hitta"-sektionerna, långa ordlistor hos Kafé Karsbjer och Bai Cha, ojämna story-foton med ordklyvning, RS Barbers logga centrerad, små 13 px-texter och små knappar.
- **Snabbvalsrad längst ner på de fem bolagssidorna (max 768 px):** två fasta knappar med sidans viktigaste handlingar: Karsbjer Vägbeskrivning + Ring, Bai Cha Se menyn + Ring, HairbyKiiba Boka tid + Skicka SMS, RS Barber Boka tid + Ring, Salong Drottninggatan Boka tid + Ring. Samma URL:er som sidans övriga knappar. Raden göms under 300 px så att 200 % sidzoom inte får överflytning.
- **Hero och typografi:** hero-bilderna är nu full innehållsbredd med beskurna proportioner. Brödtext 16 px/1,55, ingress 17 px, h1 cirka 33–35 px, h2 26 px, h3 18 px och etiketter 14 px (inte 13 px). Sidopadding 20 px.
- **Prislistor och länkar:** HairbyKiiba, Salong Drottninggatan och RS Barber har luftigare prislistor med tunna avdelarlinjer. Kafé Karsbjers "I disken" är en kompakt inline-lista. Bai Chas drycker är kategorichips och ett tvåkolumnsrutnät. Alla textlänkar i "Hitta"-sektionerna är 48 px rader med pil. Story-fotona hos Karsbjer har samma höjd. Öppettiderna bryts bara mellan dag och tid.
- **Sidhuvud och översikt:** RS Barbers logga är vänsterjusterad, HairbyKiiba 48 px och Salong Drottninggatan 42 px. Menypanelen är bredare. Översikten och 404 har större radavstånd och 14 px-metatexter.
- **Behållet:** varje sidas stil, färger och typsnitt. Datorlayouten över 768 px är oförändrad.
- **Kontroller:** se runda 21 nedan.

### Runda 22 i korthet
- **Underlag:** Figma-guiden "Mobile website design: 10 inspiring examples + best practices" lästes och jämfördes med de fem bolagssidorna i 375, 390 och 430 px. Tydlig hierarki, läsbar text, lagom radlängd, tryckytor, enkel navigering, tydliga sektioner, snabbvalsrad, hamburgermeny och inga pop-ups var redan uppfyllda.
- **Loggan länkar till toppen:** logotypen eller ordbilden på alla fem bolagssidor länkade till `#innehall` trots skärmläsartexten "till toppen av sidan". Nu länkar den till `#topp` och `<body id="topp">` är målet. Datorlayouten är oförändrad.
- **Till toppen längst ner (max 768 px):** ny textlänk med uppåtpil i sidans färg, 48 px hög, före sidfoten och utanför `<footer>` så att sidfoten bara har demoraden. Dold på datorn.
- **Mer mellanrum i snabbvalsraden:** gapet mellan de två fasta knapparna är 10 px i stället för 8 px. Knapparna är kvar på 48 px och raden ryms på 320 px.
- **Behållet:** ingen text, inga priser, inga tider, ingen datorlayout och inga färger eller typsnitt är ändrade.
- **Kontroller:** se runda 22 nedan.

### Runda 23 i korthet
- **Hero på mobil (max 768 px):** Alvin tyckte att det första man ser hade för mycket information och kändes rörigt. På alla fem bolagssidor visar hero nu bara ordbild eller logga, rubrik, en kort mening, en tydlig huvudknapp och hero-bilden. Snabbfakta, hero-bildens bildtext och den sekundära textlänken är dolda på mobil. RS Barbers pristavla är flyttad efter hero-bilden. Fakta, priser och öppettider finns kvar i "Hitta hit"-sektionen och efter bilden.
- **Kortare ingresser:** Kafé Karsbjer "Bagarstuga med bullar, bakverk och kaffe.", Bai Cha "Örebros första bubble tea-café. Sedan 2020.", HairbyKiiba "Frisör på Trädgårdsgatan 22B, inne hos FRISÖR&CO.", RS Barber "Skäggtrim och rakning på Jakobsgatan 23B." Salong Drottninggatan har kvar "Barbershop och frisör på Drottninggatan 21."
- **Behållet:** varje sidas stil, färger och typsnitt, alla fakta, priser och tider, övriga sektioner och datorlayouten (snabbfakta, pristavla och bildtexter syns på datorn).
- **Kontroller:** se runda 23 nedan.

### Runda 24 i korthet
- **Variant 2:** fem nya bolagssidor under `/v2/<slug>/` och en ny översikt `/v2/`. Sidorna har en helt ny layoutidé jämfört med den nuvarande versionen, men samma fakta, priser, öppettider, adress, bilder, logga och stilfärger. Den nuvarande versionen, startsidan, 404 och sitemap är oförändrade.
- **Exakt två komponenter från 21st.dev:** Craft Hero (site section från 21st.dev community sites, `www.craft.do/01-section`) till hero-sektionen och Restaurant Menu Block (`olewandowski1/menu-1`, id 27052) till priser på HairbyKiiba, RS Barber och Salong Drottninggatan. Kafé Karsbjer och Bai Cha har inga priser och använder bara hero-komponenten. Formen är återanvänd med varje bolags egna färger, typsnitt och text; ingen kod är hämtad från någon annan komponent.
- **Nya layoutidéer:** Karsbjer är en centrerad affisch med mörk scen, smörgul "I disken", tre bilder, lingonröd "Om" och mörk "Hitta hit". Bai Cha har ljus cream-bas, mint hero-scen, mörk dryckesmeny, korall "Om", förskjuten 4-bildsrad och mörk "Hitta hit" med mint-tabell. HairbyKiiba har rosabeige hero-scen, Lookbook först i tolv kolumner, mörk prislista, stort citat och rosabeige "Hitta hit". RS Barber är en svart-vit-röd affisch med svart sidhuvud, stor versal hero, vit prisbricka, varmgrå "Om", ljust galleri och röd "Hitta hit". Salong Drottninggatan har svart skylt-sidhuvud, buttergul hero-scen, mörk prislista, buttergul "Om", ljust kontaktblad och mörk "Hitta hit".
- **Mobil:** ren hero med rubrik, kort mening, en knapp och bild, hamburgermeny uppe till höger, snabbvalsrad längst ner och "Till toppen". Ingen horisontell överflytning vid 320–1440 px eller vid 390 px med 200 % textzoom. Fungerar utan JavaScript.
- **Kontroller:** se runda 24 nedan. `fakta-kontroll.mjs` kontrollerar nu alla 13 HTML-filer, och sitemap är oförändrad med sex adresser.

### Runda 25 i korthet
- **Hero på alla fem v2-sidor:** Craft Hero är utbytt mot Minimalist Hero av ravikatiyar162 (https://21st.dev/@ravikatiyar162/components/minimalist-hero, id 4582). Formen är komponentens: liten text och knapp till vänster, bild över en stor färgad cirkel i mitten, stor rubrik i staplade rader till höger och en nederrad med länkar till vänster och ort till höger. Varje sida har sina egna färger, typsnitt och text. Entrén är en mjuk CSS-animation som stängs av vid `prefers-reduced-motion`.
- **Mobil (max 768 px):** ren hero med rubrik, kort mening, en knapp och bild. Nederraden, bildtexten och textlänken är dolda. Hamburger­meny, snabbvalsrad och "Till toppen" är oförändrade.
- **Behållet:** exakt två komponenter från 21st.dev: Minimalist Hero till hero och Restaurant Menu Block (`olewandowski1/menu-1`, id 27052) till priser hos HairbyKiiba, RS Barber och Salong Drottninggatan. Resten av sidorna, menyn, snabbvalsraden, "Till toppen", fakta, priser, tider, bilder, loggor och stilfärger är oförändrade. Den nuvarande versionen, startsidan, 404, sitemap och robots är oförändrade.
- **Kontroller:** se runda 25 nedan.

### Kvarvarande frågor
- Alla uppgifter (tider, telefonnummer, priser, adresser och omdömen) behöver bekräftas av respektive ägare innan sidorna visas. Se `UNDERLAG.md`.
- Kafé Karsbjer: priser står i disken och är inte publicerade; telefonnummer och tider behöver stämma med verksamheten.
- Bai Cha: Foodora-kategorierna är en ögonblicksbild; butikspriser och leveranspriser är skilda åt och behöver stämmas av.
- HairbyKiiba: kampanjpriser gäller till 31 december 2026 enligt Bokadirekt och behöver uppdateras efter det.
- RS Barber: skäggtrim och rakning visas utan pris; ägaren behöver bekräfta pris och tider.
- Salong Drottninggatan: tio tjänster och priser från Bokadirekt behöver stämmas av mot salongen.
- Logotyp- och bildrättigheter behöver kontrolleras med bolagen.
- Ingen ny Slop Score-mätning är gjord efter runda 8. Runda 9, 10 och 11 är egna granskningar utan ny mätning.
- RS Barbers galleri bild 1 har låg upplösning i källan (541 px). Den visas nu i 376 px på bred skärm, 541 px på tablet och 343 px på mobil så att den inte förstoras. Nytt originalfoto från bolaget behövs för ännu skarpare version.

## Slop Score från Alvins mätning (17 december, 01:50)

- Kafé Karsbjer: 0 %, Handmade, "No trace of AI".
- Bai Cha: 3 %, Handmade (ner från 11 %). 1 tecken: "Cards with a colored stripe".
- HairbyKiiba: 0 %, Handmade, "No trace of AI".
- RS Barber: 1 %, Handmade (ner från 4 %). 1 tecken: "Dark mode with dim gray text".
- Salong Drottninggatan: 0 %, Handmade, "No trace of AI".
- Översikten `/`: 18 %, bandet "Has taste". 1 tecken: "The usual typeface".

Alla tre tecknen är åtgärdade i runda 8. Runda 9 är en hantverksrunda utan ny mätning. Runda 10 är en visuell och språklig finslipning utan ny mätning. Runda 11 är en sista granskning och test av kantfall, också utan ny mätning. Runda 12 är små säkra förbättringar av kantfall, bild och HTML, utan ny mätning. Runda 13 är en sista puts- och slutkontroll utan ny mätning. Runda 14 lägger till egna favicons och apple-touch-icons och åtgärdar tre fynd från en färsk granskare, utan ny mätning. Runda 15 är en mobilbesökargranskning med kompletta öppettider i översikten och Bai Chas hero, utan ny mätning. Runda 16 är ett blintest och en överlämningsguide, utan ny mätning. Runda 17 är en städning och slutkontroll, runda 18 är en meny- och uppläggsrunda, runda 19 är en mobilanpassning, runda 20 är en mobilrensning, runda 21 är en mobilgenomgång, runda 22 är en figma-anpassning, runda 23 är en enklare hero på mobil, runda 24 är variant 2 med ny layout och runda 25 är Minimalist Hero i hero på v2-sidorna, alla utan ny mätning. Ingen ny mätning är gjord av oss. Inga uppgifter ligger på mätningen.

## Runda 25 – publicerad (Minimalist Hero i hero på v2-sidorna)

- **Vad som är nytt:** hero-sektionen på alla fem v2-sidor är utbytt från Craft Hero till **Minimalist Hero** av ravikatiyar162 (https://21st.dev/@ravikatiyar162/components/minimalist-hero, id 4582). Koden är komponentens egen publika CDN-fil (`https://cdn.21st.dev/ravikatiyar162/minimalist-hero/code.1753540591459.tsx`) och är översatt till ren HTML och CSS i varje sida. Komponentens npm-beroenden (lucide-react, framer-motion) används inte: entrén är CSS-keyframes (`hero-rise`, `hero-disc-in`) som stängs av av den befintliga regeln för `prefers-reduced-motion`.
- **Formen per sida:** liten ingress och knapp till vänster, bilden centrerad över en stor cirkel i mitten, stor rubrik i staplade rader till höger och en nederrad med sociala länkar till vänster och ort till höger. Desktop: tre kolumner med höjd `min-height: calc(100svh - 5.5rem)`. Kafé Karsbjer: smörgul cirkel på mörk roster, Bree Serif `clamp(3rem, 5.6vw, 5.3rem)` i raderna "Fika och" / "nybakat" / "i Wadköping", bilden kvadratisk i 66 %, nederrad Instagram + Google Maps och "Wadköping, Örebro". Bai Cha: mangogul cirkel på mint, Baloo 2 `clamp(2.5rem, 4.2vw, 3.85rem)` i "Bubble" / "tea på" / "Drottninggatan" / "27", bilden kvadratisk i 68 %, nederrad Foodora + Instagram och "Krämaren, Örebro". HairbyKiiba: taupefärgad cirkel på rosabeige, Bodoni Moda `clamp(2.9rem, 5.2vw, 4.9rem)` i "Färg och" / "balayage" / "i Örebro", bilden kvadratisk i 64 %, bildtexten kvar under cirkeln, nederrad Instagram + Bokadirekt och "Trädgårdsgatan 22B, Örebro". RS Barber: röd cirkel på kolsvart, Big Shoulders Display versal `clamp(4rem, 8.4vw, 7.8rem)` i "KLIPPNING" / "& SKÄGG" med korallfärgat `&`, bilden 5/4 i 72 %, bildtexten kvar, nederrad Instagram + Bokadirekt + Google Maps och "Jakobsgatan 23B, Örebro". Salong Drottninggatan: svart cirkel på buttergul, Rokkitt `clamp(2.8rem, 4.8vw, 4.35rem)` i "Salong" / "Drottninggatan", bilden 3/4 i 62 % med `object-position: center top`, bildtexten kvar, nederrad Instagram + Bokadirekt + Google Maps och "Drottninggatan 21, Örebro".
- **Mobil (max 768 px):** hero är ren med rubrik (raderna flyter ihop till en text), kort mening, en helbredds­knapp och bilden i en cirkel. Textlänken, bildtexten och nederraden är dolda. Hamburgermenyn uppe till höger, snabbvalsraden längst ner och "Till toppen" är oförändrade. Hero-annimationen stängs av på `.hero-copy` och hela hero är dold i ett enda flöde utan `min-height`.
- **Behållet:** exakt två komponenter från 21st.dev: Minimalist Hero (ravikatiyar162, id 4582) till hero och Restaurant Menu Block (`olewandowski1/menu-1`, id 27052) till priser hos HairbyKiiba, RS Barber och Salong Drottninggatan. Kafé Karsbjer och Bai Cha använder bara hero-komponenten. Övriga sektioner, meny, snabbvalsrad, "Till toppen", fakta, priser, tider, adress, bilder, loggor och stilfärger är oförändrade. Den nuvarande versionen, `/`, `/404.html`, `sitemap.xml` och `robots.txt` är oförändrade.
- **Kontroller:** `npm run check` 0 fel/0 varningar/0 tips, `npm run build` 13 sidor, `fakta-kontroll` 0 fel. Lokalt: alla fem v2-sidor med skärmbilder vid 1440, 1024, 768, 390 och 320 px granskade; ingen horisontell överflytning vid 320, 360, 375, 390, 430, 768, 820, 1024, 1280 och 1440 px eller vid 390 px med 200 % textzoom; rubriken går aldrig utanför innehållsbredden; mobil hero visar bara rubrik, mening, en knapp och bild (textlänk, bildtext och nederrad dolda); nederrad synlig på 1440 px; snabbvalsrad och "Till toppen" oförändrade; meny öppnas och stängs med Escape; med JavaScript avstängt syns hero, knappen och snabbvalsraden. axe-core: 0 fel i hero och 0 kontrastfel; vid 390 px finns bara två måttliga landmark-notiser utanför hero (`.to-top`-raden och snabbvalsraden, samma struktur som i den nuvarande versionen) och vid 1440 px 0 fel. Live: alla sex v2-adresser svarar 200 och matchar lokala `site/dist` byte för byte; den nuvarande versionen, 404 och `sitemap.xml` är byte för byte oförändrade; `.github/workflows` innehåller bara `deploy.yml`. Inget är skickat till bolagen.

## Runda 24 – publicerad (variant 2 med ny layout)

- **Vad som är nytt:** en helt ny variant av de fem bolagssidorna under `/v2/kafe-karsbjer/`, `/v2/bai-cha/`, `/v2/hairbykiiba/`, `/v2/rs-barber/` och `/v2/salong-drottninggatan/`, plus översikten `/v2/`. Översikten länkar till alla fem nya sidor och till den nuvarande versionen av varje sida. Den nuvarande versionen, `/`, `/404.html`, `sitemap.xml` och `robots.txt` är oförändrade.
- **Behållet:** varje bolags fakta, priser, öppettider, adress, bilder, logga, typsnitt och stilfärger. Sidorna har samma meny (grupperna "På sidan", "Kontakt" och "Jämför"), samma snabbvalsrad och samma "Till toppen"-länk som i den nuvarande versionen.
- **21st.dev (exakt två komponenter):** **Craft Hero** (site section från 21st.dev community sites, `www.craft.do/01-section`) används till hero-sektionen: en färgad scen med centrerad rubrik och knapp, en bild som reser sig ur scenen med negativ marginal och dekorativa block i hörnen (dolda på mobil). **Restaurant Menu Block** (`olewandowski1/menu-1`, id 27052) används till priser: tvåspaltiga grupper med prickade linjer hos HairbyKiiba, prisbricka med "30 min" och prickade linjer hos RS Barber och tvåspaltig lista hos Salong Drottninggatan. Kafé Karsbjer och Bai Cha har inga priser och använder bara hero-komponenten. Inga andra komponenter är hämtade eller använda.
- **Nya layoutidéer per sida:** Kafé Karsbjer: mörk scen, smörgul "I disken", tre bilder, lingonröd "Om" och mörk "Hitta hit". Bai Cha: ljus cream-bas, mint hero-scen, mörk dryckesmeny, korall "Om", förskjuten 4-bildsrad och mörk "Hitta hit" med mint-tabell. HairbyKiiba: rosabeige hero-scen, Lookbook först, mörk prislista med prickade linjer, stort citat och rosabeige "Hitta hit" med entréfoto. RS Barber: svart sidhuvud med vit logga, svart hero-scen med stor versal Big Shoulders-rubrik, vit prisbricka, varmgrå "Om", ljust galleri och röd "Hitta hit". Salong Drottninggatan: svart skylt-sidhuvud, buttergul hero-scen, mörk prislista, buttergul "Om", ljust kontaktblad och mörk "Hitta hit".
- **Kontroller:** `npm run check` 0 fel/0 varningar/0 tips, `npm run build` 13 sidor, `fakta-kontroll` 0 fel (nu för alla 13 HTML-filer, med samma fakta-, canonical-, JSON-LD-, preload-, srcset- och förbjudna ord-kontroller för v2, och unika titlar och beskrivningar; og:image får vara samma bild som i den nuvarande versionen). Lokalt: axe 0 fel på alla sex nya sidor vid 390 och 1440 px samt med menyn öppen vid 390 px; ingen horisontell överflytning vid 320, 360, 375, 390, 430, 768 och 1440 px eller vid 390 px med 200 % textzoom; mobil hero visar bara rubrik, kort mening, en knapp och bild; snabbvalsrad synlig på mobil och dold på 1440 px; meny öppnas, stängs med Escape och ger fokus tillbaka; med JavaScript avstängt syns menyn som lista och menyknappen göms. Live: alla sex nya adresser svarar 200 med `noindex, nofollow` och matchar lokala `site/dist` byte för byte; den nuvarande versionen och `sitemap.xml` matchar också byte för byte; `.github/workflows` innehåller bara `deploy.yml`. Inget är skickat till bolagen.

## Runda 23 – publicerad (enklare hero på mobil)

- **Underlag:** Alvin skickade att hero (det första man ser) har för mycket information och känns rörig på mobil. Resten av sidorna var bra. Hero granskades i 375, 390 och 430 px med skärmbilder före och efter.
- **Hero på mobil (max 768 px):** bara rubrik, en kort mening, en tydlig huvudknapp och hero-bilden. Snabbfakta (Öppet, Adress, Telefon) är dolda på mobil; samma uppgifter finns i "Hitta hit"-sektionen och snabbvalsradens Ring-knapp. Hero-bildens bildtext är dold på mobil. RS Barbers pristavla ligger kvar i hero-koden men är flyttad efter hero-bilden på mobil så att priserna finns kvar och menyvalet "Priser" fungerar. Hero-avstånden är lite mindre (topp 1,5 rem, gap 1 rem) och bilden har 0,5 rem ovanför.
- **Kortare ingresser (alla skärmar):** Kafé Karsbjer "Bagarstuga med bullar, bakverk och kaffe.", Bai Cha "Örebros första bubble tea-café. Sedan 2020.", HairbyKiiba "Frisör på Trädgårdsgatan 22B, inne hos FRISÖR&CO.", RS Barber "Skäggtrim och rakning på Jakobsgatan 23B." Salong Drottninggatan har kvar "Barbershop och frisör på Drottninggatan 21."
- **Före och efter:** skärmbilder i `tmp-shots/runda23/` i 375, 390 och 430 px. Före var hero 733–859 px hög och första skärmen fylld av rubrik, ingress, knapp, tre snabbfakta, bild och bildtext. Efter är hero 564–663 px hög och visar bara rubrik, en mening, en knapp och bild.
- **Behållet:** varje sidas stil, färger och typsnitt, alla fakta, priser och tider (oförändrade), övriga sektioner och datorlayouten (snabbfakta, pristavla och bildtexter visas fortfarande på datorn).
- **Live mot bygge:** senaste sajtcommit är `56cfa6bfe5ade1a7063a83703be7db57bceda726` (enklare hero på mobil, runda 23). Alla 336 filer i lokala `site/dist` jämfördes byte för byte med GitHub Pages: 336 av 336 identiska, 0 avvikelser. Publiceringscommiten `7f895a62be4d0b90a6e9aab10600545aaf7860b8` ändrar bara att det tillfälliga importflödet tas bort.
- **Kontroller:** `npm run check` 0 fel/0 varningar/0 tips, build 7 sidor, `fakta-kontroll` 0 fel. Lokalt: axe 0 fel vid 375, 390 och 430 px, ingen horisontell överflytning vid 320, 360, 375, 390, 430, 768 och 1440 px och vid 390 px + 200 % textzoom. Dator 1440 px: snabbfakta, pristavla och bildtexter synliga, "Till toppen" och snabbvalsraden dolda. Live: alla sju sidor 200 med `noindex, nofollow`, axe 0 fel vid 360, 390, 768 och 1440 px, 320/375/390/430/768/1440 px och 390 px + 200 % textzoom utan överflytning, alla 336 filer matchar byte för byte. Inget är skickat till bolagen.

## Runda 22 – publicerad (figma-anpassning)

- **Underlag:** Figma-guiden "Mobile website design: 10 inspiring examples + best practices" jämfördes med de fem bolagssidorna i 375, 390 och 430 px. Klar hierarki, läsbar text, lagom radlängd, tryckytor på minst 44 px, enkel navigering med hamburgermeny och snabbvalsrad, tydliga sektioner med egna bakgrunder och inga pop-ups var redan uppfyllda.
- **Loggan länkar till toppen:** sidans logotyp eller ordbild länkade tidigare till `#innehall` (innehållet) trots skärmläsartexten "till toppen av sidan". Nu länkar den till `#topp`, och `<body id="topp">` är målet. Det gäller alla fem bolagssidor. Datorlayouten är oförändrad.
- **Till toppen längst ner (max 768 px):** en ny textlänk med uppåtpil i sidans färg och med 48 px höjd, före sidfoten. Den ligger utanför `<footer>` så att sidfoten bara innehåller demoraden. Länken är dold på datorn och följer samma radstil som "Hitta"-länkarna.
- **Mer mellanrum i snabbvalsraden:** gapet mellan de två fasta knapparna är 10 px i stället för 8 px. Knapparna är kvar på 48 px och raden ryms på 320 px.
- **Behållet:** ingen text, inga priser, inga tider, ingen datorlayout och inga färger eller typsnitt är ändrade.
- **Live mot bygge:** senaste sajtcommit är `75e956a160a90425e6e3518a97d043dc1a3115ad` (figma-anpassning, runda 22). Alla 336 filer i lokala `site/dist` jämfördes byte för byte med GitHub Pages: 336 av 336 identiska, 0 avvikelser. Publiceringscommiten `e864cb25f30e5fcb720d58241f6fe1b5dafac0cc` ändrar bara att det tillfälliga importflödet tas bort.
- **Kontroller:** `npm run check` 0 fel/0 varningar/0 tips, build 7 sidor, `fakta-kontroll` 0 fel. Lokalt: axe 0 fel vid 375, 390 och 430 px samt med menyn öppen vid 390 px, ingen horisontell överflytning vid 320, 375, 390, 430 och 1440 px och vid 390 px + 200 % textzoom, alla träffytor minst 44 px. Loggan och "Till toppen" rullar till toppen. Dator 1440 px: brödtext 17 px, samma snabbfaktakolumner som före, "Till toppen" och snabbvalsraden dolda. Live: alla sju sidor 200, axe 0 fel vid 360, 390, 768 och 1440 px samt med menyn öppen vid 360, 390 och 768 px, 320/375/390/430 px och 390 px + 200 % textzoom utan överflytning, inga brutna bilder, JavaScript av fungerar. Inget är skickat till bolagen.

## Runda 21 – publicerad (mobilgenomgång)

- **Genomgång före ändringar:** alla sju sidor öppnade i 375, 390 och 430 px med helsidesbilder. Fynden: trånga prislistor utan luft och text som låg tätt mot kanten, lösa textlänkar i "Hitta"-sektionerna, långa ordlistor hos Kafé Karsbjer och Bai Cha, story-foton med olika höjd och ordklyvning, RS Barbers logga centrerad, små 13 px-texter och små knappar.
- **Bara mobil, max 768 px:** alla ändringar ligger i `@media (max-width: 768px)` sist i CSS:en på alla sju sidor. Datorlayouten över 768 px är oförändrad (kontrollerad vid 1440 px: brödtext 17 px, fyra snabbfaktakolumner, samma rubriker och RS Barbers versaler kvar).
- **Snabbvalsrad längst ner på de fem bolagssidorna:** två fasta knappar, 48 px höga, i sidans färger och med rollen `group` och `aria-label="Snabbval"`. Kafé Karsbjer: Vägbeskrivning + Ring. Bai Cha: Se menyn + Ring. HairbyKiiba: Boka tid + Skicka SMS. RS Barber: Boka tid + Ring. Salong Drottninggatan: Boka tid + Ring. Länkarna är samma som sidans övriga knappar. Raden är 70 px hög, har `env(safe-area-inset-bottom)` och göms under 300 px (`body` får då ingen extra bottenluft). Sidfoten syns ovanför raden.
- **Hero:** `.hero-grid` och `.hero-copy` har `display: contents` och en gemensam grid-gap på 1,25 rem mellan rubrik, ingress, fullbreddsknapp (52 px), snabbfakta, pris/tavla (RS Barber) och hero-bild. Hero-bilderna är full innehållsbredd: Kafé Karsbjer 4/3, Bai Cha, RS Barber och HairbyKiiba 16/10, Salong Drottninggatan 5/4 med `object-position: center top`.
- **Typografi:** brödtext 16 px med radavstånd 1,55, ingress 17 px, h1 cirka 33–35 px, h2 26 px, h3 18 px och etiketter och metatexter 14 px (tidigare 13 px). Sidopadding 20 px.
- **Prislistor och utbud:** HairbyKiiba har grupprubriker i 18 px och rader i 16 px med tunna avdelarlinjer. Salong Drottninggatan har prislista i 16/18 px med tunna linjer och mindre luft i prissektionen och Om salongen. RS Barbers pristavla är 17/20 px med tunna linjer och utan "30 min". Kafé Karsbjers "I disken" är en kompakt inline-lista med "·". Bai Chas kategorier är rundade chips och dryckerna ett tvåkolumnsrutnät med korallprick.
- **Bilder och länkar:** Kafé Karsbjers två story-foton har samma höjd (11,5 rem) så bildtexterna hamnar på samma linje. Alla textlänkar i "Hitta"-sektionerna (utom knappar) är 48 px rader med pil `→` och tunn underlinje; "Telefon:" och "Skicka SMS:" står som 14 px etikett ovanför länkraden.
- **Öppettider:** `&nbsp;` mellan veckodag och tid i snabbfakta och `text-wrap: pretty` på värdena, så raderna bryts bara mellan dag och tid och aldrig mitt i en tid.
- **Sidhuvud och meny:** RS Barbers logga är vänsterjusterad, HairbyKiiba-loggan 48 px och Salong Drottninggatans 42 px. Menypanelen är bredare (`min(21rem, calc(100vw - 2.5rem))`) med mer padding. Menyknappen är oförändrad 48 px.
- **Översikten och 404:** större radavstånd, listnamn 20 px, meta och tider 14 px med tider i fetstil. 520 px-regeln har 2,5 rem sidopadding.
- **Behållet:** varje sidas stil, färger och typsnitt, hamburgermenyn, sektionsordningen och alla fakta, priser och tider. Inga nya fakta.
- **Live mot bygge:** senaste sajtcommit är `22c3257825a5235934ef7000b44c957621e4c621` (mobilgenomgång, runda 21). Alla 336 filer i lokala `site/dist` jämfördes byte för byte med GitHub Pages: 336 av 336 identiska, 0 avvikelser. Publiceringscommiten `7f5904735c511c9acd0e502be18016b19347424f` ändrar bara att det tillfälliga importflödet tas bort.
- **Kontroller:** `npm run check` 0 fel/0 varningar/0 tips, build 7 sidor, `fakta-kontroll` 0 fel. Lokalt: axe 0 fel vid 320/360/390/430/768/1440 px samt med menyn öppen vid 360/390/768 px, 195 px (200 % sidzoom) och 390 px + 200 % textzoom utan överflytning. Live: alla sju sidor 200 med `noindex, nofollow`, axe 0 fel vid 360/390/768/1440 px samt med menyn öppen vid 360/390/768 px, 320/375/390/430/768/1440 px och 390 px + 200 % textzoom utan överflytning, inga brutna bilder, alla träffytor minst 44 px. Snabbvalsraden syns på mobil (flex, 69 px, två 48 px-knappar) och är dold på 1440 px. Meny med tangentbord: Enter öppnar, Tab går till "Priser", Escape stänger och fokuserar knappen. JavaScript avstängt: menyn synlig med alla länkar minst 44 px, menyknappen dold, snabbvalsraden synlig. Skärmbilder av alla sju sidor vid 375, 390 och 430 px samt 768 och 1440 px granskade. Inget är skickat till bolagen.

## Runda 20 – publicerad (mobilrensning)

- **Bara mobil, max 768 px:** ändringarna ligger i `@media (max-width: 768px)` sist i CSS:en på alla sju sidor. Datorlayouten över 768 px är oförändrad (kontrollerad vid 1440 px: brödtext 17 px, fyra synliga snabbfaktakolumner, samma rubriker och RS Barbers versaler kvar).
- **Hero förenklad på alla fem bolagssidor:** rubrik, kort ingress, en tydlig huvudknapp och snabbfakta. Den sekundära textlänken i hero (Se Instagram, Hitta hit, Se priser) är dold på mobil eftersom samma sak finns i menyn eller längre ner. Den fjärde snabbfaktarutan (Hitta hit, Beställ eller Boka) är dold på mobil eftersom knappen eller besökssektionen redan har det. Kvar i snabbfakta är Öppet, Adress och Telefon.
- **Snabbfakta som tre rader:** en kolumn med etikett och värde på samma rad, mindre etikett (13 px) och värde i brödtextstorlek (16 px). Inga övre linjer eller rutor. Telefonlänken behåller 44 px träffyta.
- **Färre teckenstorlekar:** brödtext 16 px, ingress 17 px, H1 cirka 31–33 px, H2 24 px, H3 18 px och små texter 13 px. Rubrikerna är tydliga men konkurrerar inte med varandra.
- **RS Barber:** endast H1 ("KLIPPNING & SKÄGG") har versaler på mobil. H2, H3, meny, knappar, snabbfakta, priser och besöksadress använder normal skrift. Pristavlan är ingen grå ruta längre: rubriken "Priser" är en liten etikett och raderna har inga linjer. Underraden "30 min" är dold. Hero-ordningen är rubrik, ingress, Boka tid, tre snabbfakta-rader, priser och sist den mindre bilden.
- **Övriga bolagssidor:** Kafé Karsbjer har ingen ram runt hero-bilden och betygskortet är ren text (siffran i lingonrött). Bai Chas drycker och Kafé Karsbjers varor har inga radlinjer kvar. HairbyKiiba och Salong Drottninggatan har inga radlinjer i prislistor och öppettider, inga linjer runt betyget och mindre bilder. Alla hero-bilder är mindre och centrerade (Karsbjer 17 rem, Bai Cha och HairbyKiiba 20 rem, RS Barber 20 rem, Salong 15 rem).
- **Mer luft:** sektionsluft 48 px, hero-avstånd 20 px mellan blocken och mindre inre trängsel. Färre synliga linjer, rutor och avgränsare.
- **Översikten och 404:** lite större radavstånd och luft i listan, mindre rubrik och samma enkla utseende.
- **Behållet:** hamburgermenyn, sektionsordningen, samma fakta, priser, tider, färger och typsnitt. Inga nya fakta.
- **Live mot bygge:** senaste sajtcommit är `ab17eab096ec0884a5432fe341356a7c82b5b37a` (mobilrensning, runda 20). Alla 336 filer i lokala `site/dist` jämfördes byte för byte med GitHub Pages: 336 av 336 identiska, 0 avvikelser. Publiceringscommiten `bfbeca16579763a2735d1bb24408d267d0c8c3ad` ändrar bara att det tillfälliga importflödet tas bort.
- **Kontroller:** `npm run check` 0 fel/0 varningar/0 tips, build 7 sidor, `fakta-kontroll` 0 fel. Lokalt och live: alla sju sidor 200 med `noindex, nofollow`, axe 0 fel vid 360/390/768/1440 px samt med menyn öppen vid 360/390/768 px, 320 px och 390 px + 200 % textzoom utan överflytning, inga brutna bilder. Meny: Enter/Space öppnar, Tab in i menyn, Escape stänger och fokuserar knappen, klick utanför och länkval stänger. Skärmbilder av alla sju sidor vid 390 px och RS Barber och Salong vid 768 px granskade. Inget är skickat till bolagen.

## Runda 19 – publicerad (mobilanpassning)

- **Bara mobil, max 768 px:** en ny `@media (max-width: 768px)` sist i CSS:en på alla sju sidor. Layouten över 768 px är oförändrad; datorns storlekar, rutnät och avstånd är desamma.
- **Text och rubriker:** brödtext 17 → 16 px med radavstånd 1,5–1,55. Ingresser 20 → 17 px med tightare radavstånd. H1 är mindre (cirka 32–40 px; RS Barber 46 px vid 768 px, tidigare 64 px), H2 cirka 27 px och H3 cirka 22–24 px. Brödtextens marginal är 1 → 0,75 rem. Rubrikerna är fortfarande tydliga och följer varje sidas typsnitt.
- **Luft, kort och knappar:** sektionernas topp- och bottenluft 64 → 40 px, hero-padding 1,5/2 rem, mindre luft i varugrupper, prislistor, gallerier, källor och fotböcker. Betygskort, öppettidsrutor och knappar är mindre och tightare. Knappar är 46–48 px höga med mindre text; alla träffytor är fortsatt minst 44×44 px.
- **Snabbfakta:** två kolumner (2×2) på mobil i stället för en lång kolumn. Etiketterna är cirka 12,5 px, värdena 15–18 px, med mindre mellanrum och padding. Öppet, Adress, Telefon och Boka/Hitta hit/Beställ syns snabbt.
- **Hero på mobil:** `.hero .wrap` blir ett grid och `.hero-grid` får `display: contents`, så ordningen blir rubrik, ingress och knappar → snabbfakta → bild. Hero-bilden är mindre och centrerad: Kafé Karsbjer 20 rem kvadrat, Salong Drottninggatan 19 rem (4/5), Bai Cha, HairbyKiiba och RS Barber max 32 rem. På 390 px ryms rubrik, snabbfakta och början av bilden (eller hela bilden) på första skärmen.
- **Översikten och 404:** mindre rubriker, tightare listrader och sidhuvud. Översiktens fem rader och hela 404-sidan syns på första skärmen vid 390 px.
- **Behållet:** hamburgermenyn i sidhuvudets övre högra hörn på alla bredder, samma ordning på sektionerna, samma fakta, priser, färger och typsnitt. Inga nya fakta och inga ändrade priser eller tider.
- **Live mot bygge:** senaste sajtcommit är `9bd152c9eb12fc789fe9274127af35e00a65634f` (mobilanpassning, runda 19). Alla 336 filer i lokala `site/dist` jämfördes byte för byte med GitHub Pages: 336 av 336 identiska, 0 avvikelser. Publiceringscommiten `378554ada7f1bcfe77b3badddb880d17aed75111` ändrar bara att det tillfälliga importflödet tas bort.
- **Kontroller:** `npm run check` 0 fel/0 varningar/0 tips, build 7 sidor, `fakta-kontroll` 0 fel. Lokalt och live: alla sju sidor 200 med `noindex, nofollow`, axe 0 fel vid 360/390/768/1440 px samt med menyn öppen vid 360/390/768 px, 320 px och 390 px + 200 % textzoom utan överflytning, inga brutna bilder. Meny: tangentbord Enter/Space, Tab in i menyn, Escape stänger och fokuserar knappen, klick utanför och länkval stänger. Skärmbilder av alla sju sidor vid 390 och 768 px granskade. Datorns layout vid 1440 px oförändrad (brödtext 17 px, samma rubriker och fyra snabbfaktakolumner). Inget är skickat till bolagen.

## Runda 18 – publicerad (tre-strecksmeny och tydligare upplägg)

- **Hamburgermeny på alla sju sidor:** en tre-strecksknapp på 48×48 px i sidhuvudets övre högra hörn på alla bredder, även desktop. Den öppnar en meny med sidans sektioner eller de fem sidorna och kontaktvägar (ring, boka, SMS, Foodora, Google Maps och Instagram där de finns). Knappen har `aria-expanded`, `aria-controls="meny"`, skärmläsartexten "Öppna meny"/"Stäng meny" och synlig fokusram på 3 px. Menyn stängs med klick utanför, Escape (fokus tillbaka på knappen) och när en länk väljs. Med tangentbord öppnas menyn med Enter eller Space och Tab går in i menyn. Menyn är inline i varje sida och följer sidans egna färger, typsnitt och hörn. Utan JavaScript döljs knappen och menyn visas som en synlig enkel lista med länkar på minst 44 px höjd.
- **Tydligare upplägg:** alla fem bolagssidor har nu samma logiska ordning: hero med snabbfakta → priser eller utbud → om → bilder → hitta hit. Snabbfakta är en `<dl class="key-facts">` med fyra rutor i varje bolags hero (Öppet, Adress, Telefon och Boka/Hitta hit/Beställ) i sidans egen stil. Rubriker, sektionsbakgrunder och avgränsare skiljer avsnitten.
- **Per sida:** Kafé Karsbjer: I disken → Om Karsbjer → Från bagarstugan → Hitta till bagarstugan. Bai Cha: Drycker på Foodora → Om Bai Cha (rubriken ändrad från "Bubble tea sedan 2020") → Sött i flödet → Hitta till Krämaren. HairbyKiiba: Priser → Om Kiiba (rubriken ändrad från "Kiiba om färg och balayage") → Lookbook → Hitta hit och boka; öppettiderna flyttade från prissektionen till besökssektionen och betyget flyttat från hero till Om Kiiba. RS Barber: pristavla i hero med rubriken "Priser" → Om RS Barber → Från stolen → Hitta till Jakobsgatan; öppettidsraden i pristavlan borttagen eftersom tiderna står i snabbfakta och besökssektionen. Salong Drottninggatan: hero → Prislista → ny sektion "Om salongen" (herrklippning, skinfade, skäggtrimning, Rawa-raden och båda betygen flyttade från hero) → Från salongen → Hitta till Drottninggatan. Inga nya fakta, inga ändrade priser och inga ändrade tider.
- **Översikten och 404:** båda har fått sidhuvud med wordmark, hamburgermeny och meny med de fem sidorna (404 även Översikten). Översikten har rubriken "Sidorna" och egen meny med fem sidor. 404 länkar till översikten och alla fem sidorna.
- **Meta-beskrivningar:** uppdaterade med telefon, SMS eller bokning där det finns. Översiktens beskrivning nämner adresser och öppettider.
- **Fakta-kontroll:** `tools/fakta-kontroll.mjs` tillåter nu inline-skript utan `src` (JSON-LD och meny), avvisar fortfarande externa skript och kräver `button.menu-toggle` med `aria-expanded="false"` och `aria-controls="meny"` samt `<nav id="meny">`.
- **Live mot bygge:** senaste sajtcommit är `d0cf230eefc5ab42b11ff0589658d78fd1e4bc47` (meny och tydligare upplägg, runda 18). Alla 335 filer i lokala `site/dist` jämfördes byte för byte med GitHub Pages: 335 av 335 identiska, 0 avvikelser. Publiceringscommiten `b38baed1d15f51161490931380666f2fa7e116ac` ändrar bara att det tillfälliga importflödet tas bort.
- **Kontroller:** `npm run check` 0 fel/0 varningar/0 tips, build 7 sidor, `fakta-kontroll` 0 fel. Lokalt och live: alla sju sidor 200 med `noindex, nofollow`, axe 0 fel vid 360/390/768/1440 px (även med menyn öppen vid 390 px), 390 px + 200 % textzoom utan överflytning med menyn inom vyn, 0 brutna bilder och 0 brutna interna länkar. Meny: öppna/stäng med klick, Escape, klick utanför och länkval; tangentbord Enter/Space, Tab in i menyn och 3 px fokusram; JS av: menyvalen synliga och minst 44 px höga, ankarlänk fungerar. Skärmbilder av alla sju sidor vid 390 och 1440 px samt menyerna granskade. Inget är skickat till bolagen.

## Runda 17 – publicerad (städning och slutkontroll)

- **Städning av repot:** gamla statiska byggverktyg och testfiler är borttagna: `tools/build.mjs`, `tools/data.mjs`, `tools/make-gh.mjs`, `tools/site.js`, `tools/style.css`, `tools/img_urls.txt`, `tools/site_urls.txt`, `tools/manifest.json`, `tools/upload.log`, `tools/upload_imgs.sh` och `tools/worker.js`. Kvar i `tools/` är `build-responsive.mjs`, `fakta-kontroll.mjs`, `fetch-fonts.mjs`, `slopscore-granskning.md` och `slopscore-karsbjer.png`, som README och dokumentationen refererar till. Lokala skärmbilder och tillfälliga byggmappar är borttagna (`tools/screens*`, `tools/shots*`, `deploy-gh/`, `dist/` och root `.claude/`). `site/.claude/` är kvar eftersom `site/CLAUDE.md` refererar till den.
- **.gitignore:** ny root `.gitignore` täcker `site/node_modules/`, `site/dist/`, `site/.astro/`, `dist/`, `deploy-gh/`, `tmp-shots/`, `tools/screens*/`, `tools/shots*/`, `*.log`, `.DS_Store` och `Thumbs.db`. `site/.gitignore` täcker `node_modules/`, `dist/` och `.astro/`.
- **Live mot bygge:** senaste sajtcommit är `76241707a3db918b9efc34a764e634ca5f78bb4a` (städning inför överlämning). Alla 334 filer i lokala `site/dist` jämfördes byte för byte med GitHub Pages: 334 av 334 identiska, 0 avvikelser. Dokumentcommiten efter den ändrar bara dokumentationen.
- **Kontroller:** `npm run check` 0 fel/0 varningar/0 tips, build 7 sidor, `fakta-kontroll` 0 fel. Live: alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar. Alla 6 interna länkar, 14 ikoner och 14 externa länkar svarar 200. Inget är skickat till bolagen.

## Runda 16 – publicerad (blintest och överlämningsguide)

- **Blintest:** en färsk granskare fick bara skärmbilder av översikten, 404 och de fem bolagssidorna vid 390 och 1440 px, utan kod och utan chatt. Alla fem bolagssidor bedömdes se ut som riktiga småföretag i Örebro. Ingen av dem bedömdes som AI-byggd eller mallartad. Det enda som avslöjade demo var de avsiktliga demotexterna i sidfoten, översiktens titel "Örebro-demos" och 404:ans "Sidorna i demon". HairbyKiibas logotyp på mobil noterades som liten men syns och stör inte. Inga ändringar gjordes i sidorna.
- **Överlämningsguide:** `README.md` har en ny sektion "Överlämning till kundens egen domän" med nio steg: välja sida och kopiera repot, sätta `site` och `base` i `astro.config.mjs`, uppdatera `robots.txt`/`sitemap.xml`/`CNAME`, ta bort `noindex, nofollow`, byta sidfot och demotexter, lägga in kundens bilder och köra `tools/build-responsive.mjs`, uppdatera fakta och `UNDERLAG.md`, bygga och kontrollera, publicera samt kontrollera efter publicering. Guiden listar också vad som ska stämmas av med ägaren.
- **Kontroller:** `npm run check` 0/0/0, build 7 sidor, `fakta-kontroll` 0 fel. Live: alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar.

## Runda 15 – publicerad (mobilbesökare, länkar och kompletta öppettider)

- **Mobilbesökargranskning:** en färsk granskare gick igenom alla sidor som mobilbesökare vid 390 px och kontrollerade alla knappar och länkar. Alla 14 externa länkar svarar 200, inklusive Foodora. Telefon- och SMS-länkar har rätt nummer och format. Alla interna ankare har mål. Inga knappar eller länkar fastnar.
- **Tone och fakta:** tonen är konsekvent (neutral beskrivning och imperativ, inga du/ni), firmanamnen stämmer och priser och öppettider stämmer mellan sektionerna på varje sida. Inga påhittade fakta hittades.
- **Översikten:** visade bara vardagstider för tre sidor. Nu visas kompletta verifierade tider: Bai Cha mån–fre 10–19, lör 10–17, sön 11–17; HairbyKiiba mån–tors 10–17, fre 10–18, lör 12–18; Salong Drottninggatan mån–fre 10–18, lör 10–16. `.hours` har `white-space: normal` och `overflow-wrap: break-word` så tiderna bryter rad i stället för att överflyta vid 320 px och 200 % textzoom.
- **Bai Cha:** hero-fakta visar nu hela veckan: mån–fre 10–19, lör 10–17, sön 11–17. Inga nya fakta; tiderna kommer från sidans egen öppettidstabell och `UNDERLAG.md`.
- **Kontroller:** `npm run check` 0/0/0, build 7 sidor, `fakta-kontroll` 0 fel. Lokalt översikt och Bai Cha vid 320, 390 och 1440 px samt 390 px + 200 %: 0 överflytning. Skärmbilder granskade av översikten 390 och Bai Chas hero 390. Live: alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar.

## Runda 14 – publicerad (favicons, färsk granskning och slutkontroll)

- **Favicons och apple-touch-icons:** nya monogram i SVG (64×64) och PNG (180×180) i `site/public/logos/`: `favicon-karsbjer.svg`, `favicon-baicha.svg`, `favicon-hairbykiiba.svg`, `favicon-rsbarber.svg`, `favicon-salong.svg`, `favicon-oversikt.svg`, `favicon-404.svg` och motsvarande `apple-touch-*.png`. Bokstäverna är vektorpunkter från sidornas egna rubriktypsnitt (Bree Serif, Baloo 2, Bodoni Moda, Big Shoulders Display, Rokkitt och IBM Plex Sans för 404) och färgerna är sidornas egna. Alla sju sidor länkar till sin favicon och apple-touch-icon i `<head>`. `favicon.svg` finns kvar som översiktens ikon.
- **Färsk granskning:** granskaren svarade på tre frågor per sida. Alla fem bedömdes som stolta och utan AI-mall. Tre verkliga svagheter åtgärdades: Salong Drottninggatans hero-rubrik bröt ordet "Drottninggatan" vid 1440 px (maxstorleken är sänkt från 6,4 rem till 5,1 rem och 8vw till 5,6vw), RS Barbers galleri hade en tom ruta (6-kolumnsrutnät med de två nedersta bilderna centrerade) och HairbyKiibas logotyp var liten (74 px desktop, 54 px mobil).
- **Omdömescitat:** inga verifierade korta citat ur Google-omdömen finns i `UNDERLAG.md`; inga citat är tillagda.
- **Kontroller:** `npm run check` 0/0/0, build 7 sidor, `fakta-kontroll` 0 fel. Lokalt 390 px + 200 % 0 överflytning på alla sju sidor. Skärmbilder granskade av Salong 1440/390, RS-galleriet 1440 och HairbyKiibas sidhuvud 390. Live: alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar.

## Runda 13 – publicerad (slutputs och slutkontroll)

- **MORGONRAPPORT.md:** läst och kontrollerad mot live-URL:er, Slop Score 16 och 17 december, kvarvarande frågor och dagens läge. Uppdaterad med slutkontrollen.
- **Första skärmen på mobil:** alla fem bolagssidor och översikten granskade vid 390 px. Hero-rubrik, lead, knappar, fakta och bild börjar inom första skärmen utan klippning. Inga ändringar behövdes.
- **Bilder och avstånd:** bildskärpa, beskärning, avstånd mellan rubrik och brödtext samt sidfot kontrollerade. Inga ändringar behövdes. Sidfoten är samma korta rad på alla sidor.
- **Delningsbilder:** alla sju OG-bilder är 1200×630 och visar firmanamn eller sidtitel: Kafé Karsbjer, Bai Cha, HairbyKiiba, RS Barber, Salong Drottninggatan, Örebro-demos och 404. Granskade visuellt; inga ändringar behövdes.
- **JSON-LD och fakta:** fem `LocalBusiness`-block med rätt `@type` och endast verifierade fält. `fakta-kontroll` 0 fel. Inga påhittade fakta.
- **Slutkontroll live:** alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar. Lokalt: `npm run check` 0 fel/0 varningar/0 tips, build 7 sidor, `fakta-kontroll` 0 fel.
- Inga ändringar i sidornas HTML, CSS eller bilder i runda 13. Inget är skickat till bolagen.

## Runda 12 – publicerad (kantfall, bild, HTML och morgonrapport)

- **Textzoom 200 % vid 390 px:** alla fem bolagssidor hade horisontell överflytning. Nu får text, rutnät och knappar krympa och bryta ord i stället för att överflyta. Bai Cha, RS Barber och Salong Drottninggatan har flexibla navkolumner; RS Barbers pristavla och Salongs prislista kan bryta till ny rad. Alla sju sidor har 0 överflytning vid 390 px + 200 % och vid 768–1440 px + 200 %. Normal layout är oförändrad vid 320, 390, 1024 och 1920 px.
- **RS Barber galleri bild 1:** ingen skarpare verifierad publik bild av samma motiv hittades. Bilden är kvar först men visas i 376 px på bred skärm (541 px på tablet, 343 px på mobil), alltså aldrig större än sin 541 px-källa. Desktop har nu tre bilder överst och två under; tablet och mobil har kvar den breda första bilden. `sizes` är uppdaterad.
- **RS Barber HTML:** pristavlan är `<div class="board" role="group" aria-label="Priser och öppettider">`. W3C HTML-validator gav ett fel innan: `aria-label` på en `div` utan roll. Efter ändringen är alla sju sidorna utan fel och varningar.
- **Externa länkar:** 14 unika länkar kontrollerade. Instagram (login-redirect), Google Maps och Bokadirekt svarar 200. Foodora svarar 403 för automatiska anrop; länkens mål är verifierat mot `UNDERLAG.md`.
- **MORGONRAPPORT.md:** skriven för Alvin.
- **Kontroller:** `npm run check` 0/0/0; build 7 sidor; `fakta-kontroll` 0 fel; lokal Playwright 390 px + 200 % alla sju 0 överflytning; normal 320/390/1024/1920 alla sju 0 överflytning; RS-galleri skärmbilder granskade vid 390, 768 och 1440 px. Live: alla sidor 200, axe 0 fel, 0 överflytning, 0 brutna bilder.

## Runda 11 – publicerad (slutgranskning och kantfall)

### Kafé Karsbjer
- Platsraden "Wadköping" och hero-fakta "Öppet" och "Adress" var versala småetiketter. De är nu normal skrift, 0,8–0,85 rem och fetare vikt.
- Inga andra ändringar. Hero, story, tabell och navigering kontrollerade.

### Bai Cha
- Platsraden "Örebro" var versal. Den är nu normal skrift, 0,88 rem.
- Den breda skärmens fotogrid var en hög bild till vänster och en bred bild under, vilket gjorde att bilderna förstorades 1,5–1,8 gånger. Den är nu 2×2 med 4:5-bilder, samma mått som Instagram. `sizes` är uppdaterad (600 px för första bilden, 544 px för övriga) så att 640- och 960-varianterna laddas. Mobil och tablet är oförändrade.
- Hero-rubrikens storlek är ändrad från 5,6vw till 5vw så att "Drottninggatan 27" håller ihop på en rad vid 1024 px i stället för att lämna "27" ensam.

### HairbyKiiba
- Citatets namn "Kiiba" var en liten versal etikett. Det är nu normal skrift, 0,95 rem.
- Första bilden i lookbooken hade `sizes` 463 px men visas cirka 570 px på bred skärm. `sizes` är nu 640 px så att 640-varianten laddas och bilden blir skarpare.

### Salong Drottninggatan
- Hero-rubriken gav horisontell överflytning vid 320–340 px. Under 380 px är rubriken nu `clamp(2.5rem, 12.5vw, 3.2rem)`. 320 px har ingen överflytning och 360 px är inte längre trång.

### RS Barber, översikten och 404
- Inga ändringar. Versalerna hos RS Barber är stora rubriker, knapptext och pristavlans etiketter, inte småetiketter.

### Kantfall och granskning
- **AI-slop:** Inga versala småetiketter kvar, inga ikoner i färgade rutor, inga glöder, blobbar, gradienter, skuggor eller rundade kort. Inga identiska kortrader. Ingen Tailwind-grå accent. Gräddvitt finns bara hos Kafé Karsbjer och där med eget typsnitt (Bree Serif och Karla). Alla fem har egna hero- och layoutsvarv.
- **Bredder:** 320, 360, 1024 och 1920 px på alla sju sidor: 0 horisontell överflytning, en `<h1>` per sida, alla 33 bilder laddade, 0 brutna bilder.
- **Textzoom 200 %:** 768, 1024, 1280 och 1440 px på alla sju sidor: 0 horisontell överflytning. Kombinationen 390 px och 200 % textzoom är extrem (motsvarar cirka 195 px) och är inte åtgärdad.
- **JavaScript av:** Alla sju sidor svarar 200. Innehåll, rubriker, bilder, ankare och navigeringslänkar finns kvar (5–15 länkar per sida). Ingen funktion kräver JavaScript.
- **Tangentbord:** Alla fokuserbara element nås med Tab på alla sju sidor vid 390 px, alla med synlig fokusram (5–15 per sida). Kontrollerat även vid 1440 px.
- **Långsamt nätverk:** 400 ms RTT, cirka 500 kbit/s, 4× CPU, 360×800: last 1,33–4,93 s, LCP 0,57–1,62 s, CLS 0–0,028, 0 brutna bilder.
- **Bilder:** Skärpan kontrollerad. Bai Chas och HairbyKiibas bilder är skarpare efter åtgärderna. RS Barbers galleri bild 1 (541 px källa) och Salongs galleri bild 1 (cirka 1,3 gånger förstoring) ligger kvar; RS bild behöver nytt originalfoto. Alt-texter beskriver vad bilderna visar och bildtexter stämmer med `UNDERLAG.md`.
- **Svenska:** Varje sida läst igen. Inga stavfel, särskrivningar eller påståenden utan stöd hittades. Enda ändringen är rubrikens radbrytning hos Bai Cha.
- Inga nya fakta är tillagda. Sidfoten är oförändrad.

### Kontroller efter runda 11

Lokalt:
- `npm run check`: 0 fel, 0 varningar, 0 tips.
- `npm run build`: 7 sidor byggda.
- `node tools/fakta-kontroll.mjs`: 0 fel.
- Playwright vid 320, 1024 och 1920 px: 0 överflytningar, 0 brutna bilder, en `<h1>` per sida, alla interna ankare har mål.
- Playwright med textzoom 200 % vid 768, 1024, 1280 och 1440 px: 0 överflytningar.
- JavaScript av vid 390 px: alla sju sidor 200 med innehåll och navigering.
- Tangentbord vid 390 px: alla fokuserbara element nådda, 0 utan fokusram.
- axe-core är körd live efter alla runda 11-ändringar: 0 fel.

Live efter publicering:
- Alla sju sidor, `robots.txt`, `sitemap.xml` och `favicon.svg` svarar 200.
- axe-core live: 0 fel.
- Playwright live: 0 överflytningar, 0 brutna bilder, alla interna länkar och resurser 200.
- JSON-LD och `noindex, nofollow` kontrollerade.
- Tangentbord och fokus live: alla fokuserbara element med synlig ram.
- Skärmbilder live granskade av ändrade partier vid 320, 390, 1024 och 1440 px.
- Sidorna har `noindex, nofollow`. Inget är skickat till bolagen.

## Runda 10 – publicerad (visuell och språklig finslipning)

### Kafé Karsbjer
Svagheter som rättades:
- Hero-fotot saknade en egen bildtext och bakstugedetalj. Rubriken under fotot är nu "Kanelbulle och kaffe."
- Länkar och knappar bytte färg direkt utan mjuk övergång. De har nu en kort övergång på 0,18 s.
- Rubriker och brödtext saknade skydd mot ensamma ord. Rubriker använder `text-wrap: balance` och brödtext `text-wrap: pretty`.
- `prefers-reduced-motion` stänger av alla övergångar och all animation.

### Bai Cha
- Navigeringen lämnade "Instagram" ensam på andra raden vid 360 och 390 px. Navigeringen är nu ett rutnät med tre kolumner och två rader (3 + 2).
- Fotogalleriet föll till en enda lång kolumn på mobil. "Sött i flödet" är nu två kolumner även vid 360 och 390 px: en bred bild överst, två sidor vid sidan av varandra och en bred bild underst. Bildstorlekarna är justerade för det.
- Omdömesraden bröt mellan "169" och "omdömen." på mobil. Texten och länken ligger nu i en flexrad som bryter före länken.
- Mjuka övergångar, `text-wrap` och avstängning med `prefers-reduced-motion`.

### HairbyKiiba
- Lookbooken föll till en enda lång kolumn på mobil. Den är nu två kolumner även vid 360 och 390 px: en bred bild överst och fyra bilder i två rader under. Bildstorlekarna är justerade.
- Citatet låg för nära rubriken "Kiiba om färg och balayage". Rubriken har nu luft under sig.
- Länkar och knappar saknade mjuka övergångar. De har nu 0,18 s övergång, och `prefers-reduced-motion` stänger av dem.
- `text-wrap: balance` på rubriker och `text-wrap: pretty` på brödtext och bildtexter.

### RS Barber
- Navigeringen lämnade "Instagram" ensam på andra raden vid 390 px. Navigeringen är nu två kolumner och två rader (2 + 2).
- Galleriet föll till en enda lång kolumn på mobil. Det är nu två kolumner även vid 360 och 390 px: en bred bild överst och fyra bilder i två rader under. Bildstorlekarna är justerade.
- Omdömesraden bröt mellan "35" och "omdömen." på mobil. Texten och länken ligger nu i en flexrad som bryter före länken.
- Hero-fotot har bildtexten "Fasaden på Jakobsgatan 23B." Mjuka övergångar, `text-wrap` och avstängning med `prefers-reduced-motion`.

### Salong Drottninggatan
- Galleriet föll till en enda lång kolumn på mobil. Det är nu två kolumner även vid 360 och 390 px: en bred bild överst och fyra bilder i två rader under. Bildstorlekarna är justerade.
- Hero-fotot saknade en platsdetalj. Rubriken under fotot är nu "Skylten och entrén på Drottninggatan 21."
- Länkar och knappar saknade mjuka övergångar. De har nu 0,18 s övergång, och `prefers-reduced-motion` stänger av dem.
- Navigeringen är två kolumner och två rader vid 360 px så att "Instagram" inte blir ensam. `text-wrap: balance` på rubriker och `text-wrap: pretty` på brödtext.

### Översikten
- Raderna visade bara typ och adress. Nu visas också verifierade öppettider till höger på bred skärm och under adressen på mobil: Karsbjer tis–sön 10–16, Bai Cha mån–fre 10–19, HairbyKiiba mån–tors 10–17, RS Barber alla dagar 10–20 och Salong Drottninggatan mån–fre 10–18.
- Mjuka övergångar på länkarna och `text-wrap` på rubrik och text.

### 404
- Rubriken använder Bree Serif med samma lokala fil och preload som översikten.
- Mjuka övergångar på länkarna och `text-wrap` på rubrik och text.

### Prestanda live efter runda 10

Mätt i Playwright/CDP med mobil emulering (360×800, DPR 2, 4× CPU, 150 ms RTT, 1,6 Mbit/s, kall cache). Lighthouse-binär finns inte i miljön, så LCP och CLS är mätta med PerformanceObserver.

| Sida | LCP | CLS | Första last | Efter full rullning |
| --- | --- | --- | --- | --- |
| Översikten `/` | 0,32 s | 0 | 11 KB | 11 KB |
| Kafé Karsbjer | 0,55 s | 0 | 116 KB | 135 KB |
| Bai Cha | 0,61 s | 0 | 115 KB | 181 KB |
| HairbyKiiba | 0,59 s | 0 | 96 KB | 268 KB |
| RS Barber | 0,58 s | 0,0002 | 150 KB | 150 KB |
| Salong Drottninggatan | 0,62 s | 0,0003 | 174 KB | 223 KB |

Alla ligger under 2,5 s LCP och 0,1 CLS. Siffrorna varierar något mellan körningar. De nya bildrutnäten på mobil gör att sidorna blir kortare och att färre bilder laddas när man rullar.

### Kontroller efter runda 10

Lokalt:
- `npm run check`: 0 fel, 0 varningar, 0 tips.
- `npm run build`: 7 sidor byggda.
- `node tools/fakta-kontroll.mjs`: 0 fel.
- axe-core vid 360, 390, 768 och 1440 px: 0 fel på alla sju sidor.
- Playwright vid 360, 390, 768 och 1440 px: ingen horisontell överflytning, inga brutna bilder, inga träffytor under 44×44 px, en `<h1>` per sida, alla interna ankare har mål.
- Övergångar: 0,18 s på länkar och knappar. `prefers-reduced-motion`: `scroll-behavior: auto` och 0 s övergång.
- Tangentbord och fokus: synlig fokusram på alla fokuserbara element.
- Skärmbilder granskade lokalt: alla sju sidor vid 360, 390, 768 och 1440 px, plus närbilder av betyg, navigering och lookbook.

Live efter publicering:
- Alla fem sidor, översikten, 404, `robots.txt`, `sitemap.xml` och `favicon.svg` svarar 200.
- 170 interna resurser och länkar kontrollerade: 0 fel.
- JSON-LD live: fem block med rätt `@type` och endast tillåtna fält. `noindex, nofollow` på alla sju sidor.
- axe-core live vid 390 och 1440 px: 0 fel på alla sju sidor. Översikten även vid 360 och 768 px: 0 fel.
- Playwright live vid 360 och 768 px: 0 överflytningar, 0 brutna bilder, 0 träffytor under 44×44 px, alla interna ankare har mål.
- Playwright live vid 1440 px: 18 tabbar per sida, alla med synlig fokusram.
- `prefers-reduced-motion` live: `scroll-behavior: auto` och 0 s övergång.
- Skärmbilder live granskade: alla sju sidor vid 390 och 1440 px. Bildtexter, navigering, fotogalleri, lookbook, galleri, öppettider i översikten och 404-rubriken är kontrollerade.
- Prestanda live enligt tabellen ovan.
- Sidorna har `noindex, nofollow`. Inget är skickat till bolagen.

## Runda 9 – publicerad (hantverksgranskning och copy)

### Kafé Karsbjer
- Varorna i disken är grupperade i Bakat, Matigt och Dryck i stället för en lång lista. Rubriken och navigeringen är "I disken".
- Storybilderna har bildtexter. Storyn nämner kanelbullar och pain au chocolat från Visit Örebro.
- Öppettiderna är en enkel tabell på den gula ytan i stället för en ruta. Rubriken är "Hitta till bagarstugan".
- Hero-leaden upprepar inte Wadköping. Om-delen säger "Kafé och bagarstuga i Wadköping. Här finns fika och bakverk."

### Bai Cha
- Kategorierna är en lös textrad i stället för tabellrader och Snacks är tillagt.
- Fotogriden är två kolumner med en hög bild och en bred bild, olika HairbyKiibas lookbook. Bildtexterna är mer specifika, till exempel "Mango sticky rice i mugg".
- Rubrikerna är "Bubble tea sedan 2020" och "Hitta till Krämaren". Fotosektionen har raden "Några bilder från Instagram."

### HairbyKiiba
- Prislistan är grupperad i Klippning, Färg, Extensions och Övrigt.
- Rubrikerna är "Kiiba om färg och balayage" och "Hitta till FRISÖR&CO". Lookbook-bildtexterna är mer specifika.
- Hero-rubriken är "Färg och balayage i Örebro" och leaden nämner extensions.

### RS Barber
- Pristavlan visar 30 min för klippning och klippning + skägg.
- Rubrikerna är "Bakom stolen" och "Hitta till Jakobsgatan". Galleriet har inledningen "Klippningar och interiör från salongen."
- Hero-leaden är "Klippning, skäggtrim och rakning på Jakobsgatan 23B."

### Salong Drottninggatan
- Google-betyget 4,5 av 5 och 48 omdömen är tillagt i hero. Rawa-raden ligger i hero.
- Rubrikerna är "Prislista" och "Hitta till Drottninggatan". Prislistan har inledningen "Tio tjänster, från maskinklippning till klippning med skägg." och galleriet "Klippningar och miljö från salongen."
- Beskrivningen säger barbershop och frisör. Källraden nämner Google Maps.

### Översikten
- Salong Drottninggatan visas som barbershop och frisör.

### Prestanda live efter runda 9

Mätt i Playwright/CDP med mobil emulering (360×800, DPR 2, 4× CPU, 150 ms RTT, 1,6 Mbit/s, kall cache). Lighthouse-binär finns inte i miljön, så LCP och CLS är mätta med PerformanceObserver.

| Sida | LCP | CLS | Första last | Efter full rullning |
| --- | --- | --- | --- | --- |
| Översikten `/` | 0,32 s | 0 | 11 KB | 11 KB |
| Kafé Karsbjer | 0,59 s | 0 | 116 KB | 135 KB |
| Bai Cha | 0,63 s | 0 | 115 KB | 212 KB |
| HairbyKiiba | 0,59 s | 0 | 96 KB | 395 KB |
| RS Barber | 0,58 s | 0,0001 | 137 KB | 189 KB |
| Salong Drottninggatan | 0,60 s | 0 | 134 KB | 300 KB |

Alla ligger under 2,5 s LCP och 0,1 CLS. Siffrorna varierar något mellan körningar.

### Kontroller efter runda 9

Lokalt:
- `npm run check`: 0 fel, 0 varningar, 0 tips.
- `npm run build`: 7 sidor byggda.
- `node tools/fakta-kontroll.mjs`: 0 fel.
- axe-core vid 360, 390, 768 och 1440 px: 0 fel på alla sju sidor.
- Playwright vid 360, 390, 768 och 1440 px: ingen horisontell överflytning, inga brutna bilder, inga träffytor under 44×44 px, en `<h1>` per sida, alla interna ankare har mål, `lang="sv"`.
- `prefers-reduced-motion`: `scroll-behavior: auto`, 0 animationer.
- Tangentbord och fokus: synlig fokusram på alla fokuserbara element, även skip-länken.
- Skärmbilder granskade lokalt: Karsbjer 360/390/1440 (meny, story, hitta hit), Bai Cha 360/390/768/1440 (drycker, foton, om), HairbyKiiba 360/390/768/1440 (priser, om, lookbook), RS Barber 360/390/1440 (hero, om), Salong Drottninggatan 360/390/1440 (hero, prislista).

Live efter publicering:
- Alla fem sidor, översikten, 404, `robots.txt`, `sitemap.xml` och `favicon.svg` svarar 200.
- 170 interna resurser och länkar kontrollerade: 0 fel.
- JSON-LD live: fem block med rätt `@type` och endast tillåtna fält. Inga öppettider, betyg eller priser. `noindex, nofollow` på alla sju sidor.
- axe-core live vid 390 och 1440 px: 0 fel på alla sju sidor. Översikten även vid 360 och 768 px: 0 fel.
- Playwright live vid 360 och 768 px: 0 överflytningar, 0 brutna bilder, 0 träffytor under 44×44 px, alla interna ankare har mål.
- Playwright live vid 1440 px: 18 tabbar per sida, alla med synlig fokusram.
- Skärmbilder live granskade: Karsbjer 390 (meny, hitta hit), Bai Cha 390 (drycker, foton), HairbyKiiba 390 (priser), RS Barber 390 (hero), Salong Drottninggatan 390 (hero, prislista).
- Prestanda live enligt tabellen ovan.
- Sidorna har `noindex, nofollow`. Inget är skickat till bolagen.

## Runda 8 – publicerad (tre sista sloptecknen och kvalitetsrunda)

### Bai Cha
- Korallblocket bakom herofotot (`.hero-photo::before`) är borttaget. Herofotot står utan ram och utan förskjutet färgblock.
- Mintramarna runt herofakta är borttagna. Fakta står som fet minttext med luft mellan raderna.
- De mörka toppstrecken på kategorilistan, dryckeslistan och betygsraden är borttagna. Listraderna har kvar sin tunna neutrala underlinje.
- Korallen finns kvar i om-partiet och på hover på mörk knapp.
- Livekontroll 390 och 1440 px: inga färgade pseudoelement, inga färgade enkelsidiga kanter på kort eller listor. Kvar är bara sidhuvudets och sidfotens mintlinjer samt knapparnas ramar. Korall finns bara på om-partiet.

### RS Barber
- Bakgrunden är varmare: `#1c1815` och `#2f2a25` i stället för kolsvart `#131211` och mörkgrå `#2a2825`.
- All text är varm vit `#f7f3eb`. Accenter, priser och länkar är ljus korall `#ffa690`. Knappens hover är `#b83a24` med vit text.
- Livekontroll 390 och 1440 px: 47 textelement mätta, lägsta kontrast 7,51:1 (`#ffa690` mot `#2f2a25`), 0 element under 7:1. Endast tre textfärger finns: `#ffa690`, `#f7f3eb` och `#1c1815`. Den mörka känslan är kvar.

### Översikten `/`
- Rubriken använder Bree Serif (samma lokala woff2-fil som Kafé Karsbjer) i vikt 400. Filen preloadas och har en lokal reserv med matchade mått (`size-adjust`, `ascent-override`, `descent-override`).
- axe-core 0 fel vid 360, 390, 768 och 1440 px. Tangentbord: alla fem länkar har synlig fokusram, träffytor 44 px, ingen horisontell överflytning och inga brutna bilder.
- CLS 0 och LCP 0,32 s live.

### Kafé Karsbjer
- Mobil navigering har 1,5 rem kolumnavstånd så att länkarna byter rad redan före typsnittsbytet. CLS gick från 0,0402 till 0,0011.

### Prestanda live efter runda 8

Mätt i Playwright/CDP med mobil emulering (360×800, DPR 2, 4× CPU, 150 ms RTT, 1,6 Mbit/s, kall cache). Lighthouse-binär finns inte i miljön, så LCP och CLS är mätta med PerformanceObserver.

| Sida | LCP | CLS | Första last | Efter full rullning |
| --- | --- | --- | --- | --- |
| Översikten `/` | 0,32 s | 0 | 11 KB | 11 KB |
| Kafé Karsbjer | 0,54 s | 0,0011 | 135 KB | 135 KB |
| Bai Cha | 0,60 s | 0 | 93 KB | 212 KB |
| HairbyKiiba | 0,50 s | 0 | 96 KB | 395 KB |
| RS Barber | 0,54 s | 0,0001 | 152 KB | 189 KB |
| Salong Drottninggatan | 1,06 s | 0 | 134 KB | 300 KB |

Alla ligger under 2,5 s LCP och 0,1 CLS. Siffrorna varierar något mellan körningar.

### Kontroller efter runda 8

Lokalt:
- `npm run check`: 0 fel, 0 varningar, 0 tips.
- `npm run build`: 7 sidor byggda.
- `node tools/fakta-kontroll.mjs`: 0 fel.
- axe-core vid 360, 390, 768 och 1440 px: 0 fel på alla sju sidor.
- Playwright vid 360, 390, 768 och 1440 px: ingen horisontell överflytning, inga brutna bilder, inga träffytor under 44×44 px, en `<h1>` per sida, alla interna ankare har mål, `lang="sv"`.
- `prefers-reduced-motion`: `scroll-behavior: auto`, 0 animationer.
- Tangentbord och fokus: synlig fokusram på alla fokuserbara element, även skip-länken; nästa tabb efter skip går in i `<main>`.
- Skärmbilder granskade lokalt: översikten 390 och 1440, Bai Cha hero 390/1440 samt drycker och om 390, RS Barber hero 390/1440 samt om och hitta hit 390.

Live efter publicering:
- Alla fem sidor, översikten, 404, `robots.txt`, `sitemap.xml` och `favicon.svg` svarar 200.
- 170 interna resurser och länkar kontrollerade: 0 fel.
- JSON-LD live: fem block med rätt `@type` och endast tillåtna fält. Inga öppettider, betyg eller priser. `noindex, nofollow` på alla sju sidor.
- axe-core live vid 390 och 1440 px: 0 fel på alla sju sidor. Översikten även vid 360 och 768 px: 0 fel.
- Playwright live vid 360 och 768 px: 0 överflytningar, 0 brutna bilder, 0 träffytor under 44×44 px, alla interna ankare har mål.
- Playwright live vid 1440 px: 18 tabbar per sida, alla med synlig fokusram; skip-länken fungerar och menyerna är nåbara.
- Översikten live: Bree Serif laddad, alla fem länkar 44 px och synlig fokusram.
- Livekontroll av Bai Cha och RS Barber enligt ovan.
- Skärmbilder live granskade: översikten 390 och 1440, Bai Cha 390, RS Barber 390.
- Prestanda live enligt tabellen ovan.
- Sidorna har `noindex, nofollow`. Inget är skickat till bolagen.

## Runda 4 – publicerad

### Bai Cha
- Bytte taro-lila `#b69be6` mot korall `#e8835c` i hero-ramen, om-partiet och hover på mörk knapp. Inga lila eller indigo ytor finns kvar.
- Tog bort de färgade vänsterkantstrecken på dryckeslistan. Dryckesnamnen har fått större grad i stället.

### RS Barber
- Höjde sekundärtextens färg från `#b9b2a6` till `#e6e0d4` för starkare kontrast på mörk botten.
- Tog bort den röda ramen runt pristavlan och de röda toppstrecken på betygsblocket och öppettidsrutan. Pristavlan och öppettiderna är kvar som grå ytor med stor typ.
- Ökade rubriken i öppettidsrutan till 2 rem.

## Runda 5 – publicerad

- Fokusmarkeringar: varje sida har en ring som syns mot sin sektionsbakgrund (ljus på mörka ytor, mörk på ljusa och färgade ytor). Kontrasten är kontrollerad med tangentbordsnavigering.
- Träffytor: fristående länkar, navigeringslänkar och ordmärken är minst 44×44 px. Översiktens och 404:s länkar fick samma min-höjd.
- Copy: Kafé Karsbjers varulista är en ren namnlista, Bai Cha har tagit bort "och desserter" och "Nya smaker dyker upp på Instagram", HairbyKiiba skriver "Klippning, färg och balayage" utan ordet styling och bokning sker via Bokadirekt eller SMS. Källor är tillagda där de saknades.
- Hero-ramar: Karsbjer har en matt pappersram, HairbyKiiba ingen ram, Bai Cha behåller sin korallram och övriga sina egna lösningar. Sidorna delar inte längre samma rammönster.
- Bildrutnät: Bai Cha och HairbyKiiba visar nu bildtexterna under alla bilder. Tidigare hamnade de mellanliggande bildtexterna utanför rutnätet och täcktes av nästa bild.
- RS Barber använder en enda självhostad IBM Plex Sans-fil för vikterna 400–600 i stället för tre filer.
- 404 har fått en egen OG-bild (`og/404.jpg`, 1200×630) i stället för översiktens.
- Oanvända CSS-variabler och oanvänd `currentYear` är borttagna. `tools/fetch-fonts.mjs` hämtar IBM Plex Sans som en viktområdesfil.

## Runda 6 – publicerad

- Copy städd mot `UNDERLAG.md`: HairbyKiiba visar "SMS:" med `sms:`-länk, Bai Cha skriver "kategorierna och några kända drycker" i stället för "hela menyn" och Salong Drottninggatan har tagit bort "Fler alternativ finns på bokningssidan".
- Kafé Karsbjer: "Från bagarstugan" upprepar inte längre varulistan. Kvar är platsen och kaffet från Pennybridge Roasters.
- Salong Drottninggatan: galleriet heter "Från salongen", har ankaret `#salongen` och en egen tvåkolumnslayout (stor bild till vänster över två rader, två bilder till höger, två under). Rubrik, ankare och rutnät delas inte längre med RS Barber.
- RS Barber: ordmärket har `min-width: 44px`, så mobil träffyta blir 44×54 px.
- `UNDERLAG.md` och `tools/slopscore-granskning.md` är rättade till sju OG-bilder och tio typsnittsfiler.

## Runda 7 – publicerad (SEO, prestanda, tillgänglighet, copy)

### Sökoptimering och delning

- Unik `title` och meta description på alla sju sidor. `canonical` pekar på respektive adress: översikten `/`, de fem sidorna med avslutande snedstreck och 404 `/404.html`.
- `og:locale` sv_SE, `og:site_name`, Open Graph och Twitter-kort (`summary_large_image` med title, description och image) på alla sju sidor.
- `site/public/sitemap.xml` innehåller översikten och de fem sidorna. `site/public/robots.txt` pekar på sitemap.xml. `@astrojs/sitemap` är borttagen ur `astro.config.mjs`; filerna är statiska och sitemap innehåller sex adresser.
- JSON-LD per sida: `Bakery` (Kafé Karsbjer), `CafeOrCoffeeShop` (Bai Cha), `HairSalon` (HairbyKiiba), `BarberShop` (RS Barber och Salong Drottninggatan). Bara verifierade fält är med: `@context`, `@type`, `@id`, `name`, `url`, `telephone`, `image`, `address`, `hasMap` och `sameAs`.
- Borttaget ur JSON-LD: `description`, `openingHoursSpecification` och `aggregateRating`. Öppettider och omdömen läggs inte till förrän ägarna har bekräftat tiderna.
- `tools/fakta-kontroll.mjs` validerar nu canonical, og:locale, og:site_name, Twitter-kort, JSON-LD-typ, obligatoriska fält, E.164-telefon, adress, bild, sameAs, att inga otillåtna fält finns, sitemap/robots, srcset/sizes/preloads och 404-länkar. 0 fel lokalt och live.

### Prestanda på mobil (360 px)

- Alla bilder har `width`/`height`, `alt`, `srcset` och `sizes`. Hero och logotyp laddas direkt; övriga bilder har `loading="lazy"`.
- Responsiva WebP-varianter i 320, 480, 640, 720, 800, 960 och 1200 px (under originalets bredd) för innehållsbilder. Logotyper har egna bredder. `tools/build-responsive.mjs --force` återskapar dem med kvalitet 75.
- Hero-bilden preloadas med `imagesrcset`/`imagesizes` och `fetchpriority="high"`. Endast första (rubrik) typsnittsfilen preloadas.
- Byte: Salong Drottninggatans hero valde tidigare `hero-800.webp` (94 KB) i 360-mätningen. Med 720-varianten laddas nu `hero-720.webp` (70 KB) i stället för originalet på 181 KB. Kafé Karsbjers hero är original 640 px (62 KB) eftersom originalet redan är 640 px. Bai Chas och HairbyKiibas hero laddar 640-varianter på 15–18 KB.
- CLS-fix: varje typsnitt har en lokal reserv (`@font-face` med `local(...)`, `size-adjust`, `ascent-override` och `descent-override`). Bai Chas CLS gick från 0,1514 till 0. Salong Drottninggatan gick från 0,264 till 0,0001. Kafé Karsbjer har 0,0402 från att navigeringslänkarna byter rad när texttypsnittet laddas. Övriga ligger på 0–0,0001.
- Mätning: Playwright/CDP med mobil emulering (360×800, DPR 2, 4× CPU, 150 ms RTT, 1,6 Mbit/s, kall cache). Lighthouse-binär fanns inte i miljön, så LCP och CLS är mätta med PerformanceObserver i stället för Lighthouse.

Siffror live, senaste mätningen:

| Sida | LCP | CLS | Första last | Efter full rullning |
| --- | --- | --- | --- | --- |
| Kafé Karsbjer | 0,72 s | 0,0402 | 135 KB | 135 KB |
| Bai Cha | 0,75 s | 0 | 146 KB | 212 KB |
| HairbyKiiba | 0,62 s | 0 | 119 KB | 395 KB |
| RS Barber | 0,60 s | 0,0001 | 168 KB | 189 KB |
| Salong Drottninggatan | 1,25 s | 0,0001 | 166 KB | 300 KB |

Lokalt med samma profil och preview-servern: Kafé Karsbjer LCP 1040 ms/CLS 0,0402, Bai Cha 1880/0, HairbyKiiba 708/0, RS Barber 724/0,0001 och Salong Drottninggatan 1648/0,0001. Lokala siffror varierar mellan körningar på grund av preview-proxyn. Alla fem ligger under 2,5 s LCP och 0,1 CLS, alltså inom "bra" för båda måtten.

### Tillgänglighet och robusthet

- axe-core (WCAG 2.0/2.1/2.2 A och AA): 0 fel lokalt vid 360, 390, 768 och 1440 px på alla fem sidor, översikten och 404. Live: 0 fel vid 390 och 1440 px på alla sju sidor.
- `prefers-reduced-motion`: `scroll-behavior: auto` och inga animationer på alla sidor.
- Tangentbord: synlig fokusram på alla fokuserbara element (16 tabbar per sida kontrollerade live), meny och galleri nåbara, ingen fokusfälla. "Hoppa till innehållet" flyttar nästa steg till första länken i `<main>`.
- `lang="sv"` på alla sju sidor. Inga engelska rester i text, `alt`, `title` eller `aria-label` enligt skriptkontroll.
- 404 länkar till översikten och alla fem sidorna.
- Alla interna länkar, bilder, bildvarianter, typsnitt, OG-bilder, CSS och sitemap/robots svarar 200 live: 181 adresser kontrollerade, 0 fel.
- Playwright live vid 360 och 768 px: ingen horisontell överflytning, inga brutna bilder, inga träffytor under 44×44 px, en `<h1>` per sida och alla interna ankare har mål.

### Avslutande copy- och designrunda

- Kafé Karsbjer: "Från bagarstugan" och "Om Karsbjer" upprepar inte längre "bagarstuga i Wadköping" tre gånger. Kvar är kaffet från Pennybridge Roasters och "Här finns fika och bakverk."
- Bai Cha: "Om Bai Cha" upprepar inte "öppnade 2020" och "först i Örebro", som står i hero. Kvar är "Här serveras söta drycker med tapiokapärlor."
- HairbyKiiba: "Om Kiiba" upprepar inte adressen och FRISÖR&CO. Kvar är klippning, färg, balayage, extensions och bokningsraden.
- RS Barber: "Om RS Barber" upprepar inte adressen och tjänstelistan. Kvar är "Över sex års erfarenhet i branschen" och "Skäggtrim och rakning finns. Fråga om pris vid bokning."
- Varje sida har kvar minst en platsdetalj: Karsbjer (matt pappersram, Pennybridge Roasters), Bai Cha (neonskylt, Foodora-kategorier och drycker), HairbyKiiba (citat från Kiiba, lookbook), RS Barber (pristavla, sex års erfarenhet) och Salong Drottninggatan (Rawa-raden, "Från salongen"-galleriet).
- Visuell kontroll av hero och om-partier på 360 px samt hero på 768 px för Salong Drottninggatan och HairbyKiiba. Inga nya fakta är tillagda.

## Kontroller efter runda 7

Lokalt:

- `npm run check`: 0 fel, 0 varningar, 0 tips.
- `npm run build`: 7 sidor byggda.
- `node tools/fakta-kontroll.mjs`: 0 fel. Kontrollerar fakta, SEO-delning, JSON-LD, srcset/sizes/preloads, sitemap/robots, 404-länkar och OG-bilder.
- axe-core vid 360, 390, 768 och 1440 px: 0 fel på alla sju sidor.
- Playwright vid 360, 390, 768 och 1440 px: ingen horisontell överflytning, inga brutna bilder, inga träffytor under 44×44 px, en `<h1>` per sida, alla interna ankare har mål, `lang="sv"`.
- `prefers-reduced-motion`: `scroll-behavior: auto`, 0 animationer.
- Tangentbord och fokus: alla fokuserbara element har synlig fokusram, även skip-länken; nästa tabb efter skip går in i `<main>`.
- Visuella skärmbilder på 360 px för alla fem sidor (hero och om-parti) samt 768 px för Salong Drottninggatan och HairbyKiiba.

Live efter publicering:

- Alla fem sidor, översikten, 404, `robots.txt`, `sitemap.xml` och `favicon.svg` svarar 200.
- 181 interna resurser och länkar: 0 fel.
- JSON-LD live: fem block med rätt `@type` och endast tillåtna fält. Inga öppettider, betyg eller priser.
- axe-core live vid 390 och 1440 px: 0 fel på alla sju sidor.
- Playwright live vid 360 och 768 px: 0 överflytningar, 0 brutna bilder, 0 träffytor under 44×44 px.
- Playwright live vid 1440 px: synlig fokusram på skip-länk och 16 tabbar per sida; nästa tabb efter skip går in i `<main>`; menyerna nåbara.
- Prestanda live enligt tabellen ovan.
- Sidorna har `noindex, nofollow`. Inget är skickat till bolagen.

## Kvar

1. Anti Web Slop: ingen ny mätning från oss. Alvins mätning 17 december 01:50 visade Bai Cha 3 %, RS Barber 1 % och översikten 18 % (Has taste). Tecknen är åtgärdade i runda 8. Runda 9 är en hantverksrunda utan ny mätning. Runda 10 är en visuell och språklig finslipning utan ny mätning. Runda 11 är en sista granskning och test av kantfall utan ny mätning. Runda 12 är små säkra förbättringar av kantfall, bild och HTML utan ny mätning. Runda 13 är en sista puts- och slutkontroll utan ny mätning. Runda 14 lägger till favicons och apple-touch-icons och åtgärdar tre fynd från en färsk granskare, utan ny mätning. Runda 15 är en mobilbesökargranskning med kompletta öppettider, utan ny mätning. Runda 16 är ett blintest och en överlämningsguide, utan ny mätning. Runda 17 är en städning och slutkontroll, runda 18 är en meny- och uppläggsrunda, runda 19 är en mobilanpassning, runda 20 är en mobilrensning, runda 21 är en mobilgenomgång, runda 22 är en figma-anpassning och runda 23 är en enklare hero på mobil, alla utan ny mätning. Inga uppgifter ligger på mätningen.
2. Bekräfta fakta med ägarna: tider, telefonnummer, priser och avvikande adressuppgifter. Se `UNDERLAG.md`. Öppettider och omdömen kan läggas i JSON-LD först när tiderna är bekräftade.
3. Kontrollera logotyp- och bildrättigheter med bolagen.
