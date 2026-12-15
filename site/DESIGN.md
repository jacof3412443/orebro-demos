# Designsystem – Örebro-demos

Fem demosajter för lokala bolag i Örebro, plus en översiktssida. Varje bolag har en egen brand-pack i
`brand/` och en egen uppsättning tänkta variabler i `src/styles/brands.css`.

## Grundprinciper

Följer två skills i `.claude/skills/`: `astro-website` (arkitektur och konventioner) och `frontend-design`
(Anthropics design-skill: distinkt typografi, medvetna val, undvik generiska standardmönster).

- **Innehållet först.** Inga dekorativa effekter, inga rörelser som stör läsningen, inget scroll-trick.
- **0 kB JavaScript.** Mobilmenyn är en `<details>`. Hero-objektet är en radio-grupp med CSS. Inga spårskript, inga externa resurser.
- **Ett interaktivt objekt per sida.** I hero kan besökaren växla mellan fyra bilder (smaker eller tjänster)
  med en rad valknappar. Ren CSS: `input[type=radio]` + `:checked ~`. Fungerar med tangentbord och utan skript.
- **Egna typsnitt och färger per bolag.** Inga "tech"-färger, inga standardtypsnitt. Alla typsnitt är
  självhostade woff2 i `public/fonts/` (latinsk delmängd, `font-display: swap`).
- **Scoped CSS med custom properties.** Globala tokens i `src/styles/brands.css`, komponenternas egna
  regler i respektive `.astro`-fil. Ingen Tailwind, inget CSS-ramverk.
- **Riktiga bilder.** WebP, `loading="lazy"` utom hero, alltid `alt`-text på svenska.
- **Tillgängligt.** WCAG 2.1 AA: kontrast minst 4,5:1 för text, synlig fokusram, "Hoppa till innehållet",
  semantisk struktur, en `<h1>` per sida.

## Sajter och varumärken

| Bolag | `data-brand` | Typsnitt (rubrik / text) | Botten | Accent |
| --- | --- | --- | --- | --- |
| Kafé Karsbjer | `karsbjer` | Fraunces / Karla | `#fbf5ea` | `#a8491f` |
| Bai Cha | `baicha` | Young Serif / Figtree | `#f6f9f0` | `#22754a` |
| HairbyKiiba | `hairbykiiba` | Playfair Display / Mulish | `#faf3ee` | `#9d4f38` |
| RS Barber | `rsbarber` | Bebas Neue / Barlow | `#191713` (mörk) | `#c9a162` |
| Salong Drottninggatan | `salong` | Instrument Serif / Albert Sans | `#f4f2ec` | `#6d2a2a` |
| Översikt | `oversikt` | Instrument Serif / Albert Sans | `#f6f3ec` | `#2f2a22` |

## Sektioner på en bolagssajt

1. **Hero** – eyebrow, rubrik med accentord, ingress, två knappar, tre fakta (betyg, öppet, adress) och ett porträttfoto.
2. **Om** – foto, rubrik, två stycken, fyra nyckelfakta (`dl`).
3. **Meny / Tjänster** – lista med rad per post. Pris och tid visas till höger där uppgiften finns.
4. **Galleri** – 5 foton från Instagram i ett rutnät med bildtext.
5. **Hitta hit** – adress, telefon och åtgärdsknappar bredvid en öppettidstabell (`table`).
6. **Avslutande band** – uppmaning i accentfärg med bokningsknapp.
7. **Sidfot** – varumärke, länkar, kontakt och demotext.

## Spacing och typografi

Skalan ligger i `:root` i `brands.css`: `--step--1` till `--step-1`, rubriker `--h2` och `--h1` med
`clamp()`. Sektionsavstånd `--section-pad`, innehållsbredd `--container: 1160px`.

## Designval efter frontend-design-skillen

- Rubriker står i ett enda bläck. Accentfärgen används till etiketter, knappar och länkar, inte till ett enskilt ord i rubriken.
- Etiketter och faktarubriker är skriftspråk i normal skrift, inte versaler med spärrad teckenbredd.
- Inga mittpunkter mellan ord i etiketter eller kort. Kommatecken och punkter i stället.
- Inga pilar i knapptext. Ikoner används bara när de betyder något (Instagram, kalender, karta).
- Radlängd: brödtext högst 36–38rem, ingresser 33–36rem.
- Knappar har min-höjd 46 px, skugga och tryck-effekt så att de känns klickbara.
- Sidfoten har ett eget varumärkesblock, tydliga länkkolumner och en lugn demotext.

## Tillgänglighet

- Kontrastmätning görs mot byggd sida. `--accent-text` är den mörkare nyans som används för text på botten.
- Fokusram: 3 px `--focus` med 3 px offset.
- Externa länkar markerar "(öppnas i ny flik)" med skärmläsartext.
- `prefers-reduced-motion` stänger av övergångar.

## Kontroller

- `npm run check` – Astro + TypeScript (strict).
- WCAG: axe-core körd mot varje byggd sida (se `tools/` i repo-roten).
- Fakta: varje pris, tid och telefonnummer är hämtat från `UNDERLAG.md`.
