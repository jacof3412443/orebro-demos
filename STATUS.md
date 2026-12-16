# Status 16 december 2026

## Live

Alla fem sidor och översikten ligger på samma adresser under `https://jacof3412443.github.io/orebro-demos/`. Sidorna har `noindex, nofollow`. Inget är skickat till bolagen.

## Slop Score från Alvins mätning (23:35–23:45)

- Kafé Karsbjer: 0 %, Handmade, "No trace of AI".
- Bai Cha: 11 %, Handmade. Två tecken: "AI purple" och "Cards with a colored stripe".
- HairbyKiiba: 0 %, Handmade, "No trace of AI".
- RS Barber: 4 %, Handmade. Två tecken: "Dark mode with dim gray text" och "Cards with a colored stripe".
- Salong Drottninggatan: 0 %, Handmade, "No trace of AI".
- Översikten `/`: inte mätt än.

## Ändrat efter mätningen

### Bai Cha
- Bytte taro-lila `#b69be6` mot korall `#e8835c` i hero-ramen, om-partiet och hover på mörk knapp. Inga lila eller indigo ytor finns kvar.
- Tog bort de färgade vänsterkantstrecken på dryckeslistan. Dryckesnamnen har fått större grad i stället.
- Kollade alla beräknade färger i sidan: inga purple/indigo-värden.

### RS Barber
- Höjde sekundärtextens färg från `#b9b2a6` till `#e6e0d4` för starkare kontrast på mörk botten.
- Tog bort den röda ramen runt pristavlan och de röda toppstrecken på betygsblocket och öppettidsrutan. Pristavlan och öppettiderna är kvar som grå ytor med stor typ.
- Ökade rubriken i öppettidsrutan till 2 rem.

## Kontroller efter ändringarna

- `npm run check`: 0 fel, 0 varningar, 0 tips.
- `npm run build`: 7 sidor byggda.
- `node tools/fakta-kontroll.mjs`: 0 fel.
- axe-core (WCAG 2.0/2.1/2.2 A och AA) på Bai Cha och RS Barber lokalt: 0 fel.
- Visuell kontroll av Bai Cha och RS Barber på desktop: korall i stället för lila, inga färgade kantstreck, ljusare text hos RS Barber.

## Kvar

1. Publicera ändringarna och kontrollera live med axe, mobil 390/360 px, bilder, ankare och OG-bilder.
2. Mät om Bai Cha och RS Barber på Anti Web Slop när kvoten fylls på. Mät också översikten `/`.
3. Låt en granskare läsa alla fem sidor och leta efter nästa riktiga förbättring.
4. Bekräfta fakta med ägarna: tider, telefonnummer, priser och avvikande adressuppgifter. Se `UNDERLAG.md`.
5. Kontrollera logotyp- och bildrättigheter med bolagen.
