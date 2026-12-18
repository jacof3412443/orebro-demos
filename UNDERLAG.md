# Underlag: fem demosidor för lokala bolag i Örebro

Framtaget 15 december 2026 och uppdaterat 18 december 2026 som säljunderlag till Alvin. Inget är skickat till eller visat för bolagen. Sidorna är märkta med `noindex, nofollow`.

## Publika länkar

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

## Teknisk översikt

Sidorna är byggda med Astro som fem fristående sidor. Varje sida har egen HTML, egen CSS, egna typsnitt, egen layout och eget innehåll. Det finns ingen gemensam mall, inga gemensamma sektioner, kort, knappar, sidhuvud eller sidfötter. Alla sju sidor har en hamburgermeny i sidhuvudets övre högra hörn, inline i varje sida och i sidans egna färger och typsnitt. Översikten `/` är en enkel förteckning med Bree Serif som rubriktypsnitt (lokalt, med preload och reservmått) och `404.html` är en enkel svensk sida.

- Källkod och lokala bilder finns i `site/`.
- Bygg med `cd site && npm ci && npm run build`.
- Kontrollera typ med `cd site && npm run check`.
- Kör `node tools/fakta-kontroll.mjs` från `orebro-demos/` för att kontrollera fakta, noindex, basadresser, interna ankare, länkar, OG-bilder, sidfot, canonical, og:locale, og:site_name, Twitter-kort, JSON-LD-fält, inline-skript och meny, srcset/sizes/preloads, sitemap/robots, 404-länkar och förbjudna ord i den byggda sajten (`site/dist`).
- Typsnitt hämtas med `node tools/fetch-fonts.mjs` och sparas självhostade i `site/public/fonts/`. Rubriktypsnittet preloadas och varje texttypsnitt har en lokal reserv med matchade mått.
- OG-bilder ligger i `site/public/og/` och är 1200×630.
- Responsiva WebP-varianter (320–1200 px, inklusive 720 px för hero) skapas med `node tools/build-responsive.mjs` i `site/public/images/` och `site/public/logos/`. Alla bilder har `width`, `height`, `srcset` och `sizes`; hero och logotyp laddas direkt, övriga har `loading="lazy"`.
- `site/public/sitemap.xml` listar översikten och fem sidor. `site/public/robots.txt` pekar på sitemap.xml.
- JSON-LD per sida: `LocalBusiness` med bara verifierade uppgifter (namn, adress, telefon, bild, karta och `sameAs`). Öppettider och omdömen är utelämnade eftersom tiderna inte är bekräftade av ägarna.
- Sidorna har bara inline-skript: JSON-LD, ett litet skript som lägger till klassen `js` och ett litet menyskript som öppnar och stänger hamburgermenyn. Inga externa skript eller andra externa anrop.
- Sidfoten innehåller bara raden: "Demoversion. Uppgifterna är hämtade från publika källor, december 2026."
- Variant 2 ligger i `site/src/pages/v2/` (översikt och fem bolagssidor). Sidorna är fristående med egen HTML och CSS i samma fil, samma fakta, bilder, logotyper och färger som den nuvarande versionen. Två komponenter från 21st.dev är återanvända till formen: Minimalist Hero av ravikatiyar162 (https://21st.dev/@ravikatiyar162/components/minimalist-hero, id 4582) till hero-sektionen och Restaurant Menu Block (`olewandowski1/menu-1`, id 27052) till priser hos HairbyKiiba, RS Barber och Salong Drottninggatan. Kafé Karsbjer och Bai Cha använder bara hero-komponenten. Inga andra komponenter är hämtade eller använda. `sitemap.xml` är oförändrad och listar bara den nuvarande versionen.

## Bolagen

### 1. Kafé Karsbjer
- **Kategori:** Kafé och bagarstuga, Wadköping.
- **Instagram:** @kafe_karsbjer – senaste inlägg 13 december 2026.
- **Varför ingen hemsida hittad:** Instagram-bion innehåller ingen hemsidelänk. Google Maps anger Instagram som webbplats. `kafekarsbjer.se`, `kafekarsbjer.com` och `karsbjer.se` saknar A- och NS-poster (tecken på att de inte är registrerade/aktiva). Inga träffar på egen sajt i sökning.
- **Adress:** Bertil Waldéns gata 1A, 702 15 Örebro (Wadköping).
- **Öppettider:** Tis–sön 10–16, måndag stängt. Källa: Instagram-bio och Google Maps. Behöver bekräftas av ägaren.
- **Kontakt:** 072-157 48 73 (Google Maps). E-post saknas. Behöver bekräftas av ägaren.
- **Betyg:** 4,7/5 (18 omdömen, Google Maps). Länk till Google Maps finns på sidan.
- **Utbud:** Bullar, wienerbröd, kondisbitar, bakelser, smörgåsar, smörgåstårta och kaffe från Pennybridge Roasters. Inga priser är publicerade. Sidan visar kända varor utan priser och skriver att priser står i disken.
- **Källor:** Instagram, Google Maps, Visit Örebro (Pennybridge Roasters, kanelbullar, pain au chocolat).

### 2. Bai Cha
- **Kategori:** Bubble tea-café.
- **Instagram:** @baicha.orebro – senaste inlägg 29 oktober 2026. Bio: "The first bubble tea café in Örebro 🧋 EST. 2020".
- **Varför ingen hemsida hittad:** Ingen hemsidelänk i bion. Google Maps länkar till Facebook, inte till en egen sajt. `baicha.se` och `baichaorebro.se` saknar A- och NS-poster. Inga träffar på egen sajt i sökning.
- **Adress:** Drottninggatan 27, 702 23 Örebro, plan 3 i Krämaren.
- **Öppettider:** Mån–fre 10–19, lör 10–17, sön 11–17. Källa: Google Maps, Krämaren och Vågen & Krämaren. Foodora visar avvikande tider (mån–fre 11:30–18:30, lör 11:30–16:30, sön 12:00–16:30). Behöver bekräftas av ägaren.
- **Kontakt:** 073-646 25 38 (Foodora, Bubble Bee AB). E-post saknas. Behöver bekräftas av ägaren.
- **Betyg:** 4,2/5 (169 omdömen, Google Maps). Länk till Google Maps finns på sidan.
- **Foodora:** https://www.foodora.se/restaurant/futx/bai-cha. Kategorier på Foodora: Milk & Tea, Boba Flavored, Hot Drinks, Ice Tea, Laktosfritt, Lemonade och Snacks. Kända drycker från Foodora: Matcha Cheese, Boba Milk Tea, Crème Brûlée och Mango. Foodora visar leveranspriser (bland annat Boba Milk Tea 79 kr, Crème Brûlée 75 kr, Mango 75 kr, Matcha Cheese 85 kr och Pocky 35 kr; spann 29–85 kr). Dessa priser visas inte på sidan. Sidan länkar till Foodora och skriver att leveranspriser gäller där och att butikens priser gäller i butiken.
- **Källor:** Instagram, Google Maps, Krämaren, Vågen & Krämaren, Foodora.

### 3. HairbyKiiba
- **Kategori:** Frisör, färg och balayage. Verksam hos FRISÖR&CO.
- **Instagram:** @hairbykiiba – inlägg 15 december 2026.
- **Varför ingen hemsida hittad:** Bion länkar endast till Bokadirekt, ingen egen sajt. `hairbykiiba.se` och `hairbykiiba.com` saknar A- och NS-poster. Inga träffar på egen sajt i sökning.
- **Adress:** Trädgårdsgatan 22B, 702 12 Örebro, inne hos FRISÖR&CO.
- **Öppettider:** Mån–tors 10–17, fre 10–18, lör 12–18 (endast efter överenskommelse), sön stängt. Källa: Bokadirekt. Behöver bekräftas av ägaren.
- **Kontakt:** 073-643 11 90 (SMS, Instagram-bio). Bokning via Bokadirekt: https://www.bokadirekt.se/places/hairbykiiba-132437. Behöver bekräftas av ägaren.
- **Betyg:** 4,9/5 (114 betyg, Bokadirekt). Länk till Bokadirekt finns på sidan.
- **Priser (Bokadirekt):** Klippning herr 600 kr, klippning dam från 600 kr, klippning barn 450 kr, lugg från 250 kr, skäggtrim 150 kr, bottenfärg 1 410 kr, slingor långt hår 2 380 kr, balayage långt hår 3 200 kr, keratinextensions 1 500–3 200 kr, brud från 1 800 kr. Sju kampanjpriser finns på Bokadirekt till 31 december 2026. Behöver bekräftas av ägaren.
- **Citat:** "Min styrka ligger i färgbehandlingar, särskilt balayage-tekniker" (Kiiba, från salongens beskrivning).
- **Källor:** Instagram, Bokadirekt.

### 4. RS Barber
- **Kategori:** Barbershop.
- **Instagram:** @rsbarber.1 – senaste inlägg 14 november 2026.
- **Varför ingen hemsida hittad:** Bion länkar endast till Bokadirekt. `rsbarber.se` saknar A- och NS-poster. `rsbarber.com` finns men har NS utan A-post och tillhör inte bolaget (annan part). Inga träffar på egen sajt i sökning.
- **Adress:** Jakobsgatan 23B, 703 54 Örebro. Bokadirekt skriver Jakobsgatan 23, Google Maps skriver 23B. Sidan använder 23B. Behöver bekräftas av ägaren.
- **Öppettider:** Alla dagar 10–20. Källa: Bokadirekt och Google Maps. Behöver bekräftas av ägaren.
- **Priser (Bokadirekt):** Klippning 250 kr (30 min), klippning + skägg 300 kr (30 min). Skäggtrim och rakning finns men pris är inte publicerat. Sidan skriver att pris lämnas vid bokning. Behöver bekräftas av ägaren.
- **Kontakt:** 070-047 62 36 (Google Maps). Bokning via Bokadirekt: https://www.bokadirekt.se/places/rs-barber-134476. Behöver bekräftas av ägaren.
- **Betyg:** 5,0/5 (226 betyg, Bokadirekt) och 5,0/5 (35 omdömen, Google Maps). Länkar finns på sidan.
- **Erfarenhet:** Över sex års erfarenhet i branschen enligt Bokadirekt.
- **Källor:** Instagram, Bokadirekt, Google Maps.

### 5. Salong Drottninggatan
- **Kategori:** Barbershop och frisör.
- **Instagram:** @salong_drottninggatan – senaste inlägg 27 november 2026.
- **Varför ingen hemsida hittad:** Bion innehåller en trasig/dubblerad Bokadirekt-URL, ingen egen sajt. `salongdrottninggatan.se` saknar A- och NS-poster. `salongdrottninggatan.com` har NS men ingen A-post. Inga träffar på egen sajt i sökning.
- **Adress:** Drottninggatan 21, 702 10 Örebro.
- **Öppettider:** Mån–fre 10–18, lör 10–16, sön stängt. Källa: Bokadirekt. Google Maps anger lördag 10–15. Behöver bekräftas av ägaren.
- **Priser (Bokadirekt):** Herrklippning 360 kr, pensionär 300 kr, student/ungdom 340 kr, skäggtrimning 290 kr, klippning med skägg 590 kr, barn till 12 år 300 kr, maskinklippning 250 kr, skinfade från 360 kr, herrklippning extra långt 450 kr, klippning med skägg pensionär 490 kr. Behöver bekräftas av ägaren.
- **Kontakt:** 019-611 00 66 (Bolagsfakta). Bokning via Bokadirekt: https://www.bokadirekt.se/places/salong-drottninggatan-barbershop-55295. Behöver bekräftas av ägaren.
- **Betyg:** 4,8/5 (391 betyg, Bokadirekt) och 4,5/5 (48 omdömen, Google Maps). Sidan visar Bokadirekt-betyget med länk.
- **Frisör:** Rawa nämns i salongens beskrivning på Bokadirekt.
- **Källor:** Instagram, Bokadirekt, Bolagsfakta, Google Maps.

## Logotyper, bilder och OG-bilder

- **Kafé Karsbjer:** Textordbild i Bree Serif med platsraden Wadköping. Inga bilder är ritade. Foton från @kafe_karsbjer på Instagram.
- **Bai Cha:** Textordbild i Baloo 2 med platsraden Örebro. Foton från @baicha.orebro på Instagram och från Krämarens butikssida.
- **HairbyKiiba:** Bolagets egna logotypfiler `hairbykiiba-dark.webp` och `hairbykiiba-light.webp` från Bokadirekt. Foton från Instagram och Bokadirekt.
- **RS Barber:** Bolagets egna logotypfiler `rs-barber-light.webp` och `rs-barber-dark.webp` från Bokadirekt. Foton från Instagram och Bokadirekt. Några galleribilder är lågupplösta.
- **Salong Drottninggatan:** Logotypen är ett utsnitt av butiksskylten från fasadfotot `hero.webp`, sparat som `salong-skylt.webp`. Foton från Instagram och Bokadirekt. Produktbilden är beskuren till övre hyllan för att undvika en äldre kampanjskylt.
- **OG-bilder:** Sju stycken 1200×630 i `site/public/og/` (fem bolag, översikten och 404). De fem bolagsbilderna och översikten är gjorda med respektive sidans typsnitt, färger och foton. 404 har en egen enkel mörk bild.

## Vad Alvin bör granska innan sidorna visas

1. **Öppettider:** Kafé Karsbjer (Instagram/Google Maps), Bai Cha (Google Maps/Krämaren, avviker från Foodora), HairbyKiiba (Bokadirekt, lördag endast efter överenskommelse), RS Barber (Bokadirekt/Google Maps) och Salong Drottninggatan (Bokadirekt lör 10–16, Google Maps lör 10–15). Alla tider behöver bekräftas av ägaren.
2. **Telefonnummer:** Karsbjer (Google Maps), Bai Cha (Foodora, Bubble Bee AB), HairbyKiiba (Instagram-bio, SMS), RS Barber (Google Maps), Salong Drottninggatan (Bolagsfakta). Inget nummer är bekräftat av ägaren. Alla behöver bekräftas av ägaren.
3. **Priser:** Frisörspriserna är från Bokadirekt och kan ändras. Kaféernas meny och priser är inte publicerade. Karsbjer visar kända varor utan priser och skriver att priser står i disken. Bai Cha visar kända drycker från Foodora och länkar dit. Leveranspriser blandas inte med butikspriser. Alla priser behöver bekräftas av ägaren.
4. **Logotyper:** HairbyKiiba och RS Barber använder bolagens egna logotyper. Kafé Karsbjer och Bai Cha använder textordbilder. Salong Drottninggatan använder ett utsnitt av butiksskylten. Kontrollera varumärkesrättigheter och bekräfta logotyperna med ägarna. Filerna finns i `site/public/logos/`.
5. **Bilder:** Bilderna kommer från bolagens offentliga Instagram-konton, från respektive Bokadirekt-sida och, för Bai Cha, från Krämarens butikssida. Kontrollera att bolagen godkänner användningen. Filerna finns i `site/public/images/`.
6. **Domäner:** Kontrollerna är gjorda med DNS-uppslag (A/NS) och webbsökning, inte formell WHOIS hos IIS. Verifiera gärna .se-domänerna före försäljning. En dold sajt (t.ex. endast Facebook, Google Business eller Wix utan indexering) kan inte uteslutas helt.
7. **Com4t:** Bekräfta att inget av bolagen redan är kund eller i utskickslistor/extrasida hos Com4t.
8. **Text:** Texterna är skrivna utifrån offentliga källor och innehåller inga påhittade priser, tider, telefonnummer, omdömen eller logotyper. Läs igenom formuleringar innan de visas för bolagen.
9. **Publicering:** Sidorna ligger på GitHub Pages (repo `jacof3412443/orebro-demos`) eftersom Freebuff Sites-kvoten för publicerade sajter var full (20/20). Sidorna har `noindex, nofollow` och är avsedda som demos, inte som skarp produktionssajt.
10. **E-post:** Saknas för alla fem och visas inte på sidorna.
11. **Slop Score:** Alvins mätning 16 december 2026: Kafé Karsbjer 0 %, HairbyKiiba 0 % och Salong Drottninggatan 0 % (alla "Handmade", "No trace of AI"). Bai Cha fick 11 % och RS Barber 4 %. Alvins mätning 17 december 2026 (01:50): Bai Cha 3 % (1 tecken: "Cards with a colored stripe"), RS Barber 1 % (1 tecken: "Dark mode with dim gray text") och översikten 18 % i bandet "Has taste" (1 tecken: "The usual typeface"). Alla tre tecknen är åtgärdade i runda 8: Bai Cha har inga färgade kantstreck kvar, RS Barber har ljus text med minst 7,5:1 i kontrast och översikten har Bree Serif som rubriktypsnitt. Ingen ny mätning är gjord av oss. Se `tools/slopscore-granskning.md` och `STATUS.md`.

## Kontroller

- `cd site && npm run check` – Astro och TypeScript, 0 fel.
- `cd site && npm run build` – bygger 13 sidor (sju sidor i den nuvarande versionen och sex sidor i variant 2).
- `node tools/fakta-kontroll.mjs` – fakta, noindex, basadresser, interna ankare, interna länkar, externa länkar, OG-bilder 1200×630, sidfot, canonical, og:locale, og:site_name, Twitter-kort, JSON-LD-fält utan öppettider/betyg, inline-skript utan `src` (externa skript avvisas), meny (`button.menu-toggle` med `aria-expanded`/`aria-controls` och `nav#meny`), srcset/sizes/preloads, sitemap/robots, 404-länkar, förbjudna ord och em dashes. Kontrollen omfattar alla 13 HTML-filerna, även variant 2, och kräver unika titlar och beskrivningar. 0 fel.
- axe-core (WCAG 2.0/2.1/2.2 A och AA) mot alla fem sidor, översikten och 404 vid 360, 390, 768 och 1440 px samt med menyn öppen vid 360, 390 och 768 px, lokalt: 0 fel. Variant 2: axe 0 fel på alla sex nya sidor vid 390 och 1440 px samt med menyn öppen vid 390 px; ingen horisontell överflytning vid 320–1440 px eller vid 390 px med 200 % textzoom; meny och Escape fungerar; med JavaScript av syns menyn som lista. Live efter publicering: se `STATUS.md`.
- Mobil 360 och 390 px samt 768 och 1440 px: inga brutna bilder och ingen horisontell överflytning. Även 320 px och 390 px + 200 % textzoom utan överflytning.
- Mobil (max 768 px): mycket enkel hero på de fem bolagssidorna med rubrik, en kort mening, en huvudknapp och hero-bilden. Snabbfakta, hero-bildens bildtext och hero-textlänken är dolda via CSS, och RS Barbers pristavla står efter hero-bilden. Fakta, priser och öppettider finns kvar i "Hitta hit"-sektionen. Brödtext 16 px/1,55, ingress 17 px, h1 cirka 33–35 px, h2 26 px, h3 18 px, etiketter 14 px, sidopadding 20 px. Hero-bilderna är full innehållsbredd med beskurna proportioner. De fem bolagssidorna har en fast snabbvalsrad längst ner med två 48 px-knappar i sidans färger (göms under 300 px). Prislistor har tunna avdelarlinjer, "Hitta"-länkarna är 48 px rader med pil och öppettiderna bryts bara mellan dag och tid. RS Barber använder normal skrift utom H1 och har ingen "30 min"-underrad. Logotypen länkar till toppen av sidan (`#topp`) och längst ner finns länken "Till toppen" (48 px, dold på datorn). Snabbvalsraden har 10 px mellan knapparna. Layouten över 768 px är oförändrad.
- Prestanda lokalt i Playwright med mobil emulering (360×800, DPR 2, 4× CPU, 150 ms RTT, 1,6 Mbit/s): LCP under 2,0 s och CLS under 0,05 på alla fem sidor i senaste mätningen. Se `STATUS.md`.
- Alla sju OG-bilder svarar 200 och alla tio typsnittfiler laddar på live-sajten. Alla interna ankare finns.
- Alla bilder har alt, width, height, srcset och sizes. Alla externa länkar öppnas i ny flik med `noopener noreferrer`.
- Slop Score (Alvins mätning 17 december 2026 01:50): Kafé Karsbjer 0 %, Bai Cha 3 %, HairbyKiiba 0 %, RS Barber 1 %, Salong Drottninggatan 0 %, översikten 18 % (Has taste). Tecknen på Bai Cha, RS Barber och översikten är åtgärdade i runda 8. Runda 9 putsade copy och layout och runda 10 finslipade typografi, bildrutnät och övergångar, båda utan nya fakta. Runda 11–24 är egna granskningar och anpassningar utan ny mätning. Se `tools/slopscore-granskning.md` och `STATUS.md`.

## Kontakt med bolagen

Ingen kontakt har tagits. Inget DM, mejl eller utskick är skickat till något av bolagen.
