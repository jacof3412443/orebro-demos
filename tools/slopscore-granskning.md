# Slop Score och egen granskning

Datum: 16 december 2026. Sidorna är publicerade på GitHub Pages och mätta/granskade efter ombyggnaden.

## Resultat efter Alvins mätning 23:35–23:45

| Sida | Slop Score | Band | Tecken |
| --- | --- | --- | --- |
| Kafé Karsbjer | 0 % | Handmade | Inga |
| Bai Cha | 11 % | Handmade | AI purple, Cards with a colored stripe |
| HairbyKiiba | 0 % | Handmade | Inga |
| RS Barber | 4 % | Handmade | Dark mode with dim gray text, Cards with a colored stripe |
| Salong Drottninggatan | 0 % | Handmade | Inga |
| Översikten `/` | Inte mätt | – | – |

## Resultat efter Alvins mätning 17 december 2026 (01:50)

| Sida | Slop Score | Band | Tecken |
| --- | --- | --- | --- |
| Kafé Karsbjer | 0 % | Handmade | Inga |
| Bai Cha | 3 % | Handmade | Cards with a colored stripe |
| HairbyKiiba | 0 % | Handmade | Inga |
| RS Barber | 1 % | Handmade | Dark mode with dim gray text |
| Salong Drottninggatan | 0 % | Handmade | Inga |
| Översikten `/` | 18 % | Has taste | The usual typeface |

## Åtgärder i runda 8

- **Bai Cha:** Korallblocket bakom herofotot (`.hero-photo::before`) är borttaget. Mintramarna runt herofakta är borttagna och ersatta med fet minttext och luft. De mörka toppstrecken på kategorilistan, dryckeslistan och betygsraden är borttagna. Korallen finns kvar i om-partiet och på hover på mörk knapp. Inga färgade kantstreck eller färgade pseudoelement finns kvar.
- **RS Barber:** Bakgrunden är varmare: `#1c1815` och `#2f2a25` i stället för kolsvart och mörkgrå. All text är varm vit `#f7f3eb`; accenter och länkar är ljus korall `#ffa690` (7,51:1 mot varmgrå och 9,33:1 mot varm kolsvart). Knappens hover är `#b83a24` med vit text (5,17:1). Alla 47 textelement på sidan har minst 7,51:1 i kontrast. Den mörka känslan är kvar.
- **Översikten `/`:** Rubriken använder Bree Serif (samma lokala woff2-fil som Kafé Karsbjer) med preload och lokalt reservmått (`size-adjust`, `ascent-override`, `descent-override`). Rubriken är 400 i stället för syntetisk fetstil. axe 0 fel vid 360, 390, 768 och 1440 px, synlig fokusram på alla länkar, träffytor 44 px och CLS 0.
- **Kafé Karsbjer:** Mobil navigering har 1,5 rem kolumnavstånd så att länkarna byter rad redan före typsnittsbytet. CLS gick från 0,0402 till 0–0,0011.

## Runda 9 – hantverksgranskning

- **Kafé Karsbjer:** Varorna är grupperade i Bakat, Matigt och Dryck i stället för en lång lista. Storybilderna har bildtexter. Storyn nämner kanelbullar och pain au chocolat från Visit Örebro. Öppettiderna är en enkel tabell på den gula ytan i stället för en ruta. Rubriken är "Hitta till bagarstugan".
- **Bai Cha:** Kategorierna är en lös textrad i stället för tabellrader och Snacks är tillagt. Fotogriden är två kolumner med en hög bild och en bred bild, olika HairbyKiibas lookbook. Bildtexterna är mer specifika. Rubrikerna är "Bubble tea sedan 2020" och "Hitta till Krämaren".
- **HairbyKiiba:** Prislistan är grupperad i Klippning, Färg, Extensions och Övrigt. Rubrikerna är "Kiiba om färg och balayage" och "Hitta till FRISÖR&CO". Lookbook-bildtexterna är mer specifika.
- **RS Barber:** Pristavlan visar 30 min för klippning och klippning + skägg. Rubrikerna är "Bakom stolen" och "Hitta till Jakobsgatan". Galleriet har en kort inledning.
- **Salong Drottninggatan:** Google-betyget 4,5 av 5 och 48 omdömen är tillagt i hero. Rawa-raden ligger i hero. Rubrikerna är "Prislista" och "Hitta till Drottninggatan". Prislistan och galleriet har korta inledningar. Beskrivningen säger barbershop och frisör.
- **Översikten:** Salong Drottninggatan visas som barbershop och frisör.
- Inga nya fakta är tillagda. Allt kommer från `UNDERLAG.md`.

## Runda 10 – visuell och språklig finslipning

