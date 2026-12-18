# Morgonrapport till Alvin – 18 december 2026

## Live

Alla sidor har `noindex, nofollow`. Inget är skickat till eller visat för bolagen.

- Översikt: https://jacof3412443.github.io/orebro-demos/
- Kafé Karsbjer: https://jacof3412443.github.io/orebro-demos/kafe-karsbjer/
- Bai Cha: https://jacof3412443.github.io/orebro-demos/bai-cha/
- HairbyKiiba: https://jacof3412443.github.io/orebro-demos/hairbykiiba/
- RS Barber: https://jacof3412443.github.io/orebro-demos/rs-barber/
- Salong Drottninggatan: https://jacof3412443.github.io/orebro-demos/salong-drottninggatan/

### Variant 2 (ny layout, samma fakta)

- Översikt: https://jacof3412443.github.io/orebro-demos/v2/
- Kafé Karsbjer: https://jacof3412443.github.io/orebro-demos/v2/kafe-karsbjer/
- Bai Cha: https://jacof3412443.github.io/orebro-demos/v2/bai-cha/
- HairbyKiiba: https://jacof3412443.github.io/orebro-demos/v2/hairbykiiba/
- RS Barber: https://jacof3412443.github.io/orebro-demos/v2/rs-barber/
- Salong Drottninggatan: https://jacof3412443.github.io/orebro-demos/v2/salong-drottninggatan/

Den nuvarande versionen, startsidan, 404 och sitemap är oförändrade.

## Vad som är unikt för varje sida

- **Kafé Karsbjer:** Linne, rostrött och Bree Serif. Hamburgermeny och snabbfakta i sidans stil. Bagarstuga i Wadköping med varugrupper i disken, priser står i disken och bilder på kanelbulle och bakverk.
- **Bai Cha:** Mörkgrönt, mint och Baloo 2. Hamburgermeny och snabbfakta i sidans stil. Bubble tea på plan 3 i Krämaren, kategorier och drycker från Foodora, 2×2-fotogrid och tydlig skillnad mellan leveranspriser och butikspriser.
- **HairbyKiiba:** Sten, espresso och Bodoni Moda. Hamburgermeny och snabbfakta i sidans stil. Frisör på Trädgårdsgatan 22B med grupperad prislista från Bokadirekt, Om Kiiba med citat och betyg, lookbook med fem bilder och öppettider i besökssektionen.
- **RS Barber:** Varm kolsvart, korall och Big Shoulders Display. Hamburgermeny och snabbfakta i sidans stil. Pristavla i hero, galleri från salongen, Om RS Barber med betyg från Bokadirekt och Google och bokning via Bokadirekt.
- **Salong Drottninggatan:** Skyltsvart, papper och Rokkitt. Hamburgermeny och snabbfakta i sidans stil. Barbershop och frisör med tio tjänster från Bokadirekt, Om salongen med Rawa-raden och betygen och galleri med bilder från salongen.
- **Översikten:** Enkel förteckning med hamburgermeny, typ, adress och verifierade öppettider för alla fem.

## Vad som är unikt i variant 2

- **Kafé Karsbjer:** Mörk scen med centrerad rubrik och bilden som reser sig ur scenen, smörgul "I disken", tre bilder, lingonröd "Om" med stort betyg och mörk "Hitta hit".
- **Bai Cha:** Ljus cream-bas, mint hero-scen, mörk dryckesmeny med kategorier och fyra kända drycker, korall "Om", förskjuten 4-bildsrad och mörk "Hitta hit" med mint-tabell.
- **HairbyKiiba:** Rosabeige hero-scen, Lookbook först i tolv kolumner, mörk prislista med prickade linjer, stort citat och bild/text, rosabeige "Hitta hit" med öppettider och entréfoto.
- **RS Barber:** Svart-vit-röd affisch med svart sidhuvud, stor versal hero-rubrik, vit prisbricka, varmgrå "Om" med två betyg, ljust galleri och röd "Hitta hit".
- **Salong Drottninggatan:** Svart skylt-sidhuvud, buttergul hero-scen, mörk prislista med prickade linjer, buttergul "Om", ljust kontaktblad och mörk "Hitta hit" med buttergul öppettidsbricka.
- **Komponenter från 21st.dev (exakt två):** Craft Hero (site section, `www.craft.do/01-section`) till hero-sektionen och Restaurant Menu Block (`olewandowski1/menu-1`, id 27052) till priser hos HairbyKiiba, RS Barber och Salong Drottninggatan. Kafé Karsbjer och Bai Cha använder bara hero-komponenten.

