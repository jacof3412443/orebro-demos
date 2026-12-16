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

## Åtgärder efter mätningen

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
- **Components:** Inga ikonrutor, inga rundade hörn, inga färgade kantstreck på dryckeslistan. En huvudknapp per skärm och textlänkar som sekundära val.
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
- **Color:** Kolsvart, varm vit och signalröd. Sekundärtexten är ljus `#e6e0d4` efter mätningen. Inga gradienter eller glöder.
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
- axe-core (WCAG 2.0/2.1/2.2 A och AA) mot alla sex live-sidor: 0 fel.
- Mobil 390 px och 360 px live: ingen horisontell överflytning, inga brutna bilder.
- Alla interna ankare finns. Alla sju OG-bilder svarar 200 och alla tio typsnittsfiler laddar.
- Externa länkar: Instagram, Bokadirekt och Google Maps svarar. Foodora svarar 403 mot curl men länken är densamma som används i `UNDERLAG.md`.