- **Kafé Karsbjer:** Hero-fotot har bildtexten "Kanelbulle och kaffe." Länkar och knappar har mjuka övergångar på 0,18 s. Rubriker använder `text-wrap: balance` och brödtext `text-wrap: pretty`.
- **Bai Cha:** Navigeringen är 3 + 2 i ett rutnät vid 360 och 390 px. Fotogalleriet är två kolumner även på mobil: en bred bild, två sidor vid sidan av varandra och en bred bild. Omdömesraden bryter före länken. Mjuka övergångar och `text-wrap`.
- **HairbyKiiba:** Lookbooken är två kolumner även på mobil: en bred bild överst och fyra bilder i två rader under. Citatet har fått luft under rubriken. Mjuka övergångar och `text-wrap`.
- **RS Barber:** Navigeringen är 2 + 2 vid 390 px. Galleriet är två kolumner även på mobil. Omdömesraden bryter före länken. Hero-fotot har bildtexten "Fasaden på Jakobsgatan 23B." Mjuka övergångar och `text-wrap`.
- **Salong Drottninggatan:** Galleriet är två kolumner även på mobil. Hero-fotot har bildtexten "Skylten och entrén på Drottninggatan 21." Navigeringen är 2 + 2 vid 360 px. Mjuka övergångar och `text-wrap`.
- **Översikten:** Verifierade öppettider visas per rad. Mjuka övergångar och `text-wrap`.
- **404:** Rubriken använder Bree Serif med lokal fil och preload. Mjuka övergångar och `text-wrap`.
- `prefers-reduced-motion` stänger av alla övergångar och all animation på alla sidor.
- Inga nya fakta är tillagda. Allt kommer från `UNDERLAG.md`.

## Runda 11 – slutgranskning och kantfall

- **Kafé Karsbjer:** Versala småetiketter är borttagna. Platsraden "Wadköping" och hero-fakta "Öppet" och "Adress" står i normal skrift.
- **Bai Cha:** Versala platsraden är borttagen. Den breda skärmens fotogrid är 2×2 med 4:5-bilder och uppdaterad `sizes` så att bilderna blir skarpa. Hero-rubriken är 5vw så att "Drottninggatan 27" håller ihop vid 1024 px.
- **HairbyKiiba:** Citatets namn står i normal skrift. Första lookbook-bilden har `sizes` 640 px för skarpare variant.
- **Salong Drottninggatan:** Hero-rubriken är mindre under 380 px så att 320 px inte får horisontell överflytning.
- **RS Barber, översikten och 404:** Inga ändringar. RS Barbers versaler är stora rubriker, knapptext och pristavlans etiketter.
- AI-slop-checklistan: inga versala småetiketter, inga ikonrutor, inga glöder, blobbar, gradienter, skuggor eller rundade kort, inga identiska kortrader, ingen Tailwind-grå accent, gräddvitt bara hos Kafé Karsbjer med eget typsnitt.
- Kantfall: 320, 360, 1024 och 1920 px rena; textzoom 200 % ren vid 768–1440 px; JavaScript av fungerar med innehåll och navigering; tangentbord når alla fokuserbara element med synlig ram; långsamt nätverk LCP 0,57–1,62 s och CLS 0–0,028. Kombinationen 390 px och 200 % textzoom är inte åtgärdad.
- Bilder: 33 bilder per bredd, 0 brutna. Alt-texter och bildtexter kontrollerade mot `UNDERLAG.md`. RS Barbers galleri bild 1 har låg upplösning i källan.
- Svenska: läst igenom utan stavfel eller påståenden utan stöd. Enda ändringen är Bai Chas rubrikrad.
- Inga nya fakta är tillagda.

## Runda 12 – kantfall, bild och HTML

- **Alla fem bolagssidor:** skydd för textzoom 200 %: text och rutnät får krympa och bryta ord; flexibla navkolumner hos Bai Cha, RS Barber och Salong Drottninggatan; pristavla och prislista kan bryta hos RS Barber och Salong Drottninggatan. 390 px + 200 % är ren på alla sju sidor.
- **RS Barber:** galleri bild 1 visas i 376 px på bred skärm, 541 px på tablet och 343 px på mobil så att den inte förstoras. Ingen skarpare verifierad publik bild hittades. Pristavlan har `role="group"` för giltig `aria-label`.
- **W3C HTML-validator:** alla sju sidorna utan fel och varningar.
- **Externa länkar:** Instagram, Google Maps och Bokadirekt svarar 200. Foodora svarar 403 för automatiska anrop men länken är verifierad mot `UNDERLAG.md`.
- **MORGONRAPPORT.md:** skriven för Alvin.
- Inga nya fakta är tillagda.

## Runda 13 – slutputs och slutkontroll