## Slop Score

- 16 december 2026: Kafé Karsbjer 0 %, Bai Cha 11 %, HairbyKiiba 0 %, RS Barber 4 %, Salong Drottninggatan 0 %.
- 17 december 2026 (01:50): Kafé Karsbjer 0 %, Bai Cha 3 %, HairbyKiiba 0 %, RS Barber 1 %, Salong Drottninggatan 0 %, översikten 18 % (bandet "Has taste").
- Tecknen från 17 december är åtgärdade i runda 8. Runda 9–24 är egna granskningar och anpassningar utan ny mätning. Ingen ny mätning är gjord av oss.

## Kontrollerat

- `npm run check`: 0 fel, 0 varningar, 0 tips. `npm run build`: 13 sidor. `node tools/fakta-kontroll.mjs`: 0 fel (alla 13 HTML-filer, även variant 2).
- Live: alla sju sidor svarar 200. axe-core: 0 fel. Inga horisontella överflytningar och inga brutna bilder.
- Kantfall: 320, 360, 390, 1024, 1440 och 1920 px utan överflytning. Textzoom 200 % vid 390 px och vid 768–1440 px utan överflytning. JavaScript av: innehåll och navigering fungerar. Tangentbord: alla fokuserbara element har synlig fokusram.
- Bilder: alt-texter och bildtexter kontrollerade mot `UNDERLAG.md`. RS Barbers galleri bild 1 visas nu i en storlek där den inte förstoras.
- W3C HTML-validator: alla sju sidorna utan fel och varningar. RS Barbers pristavla fick `role="group"` eftersom `aria-label` på en `div` utan roll gav ett HTML-fel.
- Externa länkar: Instagram, Google Maps och Bokadirekt svarar. Foodora svarar 403 för automatiska anrop men mål och innehåll är verifierade mot `UNDERLAG.md`.
- Slutkontroll runda 13: alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar, `npm run check` 0 fel och `fakta-kontroll` 0 fel. Alla sju OG-bilder är 1200×630 med firmanamn och JSON-LD är kontrollerad.
- Runda 14: egen favicon och apple-touch-icon (180×180 PNG) till alla sju sidor, gjorda i sidans eget typsnitt och färg. Färsk granskare hittade tre saker som åtgärdades: Salong Drottninggatans hero-rubrik bröt ordet "Drottninggatan" vid 1440 px, RS Barbers galleri hade en tom ruta och HairbyKiibas logotyp var liten. Inga verifierade korta citat ur Google-omdömen finns i `UNDERLAG.md`, så inga omdömescitat visas.
- Runda 15: mobilbesökargranskning av alla sidor och alla knappar och länkar. Alla externa länkar svarar 200, telefon- och SMS-länkar pekar rätt och alla interna ankare har mål. Tonen är konsekvent (neutral beskrivning och imperativ, inga du/ni), firmanamnen stämmer och priser och tider stämmer inom varje sida. Två verkliga friktioner åtgärdades: översikten visar nu kompletta öppettider för Bai Cha, HairbyKiiba och Salong Drottninggatan, och Bai Chas hero visar även lördag och söndag. Översiktens tider får bryta rad i stället för att överflyta. Inga nya fakta är tillagda.
- Runda 16: blintest av skärmbilder utan kod och utan chatt. Granskaren bedömde att alla fem bolagssidor ser ut som riktiga småföretag i Örebro och inte som AI-byggda. Det enda som avslöjade demo var de avsiktliga demotexterna i sidfoten, översiktens titel och 404:ans text. Inga visuella svagheter åtgärdades. En steg-för-steg-överlämningsguide för kundens egen domän finns nu i `README.md`.
- Slutkontroll live efter runda 16: alla sju sidor 200, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % utan överflytning, inga brutna bilder eller länkar, `npm run check` 0 fel och `fakta-kontroll` 0 fel.
- Runda 17: städning av repot. Gamla statiska byggverktyg och testfiler är borttagna, root `.gitignore` är tillagd och alla 334 filer i bygget matchar GitHub Pages byte för byte. Slutkontroll live: alla sju sidor 200, axe 0 fel, inga brutna bilder eller länkar.
- Runda 18: tre-strecksmeny i sidhuvudets övre högra hörn på alla sju sidor (48×48 px, fokusram, skärmläsartext, tangentbord, Escape, klick utanför och länkval) och samma logiska ordning på bolagssidorna (hero med snabbfakta → priser eller utbud → om → bilder → hitta hit). Menyn följer varje sidas färger och typsnitt och visas som en synlig lista utan JavaScript. Inga nya fakta, priser eller tider ändrade. Slutkontroll live: alla sju sidor 200 med `noindex, nofollow`, axe 0 fel vid 360/390/768/1440 px, 390 px + 200 % textzoom utan överflytning, meny med tangentbord och stängning, JS av fungerar, inga brutna bilder eller länkar, `npm run check` 0 fel och `fakta-kontroll` 0 fel. Alla 335 filer i bygget matchar GitHub Pages byte för byte.
- Runda 19: mobilanpassning (360, 390 och 768 px) utan ändringar på datorn. Mindre brödtext (16 px), ingresser (17 px) och rubriker; tightare avstånd mellan sektioner, kort och knappar; snabbfakta i två kolumner och före hero-bilden på mobil så att öppet, adress, telefon och boka syns på första skärmen. Hamburgermeny, ordning, fakta, priser, färger och typsnitt är kvar. Slutkontroll: `npm run check` 0/0/0, build 7 sidor, `fakta-kontroll` 0 fel, axe 0 fel vid 360/390/768/1440 px samt med menyn öppen vid 360/390/768 px, 390 px + 200 % textzoom utan överflytning, 320 px utan överflytning, inga brutna bilder. Alla 336 filer matchar GitHub Pages byte för byte.
- Runda 20: mobilrensning (max 768 px) med RS Barber som utgångspunkt. Hero har nu rubrik, kort ingress, en tydlig huvudknapp och tre enkla snabbfakta-rader (Öppet, Adress, Telefon); fjärde rutan och sekundär textlänk i hero är dolda på mobil. RS Barber använder normal skrift i stället för versaler på allt utom H1, "30 min" är dold och pristavlan är ren text utan ruta och linjer. Färre linjer och rutor i snabbfakta, prislistor, öppettider, betyg och foton; mindre hero-bilder och mer luft mellan blocken. Övriga sidor följer samma princip med sina egna färger och typsnitt. Inga nya fakta, inga ändrade priser eller tider och datorlayouten är oförändrad. Slutkontroll: `npm run check` 0/0/0, build 7 sidor, `fakta-kontroll` 0 fel, axe 0 fel vid 360/390/768/1440 px samt med menyn öppen vid 360/390/768 px, 390 px + 200 % textzoom och 320 px utan överflytning, inga brutna bilder. Alla 336 filer matchar GitHub Pages byte för byte.
- Runda 21: mobilgenomgång i 375, 390 och 430 px med helsidesbilder före ändringarna. Fynden var trånga prislistor, lösa textlänkar i "Hitta"-sektionerna, långa ordlistor hos Kafé Karsbjer och Bai Cha, ojämna story-foton, RS Barbers centrerade logga, små 13 px-texter och små knappar. Alla sju sidor har nu en ny `@media (max-width: 768px)` sist i CSS:en: fullbredds hero-bilder, brödtext 16 px/1,55, ingress 17 px, h1 cirka 33–35 px, h2 26 px, h3 18 px, etiketter 14 px och sidopadding 20 px. De fem bolagssidorna har en fast snabbvalsrad längst ner (två 48 px-knappar i sidans färger: Vägbeskrivning + Ring, Se menyn + Ring, Boka tid + Skicka SMS eller Boka tid + Ring) som göms under 300 px. Prislistor har tunna avdelarlinjer, "Hitta"-länkarna är 48 px rader med pil, Kafé Karsbjers story-foton har samma höjd, Bai Chas drycker är kategorichips i två kolumner och öppettiderna bryts bara mellan dag och tid. RS Barbers logga är vänsterjusterad, HairbyKiiba 48 px och Salong Drottninggatan 42 px. Översikten och 404 har större radavstånd och 14 px-metatexter. Datorlayouten över 768 px är oförändrad och varje sida har kvar sin stil, färger och typsnitt. Slutkontroll: `npm run check` 0/0/0, build 7 sidor, `fakta-kontroll` 0 fel, axe 0 fel vid 320/360/390/430/768/1440 px samt med menyn öppen vid 360/390/768 px, 320/375/390/430/768/1440 px, 195 px (200 % sidzoom) och 390 px + 200 % textzoom utan överflytning, inga brutna bilder, alla träffytor minst 44 px. JavaScript av: menyn synlig, menyknappen dold, snabbvalsraden synlig. Alla 336 filer matchar GitHub Pages byte för byte.
- Runda 22: Figma-guiden för mobil webbdesign lästes och jämfördes med de fem bolagssidorna i 375, 390 och 430 px. Hierarki, text, radlängd, tryckytor, navigering, sektioner och snabbvalsrad var redan enligt guiden. Tre saker åtgärdades: logotypen eller ordbilden på alla fem sidor länkar nu till `#topp` (toppen av sidan) i stället för `#innehall`, en ny "Till toppen"-länk med uppåtpil och 48 px höjd finns längst ner på mobil (dold på datorn), och snabbvalsraden har 10 px mellan knapparna i stället för 8 px. Ingen text, inga priser, inga tider, ingen datorlayout och inga färger eller typsnitt är ändrade. Slutkontroll: `npm run check` 0/0/0, build 7 sidor, `fakta-kontroll` 0 fel, axe 0 fel vid 375/390/430 px och med menyn öppen vid 390 px, 320/375/390/430/1440 px och 390 px + 200 % textzoom utan överflytning, alla träffytor minst 44 px. Live: axe 0 fel vid 360/390/768/1440 px, JavaScript av fungerar, alla 336 filer matchar GitHub Pages byte för byte.
- Runda 23: Alvin tyckte att hero på mobil hade för mycket information och kändes rörig. Hero på alla fem bolagssidor är nu mycket enklare på mobil (max 768 px): rubrik, en kort mening, en tydlig huvudknapp och hero-bilden. Snabbfakta, hero-bildens bildtext och den sekundära textlänken är dolda på mobil, och RS Barbers pristavla är flyttad efter hero-bilden. Fakta, priser och öppettider finns kvar i "Hitta hit"-sektionen och efter bilden. Ingresserna är kortade: Kafé Karsbjer "Bagarstuga med bullar, bakverk och kaffe.", Bai Cha "Örebros första bubble tea-café. Sedan 2020.", HairbyKiiba "Frisör på Trädgårdsgatan 22B, inne hos FRISÖR&CO.", RS Barber "Skäggtrim och rakning på Jakobsgatan 23B." Salong Drottninggatan har kvar "Barbershop och frisör på Drottninggatan 21." Skärmbilder före och efter i 375, 390 och 430 px är granskade. Datorlayouten och varje sidas stil, färger och typsnitt är kvar. Slutkontroll: `npm run check` 0/0/0, build 7 sidor, `fakta-kontroll` 0 fel, axe 0 fel vid 375/390/430 px lokalt och 360/390/768/1440 px live, 320/375/390/430/768/1440 px och 390 px + 200 % textzoom utan överflytning, alla 336 filer matchar GitHub Pages byte för byte.
- Runda 24: variant 2 av de fem bolagssidorna under `/v2/<slug>/` och översikten `/v2/`. Helt ny layout per sida med samma fakta, priser, öppettider, adress, bilder, logga och stilfärger. Exakt två komponenter från 21st.dev: Craft Hero (site section) till hero och Restaurant Menu Block (`olewandowski1/menu-1`) till priser hos HairbyKiiba, RS Barber och Salong Drottninggatan. Mobil: ren hero med rubrik, en mening, en knapp och bild, hamburgermeny, snabbvalsrad och "Till toppen". Kontroller: `npm run check` 0/0/0, build 13 sidor, `fakta-kontroll` 0 fel, axe 0 fel lokalt vid 390 och 1440 px samt med menyn öppen vid 390 px, ingen horisontell överflytning vid 320/360/375/390/430/768/1440 px eller 390 px + 200 % textzoom, JavaScript av fungerar, meny och Escape fungerar. Live: alla sex nya adresser svarar 200, matchar bygget byte för byte och den nuvarande versionen och sitemap är oförändrade. Inget är skickat till bolagen.
- Dokumentation: `STATUS.md` har sammanfattning av alla rundor och kvarvarande frågor.

## Vad Alvin behöver bestämma innan något skickas

1. Bekräfta fakta med varje ägare: öppettider, telefonnummer, adresser, priser och betyg. Se `UNDERLAG.md`.
2. Kontrollera att bolagen godkänner användningen av logotyper och bilder.
3. Bestäm om RS Barber ska tillfrågas om ett nytt, skarpare originalfoto till galleriet. Bild 1 är lågupplöst i källan men visas nu utan förstoring.
4. Bestäm om sidorna ska ligga kvar som noindex-demos eller göras indexerbara och kopplas till en egen domän först när fakta är bekräftad.
