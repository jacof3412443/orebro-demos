# Status 16 december 2026

## Live

Alla fem sidor, översikten och 404 ligger på samma adresser under `https://jacof3412443.github.io/orebro-demos/`. Sidorna har `noindex, nofollow`. Inget är skickat till bolagen.

## Slop Score från Alvins mätning (23:35–23:45)

- Kafé Karsbjer: 0 %, Handmade, "No trace of AI".
- Bai Cha: 11 %, Handmade. Två tecken: "AI purple" och "Cards with a colored stripe".
- HairbyKiiba: 0 %, Handmade, "No trace of AI".
- RS Barber: 4 %, Handmade. Två tecken: "Dark mode with dim gray text" och "Cards with a colored stripe".
- Salong Drottninggatan: 0 %, Handmade, "No trace of AI".
- Översikten `/`: inte mätt än.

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

## Kontroller efter runda 5 och 6

Lokalt:

- `npm run check`: 0 fel, 0 varningar, 0 tips.
- `npm run build`: 7 sidor byggda.
- `node tools/fakta-kontroll.mjs`: 0 fel. Kontrollerar även 404:s egen OG-bild och OG-storlek för översikt och 404.
- axe-core (WCAG 2.0/2.1/2.2 A och AA) på alla fem sidor, översikten och 404 vid 1440 och 390 px: 0 fel.
- Tangentbordsnavigering i Playwright: alla fokuserbara element har synlig fokusram med minst 3:1 mot underlaget.
- Träffytor i Playwright vid 360, 390 och 1440 px: inga länkar eller knappar under 44×44 px.
- 360 och 390 px: ingen horisontell överflytning, inga brutna bilder, en `<h1>` per sida, alla interna ankare har mål.
- Visuell kontroll av alla fem sidor på desktop och telefon, samt bildrutnäten i Bai Cha, HairbyKiiba och Salong Drottninggatan.

Live efter publicering:

- Alla fem sidor, översikten och 404 svarar 200.
- axe-core vid 1440 och 390 px: 0 fel på alla fem sidor, översikten och 404.
- Playwright: inga träffytor under 44×44 px, synlig fokusram med minst 3:1, inga brutna bilder, ingen horisontell överflytning, en `<h1>` per sida och alla interna ankare har mål.
- Bai Cha live: om-partiet har `rgb(232, 131, 92)` och dryckesraderna har `border-left: 0px`.
- RS Barber live: brödtexten har `rgb(230, 224, 212)`, pristavla, betygsblock och öppettidsruta har `border-top: 0px` och ordmärket är 44×54 px vid 390 px.
- Typsnitt live: RS Barber laddar `ibm-plex-sans-400-600-latin.woff2`; inga gamla IBM Plex-filer används.
- Bai Cha och HairbyKiiba live: alla bildtexter ligger innanför sina figurer.
- Salong Drottninggatan live: rubriken "Från salongen" och den nya tvåkolumnslayouten.
- 404 live: `og:image` pekar på `og/404.jpg`; alla sju OG-bilder svarar 200.

## Kvar

1. Mät om Bai Cha och RS Barber på Anti Web Slop när kvoten fylls på. Mät också översikten `/`.
2. Bekräfta fakta med ägarna: tider, telefonnummer, priser och avvikande adressuppgifter. Se `UNDERLAG.md`.
3. Kontrollera logotyp- och bildrättigheter med bolagen.