- Inga ändringar i sidorna. Första skärmen på mobil, hero-rubriker, bildskärpa, beskärning, avstånd och sidfot granskades utan att någon verklig svaghet hittades.
- Alla sju OG-bilder kontrollerade: 1200×630 med firmanamn eller sidtitel.
- JSON-LD och fakta kontrollerade; inga påhittade fakta.
- Slutkontroll live: alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar.
- `MORGONRAPPORT.md` kontrollerad och uppdaterad.

## Runda 14 – favicons, färsk granskning och slutkontroll

- **Favicons och apple-touch-icons:** alla sju sidor har eget monogram i sidans rubriktypsnitt och färg, som SVG och 180×180 PNG, länkat i `<head>`.
- **Färsk granskning:** Salong Drottninggatans hero-rubrik bröt ordet "Drottninggatan" vid 1440 px; maxstorleken är sänkt. RS Barbers galleri har nu de två nedersta bilderna centrerade. HairbyKiibas logotyp är större i sidhuvudet.
- **Omdömescitat:** inga verifierade korta citat ur Google-omdömen finns i `UNDERLAG.md`; inga citat är tillagda.
- **Slutkontroll live:** alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar.

## Runda 15 – mobilbesökare, länkar och kompletta öppettider

- **Mobilbesökargranskning:** alla sidor, knappar och länkar kontrollerade. Alla externa länkar svarar 200, telefon- och SMS-länkar pekar rätt, alla interna ankare har mål. Tonen är konsekvent och fakta stämmer.
- **Översikten:** kompletta öppettider för Bai Cha, HairbyKiiba och Salong Drottninggatan. Tiderna får bryta rad.
- **Bai Cha:** hero visar hela veckans öppettider.
- **Slutkontroll live:** alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar.

## Runda 16 – blintest och överlämningsguide

- **Blintest:** en färsk granskare tittade bara på skärmbilder av alla sidor vid 390 och 1440 px. Alla fem bolagssidor bedömdes se ut som riktiga småföretag i Örebro och inte som AI-byggda. Endast de avsiktliga demotexterna avslöjade demo. Inga ändringar i sidorna.
- **Överlämningsguide:** `README.md` har en steg-för-steg-guide för kundens egen domän, bilder, borttagning av `noindex`, sidfot och publicering.
- **Slutkontroll live:** alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar.

## Åtgärder efter mätningen 16 december

- **Bai Cha:** Taro-lila `#b69be6` är utbytt mot korall `#e8835c` i hero-ramen, om-partiet och hover på mörk knapp. De färgade vänsterkantstrecken på dryckeslistan är borttagna. Dryckesnamnen har större grad i stället.
- **RS Barber:** Sekundärtexten är ändrad från `#b9b2a6` till `#e6e0d4`. Den röda ramen runt pristavlan och de röda toppstrecken på betygsblocket och öppettidsrutan är borttagna. Pristavlan och öppettiderna är kvar som grå ytor med stor typ.
- **Runda 5:** Fokusringar med kontrast, 44×44-träffytor, bildtexter under alla bilder i Bai Chas och HairbyKiibas rutnät, egen 404-OG, en IBM Plex-fil för 400–600 och copy städad mot `UNDERLAG.md`. Se `STATUS.md`.

## Anti Web Slop: Kafé Karsbjer

- URL: https://jacof3412443.github.io/orebro-demos/kafe-karsbjer/
- Resultat: **0 av 100**, bandet **Handmade** ("Doesn't look vibe-coded. Someone made decisions here.")
- Texten på resultatsidan: "No trace of AI", "Down from 33%".
- Kategorier: Fingerprints, Type, Color, Layout, Components, Copy, Images. Alla visar "Nothing".
- Skärmbild: `tools/slopscore-karsbjer.png`.

Första försöket visade den gamla, cachade mätningen från före ombyggnaden (33 av 100, "Has taste"). Efter "Measure again" kördes en ny mätning mot den publicerade sidan och gav 0 av 100. Den gamla siffran ligger kvar i sidans `<title>` på resultatsidan, men sidans innehåll visar 0%.

Anti Web Slop ger bara en gratis mätning per anslutning och kräver inloggning för fler. Därför är de andra fyra sidorna granskade för hand mot samma sju kategorier.

## Egen granskning av övriga fyra

### Bai Cha

