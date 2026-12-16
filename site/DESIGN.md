# Designsystem – Örebro-demos

Fem demosajter för lokala bolag i Örebro, plus en översiktssida. Alla bygger på mallen **Chalet** (MIT
© 2026 Antoine Grange, se `LICENSE-CHALET.txt`). Varje bolag har en egen brand-pack i `brand/` och en egen
palette i `src/styles/tokens.css`.

## Grundprinciper

- **En beprövad mall, fem identiteter.** Samma sektioner, grid och komponenter för alla bolag. Det som skiljer
  är färger, typsnitt, form (radie), logotyp, bilder och innehåll.
- **Nästan ingen JavaScript.** Endast mallens lilla inline-skript för mobilmenyn (cirka 12 rader) och JSON-LD.
  Inga spårskript, inga externa resurser.
- **Egna typsnitt och färger per bolag.** Självhostade woff2 i `public/fonts/` (latinsk delmängd,
  `font-display: swap`). Paletten sätts via `[data-brand]` på `<html>`.
- **Scoped CSS med custom properties.** Tokens i `src/styles/tokens.css`, gemensamma klasser i
  `src/styles/global.css`, komponenternas egna regler i respektive `.astro`-fil. Ingen Tailwind.
- **Riktiga bilder.** WebP, `loading="lazy"` utom hero, alltid `alt`-text på svenska. Bilderna är bearbetade
  och beskurna för sin plats.
- **Tillgängligt.** WCAG 2.1/2.2 AA: kontrast minst 4,5:1 för text, synlig fokusram, "Hoppa till innehållet",
  semantisk struktur, en `<h1>` per sida, träffytor minst 44×44 px på mobil.

## Sajter och varumärken

| Bolag | `data-brand` | Typsnitt (rubrik / text) | Botten | Accent | Mörk botten |
| --- | --- | --- | --- | --- | --- |
| Kafé Karsbjer | `karsbjer` | Fraunces / Karla | `#fbf5ea` | `#a8491f` | `#24160d` |
| Bai Cha | `baicha` | Young Serif / Figtree | `#f6f9f0` | `#22754a` | `#0f2319` |
| HairbyKiiba | `hairbykiiba` | Playfair Display / Mulish | `#faf3ee` | `#9d4f38` | `#241512` |
| RS Barber | `rsbarber` | Bebas Neue / Barlow | `#191713` (mörk) | `#c9a162` | `#0f0d0a` |
| Salong Drottninggatan | `salong` | Instrument Serif / Albert Sans | `#f4f2ec` | `#6d2a2a` | `#221316` |
| Översikt | `oversikt` | Instrument Serif / Albert Sans | `#f6f3ec` | `#8a5a1f` | `#1b1813` |

RS Barber är en mörk sajt rakt igenom (`--color-bg`, `--color-card`, `--color-surface-alt` är mörka);
övriga är ljusa med mörk hero och mörk sidfot.

Logotyper: HairbyKiiba och RS Barber visar bolagets egen logotyp (ljus och mörk variant i `public/logos/`).
Kafé Karsbjer (kanelbullespiral), Bai Cha (bubble tea-mugg) och Salong Drottninggatan (SD-monogram) använder
tillfälliga ordbilder ritade i `src/components/Logo.astro`.

## Sektioner på en bolagssajt

1. **Hero** – etikett, rubrik med accentord, ingress, två knappar, tre faktachips och ett porträttfoto (4:5).
   Avslutas med en våg i sidans bottenfärg (ersätter fjällryggen i mallen).
2. **Utbud / Tjänster** – kort med ikon, namn, beskrivning och pris/tid där uppgiften finns.
   Kaféerna visar platshållaren `[fyll i meny och priser tillsammans med ägaren]`.
3. **Om** – bild och text med nyckelfakta (adress, betyg, öppet, Instagram) i en `dl`.
4. **Galleri** – fem bilder i ett collage (en stor och fyra mindre) från Instagram och Bokadirekt.
5. **Proof** – aggregerat betyg från Google eller Bokadirekt med stjärnor och tre verifierade fakta.
   Inga påhittade recensionstexter.
6. **Hitta hit** – öppettider i en tabell och adress, telefon samt vägbeskrivningsknapp.
7. **Avslutande band** – uppmaning med boknings- eller kontaktknapp.
8. **Kontakt** – telefon, Instagram och bokning som tydliga kanaler, med butiksbild eller logotypkort.
9. **Sidfot** – logotyp, adress, länkar, kontakt och demotext.

## Spacing och typografi

Skalan ligger i `src/styles/tokens.css`: `--text-sm`, `--text-base`, `--text-lg`, `--text-h1`, `--text-h2`,
`--text-h3` med `clamp()`. Sektionsavstånd `--space-section`, innehållsbredd `--content-width: 1120px`.
Knappar har min-höjd 44 px, radie via `--radius-pill` (rundade, skarpa eller kvadratiska beroende på bolag).

## Tillgänglighet

- Kontrast: alla textpar (text, dämpad text, accent, text på knapp och ikon) är mätta mot WCAG AA (≥ 4,5:1).
  På mörk botten används `--color-accent-bright` för etiketter, accentord och länkhover.
- Fokusram: 3 px `--color-focus-ring` med 3 px offset. På mörka ytor byts ringen mot `--color-accent-bright`.
- Externa länkar markerar "(öppnas i ny flik)" med skärmläsartext.
- `prefers-reduced-motion` stänger av övergångar.
- Mobilmenyn har `aria-expanded`, `aria-controls`, stängs med Escape och lämnar tillbaka fokus.

## Kontroller

- `npm run check` – Astro + TypeScript (strict).
- `npm run build` och `node tools/fakta-kontroll.mjs` i repo-roten – fakta, noindex, basadresser och externa värdar.
- axe-core (WCAG 2.0/2.1/2.2 A och AA) körd mot alla sex sidor med 0 fel.
- Mobil: 360 och 390 px utan horisontell överflytning, träffytor minst 44 px.
