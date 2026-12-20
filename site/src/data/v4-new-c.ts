import type { Site } from './v4-new';

export const sitesC: Site[] = [
  {
    slug: 'bara-vara-coffeeshop',
    key: 'baravara',
    name: 'Bara Vara',
    type: 'CafeOrCoffeeShop',
    kind: 'Café och kaffebar',
    title: 'Bara Vara – café och kaffebar på Köpmangatan i Örebro',
    description:
      'Bara Vara är caféet och kaffebaren på Köpmangatan 24 i Örebro. Kaffe, smörgåsar, bakverk och lättare mat. Se öppettider och hitta hit.',
    footerTagline: 'Café och kaffebar på Köpmangatan 24 i Örebro. Kaffe, smörgåsar och bakverk.',
    directions: 'Ligger på Köpmangatan 24 i centrala Örebro, nära Stortorget. Gångavstånd från parkering och bussar.',
    phoneLabel: '019-10 78 32',
    phoneHref: 'tel:+4619107832',
    street: 'Köpmangatan 24',
    postal: '702 10',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–ons', time: '10–20' },
      { day: 'Torsdag', time: 'Stängt' },
      { day: 'Fredag', time: 'Stängt' },
      { day: 'Lördag', time: '10–17' },
      { day: 'Söndag', time: '12–18' }
    ],
    hoursNote: 'Tider enligt Wolt, december 2026. Torsdag och fredag visas som stängt. Ring gärna innan du går dit.',
    instagram: { label: 'Bara Vara på Instagram', href: 'https://www.instagram.com/bara_vara_coffeeshop/' },
    links: [
      { label: 'Instagram', text: '@bara_vara_coffeeshop', href: 'https://www.instagram.com/bara_vara_coffeeshop/' }
    ],
    fonts: { display: 'Bree Serif', body: 'Karla' },
    displayWeight: 400,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#f7f1e4', paper2: '#ebe1cd', card: '#fffaf0', ink: '#1f2b22', ink2: '#33453a', muted: '#6b7568',
      accent: '#2f4a3c', accent2: '#c08a2c', accent3: '#eadfc8', heroBg: '#2f4a3c', heroInk: '#fbf6ea', heroHl: '#f0c766',
      heroMuted: '#d7e2d4', frameBorder: '#e7b34c', frameShadow: '#132019', stickerBg: '#e7b34c', stickerInk: '#1f2b22',
      tickBg: '#b8452f', tickInk: '#fff6e8', tickStar: '#f3cd7a', ctaBg: '#e7b34c', ctaInk: '#1f2b22', footerBg: '#1c2a21', footerMuted: '#d8dfd2'
    },
    badge: { num: '10–20', strong: 'mån–ons', small: 'lör 10–17, sön 12–18' },
    hero: {
      eyebrow: 'Köpmangatan 24 · City',
      titleHtml: 'Kaffe och smörgåsar mitt <span class="nb-hl">i city.</span>',
      lead: 'Bara Vara är caféet på Köpmangatan 24. Nymalt kaffe, nygjorda smörgåsar och bakverk i lugn miljö.',
      chips: ['Kaffe', 'Smörgåsar', 'Bakverk', 'Lättare mat'],
      sticker: 'Köpmangatan 24',
      image: { name: 'hero', w: 1200, h: 646, alt: 'Upptagen smörgås med ost, tomat och sallad hos Bara Vara' },
      ratio: '16 / 9'
    },
    ticker: ['Kaffe', 'Smörgåsar', 'Bakverk', 'Lättare mat', 'Fika'],
    about: {
      kicker: 'Om Bara Vara',
      title: 'Lugnt hörn på Köpmangatan.',
      paras: [
        'Bara Vara är coffeeshopen på Köpmangatan 24 i Örebro. Här finns nymalt kaffe, bakverk och smörgåsar, och menyn har även lättare rätter.',
        'Miljön är lugn och passar för en paus mitt i vardagen. Kolla gärna de aktuella tiderna innan du går dit.'
      ],
      image: { name: 'smorgas', w: 1200, h: 675, alt: 'Smörgås på rosa tallrik hos Bara Vara' },
      sticker: 'Kaffe och fika'
    },
    offer: {
      id: 'utbud', kicker: 'Utbudet', title: 'Kaffe, smörgåsar och bakverk.', lead: 'Det här finns på menyn. Utbudet kan variera, fråga personalen om dagens rätter.',
      mode: 'cards',
      cards: [
        { title: 'Kaffe', tag: 'Nymalet', text: 'Kaffe och varma drycker, att ta med eller dricka på plats.' },
        { title: 'Smörgåsar', tag: 'Nygjorda', text: 'Smörgåsar och toast med fyllning. Fråga vad som finns i disken.' },
        { title: 'Bakverk', tag: 'Till kaffet', text: 'Bakverk och sötsaker som passar till fikat.' },
        { title: 'Lättare mat', tag: 'På menyn', text: 'Lättare rätter för lunch eller mellanmål.' }
      ]
    },
    gallery: {
      kicker: 'Från köket', title: 'Mat, kaffe och bakverk.', lead: 'Sex bilder från menyn hos Bara Vara.', tint: true,
      items: [
        { name: 'mat-1', w: 1000, h: 563, alt: 'Varm smörgås med ost och tomat hos Bara Vara', caption: 'Varm smörgås', ratio: '16 / 9' },
        { name: 'mat-2', w: 1000, h: 563, alt: 'Pasta med grönsaker på tallrik hos Bara Vara', caption: 'Lättare rätt', ratio: '16 / 9' },
        { name: 'kaffe', w: 1000, h: 563, alt: 'Kopp med kaffe på ljust bord hos Bara Vara', caption: 'Kaffe', ratio: '16 / 9' },
        { name: 'bakverk', w: 1200, h: 675, alt: 'Bakverk med grädde och hallon hos Bara Vara', caption: 'Bakverk', ratio: '16 / 9' },
        { name: 'bagel', w: 1000, h: 563, alt: 'Bagel med fyllning hos Bara Vara', caption: 'Bagel', ratio: '16 / 9' },
        { name: 'toast', w: 1000, h: 563, alt: 'Toast med ost och tomat hos Bara Vara', caption: 'Toast', ratio: '16 / 9' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/bara_vara_coffeeshop/" target="_blank" rel="noopener noreferrer">@bara_vara_coffeeshop<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och läge.',
      cards: [
        { title: 'Öppettider', text: 'Mån–ons 10–20, lör 10–17 och sön 12–18. Torsdag och fredag visas som stängt hos Wolt.' },
        { title: 'Läge', text: 'Köpmangatan 24 i centrala Örebro.' },
        { title: 'Innan du går dit', text: 'Tiderna kan skilja sig mellan kanaler. Ring 019-10 78 32 om du är osäker.' }
      ]
    },
    cta: { title: 'Ta en kaffe hos Bara Vara.', text: 'Titta in på Köpmangatan 24 eller ring 019-10 78 32.', label: 'Ring Bara Vara', href: 'tel:+4619107832' },
    variant: 'dots',
    deco: '✿'
  },
  {
    slug: 'pizzeria-galejan',
    key: 'galejan',
    name: 'Pizzeria Galejan',
    type: 'Restaurant',
    kind: 'Pizzeria',
    title: 'Pizzeria Galejan – pizzeria och kebab på Ekersgatan i Örebro',
    description:
      'Pizzeria Galejan på Ekersgatan 11 i Örebro. Pizza, kebabtallrikar och sallader. Se öppettider, ring och hitta hit.',
    footerTagline: 'Pizzeria på Ekersgatan 11 i Örebro. Pizza, kebab och sallader.',
    directions: 'Ligger på Ekersgatan 11 i Väster i Örebro. Nära buss och gatuparkering i området.',
    phoneLabel: '019-611 63 41',
    phoneHref: 'tel:+46196116341',
    street: 'Ekersgatan 11',
    postal: '703 42',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–ons', time: '10:50–20:45' },
      { day: 'Torsdag', time: 'Stängt' },
      { day: 'Fredag', time: '10:50–21:30' },
      { day: 'Lördag', time: '10:50–21:30' },
      { day: 'Söndag', time: '10:50–20:45' }
    ],
    hoursNote: 'Tider enligt Wolt, december 2026. Torsdag visas som stängt. Ring gärna innan du går dit.',
    instagram: { label: 'Pizzeria Galejan på Instagram', href: 'https://www.instagram.com/pizzeria_galejan/' },
    links: [
      { label: 'Instagram', text: '@pizzeria_galejan', href: 'https://www.instagram.com/pizzeria_galejan/' }
    ],
    fonts: { display: 'Baloo 2', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#fbf2e2', paper2: '#f1dfc2', card: '#fff9ed', ink: '#28160f', ink2: '#4a2b1c', muted: '#7a5b4a',
      accent: '#b3261e', accent2: '#2f6b3f', accent3: '#f6dfb8', heroBg: '#b3261e', heroInk: '#fff6e6', heroHl: '#ffd466',
      heroMuted: '#f4d3c4', frameBorder: '#f3c14b', frameShadow: '#5f110c', stickerBg: '#f3c14b', stickerInk: '#28160f',
      tickBg: '#2f6b3f', tickInk: '#fff6e6', tickStar: '#ffd466', ctaBg: '#f3c14b', ctaInk: '#28160f', footerBg: '#24120c', footerMuted: '#eed9c8'
    },
    badge: { num: '10:50', strong: 'mån–ons', small: 'till 20:45' },
    hero: {
      eyebrow: 'Ekersgatan 11 · Väster',
      titleHtml: 'Pizza och kebab <span class="nb-hl">på Väster.</span>',
      lead: 'Pizzeria Galejan på Ekersgatan 11. Pizza från ugnen, kebabtallrikar och sallader. Ring och beställ eller ta en sväng förbi.',
      chips: ['Pizza', 'Kebab', 'Sallader', 'Take away'],
      sticker: 'Ekersgatan 11',
      image: { name: 'hero', w: 1400, h: 788, alt: 'Pizza, pommes och kebab på bord hos Pizzeria Galejan' },
      ratio: '16 / 9'
    },
    ticker: ['Pizza', 'Kebab', 'Sallad', 'Take away', 'Lunch'],
    about: {
      kicker: 'Om Pizzeria Galejan',
      title: 'Pizza med generösa portioner.',
      paras: [
        'Pizzeria Galejan är pizzerian på Ekersgatan 11 i Örebro. Menyn rymmer klassiska pizzor som Margherita och Vesuvio, kebabpizzor, kebabtallrikar och sallader.',
        'Portionerna är rejält tilltagna och det går att ringa för att lägga sin beställning.'
      ],
      image: { name: 'kebabtallrik', w: 1200, h: 675, alt: 'Kebabtallrik med pommes och sallad hos Pizzeria Galejan' },
      sticker: 'Pizza och kebab'
    },
    offer: {
      id: 'utbud', kicker: 'Menyn', title: 'Pizza, kebab och sallad.', lead: 'Det här finns hos Pizzeria Galejan. Ring för dagens utbud och priser.',
      mode: 'cards',
      cards: [
        { title: 'Pizza', tag: 'Ur ugnen', text: 'Klassiska pizzor som Margherita och Vesuvio, plus kebabpizza.' },
        { title: 'Kebab', tag: 'Tallrik', text: 'Kebabtallrik med tillbehör. Fråga efter dagens alternativ.' },
        { title: 'Sallader', tag: 'Fräscht', text: 'Sallader på menyn, att äta på plats eller ta med.' },
        { title: 'Take away', tag: 'Ring först', text: 'Ring 019-611 63 41 och lägg beställningen innan du kommer.' }
      ]
    },
    gallery: {
      kicker: 'Från bordet', title: 'Pizza och tillbehör.', lead: 'Tre bilder från Pizzeria Galejan.', tint: true,
      items: [
        { name: 'pizza', w: 1200, h: 675, alt: 'Pizza med ost på tallrik hos Pizzeria Galejan', caption: 'Pizza', ratio: '16 / 9' },
        { name: 'kebabtallrik-2', w: 1200, h: 675, alt: 'Kebabtallrik med pommes och sallad hos Pizzeria Galejan', caption: 'Kebabtallrik', ratio: '16 / 9' },
        { name: 'dip', w: 1000, h: 563, alt: 'Dipsås i skål till pizza eller kebab hos Pizzeria Galejan', caption: 'Tillbehör', ratio: '16 / 9' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/pizzeria_galejan/" target="_blank" rel="noopener noreferrer">@pizzeria_galejan<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och beställning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–ons 10:50–20:45, fre–lör 10:50–21:30 och sön 10:50–20:45. Torsdag stängt enligt Wolt.' },
        { title: 'Beställa', text: 'Ring 019-611 63 41 för take away eller frågor om menyn.' },
        { title: 'Läge', text: 'Ekersgatan 11 i Väster i Örebro.' }
      ]
    },
    cta: { title: 'Ring och beställ hos Pizzeria Galejan.', text: 'Ring 019-611 63 41 eller ta vägen förbi Ekersgatan 11.', label: 'Ring Pizzeria Galejan', href: 'tel:+46196116341' },
    variant: 'block',
    deco: '◆'
  },
  {
    slug: 'spicy-kitchen',
    key: 'spicy',
    name: 'Spicy Kitchen',
    type: 'Restaurant',
    kind: 'Indisk restaurang',
    title: 'Spicy Kitchen – indiskt kök på Åstadalsvägen i Örebro',
    description:
      'Spicy Kitchen på Åstadalsvägen 1H i Örebro. Färgrika rätter från det indiska köket, take away och leverans. Se öppettider och ring.',
    footerTagline: 'Indiskt kök på Åstadalsvägen 1H i Örebro. Take away och leverans.',
    directions: 'Ligger på Åstadalsvägen 1H i Örebro. Ring för take away och leverans, eller hämta själv.',
    phoneLabel: '019-17 97 15',
    phoneHref: 'tel:+4619179715',
    street: 'Åstadalsvägen 1H',
    postal: '702 81',
    locality: 'Örebro',
    hours: [
      { day: 'Måndag', time: '11–20:50' },
      { day: 'Tis–fre', time: '11–21' },
      { day: 'Lördag', time: '13–21' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Wolt, december 2026. Ring gärna innan du går dit.',
    instagram: { label: 'Spicy Kitchen på Instagram', href: 'https://www.instagram.com/spicykitchen44/' },
    links: [
      { label: 'Instagram', text: '@spicykitchen44', href: 'https://www.instagram.com/spicykitchen44/' }
    ],
    fonts: { display: 'Asap', body: 'IBM Plex Sans' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#fdf1df', paper2: '#f3ddbf', card: '#fff8eb', ink: '#2b140e', ink2: '#4d281b', muted: '#7d5a45',
      accent: '#7a1f1a', accent2: '#d97b1d', accent3: '#f4d9ac', heroBg: '#7a1f1a', heroInk: '#fff4df', heroHl: '#ffbe55',
      heroMuted: '#efd0bd', frameBorder: '#f0a13a', frameShadow: '#3f0b08', stickerBg: '#f0a13a', stickerInk: '#2b140e',
      tickBg: '#d97b1d', tickInk: '#2b140e', tickStar: '#7a1f1a', ctaBg: '#f0a13a', ctaInk: '#2b140e', footerBg: '#23100b', footerMuted: '#eed5c2'
    },
    badge: { num: '11–21', strong: 'tis–fre', small: 'lör från 13' },
    hero: {
      eyebrow: 'Åstadalsvägen 1H · Örebro',
      titleHtml: 'Indiska smaker <span class="nb-hl">till dörren.</span>',
      lead: 'Spicy Kitchen lagar färgrika rätter från det indiska köket. Beställ take away eller få maten levererad hem.',
      chips: ['Indiskt', 'Take away', 'Leverans', 'Kryddstarkt'],
      sticker: 'Take away och leverans',
      image: { name: 'hero', w: 1197, h: 673, alt: 'Indisk gryta med ris och sallad från Spicy Kitchen' },
      ratio: '16 / 9'
    },
    ticker: ['Indiskt', 'Take away', 'Leverans', 'Kryddstarkt', 'Hämtmat'],
    about: {
      kicker: 'Om Spicy Kitchen',
      title: 'Kryddor från det indiska köket.',
      paras: [
        'Spicy Kitchen på Åstadalsvägen 1H erbjuder rätter från det indiska köket, med färg och smak i varje portion.',
        'Beställ via Wolt eller ring och hör vad som finns i menyn just nu.'
      ],
      image: { name: 'spett', w: 1200, h: 675, alt: 'Grillspett med grönsaker och ris från Spicy Kitchen' },
      sticker: 'Indiskt kök'
    },
    offer: {
      id: 'utbud', kicker: 'Menyn', title: 'Grytor, ris och tillbehör.', lead: 'Spicy Kitchen serverar indiska rätter. Fråga om dagens utbud och allergier.',
      mode: 'cards',
      cards: [
        { title: 'Gryträtter', tag: 'Med ris', text: 'Smakrika grytor som serveras med ris.' },
        { title: 'Tillbehör', tag: 'Till maten', text: 'Bröd och tillbehör som passar till grytorna.' },
        { title: 'Take away', tag: 'Hämta', text: 'Ring 019-17 97 15 och hämta maten på Åstadalsvägen 1H.' },
        { title: 'Leverans', tag: 'Via Wolt', text: 'Spicy Kitchen finns på Wolt för leverans hem.' }
      ]
    },
    gallery: {
      kicker: 'Från menyn', title: 'Färg och kryddor.', lead: 'Fem rätter från Spicy Kitchen.', tint: true,
      items: [
        { name: 'curry-1', w: 1000, h: 563, alt: 'Gryta med ris och kryddor från Spicy Kitchen', caption: 'Gryta med ris', ratio: '16 / 9' },
        { name: 'curry-2', w: 1200, h: 675, alt: 'Kryddstark gryta med ris från Spicy Kitchen', caption: 'Kryddstarkt', ratio: '16 / 9' },
        { name: 'curry-3', w: 1200, h: 675, alt: 'Gul curry med ris från Spicy Kitchen', caption: 'Curry', ratio: '16 / 9' },
        { name: 'curry-4', w: 1000, h: 563, alt: 'Röd gryta med ris från Spicy Kitchen', caption: 'Röd gryta', ratio: '16 / 9' },
        { name: 'curry-5', w: 1000, h: 563, alt: 'Rätter med ris och gryta från Spicy Kitchen', caption: 'Till bordet', ratio: '16 / 9' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/spicykitchen44/" target="_blank" rel="noopener noreferrer">@spicykitchen44<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och beställning.',
      cards: [
        { title: 'Öppettider', text: 'Mån 11–20:50, tis–fre 11–21 och lör 13–21. Stängt på söndag enligt Wolt.' },
        { title: 'Beställa', text: 'Ring 019-17 97 15 för take away. Leverans sker via Wolt.' },
        { title: 'Läge', text: 'Åstadalsvägen 1H i Örebro.' }
      ]
    },
    cta: { title: 'Hungrig? Ring Spicy Kitchen.', text: 'Ring 019-17 97 15 eller beställ leverans via Wolt.', label: 'Ring Spicy Kitchen', href: 'tel:+4619179715' },
    variant: 'stripe',
    deco: '✷'
  },
  {
    slug: 'wadkopings-handelsbod',
    key: 'handelsbod',
    name: 'Wadköpings handelsbod',
    type: 'Store',
    kind: 'Handelsbod och glass',
    title: 'Wadköpings handelsbod – gammaldags butik i Wadköping, Örebro',
    description:
      'Wadköpings handelsbod på Bertil Waldéns gata 5 i Wadköping. Glass från Hjortkvarn, godis och varor i en gammaldags handelsbod. Se öppettider.',
    footerTagline: 'Handelsbod på Bertil Waldéns gata 5 i Wadköping. Glass från Hjortkvarn och varor i hyllorna.',
    directions: 'Ligger på huvudgatan Bertil Waldéns gata 5 i Wadköping, centralt i Örebro vid Stadsparken och Svartån. Buss 6 och 11 stannar nära.',
    phoneLabel: '070-645 86 66',
    phoneHref: 'tel:+46706458666',
    street: 'Bertil Waldéns gata 5',
    postal: '702 15',
    locality: 'Örebro',
    hours: [
      { day: 'Tis–sön', time: '11–16' },
      { day: 'Måndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Wadköpings butikstider för september–april, december 2026. Ring gärna innan du går dit.',
    instagram: { label: 'Wadköpings handelsbod på Instagram', href: 'https://www.instagram.com/wadkopingshandelsbod/' },
    links: [
      { label: 'Instagram', text: '@wadkopingshandelsbod', href: 'https://www.instagram.com/wadkopingshandelsbod/' }
    ],
    fonts: { display: 'Rokkitt', body: 'Cabin' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#f8efe0', paper2: '#eedcc0', card: '#fff8ea', ink: '#2a1710', ink2: '#4b2c1e', muted: '#7a5b48',
      accent: '#a33a22', accent2: '#d9912f', accent3: '#f2ddb8', heroBg: '#a33a22', heroInk: '#fff6e8', heroHl: '#ffd67d',
      heroMuted: '#f2d4c0', frameBorder: '#f0c76a', frameShadow: '#4f170d', stickerBg: '#f0c76a', stickerInk: '#2a1710',
      tickBg: '#2f5c45', tickInk: '#fff6e8', tickStar: '#ffd67d', ctaBg: '#f0c76a', ctaInk: '#2a1710', footerBg: '#24120c', footerMuted: '#eed9c5'
    },
    badge: { num: '11–16', strong: 'tis–sön', small: 'september–april' },
    hero: {
      eyebrow: 'Bertil Waldéns gata 5 · Wadköping',
      titleHtml: 'Gammaldags handelsbod <span class="nb-hl">i Wadköping.</span>',
      lead: 'Glass från Hjortkvarn, godis och varor i hyllorna. Wadköpings handelsbod är en butik i gammal stil mitt i Örebro.',
      chips: ['Handelsbod', 'Glass', 'Godis', 'Wadköping'],
      sticker: 'Wadköping',
      image: { name: 'hero', w: 447, h: 447, alt: 'Skyltfönster till Wadköpings handelsbod med varor i hyllorna' },
      ratio: '1 / 1',
      frame: 'tilt'
    },
    ticker: ['Handelsbod', 'Glass', 'Godis', 'Wadköping', 'Hitta hit'],
    about: {
      kicker: 'Om handelsboden',
      title: 'Som en gammal lanthandel.',
      paras: [
        'Wadköpings handelsbod ligger i det bevarade Wadköping vid Svartån. Här finns varor i hyllorna, godis och glass från Hjortkvarn.',
        'Butiken är en del av Wadköpings kulturmiljö, med trähus och gränder precis utanför dörren.'
      ],
      image: { name: 'interior', w: 447, h: 447, alt: 'Hyllor med varor inne i Wadköpings handelsbod' },
      sticker: 'Mitt i Wadköping'
    },
    offer: {
      id: 'utbud', kicker: 'I butiken', title: 'Glass, godis och varor.', lead: 'Handelsboden är en liten butik med gammaldags känsla. Fråga personalen vad som finns just nu.',
      mode: 'cards',
      cards: [
        { title: 'Glass', tag: 'Från Hjortkvarn', text: 'Glass från Hjortkvarn, att ta med eller äta på plats.' },
        { title: 'Godis', tag: 'I butiken', text: 'Godis i lösvikt eller påse. Fråga vad som finns i disken.' },
        { title: 'Varor', tag: 'I hyllorna', text: 'Varor i hyllorna som hör en handelsbod till.' },
        { title: 'Wadköping', tag: 'Omgivning', text: 'Trähus, gränder och museum runt hörnet.' }
      ]
    },
    gallery: {
      kicker: 'Från Wadköping', title: 'Huset och skylten.', lead: 'Fyra bilder från och runt handelsboden.', tint: true,
      items: [
        { name: 'fasad', w: 638, h: 480, alt: 'Röda trähus i Wadköping nära handelsboden', caption: 'Wadköping', ratio: '4 / 3' },
        { name: 'skylt', w: 447, h: 447, alt: 'Skylten Handelsboden på den röda väggen', caption: 'Handelsboden', ratio: '1 / 1' },
        { name: 'gata', w: 678, h: 452, alt: 'Gatan genom Wadköping en sommardag', caption: 'Gatan', ratio: '3 / 2' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/wadkopingshandelsbod/" target="_blank" rel="noopener noreferrer">@wadkopingshandelsbod<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och väg hit.',
      cards: [
        { title: 'Öppettider', text: 'Tis–sön 11–16 enligt Wadköpings butikstider för september–april. Stängt på måndag.' },
        { title: 'Parkering', text: 'Parkering finns vid Wadköpings besöksparkering. Området nås också till fots längs Svartån.' },
        { title: 'Buss', text: 'Buss 6 och 11 stannar nära Wadköping.' }
      ]
    },
    cta: { title: 'Ta en tur till Wadköping.', text: 'Besök handelsboden på Bertil Waldéns gata 5 eller ring 070-645 86 66.', label: 'Vägbeskrivning', href: 'https://www.google.com/maps/search/?api=1&query=Bertil%20Wald%C3%A9ns%20gata%205%2C%20702%2015%20%C3%96rebro', external: true },
    variant: 'ring',
    deco: '✺'
  },
  {
    slug: 'frokens',
    key: 'frokens',
    name: 'Fröken S',
    type: 'Store',
    kind: 'Second hand och barnkläder',
    title: 'Fröken S – second hand på Södermalmsallén i Örebro',
    description:
      'Fröken S är second hand-butiken på Södermalmsallén 36 i Örebro. Barnkläder, damkläder, skor och leksaker. Se veckans tider och hitta hit.',
    footerTagline: 'Second hand på Södermalmsallén 36 i Örebro. Barnkläder, damkläder och skor.',
    directions: 'Ligger på Södermalmsallén 36 i södra Örebro. Nära buss och parkering på gatan.',
    phoneLabel: '073-757 45 47',
    phoneHref: 'tel:+46737574547',
    street: 'Södermalmsallén 36',
    postal: '702 44',
    locality: 'Örebro',
    hours: [
      { day: 'Tisdag', time: '12–18' },
      { day: 'Fredag', time: '8–14' },
      { day: 'Söndag', time: '10–14' }
    ],
    hoursNote: 'Exempel från en vecka i september 2026. Tiderna varierar och annonseras vecka för vecka på Instagram @frokens.',
    instagram: { label: 'Fröken S på Instagram', href: 'https://www.instagram.com/frokens/' },
    links: [
      { label: 'Instagram', text: '@frokens', href: 'https://www.instagram.com/frokens/' }
    ],
    fonts: { display: 'Jost', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#f9f1ec', paper2: '#efdfd9', card: '#fff9f6', ink: '#2a1b21', ink2: '#4b313b', muted: '#7c6169',
      accent: '#7a4b5c', accent2: '#c98598', accent3: '#f0dce2', heroBg: '#7a4b5c', heroInk: '#fbf3ee', heroHl: '#ffd1da',
      heroMuted: '#ecd5da', frameBorder: '#e8b7c3', frameShadow: '#3c1f2a', stickerBg: '#e8b7c3', stickerInk: '#2a1b21',
      tickBg: '#3d6b57', tickInk: '#fbf3ee', tickStar: '#ffd1da', ctaBg: '#e8b7c3', ctaInk: '#2a1b21', footerBg: '#24151b', footerMuted: '#e9d7dc'
    },
    badge: { num: '4,7', strong: 'av 5 på Google', small: '104 omdömen' },
    hero: {
      eyebrow: 'Södermalmsallén 36 · Örebro',
      titleHtml: 'Second hand med <span class="nb-hl">goda fynd.</span>',
      lead: 'Väl utvald second hand på Södermalmsallén 36. Barnkläder, dam- och ungdomskläder, skor och leksaker.',
      chips: ['Second hand', 'Barnkläder', 'Damkläder', 'Skor'],
      sticker: 'Södermalmsallén 36',
      image: { name: 'hero', w: 480, h: 638, alt: 'Den röda tegelbyggnaden med Fröken S vid Södermalmsallén' },
      ratio: '4 / 5'
    },
    ticker: ['Second hand', 'Barnkläder', 'Damkläder', 'Skor', 'Fynd'],
    about: {
      kicker: 'Om Fröken S',
      title: 'Fynd till hela familjen.',
      paras: [
        'Fröken S är second hand-butiken på Södermalmsallén 36. Här säljs barn-, dam- och ungdomskläder, skor och leksaker.',
        'Butiken har 4,7 av 5 i betyg på Google efter 104 omdömen. Öppettiderna varierar vecka för vecka och annonseras på Instagram.'
      ],
      image: { name: 'entré', w: 415, h: 739, alt: 'Entrén till Fröken S med blommor vid dörren' },
      sticker: 'Väl utvald second hand'
    },
    offer: {
      id: 'utbud', kicker: 'I butiken', title: 'Kläder, skor och leksaker.', lead: 'Utbudet växlar med vad som lämnats in. Kika in ofta för nya fynd.',
      mode: 'cards',
      cards: [
        { title: 'Kläder', tag: 'Barn och dam', text: 'Barn-, dam- och ungdomskläder, utvalda och sorterade efter storlek.' },
        { title: 'Skor', tag: 'Till hela familjen', text: 'Skor i olika storlekar, i gott skick.' },
        { title: 'Leksaker', tag: 'Till barnen', text: 'Leksaker och saker till barnen, säljs på kommission.' },
        { title: 'Första rummet', tag: 'Mån–fre 8–15', text: 'En del av butiken har öppet mån–fre 8–15 enligt butikens egen uppgift.' }
      ]
    },
    gallery: {
      kicker: 'Från butiken', title: 'Logotypen och entrén.', lead: 'Bildbanken har en bild från butiken. Se fler på Instagram.', tint: true,
      items: [
        { name: 'logotyp', w: 447, h: 447, alt: 'Fröken S logotyp med kläder på en lina', caption: 'Fröken S', ratio: '1 / 1' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/frokens/" target="_blank" rel="noopener noreferrer">@frokens<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Veckans tider och läge.',
      cards: [
        { title: 'Öppettider', text: 'Tiderna varierar per vecka. Kolla Instagram innan du går dit. En vanlig vecka kan vara tis 12–18, fre 8–14 och sön 10–14.' },
        { title: 'Första rummet', text: 'Öppet mån–fre 8–15 enligt butikens egen uppgift.' },
        { title: 'Läge', text: 'Södermalmsallén 36 i södra Örebro.' }
      ]
    },
    cta: { title: 'Kika in hos Fröken S.', text: 'Följ @frokens för veckans tider eller ring 073-757 45 47.', label: 'Se Instagram', href: 'https://www.instagram.com/frokens/', external: true },
    variant: 'dots',
    deco: '✿'
  },
  {
    slug: 'hans-hakanskor',
    key: 'hanshakan',
    name: 'Hans & Håkan Skor',
    type: 'Store',
    kind: 'Skobutik',
    title: 'Hans & Håkan Skor – skobutik på Storgatan i Örebro',
    description:
      'Hans & Håkan Skor på Storgatan 47 i Örebro. Skor och stövlar, hjälp att hitta rätt modell och storlek. Se öppettider och ring.',
    footerTagline: 'Skobutik på Storgatan 47 i Örebro. Skor och stövlar hela året.',
    directions: 'Ligger på Storgatan 47 i centrala Örebro. Gångavstånd från Stortorget och nära parkering i city.',
    phoneLabel: '019-13 41 05',
    phoneHref: 'tel:+4619134105',
    street: 'Storgatan 47',
    postal: '703 63',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–tors', time: '10–18' },
      { day: 'Fredag', time: '10–17' },
      { day: 'Lördag', time: '10–13' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Google, december 2026.',
    instagram: { label: 'Hans & Håkan Skor på Instagram', href: 'https://www.instagram.com/hanshakanskor/' },
    links: [
      { label: 'Instagram', text: '@hanshakanskor', href: 'https://www.instagram.com/hanshakanskor/' }
    ],
    fonts: { display: 'Bodoni Moda', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#f4f0e4', paper2: '#e6dfcd', card: '#fffdf5', ink: '#1a281f', ink2: '#2d4034', muted: '#5f6d61',
      accent: '#1f4b33', accent2: '#b98a2f', accent3: '#e8e1cf', heroBg: '#1f4b33', heroInk: '#f7f4e8', heroHl: '#f0c66b',
      heroMuted: '#cfdccf', frameBorder: '#d7a441', frameShadow: '#0d2418', stickerBg: '#d7a441', stickerInk: '#1a281f',
      tickBg: '#6d3a2a', tickInk: '#f7f4e8', tickStar: '#f0c66b', ctaBg: '#d7a441', ctaInk: '#1a281f', footerBg: '#16251c', footerMuted: '#d5ddcf'
    },
    badge: { num: '4,8', strong: 'av 5 på Google', small: '14 omdömen' },
    hero: {
      eyebrow: 'Storgatan 47 · City',
      titleHtml: 'Skor för <span class="nb-hl">varje steg.</span>',
      lead: 'Hans & Håkan Skor på Storgatan 47. Skor, kängor och stövlar, med hjälp att hitta rätt modell och storlek.',
      chips: ['Skor', 'Stövlar', 'Kängor', 'Personlig hjälp'],
      sticker: 'Storgatan 47',
      image: { name: 'hero', w: 402, h: 497, alt: 'Svart känga med höstlöv hos Hans & Håkan Skor' },
      ratio: '4 / 5'
    },
    ticker: ['Skor', 'Kängor', 'Stövlar', 'Storgatan', 'Butik'],
    about: {
      kicker: 'Om butiken',
      title: 'Klassisk skobutik i city.',
      paras: [
        'Hans & Håkan Skor ligger på Storgatan 47 i Örebro. I butiken finns skor, kängor och stövlar.',
        'Butiken har 4,8 av 5 i betyg på Google efter 14 omdömen. Ring gärna innan besöket om du söker en särskild modell.'
      ],
      image: { name: 'skor', w: 387, h: 516, alt: 'Ett par svarta kängor med kartong hos Hans & Håkan Skor' },
      sticker: 'Skor och stövlar'
    },
    offer: {
      id: 'utbud', kicker: 'I butiken', title: 'Skor för vardag och högtid.', lead: 'Ett urval av skor och stövlar. Fråga personalen om storlekar och modeller.',
      mode: 'cards',
      cards: [
        { title: 'Skor', tag: 'Vardag och fest', text: 'Skor i flera modeller och storlekar.' },
        { title: 'Kängor', tag: 'Höst och vinter', text: 'Kängor och stövlar för svalare dagar.' },
        { title: 'Hjälp i butiken', tag: 'Personlig service', text: 'Fråga om passform och storlek, så hjälper vi dig hitta rätt.' },
        { title: 'Ring först', tag: 'Särskild modell', text: 'Ring 019-13 41 05 om du söker en viss sko.' }
      ]
    },
    gallery: {
      kicker: 'Från butiken', title: 'Kängor och detaljer.', lead: 'Två bilder från Hans & Håkan Skor.', tint: true,
      items: [
        { name: 'sula', w: 387, h: 516, alt: 'Skosula med mönster från en känga i butiken', caption: 'Sulan', ratio: '3 / 4' },
        { name: 'känga', w: 387, h: 516, alt: 'Svart känga i butiken hos Hans & Håkan Skor', caption: 'Känga', ratio: '3 / 4' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/hanshakanskor/" target="_blank" rel="noopener noreferrer">@hanshakanskor<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och läge.',
      cards: [
        { title: 'Öppettider', text: 'Mån–tors 10–18, fre 10–17 och lör 10–13. Stängt på söndag enligt Google.' },
        { title: 'Sortering', text: 'Ring gärna om du söker en viss modell eller storlek.' },
        { title: 'Läge', text: 'Storgatan 47 i centrala Örebro.' }
      ]
    },
    cta: { title: 'Hitta rätt skor hos Hans & Håkan.', text: 'Titta in på Storgatan 47 eller ring 019-13 41 05.', label: 'Ring butiken', href: 'tel:+4619134105' },
    variant: 'wave',
    deco: '●'
  },
  {
    slug: 'rocking-retro',
    key: 'rocking',
    name: 'Rocking Retro',
    type: 'Store',
    kind: 'Vintage och retro',
    title: 'Rocking Retro – vintagebutik i Wadköping, Örebro',
    description:
      'Rocking Retro i Sturegården i Wadköping, Örebro. Retro möbler, lampor och inredning från förr. Se öppettider och hitta hit.',
    footerTagline: 'Vintagebutik i Sturegården, Wadköping. Möbler, lampor och saker från förr.',
    directions: 'Ligger i Sturegården på Cajsa Wargs gränd 3 i Wadköping, centralt i Örebro. Parkering finns vid Wadköpings besöksparkering.',
    phoneLabel: '070-256 15 70',
    phoneHref: 'tel:+46702561570',
    street: 'Cajsa Wargs gränd 3',
    postal: '702 15',
    locality: 'Örebro',
    hours: [
      { day: 'Tis–sön', time: '11–16' },
      { day: 'Måndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Wadköpings butikstider för september–april, december 2026. Ring gärna innan du går dit.',
    instagram: { label: 'Rocking Retro på Instagram', href: 'https://www.instagram.com/rockingretro2/' },
    links: [
      { label: 'Instagram', text: '@rockingretro2', href: 'https://www.instagram.com/rockingretro2/' }
    ],
    fonts: { display: 'Rokkitt', body: 'Cabin' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#f7efe0', paper2: '#e9dcc5', card: '#fff9ec', ink: '#17242e', ink2: '#293b49', muted: '#5f6c75',
      accent: '#2d4f6b', accent2: '#c8862f', accent3: '#ecdfc8', heroBg: '#2d4f6b', heroInk: '#fdf5e4', heroHl: '#f2c268',
      heroMuted: '#cfdbe4', frameBorder: '#e5a93d', frameShadow: '#122535', stickerBg: '#e5a93d', stickerInk: '#17242e',
      tickBg: '#a8452f', tickInk: '#fdf5e4', tickStar: '#f2c268', ctaBg: '#e5a93d', ctaInk: '#17242e', footerBg: '#111c25', footerMuted: '#d5dcd9'
    },
    badge: { num: '4,8', strong: 'av 5 på Google', small: '16 omdömen' },
    hero: {
      eyebrow: 'Cajsa Wargs gränd 3 · Wadköping',
      titleHtml: 'Retro med <span class="nb-hl">själ.</span>',
      lead: 'Rocking Retro i Sturegården i Wadköping. Möbler, lampor och inredning med åren kvar i sig.',
      chips: ['Vintage', 'Möbler', 'Lampor', 'Inredning'],
      sticker: 'Sturegården',
      image: { name: 'hero', w: 480, h: 640, alt: 'Blått hus med skylten till Rocking Retro i Wadköping' },
      ratio: '4 / 5'
    },
    ticker: ['Vintage', 'Retro', 'Möbler', 'Lampor', 'Wadköping'],
    about: {
      kicker: 'Om Rocking Retro',
      title: 'Saker med historia.',
      paras: [
        'Rocking Retro håller till i Sturegården på Cajsa Wargs gränd 3 i Wadköping. Här finns möbler, lampor och inredning från förr.',
        'Butiken har 4,8 av 5 i betyg på Google efter 16 omdömen. Ta en promenad genom Wadköping och strosa in.'
      ],
      image: { name: 'interior', w: 387, h: 516, alt: 'Interiör med lampor och retroföremål hos Rocking Retro' },
      sticker: 'Retro och vintage'
    },
    offer: {
      id: 'utbud', kicker: 'I butiken', title: 'Möbler, lampor och småsaker.', lead: 'Varje besök bjuder på nya fynd. Fråga om du söker något särskilt.',
      mode: 'cards',
      cards: [
        { title: 'Möbler', tag: 'Retro', text: 'Bord, stolar och skåp från förr.' },
        { title: 'Lampor', tag: 'Från förr', text: 'Golvlampor, bordslampor och skärmar i äldre stil.' },
        { title: 'Inredning', tag: 'Detaljer', text: 'Glas, prylar och saker som ger rummet karaktär.' },
        { title: 'Fynd', tag: 'Unika saker', text: 'Saker som inte finns i varje hem.' }
      ]
    },
    gallery: {
      kicker: 'Från butiken', title: 'Rummet och hyllorna.', lead: 'Tre bilder från Rocking Retro.', tint: true,
      items: [
        { name: 'butik', w: 515, h: 388, alt: 'Butiksrum med matsalsmöbler och byrå hos Rocking Retro', caption: 'I butiken', ratio: '4 / 3' },
        { name: 'glas', w: 316, h: 632, alt: 'Skålar och glas i hyllan hos Rocking Retro', caption: 'Glas och prylar', ratio: '1 / 2' },
        { name: 'lampor', w: 316, h: 632, alt: 'Lampor i butiken hos Rocking Retro', caption: 'Lampor', ratio: '1 / 2' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/rockingretro2/" target="_blank" rel="noopener noreferrer">@rockingretro2<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och väg hit.',
      cards: [
        { title: 'Öppettider', text: 'Tis–sön 11–16 enligt Wadköpings butikstider för september–april. Stängt på måndag.' },
        { title: 'Läge', text: 'Sturegården, Cajsa Wargs gränd 3 i Wadköping.' },
        { title: 'Parkering', text: 'Parkering finns vid Wadköpings besöksparkering.' }
      ]
    },
    cta: { title: 'Ta en runda i Wadköping.', text: 'Besök Rocking Retro på Cajsa Wargs gränd 3 eller ring 070-256 15 70.', label: 'Vägbeskrivning', href: 'https://www.google.com/maps/search/?api=1&query=Cajsa%20Wargs%20gr%C3%A4nd%203%2C%20702%2015%20%C3%96rebro', external: true },
    variant: 'stripe',
    deco: '◐'
  },
  {
    slug: 'milia-jewellery',
    key: 'milia',
    name: 'Milia Jewellery',
    type: 'Store',
    kind: 'Guldsmed och smycken',
    title: 'Milia Jewellery – guld och smycken på Storgatan i Örebro',
    description:
      'Milia Jewellery på Storgatan 8 i Örebro. Smycken i guld, och butiken köper och säljer guld och silver. Se öppettider och ring.',
    footerTagline: 'Guld och smycken på Storgatan 8 i Örebro. Köper och säljer guld och silver.',
    directions: 'Ligger på Storgatan 8 i centrala Örebro, ett par minuter från Stortorget. Nära parkering och bussar.',
    phoneLabel: '070-022 66 35',
    phoneHref: 'tel:+46700226635',
    street: 'Storgatan 8',
    postal: '703 61',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '9:30–18' },
      { day: 'Lördag', time: '10–16' },
      { day: 'Söndag', time: '11–15' }
    ],
    hoursNote: 'Tider enligt Google och Instagram, december 2026. Söndagsöppet 11–15 finns i ett inlägg på Instagram. Ring gärna innan du går dit.',
    instagram: { label: 'Milia Jewellery på Instagram', href: 'https://www.instagram.com/milia_jewellery/' },
    links: [
      { label: 'Instagram', text: '@milia_jewellery', href: 'https://www.instagram.com/milia_jewellery/' }
    ],
    fonts: { display: 'Bodoni Moda', body: 'Jost' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#f8f1e3', paper2: '#ebdfc7', card: '#fffaf0', ink: '#12182b', ink2: '#232c48', muted: '#646b82',
      accent: '#141b33', accent2: '#c9a24f', accent3: '#eee0c2', heroBg: '#141b33', heroInk: '#fbf1d9', heroHl: '#e8c474',
      heroMuted: '#c8c8d2', frameBorder: '#d8b25f', frameShadow: '#070b18', stickerBg: '#d8b25f', stickerInk: '#141b33',
      tickBg: '#5a1f2a', tickInk: '#fbf1d9', tickStar: '#e8c474', ctaBg: '#d8b25f', ctaInk: '#141b33', footerBg: '#0e1324', footerMuted: '#d1cdd8'
    },
    badge: { num: '5,0', strong: 'av 5 på Google', small: '31 omdömen' },
    hero: {
      eyebrow: 'Storgatan 8 · City',
      titleHtml: 'Guld som <span class="nb-hl">fångar blicken.</span>',
      lead: 'Milia Jewellery på Storgatan 8. Smycken i guld och en butik som köper och säljer guld och silver.',
      chips: ['Smycken', 'Guld', 'Silver', 'Inbyte'],
      sticker: 'Storgatan 8',
      image: { name: 'hero', w: 399, h: 501, alt: 'Händer med guldringar från Milia Jewellery' },
      ratio: '4 / 5'
    },
    ticker: ['Guld', 'Smycken', 'Silver', 'Ringar', 'Halsband'],
    about: {
      kicker: 'Om Milia Jewellery',
      title: 'Guld i fokus.',
      paras: [
        'Milia Jewellery ligger på Storgatan 8 i Örebro. Butiken säljer smycken i guld och köper även in guld och silver.',
        'Här finns ringar, halsband och armband, och butiken har 5,0 av 5 i betyg på Google efter 31 omdömen.'
      ],
      image: { name: 'halsband', w: 335, h: 597, alt: 'Guldhalsband och örhängen i ett skrin hos Milia Jewellery' },
      sticker: 'Guld och smycken'
    },
    offer: {
      id: 'utbud', kicker: 'I butiken', title: 'Smycken och ädelmetall.', lead: 'Fråga personalen om aktuellt utbud och vad ditt guld kan vara värt.',
      mode: 'cards',
      cards: [
        { title: 'Smycken', tag: 'Guld', text: 'Ringar, halsband och armband i guld.' },
        { title: 'Guld och silver', tag: 'Köp och försäljning', text: 'Butiken köper och säljer guld och silver.' },
        { title: 'Ringar', tag: 'I butiken', text: 'Ringar i olika modeller, från enkla till breda.' },
        { title: 'Besök', tag: 'Storgatan 8', text: 'Kom in och titta i montern eller ring först.' }
      ]
    },
    gallery: {
      kicker: 'Från butiken', title: 'Ringar och guld.', lead: 'Två närbilder från Milia Jewellery.', tint: true,
      items: [
        { name: 'ringar', w: 399, h: 501, alt: 'Guldringar på hand från Milia Jewellery', caption: 'Ringar', ratio: '4 / 5' },
        { name: 'guld', w: 447, h: 447, alt: 'Guldsmycke i närbild från Milia Jewellery', caption: 'Guld', ratio: '1 / 1' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/milia_jewellery/" target="_blank" rel="noopener noreferrer">@milia_jewellery<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och läge.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 9:30–18, lör 10–16 och sön 11–15 enligt Google och Instagram.' },
        { title: 'Guld och silver', text: 'Butiken köper och säljer guld och silver enligt sin sida på Facebook.' },
        { title: 'Läge', text: 'Storgatan 8 i centrala Örebro.' }
      ]
    },
    cta: { title: 'Titta in hos Milia Jewellery.', text: 'Besök Storgatan 8 eller ring 070-022 66 35.', label: 'Ring Milia Jewellery', href: 'tel:+46700226635' },
    variant: 'ring',
    deco: '✦'
  },
  {
    slug: 'stellarum',
    key: 'stellarum',
    name: 'Stellarum',
    type: 'Store',
    kind: 'Vintagelampor och inredning',
    title: 'Stellarum – vintagelampor i Karlslund, Örebro',
    description:
      'Stellarum i Norra flygeln på Diedens allé 8 i Karlslund, Örebro. Lampor från 1900-talet och udda ting. Se öppettider och ring.',
    footerTagline: 'Lampor från 1900-talet och udda ting i Karlslund, Örebro.',
    directions: 'Ligger i norra flygeln på Diedens allé 8 i Karlslund, cirka fem kilometer från centrala Örebro. Parkering finns vid Karlslund.',
    phoneLabel: '070-591 30 23',
    phoneHref: 'tel:+46705913023',
    street: 'Diedens allé 8',
    postal: '703 45',
    locality: 'Örebro',
    hours: [
      { day: 'Torsdag', time: '13–18' },
      { day: 'Fredag', time: '13–18' },
      { day: 'Lördag', time: '11–15' },
      { day: 'Sön–ons', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Örebro kommun och Karlslund, december 2026. Öppet även vid program i Karlslund. Ring gärna innan du går dit.',
    instagram: { label: 'Stellarum på Instagram', href: 'https://www.instagram.com/stellarum_lampor/' },
    links: [
      { label: 'Instagram', text: '@stellarum_lampor', href: 'https://www.instagram.com/stellarum_lampor/' }
    ],
    fonts: { display: 'Jost', body: 'IBM Plex Sans' },
    displayWeight: 700,
    displayTrack: '0',
    logo: null,
    theme: {
      paper: '#f6eee4', paper2: '#e9dcd0', card: '#fff9f1', ink: '#2a1a2c', ink2: '#432c46', muted: '#75626f',
      accent: '#3c2340', accent2: '#d98a36', accent3: '#eedfd2', heroBg: '#3c2340', heroInk: '#fbf1e6', heroHl: '#f3b56a',
      heroMuted: '#dcc9d9', frameBorder: '#e9a04a', frameShadow: '#1c0e1f', stickerBg: '#e9a04a', stickerInk: '#2a1a2c',
      tickBg: '#8a4a2c', tickInk: '#fbf1e6', tickStar: '#f3b56a', ctaBg: '#e9a04a', ctaInk: '#2a1a2c', footerBg: '#221324', footerMuted: '#dcccd8'
    },
    badge: { num: '4,7', strong: 'av 5 på Google', small: '3 omdömen' },
    hero: {
      eyebrow: 'Karlslund · Diedens allé 8',
      titleHtml: 'Lampor från <span class="nb-hl">1900-talet.</span>',
      lead: 'Stellarum i norra flygeln i Karlslund. Här finns vintagelampor och udda ting för hemmet.',
      chips: ['Vintagelampor', 'Inredning', 'Karlslund', 'Udda ting'],
      sticker: 'Karlslund',
      image: { name: 'hero', w: 387, h: 516, alt: 'Golvlampa med fransad skärm hos Stellarum' },
      ratio: '3 / 4'
    },
    ticker: ['Vintagelampor', 'Inredning', 'Design', 'Karlslund', 'Udda ting'],
    about: {
      kicker: 'Om Stellarum',
      title: 'Ljus med karaktär.',
      paras: [
        'Stellarum är butiken i norra flygeln på Diedens allé 8 i Karlslund. Här hittar du lampor från 1900-talet och udda ting.',
        'Butiken drivs av Thomas Höggren och har 4,7 av 5 i betyg på Google efter 3 omdömen.'
      ],
      image: { name: 'entré', w: 597, h: 335, alt: 'Entrén till Stellarum i Karlslund med blommor vid trappan' },
      sticker: 'I norra flygeln'
    },
    offer: {
      id: 'utbud', kicker: 'I butiken', title: 'Lampor och udda ting.', lead: 'Ett urval av lampor från förra seklet. Ring gärna om du söker något särskilt.',
      mode: 'cards',
      cards: [
        { title: 'Lampor', tag: '1900-tal', text: 'Golvlampor, bordslampor och taklampor från 1900-talet.' },
        { title: 'Inredning', tag: 'Udda ting', text: 'Saker som ger rummet en egen karaktär.' },
        { title: 'Karlslund', tag: 'Kulturreservat', text: 'Butiken ligger i herrgårdens norra flygel i Karlslund.' },
        { title: 'Besök', tag: 'Tors–lör', text: 'Öppet torsdag och fredag eftermiddag samt lördag förmiddag.' }
      ]
    },
    gallery: {
      kicker: 'Från butiken', title: 'Lampor i fokus.', lead: 'Två bilder från Stellarum.', tint: true,
      items: [
        { name: 'dubbellampa', w: 387, h: 516, alt: 'Två bordslampor med skärmar hos Stellarum', caption: 'Bordslampor', ratio: '3 / 4' },
        { name: 'orange-lampa', w: 387, h: 516, alt: 'Orange bordslampa från 1900-talet hos Stellarum', caption: 'Orange lampa', ratio: '3 / 4' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/stellarum_lampor/" target="_blank" rel="noopener noreferrer">@stellarum_lampor<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och väg hit.',
      cards: [
        { title: 'Öppettider', text: 'Tors–fre 13–18 och lör 11–15. Stängt sön–ons enligt Karlslund. Öppet även vid program i Karlslund.' },
        { title: 'Läge', text: 'Norra flygeln, Diedens allé 8 i Karlslund, cirka fem kilometer från centrala Örebro.' },
        { title: 'Parkering', text: 'Parkering finns vid Karlslund.' }
      ]
    },
    cta: { title: 'Hitta en lampa hos Stellarum.', text: 'Besök norra flygeln i Karlslund eller ring 070-591 30 23.', label: 'Vägbeskrivning', href: 'https://www.google.com/maps/search/?api=1&query=Diedens%20all%C3%A9%208%2C%20703%2045%20%C3%96rebro', external: true },
    variant: 'block',
    deco: '✷'
  },
  {
    slug: 'gerdas-blomster',
    key: 'gerdas',
    name: 'Gerdas Blomster',
    type: 'Store',
    kind: 'Blomsterbutik',
    title: 'Gerdas Blomster – blomsterbutik på Bredgatan i Örebro',
    description:
      'Gerdas Blomster på Bredgatan 4 i Örebro. Buketter och blommor i säsong i Mr Willows hus. Se öppettider och ring.',
    footerTagline: 'Blomsterbutik på Bredgatan 4 i Örebro. Buketter och blommor i säsong.',
    directions: 'Ligger på Bredgatan 4 i Örebro, i Mr Willows hus. Gångavstånd från stadskärnan.',
    phoneLabel: '073-542 34 47',
    phoneHref: 'tel:+46735423447',
    street: 'Bredgatan 4',
    postal: '702 25',
    locality: 'Örebro',
    hours: [
      { day: 'Tors–fre', time: '10–17' },
      { day: 'Lördag', time: '11–14' },
      { day: 'Sön–ons', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Google, december 2026. Ring gärna innan du går dit.',
    instagram: { label: 'Gerdas Blomster på Instagram', href: 'https://www.instagram.com/gerdasblomster/' },
    links: [
      { label: 'Instagram', text: '@gerdasblomster', href: 'https://www.instagram.com/gerdasblomster/' }
    ],
    fonts: { display: 'Bree Serif', body: 'Karla' },
    displayWeight: 400,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#f8f2e6', paper2: '#ebe2d0', card: '#fffaf0', ink: '#1f2a1b', ink2: '#34422d', muted: '#69745f',
      accent: '#4d6a3d', accent2: '#c98362', accent3: '#ebe3d0', heroBg: '#4d6a3d', heroInk: '#fbf5e8', heroHl: '#f4c6a6',
      heroMuted: '#dbe4d1', frameBorder: '#e5a98b', frameShadow: '#1f2e17', stickerBg: '#e5a98b', stickerInk: '#1f2a1b',
      tickBg: '#b06a4e', tickInk: '#fff9ef', tickStar: '#fbe0ce', ctaBg: '#e5a98b', ctaInk: '#1f2a1b', footerBg: '#1b2517', footerMuted: '#d9dfd1'
    },
    badge: { num: 'Ny', strong: 'butik i huset', small: 'hos Mr Willow' },
    hero: {
      eyebrow: 'Bredgatan 4 · Örebro',
      titleHtml: 'Blommor med <span class="nb-hl">känsla.</span>',
      lead: 'Gerdas Blomster på Bredgatan 4. Buketter och blommor i säsong, i samma hus som Mr Willow.',
      chips: ['Buketter', 'Säsongsblommor', 'Bredgatan', 'Mr Willow'],
      sticker: 'Bredgatan 4',
      image: { name: 'hero', w: 480, h: 640, alt: 'Bukett med hortensior och blommor hos Gerdas Blomster' },
      ratio: '4 / 5'
    },
    ticker: ['Blommor', 'Buketter', 'Säsong', 'Bredgatan', 'Mr Willow'],
    about: {
      kicker: 'Om Gerdas Blomster',
      title: 'En blomsterbutik i huset.',
      paras: [
        'Gerdas Blomster ligger på Bredgatan 4 i Örebro. Alva Hagerius öppnade butiken i Mr Willows hus.',
        'Här finns buketter och blommor i säsong. Du kan ta en tur genom Mr Willow samtidigt som du handlar blommor.'
      ],
      image: { name: 'butik', w: 738, h: 414, alt: 'Alva i butiken omgiven av blommor hos Gerdas Blomster' },
      sticker: 'Ny butik'
    },
    offer: {
      id: 'utbud', kicker: 'I butiken', title: 'Buketter och säsongens blommor.', lead: 'Utbudet följer säsongen. Fråga personalen om du söker något särskilt.',
      mode: 'cards',
      cards: [
        { title: 'Buketter', tag: 'Dagens', text: 'Buketter i olika färger och storlekar, bundna i butiken.' },
        { title: 'Säsong', tag: 'Blommor i säsong', text: 'Blommor som passar årstiden.' },
        { title: 'Mr Willow', tag: 'Samma hus', text: 'Inredning och blommor under samma tak på Bredgatan 4.' },
        { title: 'Särskilda önskemål', tag: 'Fråga oss', text: 'Ring innan om du söker en viss blomma eller färg.' }
      ]
    },
    gallery: {
      kicker: 'Från butiken', title: 'Blommor och skylten.', lead: 'Tre bilder från Gerdas Blomster.', tint: true,
      items: [
        { name: 'bukett-1', w: 480, h: 640, alt: 'Person som binder en bukett med solrosor hos Gerdas Blomster', caption: 'Bukett', ratio: '3 / 4' },
        { name: 'bukett-2', w: 415, h: 739, alt: 'Bukett med rosor och blommor hos Gerdas Blomster', caption: 'Rosor', ratio: '9 / 16' },
        { name: 'skylt', w: 494, h: 619, alt: 'Skylt för Gerdas Blomster i Mr Willows hus', caption: 'Skylten', ratio: '4 / 5' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/gerdasblomster/" target="_blank" rel="noopener noreferrer">@gerdasblomster<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och läge.',
      cards: [
        { title: 'Öppettider', text: 'Tors–fre 10–17 och lör 11–14. Stängt sön–ons enligt Google.' },
        { title: 'Läge', text: 'Bredgatan 4 i Örebro, i Mr Willows hus.' },
        { title: 'Ring gärna', text: 'Ring 073-542 34 47 om du söker en särskild blomma.' }
      ]
    },
    cta: { title: 'Ta vägen förbi Gerdas Blomster.', text: 'Besök Bredgatan 4 eller ring 073-542 34 47.', label: 'Ring Gerdas Blomster', href: 'tel:+46735423447' },
    variant: 'wave',
    deco: '❋'
  },
  {
    slug: 'blommeriet',
    key: 'blommeriet',
    name: 'BLoMMeRieT',
    type: 'Store',
    kind: 'Blomsterbutik och blomsterskåp',
    title: 'Blommeriet – blomsterbutik på Spindelvägen i Örebro',
    description:
      'Blommeriet på Spindelvägen 24 i Adolfsberg, Örebro. Egenodlade säsongsblommor, buketter i blomsterskåp och binderier. Se öppettider.',
    footerTagline: 'Blomsterbutik i Adolfsberg med egenodlade säsongsblommor och blomsterskåp.',
    directions: 'Ligger på Spindelvägen 24 i Adolfsberg i Örebro. Parkering finns utanför butiken.',
    phoneLabel: '070-924 05 25',
    phoneHref: 'tel:+46709240525',
    street: 'Spindelvägen 24',
    postal: '702 30',
    locality: 'Örebro',
    hours: [
      { day: 'Torsdag', time: '14–18' },
      { day: 'Fredag', time: '12–17' },
      { day: 'Lör–sön', time: '10–18' },
      { day: 'Mån–ons', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Google och butikens egna kanaler, december 2026. Ring gärna innan du går dit.',
    instagram: { label: 'Blommeriet på Instagram', href: 'https://www.instagram.com/blommeriet/' },
    links: [
      { label: 'Instagram', text: '@blommeriet', href: 'https://www.instagram.com/blommeriet/' }
    ],
    fonts: { display: 'Bree Serif', body: 'Cabin' },
    displayWeight: 400,
    displayTrack: '-0.01em',
    logo: { w: 201, h: 200 },
    logoH: 52,
    theme: {
      paper: '#f7f2e5', paper2: '#e9e2cf', card: '#fffbf1', ink: '#232a1a', ink2: '#38422a', muted: '#6e7660',
      accent: '#5a6b3c', accent2: '#c68077', accent3: '#eae2cf', heroBg: '#5a6b3c', heroInk: '#fbf6e9', heroHl: '#f4c2bb',
      heroMuted: '#dbe2cf', frameBorder: '#d68f86', frameShadow: '#283019', stickerBg: '#d68f86', stickerInk: '#232a1a',
      tickBg: '#8a4d48', tickInk: '#fff8ee', tickStar: '#f6d3ce', ctaBg: '#e3a49c', ctaInk: '#232a1a', footerBg: '#1f2417', footerMuted: '#dbdfd0'
    },
    badge: { num: '5,0', strong: 'av 5 på Google', small: '1 omdöme' },
    hero: {
      eyebrow: 'Spindelvägen 24 · Adolfsberg',
      titleHtml: 'Blommor från <span class="nb-hl">egna odlingar.</span>',
      lead: 'Blommeriet i Adolfsberg. Egenodlade blommor i säsong, buketter i blomsterskåpet och beställningar till bröllop och begravning.',
      chips: ['Egenodlat', 'Buketter', 'Blomsterskåp', 'Beställning'],
      sticker: 'Adolfsberg',
      image: { name: 'hero', w: 480, h: 638, alt: 'Bukett med blommor i vas på ett bord hos Blommeriet' },
      ratio: '4 / 5'
    },
    ticker: ['Egenodlat', 'Buketter', 'Blomsterskåp', 'Bröllop', 'Begravning'],
    about: {
      kicker: 'Om Blommeriet',
      title: 'Blommor från trädgården.',
      paras: [
        'Blommeriet ligger på Spindelvägen 24 i Adolfsberg. Butiken arbetar mest med egenodlade blommor i säsong.',
        'Förutom butiken finns ett blomsterskåp, och du kan beställa buketter och binderier till bröllop, begravning och fest.'
      ],
      image: { name: 'butik', w: 387, h: 516, alt: 'Blomsterbutiken en vinterkväll med lampor tända hos Blommeriet' },
      sticker: 'Egenodlat'
    },
    offer: {
      id: 'utbud', kicker: 'I butiken', title: 'Buketter, skåp och beställningar.', lead: 'Blommorna följer odlingen och säsongen. Hör av dig om du vill beställa.',
      mode: 'cards',
      cards: [
        { title: 'Buketter', tag: 'I skåp och butik', text: 'Färdiga buketter i blomsterskåpet och i butiken.' },
        { title: 'Egenodlat', tag: 'I säsong', text: 'Blommor från egna odlingar, plockade i säsong.' },
        { title: 'Bröllop och begravning', tag: 'Beställ', text: 'Binderier och blommor för bröllop, begravning och fest.' },
        { title: 'Presenter', tag: 'I butiken', text: 'Presenter och inredning finns också i butiken.' }
      ]
    },
    gallery: {
      kicker: 'Från butiken', title: 'Buketter och skylten.', lead: 'Två bilder från Blommeriet.', tint: true,
      items: [
        { name: 'bukett-1', w: 387, h: 516, alt: 'Vit bukett med grönska hos Blommeriet', caption: 'Vit bukett', ratio: '3 / 4' },
        { name: 'skylt', w: 335, h: 597, alt: 'Skylt för BLoMMeRieT vid snötäckt grind', caption: 'Vintertid', ratio: '9 / 16' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/blommeriet/" target="_blank" rel="noopener noreferrer">@blommeriet<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och beställning.',
      cards: [
        { title: 'Öppettider', text: 'Tors 14–18, fre 12–17 och lör–sön 10–18. Stängt mån–ons enligt Google.' },
        { title: 'Beställningar', text: 'Ring 070-924 05 25 om du vill beställa till bröllop, begravning eller fest.' },
        { title: 'Läge', text: 'Spindelvägen 24 i Adolfsberg, Örebro.' }
      ]
    },
    cta: { title: 'Beställ blommor hos Blommeriet.', text: 'Ring 070-924 05 25 eller besök Spindelvägen 24 i Adolfsberg.', label: 'Ring Blommeriet', href: 'tel:+46709240525' },
    variant: 'dots',
    deco: '✿'
  },
  {
    slug: 'gladje-design',
    key: 'gladje',
    name: 'Glädje Design',
    type: 'Store',
    kind: 'Inredning och belysning',
    title: 'Glädje Design – inredning och belysning i Örebro',
    description:
      'Glädje Design på Engelbrektsgatan 12 i Örebro. Dansk design, inredning och belysning i gårdsbutiken på Stallbacken. Se öppettider och ring.',
    footerTagline: 'Inredning och belysning i gårdsbutiken på Engelbrektsgatan 12 i Örebro.',
    directions: 'Ligger i gårdsbutiken på Stallbacken vid Engelbrektsgatan 12 i centrala Örebro. Parkering finns på gatan och i parkeringshus i närheten.',
    phoneLabel: '073-047 89 56',
    phoneHref: 'tel:+46730478956',
    street: 'Engelbrektsgatan 12',
    postal: '702 12',
    locality: 'Örebro',
    hours: [
      { day: 'Ons–fre', time: '10–18' },
      { day: 'Lördag', time: '11–15' },
      { day: 'Sön–tis', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt butikens egen sida, december 2026. Ring gärna innan du går dit.',
    instagram: { label: 'Glädje Design på Instagram', href: 'https://www.instagram.com/gladje_design/' },
    links: [
      { label: 'Instagram', text: '@gladje_design', href: 'https://www.instagram.com/gladje_design/' }
    ],
    fonts: { display: 'Cabin', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    brandSize: 'clamp(1.45rem,5vw,1.95rem)',
    theme: {
      paper: '#f8f0e4', paper2: '#ecdfcd', card: '#fffaf2', ink: '#2a1915', ink2: '#442a22', muted: '#7a6056',
      accent: '#7b2f2a', accent2: '#c9953f', accent3: '#f0e0c9', heroBg: '#7b2f2a', heroInk: '#fbf3e7', heroHl: '#ffd489',
      heroMuted: '#ecd1c7', frameBorder: '#e6b55c', frameShadow: '#3b120f', stickerBg: '#e6b55c', stickerInk: '#2a1915',
      tickBg: '#2f4f43', tickInk: '#fbf3e7', tickStar: '#ffd489', ctaBg: '#e6b55c', ctaInk: '#2a1915', footerBg: '#231310', footerMuted: '#ebd8ca'
    },
    badge: { num: '10–18', strong: 'ons–fre', small: 'lör 11–15' },
    hero: {
      eyebrow: 'Engelbrektsgatan 12 · Stallbacken',
      titleHtml: 'Dansk design <span class="nb-hl">på gården.</span>',
      lead: 'Glädje Design i gårdsbutiken på Stallbacken. Inredning, belysning och dansk design, mitt i centrala Örebro.',
      chips: ['Inredning', 'Belysning', 'Dansk design', 'Gårdsbutik'],
      sticker: 'Stallbacken',
      image: { name: 'hero', w: 678, h: 452, alt: 'Röd dörr med ljusslinga och skylt till Glädje Design' },
      ratio: '4 / 3'
    },
    ticker: ['Inredning', 'Belysning', 'Dansk design', 'Gårdsbutik', 'Stallbacken'],
    about: {
      kicker: 'Om Glädje Design',
      title: 'Inredning i gårdsbutiken.',
      paras: [
        'Glädje Design håller till i gårdsbutiken på Stallbacken vid Engelbrektsgatan 12. Butiken drivs av Ola Ohlin och Eva Bergström.',
        'Här finns inredning, möbler och belysning, med fokus på dansk design.'
      ],
      image: { name: 'skylt', w: 447, h: 447, alt: 'Rund träskylt för Glädje Design på Engelbrektsgatan' },
      sticker: 'Gårdsbutik'
    },
    offer: {
      id: 'utbud', kicker: 'I butiken', title: 'Inredning, möbler och lampor.', lead: 'Ett urval ur butiken. Kom in och prata inredning med Ola och Eva.',
      mode: 'cards',
      cards: [
        { title: 'Inredning', tag: 'Möbler och detaljer', text: 'Möbler, textilier och småsaker till hemmet.' },
        { title: 'Belysning', tag: 'Lampor', text: 'Lampor och belysning i olika stilar.' },
        { title: 'Dansk design', tag: 'I butiken', text: 'Butiken har dansk design som en del av sortimentet.' },
        { title: 'Gårdsbutik', tag: 'Stallbacken', text: 'Butiken ligger på innergården vid Engelbrektsgatan 12.' }
      ]
    },
    gallery: {
      kicker: 'Från butiken', title: 'Dörren, skylten och rummet.', lead: 'Tre bilder från Glädje Design.', tint: true,
      items: [
        { name: 'dörr', w: 420, h: 470, alt: 'Den röda dörren till Glädje Design med ljusslinga', caption: 'Entrén', ratio: '1 / 1' },
        { name: 'interior', w: 638, h: 480, alt: 'Inredning och hyllor inne i Glädje Design', caption: 'I butiken', ratio: '4 / 3' },
        { name: 'skylt-2', w: 554, h: 554, alt: 'Skylten till Glädje Design i närbild', caption: 'Skylten', ratio: '1 / 1' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/gladje_design/" target="_blank" rel="noopener noreferrer">@gladje_design<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och kontakt.',
      cards: [
        { title: 'Öppettider', text: 'Ons–fre 10–18 och lör 11–15. Stängt sön–tis enligt butikens sida.' },
        { title: 'Kontakt', text: 'Ola: 073-047 89 56. Eva: 070-368 74 44.' },
        { title: 'Läge', text: 'Gårdsbutiken på Stallbacken, Engelbrektsgatan 12 i centrala Örebro.' }
      ]
    },
    cta: { title: 'Hitta hem till Glädje Design.', text: 'Besök Stallbacken på Engelbrektsgatan 12 eller ring 073-047 89 56.', label: 'Ring Glädje Design', href: 'tel:+46730478956' },
    variant: 'stripe',
    deco: '◗'
  }
];