- **Fingerprints:** Egen favicon, egen title och description, inga byggverktygsmärken, inga `#`-länkar.
- **Type:** Baloo 2 för rubriker och Asap för brödtext. Inget Inter. Egna storlekar och avstånd.
- **Color:** Nästan svart grönt, mint, mango, korall och varm vit. Taro-lila är utbytt mot korall efter mätningen. Inga gradienter, glöder eller blobbar. Kontrast kontrollerad med axe.
- **Layout:** Asymmetrisk hero, lista i två kolumner för kategorier och drycker, fotogrid, korallfärgat om-parti. Inte tre likadana kort eller allt centrerat.
- **Components:** Inga ikonrutor, inga rundade hörn, inga färgade kantstreck på dryckeslistan, kategorilistan, betygsraden eller herofakta. Korallblocket bakom herofotot är borttaget i runda 8. En huvudknapp per skärm och textlänkar som sekundära val.
- **Copy:** Adress, plan 3, tider, kända drycker och betyg med källa. Inga AI-fraser, emojis eller utropstecken. "Du hittar oss" ändrat till "Caféet ligger" så att sidan inte använder första person plural.
- **Images:** Riktiga foton av drycker, neonskylten och koppen.

### HairbyKiiba

- **Fingerprints:** Egen favicon, egen title och description, bolagets logotyp.
- **Type:** Bodoni Moda för rubriker och Jost för brödtext. Egna storlekar.
- **Color:** Ljus sten, espresso, taupe och pudrig rosabeige. Inga gradienter eller glöder.
- **Layout:** Hero med porträtt, pristabell med öppettider, citat, lookbook och bokningsdel. Varierade sektionsformer.
- **Components:** Inga ikonrutor, inga rundade hörn. Huvudknapp i hero och i bokningsdelen, textlänk som sekundärt val.
- **Copy:** Riktigt citat från Kiiba, priser och tider från Bokadirekt, betyg med källa. Generisk formulering i hero är borttagen.
- **Images:** Riktiga foton av hår, salong och entré.

### RS Barber

- **Fingerprints:** Egen favicon, egen title och description, bolagets logotyp.
- **Type:** Big Shoulders Display för rubriker och IBM Plex Sans för brödtext. Egna storlekar.
- **Color:** Varm kolsvart, varm vit, ljus korall och varmgrå. All text har minst 7,5:1 i kontrast efter runda 8. Inga gradienter eller glöder.
- **Layout:** Hero med pristavla, bildgalleri, om-del med logotyp och betyg, bokningsdel med öppettider. Inte tre kort.
- **Components:** Inga ikonrutor, inga rundade hörn, inga färgade kantstreck på pristavla, betyg eller öppettider. En huvudknapp per skärm, textlänkar vid sidan.
- **Copy:** Klippning 250 kr, klippning med skägg 300 kr, alla dagar 10–20, betyg med källor. Floskeln "med känsla för form och detaljer" är borttagen.
- **Images:** Riktiga foton från stolen, fasaden och logotypen.

### Salong Drottninggatan

- **Fingerprints:** Egen favicon, egen title och description, skyltutsnitt som logotyp.
- **Type:** Rokkitt för rubriker och Cabin för brödtext. Egna storlekar.
- **Color:** Skyltsvart, papper, buttergul och gatstensgrå. Inga gradienter eller glöder.
- **Layout:** Fasadfoto i hero, tvåkolumnig prislista, galleri på buttergul botten, besöksdel med öppettider. Inte tre kort.
- **Components:** Inga ikonrutor, inga rundade hörn. En huvudknapp per skärm, textlänkar vid sidan.
- **Copy:** Alla tio priser från Bokadirekt, adress, telefon, tider och betyg med källa. "Frisören Rawa står bakom stolen" är en konkret uppgift från salongens beskrivning.
- **Images:** Riktiga foton av salongen, klippningar och hyllan.

## Gemensamma kontroller efter publicering

- `cd site && npm run check`: 0 fel.
- `cd site && npm run build`: sju sidor byggda.
- `node tools/fakta-kontroll.mjs`: 0 fel.
- axe-core (WCAG 2.0/2.1/2.2 A och AA) mot alla sju live-sidor vid 390 och 1440 px samt översikten vid 360 och 768 px: 0 fel.
- Mobil 360 och 390 px samt 768 och 1440 px live: ingen horisontell överflytning, inga brutna bilder, inga träffytor under 44×44 px.
- Alla interna ankare finns. 170 interna resurser och länkar svarar 200 live. Alla sju OG-bilder svarar 200 och alla tio typsnittsfiler laddar.
- JSON-LD live: fem block med rätt `@type` och endast tillåtna fält. `noindex, nofollow` på alla sju sidor.
- Tangentbord live vid 1440 px: 18 tabbar per sida, alla med synlig fokusram; skip-länken fungerar.
- Prestanda live efter runda 10: se `STATUS.md`.
- Externa länkar: Instagram, Bokadirekt och Google Maps svarar. Foodora svarar 403 mot curl men länken är densamma som används i `UNDERLAG.md`.
