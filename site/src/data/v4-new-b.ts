import type { Site } from './v4-new';

export const sitesB: Site[] = [
  {
    slug: 'terazza',
    key: 'terazza',
    name: 'Terazza',
    type: 'CafeOrCoffeeShop',
    kind: 'Café och konditori',
    title: 'Terazza – café och konditori på Drottninggatan i Örebro',
    description:
      'Terazza är caféet och konditoriet på Drottninggatan 45 i Örebro. Kaffe, bakelse, frukost och lunch. Se öppettider och hitta hit.',
    footerTagline: 'Café och konditori på Drottninggatan 45 i Örebro. Kaffe, bakelse och lunch.',
    directions: 'Ligger på Drottninggatan 45 i centrala Örebro. Nära bussar och parkeringshus.',
    phoneLabel: '019-611 14 10',
    phoneHref: 'tel:+46196111410',
    street: 'Drottninggatan 45',
    postal: '702 22',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '09–17' },
      { day: 'Lördag', time: '08–15' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Google, december 2026.',
    instagram: { label: 'Terazza på Instagram', href: 'https://www.instagram.com/terazza_orebro/' },
    links: [
      { label: 'Instagram', text: '@terazza_orebro', href: 'https://www.instagram.com/terazza_orebro/' },
      { label: 'Facebook', text: 'Terazza på Facebook', href: 'https://www.facebook.com/konditori.terazza/' }
    ],
    fonts: { display: 'Bree Serif', body: 'Karla' },
    displayWeight: 400,
    displayTrack: '-0.01em',
    logo: null,
    brandSize: 'clamp(1.5rem,5vw,2rem)',
    theme: {
      paper: '#fbf3e8',
      paper2: '#f2e3cd',
      card: '#fffaf2',
      ink: '#2a1810',
      ink2: '#4a2e22',
      muted: '#745a4b',
      accent: '#b3261e',
      accent2: '#2f6b4f',
      accent3: '#f6e4cc',
      heroBg: '#b3261e',
      heroInk: '#fff4e8',
      heroHl: '#ffd98a',
      heroMuted: '#f6d9cd',
      frameBorder: '#ffd98a',
      frameShadow: '#5c120e',
      stickerBg: '#ffd98a',
      stickerInk: '#2a1810',
      tickBg: '#2f6b4f',
      tickInk: '#fff4e8',
      tickStar: '#ffd98a',
      ctaBg: '#ffd98a',
      ctaInk: '#2a1810',
      footerBg: '#2a1810',
      footerMuted: '#f0ddcc'
    },
    badge: { num: '4,2', strong: 'av 5 på Google', small: '199 omdömen' },
    hero: {
      eyebrow: 'Drottninggatan 45 · Örebro',
      titleHtml: 'Café och konditori mitt <span class="nb-hl">i Örebro.</span>',
      lead:
        'Terazza på Drottninggatan 45. Kaffe, bakelse, frukost och lunch i en klassisk konditorimiljö.',
      chips: ['Kaffe', 'Bakelse', 'Lunch', 'Frukost'],
      sticker: 'Drottninggatan 45',
      image: { name: 'hero', w: 1400, h: 1051, alt: 'Cafémiljön med bord och stolar hos Terazza' },
      ratio: '4 / 3'
    },
    ticker: ['Kaffe', 'Bakelse', 'Frukost', 'Lunch', 'Fika'],
    about: {
      kicker: 'Om Terazza',
      title: 'Ett fik med klassiska rötter.',
      paras: [
        'Terazza är caféet och konditoriet på Drottninggatan 45 i Örebro. Här finns kaffe, bakelse, frukost och lunch, och det finns även alternativ för dig med allergi.',
        'Caféet har 4,2 av 5 i betyg på Google efter 199 omdömen. Öppet måndag till fredag och lördag förmiddag.'
      ],
      image: { name: 'fasad', w: 530, h: 299, alt: 'Entrén till Terazza på Drottninggatan' },
      sticker: 'Klassiskt fik'
    },
    offer: {
      id: 'utbud',
      kicker: 'Utbudet',
      title: 'Kaffe, bakelse och lunch.',
      lead: 'Det här finns i caféet. Fråga personalen om dagens utbud och allergialternativ.',
      mode: 'cards',
      cards: [
        { title: 'Fika', tag: 'Hela dagen', text: 'Kaffe, te och bakelse. Klassiskt konditorifika precis vid Drottninggatan.' },
        { title: 'Frukost och lunch', tag: 'Dagtid', text: 'Frukost på morgonen och lunch under dagen. Utbudet varierar.' },
        { title: 'Allergi', tag: 'Fråga oss', text: 'Caféet har allergivänliga alternativ. Fråga personalen vid disken.' }
      ]
    },
    gallery: {
      kicker: 'Från caféet',
      title: 'Bakverk och frukostbord.',
      lead: 'Ett par bilder från Terazza på Drottninggatan.',
      tint: true,
      items: [
        { name: 'bakverk', w: 1024, h: 768, alt: 'Fikabröd i disken hos Terazza', caption: 'I disken', ratio: '4 / 3' },
        { name: 'frukost', w: 1088, h: 612, alt: 'Frukost med frukt och croissanter hos Terazza', caption: 'Frukost', ratio: '16 / 9' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/terazza_orebro/" target="_blank" rel="noopener noreferrer">@terazza_orebro<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Tider och hitta hit.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 09–17 och lör 08–15. Stängt på söndag enligt Google.' },
        { title: 'Läge', text: 'Drottninggatan 45, mitt i centrala Örebro.' },
        { title: 'Sällskap', text: 'Kom in för en fika eller lunch. Fråga om allergialternativ vid disken.' }
      ]
    },
    cta: { title: 'Ta en fika hos Terazza.', text: 'Titta in på Drottninggatan 45 eller ring 019-611 14 10.', label: 'Vägbeskrivning', href: 'https://www.google.com/maps/search/?api=1&query=Terazza%2C%20Drottninggatan%2045%2C%20%C3%96rebro', external: true },
    variant: 'wave',
    deco: '✿'
  },
  {
    slug: 'wasa-kallarn',
    key: 'wasa',
    name: "Wasa källar'n",
    type: 'Restaurant',
    kind: 'Restaurang och bar',
    title: "Wasa källar'n – restaurang och bar på Ringgatan i Örebro",
    description:
      "Wasa källar'n på Ringgatan 10 i Örebro. Restaurang och bar på Väster med kvällsöppet onsdag till lördag. Se öppettider och hitta hit.",
    footerTagline: "Restaurang och bar på Ringgatan 10 i Örebro. Kvällsöppet onsdag till lördag.",
    directions: 'Ligger på Ringgatan 10 på Väster i Örebro. Gångavstånd från centrum och gatuparkering i området.',
    phoneLabel: '019-33 30 40',
    phoneHref: 'tel:+4619333040',
    street: 'Ringgatan 10',
    postal: '703 42',
    locality: 'Örebro',
    hours: [
      { day: 'Onsdag', time: '17–22' },
      { day: 'Torsdag', time: '17–22' },
      { day: 'Fredag', time: '17–23' },
      { day: 'Lördag', time: '15–23' },
      { day: 'Sön–tis', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Google, december 2026.',
    instagram: { label: "Wasa källar'n på Instagram", href: 'https://www.instagram.com/wasa_kallarn/' },
    links: [
      { label: 'Instagram', text: '@wasa_kallarn', href: 'https://www.instagram.com/wasa_kallarn/' }
    ],
    fonts: { display: 'Bodoni Moda', body: 'Cabin' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    brandSize: 'clamp(1.3rem,4.6vw,1.7rem)',
    theme: {
      paper: '#f4ece2',
      paper2: '#e8d9c8',
      card: '#fffaf3',
      ink: '#1e1114',
      ink2: '#3d252b',
      muted: '#6c555a',
      accent: '#5e1720',
      accent2: '#c9a253',
      accent3: '#eddcc8',
      heroBg: '#2a0d12',
      heroInk: '#f4e9db',
      heroHl: '#d9b56b',
      heroMuted: '#d8c3b8',
      frameBorder: '#c9a253',
      frameShadow: '#0d0405',
      stickerBg: '#c9a253',
      stickerInk: '#1e1114',
      tickBg: '#5e1720',
      tickInk: '#f4e9db',
      tickStar: '#c9a253',
      ctaBg: '#c9a253',
      ctaInk: '#1e1114',
      footerBg: '#1a0a0d',
      footerMuted: '#dbc9c0'
    },
    badge: { num: '4,6', strong: 'av 5 på Google', small: '224 omdömen' },
    hero: {
      eyebrow: 'Ringgatan 10 · Väster',
      titleHtml: 'Restaurang och bar <span class="nb-hl">på Väster.</span>',
      lead:
        "Wasa källar'n ligger på Ringgatan 10. Ät en kväll i källaren och ta något gott i baren. Öppet onsdag till lördag.",
      chips: ['Restaurang', 'Bar', 'Kvällsöppet'],
      sticker: 'Ringgatan 10',
      image: { name: 'hero', w: 1400, h: 1867, alt: "Mat och dryck på bordet i källaren hos Wasa källar'n" },
      ratio: '4 / 5',
      frame: 'arch'
    },
    ticker: ['Restaurang', 'Bar', 'Öl', 'Drinkar', 'Kvällsmat'],
    about: {
      kicker: "Om Wasa källar'n",
      title: 'Nere på Väster.',
      paras: [
        "Wasa källar'n är restaurangen och baren på Ringgatan 10 i Örebro. Här kan du äta och ta något i baren, med öppet onsdag till lördag.",
        'Stället har 4,6 av 5 i betyg på Google efter 224 omdömen. Bord kan bokas via telefon.'
      ]
    },
    offer: {
      id: 'utbud',
      kicker: 'Utbudet',
      title: 'Äta och dricka i källaren.',
      lead: 'En kväll på Väster med mat och dryck. Hör av dig för bokning och aktuell meny.',
      mode: 'cards',
      cards: [
        { title: 'Restaurang', tag: 'Kväll', text: 'Mat från köket kvällstid. Menyn kan variera, fråga när du bokar.' },
        { title: 'Bar', tag: 'Sent', text: 'Öl, drinkar och viner i baren. Fre och lör är det öppet till 23.' },
        { title: 'Sällskap', tag: 'Boka', text: 'Ring 019-33 30 40 för bord till er grupp.' }
      ]
    },
    gallery: {
      kicker: 'Från bordet',
      title: 'Mat och dryck i källaren.',
      lead: 'Två bilder från Wasa källar\u2019n.',
      tint: true,
      items: [
        { name: 'mat-1', w: 1200, h: 1600, alt: "Mat på tallrik hos Wasa källar'n", caption: 'Från köket', ratio: '4 / 5' },
        { name: 'mat-2', w: 1200, h: 1600, alt: "Rätt med tillbehör hos Wasa källar'n", caption: 'På bordet', ratio: '4 / 5' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/wasa_kallarn/" target="_blank" rel="noopener noreferrer">@wasa_kallarn<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Kvällar och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Ons–tors 17–22, fre 17–23 och lör 15–23. Stängt sön–tis enligt Google.' },
        { title: 'Boka bord', text: 'Ring 019-33 30 40 och boka bord för er grupp.' },
        { title: 'Hitta hit', text: 'Ringgatan 10 på Väster i Örebro.' }
      ]
    },
    cta: { title: "Boka bord hos Wasa källar'n.", text: 'Ring 019-33 30 40 eller ta vägen förbi Ringgatan 10.', label: 'Ring för bokning', href: 'tel:+4619333040' },
    variant: 'ring',
    deco: '✦'
  },
  {
    slug: 'mona-pizzeria',
    key: 'mona',
    name: 'Mona Pizzeria',
    type: 'Restaurant',
    kind: 'Pizzeria och kebab',
    title: 'Mona Pizzeria – pizza och kebab på Skolgatan i Örebro',
    description:
      'Mona Pizzeria på Skolgatan 44B i Örebro. Pizza, kebab och kyckling. Ät inne, ta med eller beställ leverans via Wolt. Se öppettider.',
    footerTagline: 'Pizzeria på Skolgatan 44B i Örebro. Pizza, kebab och kyckling.',
    directions: 'Ligger på Skolgatan 44B i Örebro. Gatuparkering i kvarteren och bussar i området.',
    phoneLabel: '019-14 98 60',
    phoneHref: 'tel:+4619149860',
    street: 'Skolgatan 44B',
    postal: '703 64',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–tors', time: '11–21' },
      { day: 'Fre–lör', time: '11–03' },
      { day: 'Söndag', time: '11–21' }
    ],
    hoursNote: 'Tider enligt Facebook. Google visar 11–21 alla dagar.',
    instagram: undefined,
    links: [
      { label: 'Leverans', text: 'Beställ via Wolt', href: 'https://wolt.com/sv/swe/orebro/restaurant/mona-pizzeria' },
      { label: 'Facebook', text: 'Mona Pizzeria på Facebook', href: 'https://www.facebook.com/monapizzeria/' },
      { label: 'E-post', text: 'mona.pizzeria5@gmail.com', href: 'mailto:mona.pizzeria5@gmail.com' }
    ],
    fonts: { display: 'Baloo 2', body: 'Asap' },
    displayWeight: 800,
    displayTrack: '-0.01em',
    logo: null,
    brandSize: 'clamp(1.45rem,4.8vw,1.95rem)',
    theme: {
      paper: '#fbf1e6',
      paper2: '#f3e0cc',
      card: '#fffaf3',
      ink: '#29140e',
      ink2: '#492a1e',
      muted: '#6f5346',
      accent: '#c8321c',
      accent2: '#f2c14e',
      accent3: '#f6dfc6',
      heroBg: '#c8321c',
      heroInk: '#fff5e9',
      heroHl: '#ffd76e',
      heroMuted: '#f6dbd0',
      frameBorder: '#f2c14e',
      frameShadow: '#691308',
      stickerBg: '#f2c14e',
      stickerInk: '#29140e',
      tickBg: '#29140e',
      tickInk: '#fff5e9',
      tickStar: '#f2c14e',
      ctaBg: '#f2c14e',
      ctaInk: '#29140e',
      footerBg: '#29140e',
      footerMuted: '#eed9ca'
    },
    badge: { num: '4,5', strong: 'av 5 på Google', small: '103 omdömen' },
    hero: {
      eyebrow: 'Skolgatan 44B · Örebro',
      titleHtml: 'Pizza och kebab på <span class="nb-hl">Skolgatan.</span>',
      lead:
        'Mona Pizzeria på Skolgatan 44B. Pizza, kebab och kyckling. Ät inne, ta med eller beställ leverans via Wolt.',
      chips: ['Pizza', 'Kebab', 'Kyckling', 'Leverans'],
      sticker: 'Skolgatan 44B',
      image: { name: 'hero', w: 1290, h: 1291, alt: 'Fasaden till Mona Pizzeria på Skolgatan' },
      ratio: '1 / 1'
    },
    ticker: ['Pizza', 'Kebab', 'Kyckling', 'Sallad', 'Leverans'],
    about: {
      kicker: 'Om Mona Pizzeria',
      title: 'Pizza till hela familjen.',
      paras: [
        'Mona Pizzeria ligger på Skolgatan 44B i Örebro. Här finns pizza, kebab och kyckling, och du kan äta inne, ta med eller beställa leverans via Wolt.',
        'Pizzerian har 4,5 av 5 i betyg på Google efter 103 omdömen. Ring för beställning eller lägg ordern på Wolt.'
      ]
    },
    offer: {
      id: 'utbud',
      kicker: 'Utbudet',
      title: 'Pizza, kebab och kyckling.',
      lead: 'Det här står på menyn. Ring eller beställ via Wolt för aktuella priser.',
      mode: 'cards',
      cards: [
        { title: 'Pizza', tag: 'Klassiker', text: 'Pizza från ugnen med vanliga och egna kombinationer.' },
        { title: 'Kebab', tag: 'Populärt', text: 'Kebab serverat på tallrik, med bröd eller som rulle.' },
        { title: 'Kyckling', tag: 'På menyn', text: 'Rätter med kyckling, bland annat med kebab och pizza.' },
        { title: 'Leverans', tag: 'Via Wolt', text: 'Beställ hemleverans via Wolt eller ring för avhämtning.' }
      ]
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Från ugnen och grillen.',
      lead: 'Ett urval av rätter från Mona Pizzeria.',
      tint: true,
      items: [
        { name: 'pizza-1', w: 1200, h: 675, alt: 'Pizza med smält ost hos Mona Pizzeria', caption: 'Pizza', ratio: '16 / 9' },
        { name: 'pizza-2', w: 1200, h: 675, alt: 'Pizza med lök och kött hos Mona Pizzeria', caption: 'Pizza med lök', ratio: '16 / 9' },
        { name: 'kebab-1', w: 1200, h: 675, alt: 'Kebabtallrik med pommes och tomat hos Mona Pizzeria', caption: 'Kebabtallrik', ratio: '16 / 9' },
        { name: 'kebab-2', w: 1200, h: 675, alt: 'Kebab med pommes och bröd hos Mona Pizzeria', caption: 'Kebab med bröd', ratio: '16 / 9' },
        { name: 'souvlaki', w: 1200, h: 675, alt: 'Grillspett med pommes och sallad hos Mona Pizzeria', caption: 'Från grillen', ratio: '16 / 9' },
        { name: 'pizza-3', w: 1000, h: 563, alt: 'Pizza med kebab, lök och sås hos Mona Pizzeria', caption: 'Kebabpizza', ratio: '16 / 9' }
      ]
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Beställ och hämta.',
      cards: [
        { title: 'Öppettider', text: 'Mån–tors 11–21, fre–lör 11–03 och sön 11–21 enligt Facebook. Google visar 11–21 alla dagar.' },
        { title: 'Beställ', text: 'Ring 019-14 98 60 eller beställ via Wolt. Ta med eller ät inne.' },
        { title: 'E-post', text: 'mona.pizzeria5@gmail.com' }
      ]
    },
    cta: { title: 'Beställ din pizza från Mona.', text: 'Ring 019-14 98 60 eller lägg ordern via Wolt.', label: 'Beställ via Wolt', href: 'https://wolt.com/sv/swe/orebro/restaurant/mona-pizzeria', external: true },
    variant: 'dots',
    deco: '★'
  },
  {
    slug: 'cafe-mitt-i-smeten',
    key: 'smeten',
    name: 'Café Mitt i smeten',
    type: 'CafeOrCoffeeShop',
    kind: 'Café i Haga',
    title: 'Café Mitt i smeten – fika och glutenfritt i Haga, Örebro',
    description:
      'Café Mitt i smeten på Vaktelvägen 2 i Haga centrum, Örebro. Glutenfria våfflor, mjukglass med glutenfri strut, räkmacka och pannkakor.',
    footerTagline: 'Café på Vaktelvägen 2 i Haga centrum, Örebro. Fika och glutenfria alternativ.',
    directions: 'Ligger på Vaktelvägen 2 i Haga centrum, Örebro. Bussar och parkering i Haga centrum.',
    phoneLabel: '076-206 72 64',
    phoneHref: 'tel:+46762067264',
    street: 'Vaktelvägen 2',
    postal: '703 48',
    locality: 'Örebro',
    hours: [
      { day: 'Måndag', time: '09–16' },
      { day: 'Tis–ons', time: '09–17' },
      { day: 'Tors–fre', time: '09–16' },
      { day: 'Lör–sön', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Google, december 2026.',
    instagram: { label: 'Café Mitt i smeten på Instagram', href: 'https://www.instagram.com/mittismeten.orebro/' },
    links: [
      { label: 'Instagram', text: '@mittismeten.orebro', href: 'https://www.instagram.com/mittismeten.orebro/' },
      { label: 'Facebook', text: 'Café Mitt i smeten på Facebook', href: 'https://www.facebook.com/profile.php?id=61557734446410' }
    ],
    fonts: { display: 'Baloo 2', body: 'Karla' },
    displayWeight: 800,
    displayTrack: '-0.015em',
    logo: { w: 200, h: 200 },
    logoH: 46,
    theme: {
      paper: '#fdf1ea',
      paper2: '#f7dfd2',
      card: '#fffaf6',
      ink: '#2c1a16',
      ink2: '#4d3029',
      muted: '#73564d',
      accent: '#c9563d',
      accent2: '#f4c7bb',
      accent3: '#f8e2d8',
      heroBg: '#f8ddd2',
      heroInk: '#2c1a16',
      heroHl: '#b8452d',
      heroMuted: '#60423a',
      frameBorder: '#2c1a16',
      frameShadow: '#c9563d',
      stickerBg: '#f4c7bb',
      stickerInk: '#2c1a16',
      tickBg: '#c9563d',
      tickInk: '#fff6ef',
      tickStar: '#f4c7bb',
      ctaBg: '#f4c7bb',
      ctaInk: '#2c1a16',
      footerBg: '#2c1a16',
      footerMuted: '#efd7cd'
    },
    badge: { num: 'Glutenfritt', strong: 'på menyn', small: 'mjölkfri mjukglass' },
    hero: {
      eyebrow: 'Vaktelvägen 2 · Haga centrum',
      titleHtml: 'Café med fika och <span class="nb-hl">glutenfritt.</span>',
      lead:
        'Café Mitt i smeten i Haga centrum. Våfflor, räkmackor, pannkakor och mjukglass med glutenfri strut.',
      chips: ['Fika', 'Våfflor', 'Räkmacka', 'Glutenfritt'],
      sticker: 'Haga centrum',
      image: { name: 'hero', w: 664, h: 800, alt: 'Smörgåsar med ägg och sallad hos Café Mitt i smeten' },
      ratio: '4 / 5',
      frame: 'tilt'
    },
    ticker: ['Våfflor', 'Räkmacka', 'Pannkakor', 'Mjölkfri mjukglass', 'Glutenfritt'],
    about: {
      kicker: 'Om Café Mitt i smeten',
      title: 'Mitt i Haga centrum.',
      paras: [
        'Café Mitt i smeten ligger på Vaktelvägen 2 i Haga centrum i Örebro. Här finns fika, våfflor, räkmackor, pannkakor och inbakad potatis, samt soppor, smörgåsar och sallad.',
        'Caféet har glutenfria alternativ och mjukglass med glutenfri strut. Öppet måndag till fredag.'
      ]
    },
    offer: {
      id: 'utbud',
      kicker: 'Utbudet',
      title: 'Fika som mättar.',
      lead: 'Det här finns i caféet. Fråga personalen om dagens soppa och aktuella priser.',
      mode: 'cards',
      cards: [
        { title: 'Våfflor och pannkakor', tag: 'Klassiker', text: 'Våfflor och pannkakor, och glutenfria alternativ finns.' },
        { title: 'Mackor och mat', tag: 'Lunch', text: 'Räkmacka, inbakad potatis, soppor, smörgåsar och sallad.' },
        { title: 'Glass', tag: 'Glutenfritt', text: 'Mjölkfri mjukglass med glutenfri strut.' },
        { title: 'Fika', tag: 'Till kaffet', text: 'Kaffe och fika i lugn miljö i Haga centrum.' }
      ]
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Smörgåsar och fika.',
      lead: 'Två bilder från Café Mitt i smeten.',
      tint: true,
      items: [
        { name: 'smorgas-1', w: 372, h: 800, alt: 'Smörgås med sallad och ost hos Café Mitt i smeten', caption: 'Smörgås och sallad', ratio: '4 / 5' },
        { name: 'smorgas-2', w: 385, h: 800, alt: 'Grillad smörgås med sallad hos Café Mitt i smeten', caption: 'Grillad smörgås', ratio: '4 / 5' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/mittismeten.orebro/" target="_blank" rel="noopener noreferrer">@mittismeten.orebro<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Tider och allergier.',
      cards: [
        { title: 'Öppettider', text: 'Mån 09–16, tis–ons 09–17 och tors–fre 09–16. Stängt lör–sön enligt Google.' },
        { title: 'Glutenfritt', text: 'Glutenfria alternativ och mjukglass med glutenfri strut.' },
        { title: 'Hitta hit', text: 'Vaktelvägen 2 i Haga centrum, Örebro.' }
      ]
    },
    cta: { title: 'Ta en fika hos Café Mitt i smeten.', text: 'Titta in på Vaktelvägen 2 i Haga centrum eller ring 076-206 72 64.', label: 'Vägbeskrivning', href: 'https://www.google.com/maps/search/?api=1&query=Caf%C3%A9%20Mitt%20i%20smeten%2C%20Vaktelv%C3%A4gen%202%2C%20%C3%96rebro', external: true },
    variant: 'wave',
    deco: '✿'
  },
  {
    slug: 'fm-bistro',
    key: 'fm',
    name: 'FM Bistro',
    type: 'Restaurant',
    kind: 'Bistro i Marieberg Galleria',
    title: 'FM Bistro – mat och fika i Marieberg Galleria, Örebro',
    description:
      'FM Bistro på Varuvägen 12 i Marieberg Galleria, plan 2. Lasagne, pasta, bakad potatis, sallader och Dubai-choklad. Veganskt, vegetariskt och glutenfritt.',
    footerTagline: 'Bistro på Varuvägen 12, Marieberg Galleria plan 2, Örebro. Öppet alla dagar.',
    directions: 'Ligger på plan 2 i Marieberg Galleria, Varuvägen 12. Gratis parkering och busshållplats vid gallerian.',
    phoneLabel: '073-526 05 21',
    phoneHref: 'tel:+46735260521',
    street: 'Varuvägen 12',
    postal: '702 36',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10–20' },
      { day: 'Lördag', time: '10–18' },
      { day: 'Söndag', time: '11–18' }
    ],
    hoursNote: 'Tider enligt Google, december 2026.',
    instagram: { label: 'FM Bistro på Instagram', href: 'https://www.instagram.com/fm.marieberg/' },
    links: [
      { label: 'Instagram', text: '@fm.marieberg', href: 'https://www.instagram.com/fm.marieberg/' }
    ],
    fonts: { display: 'Jost', body: 'Asap' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    brandSize: 'clamp(1.5rem,5vw,2rem)',
    theme: {
      paper: '#f2f0e6',
      paper2: '#e2e4d4',
      card: '#fffdf6',
      ink: '#16261d',
      ink2: '#2e4136',
      muted: '#566659',
      accent: '#1f4d36',
      accent2: '#e2a25e',
      accent3: '#e3e8d8',
      heroBg: '#1f4d36',
      heroInk: '#f7f3e7',
      heroHl: '#f0b673',
      heroMuted: '#d3e0d6',
      frameBorder: '#e2a25e',
      frameShadow: '#0a1d13',
      stickerBg: '#e2a25e',
      stickerInk: '#16261d',
      tickBg: '#e2a25e',
      tickInk: '#16261d',
      tickStar: '#1f4d36',
      ctaBg: '#e2a25e',
      ctaInk: '#16261d',
      footerBg: '#0f1f16',
      footerMuted: '#d3e0d6'
    },
    badge: { num: '4,4', strong: 'av 5 på Google', small: '19 omdömen' },
    hero: {
      eyebrow: 'Marieberg Galleria · Plan 2',
      titleHtml: 'Bistro med veganskt och <span class="nb-hl">glutenfritt.</span>',
      lead:
        'FM Bistro på plan 2 i Marieberg Galleria. Lasagne, pasta, bakad potatis, sallader och Dubai-choklad.',
      chips: ['Veganskt', 'Vegetariskt', 'Glutenfritt'],
      sticker: 'Plan 2',
      image: { name: 'hero', w: 1400, h: 1750, alt: 'Kamal Kashania med maträtter bakom disken hos FM Bistro' },
      ratio: '4 / 5',
      frame: 'arch'
    },
    ticker: ['Lasagne', 'Pasta', 'Bakad potatis', 'Sallader', 'Dubai-choklad'],
    about: {
      kicker: 'Om FM Bistro',
      title: 'Lagad mat på plan 2.',
      paras: [
        'FM Bistro öppnade i september 2023 och drivs av Kamal Kashania. Köket ligger på plan 2 i Marieberg Galleria och har veganskt, vegetariskt och glutenfritt på menyn.',
        'Här finns lasagne, pasta, bakad potatis och sallader, plus Dubai-choklad, koffeinfritt kaffe och varor från Närke. Uteserveringen ligger mot plan 1.'
      ],
      image: { name: 'salong', w: 1200, h: 900, alt: 'Bistroytan med bord och stolar hos FM Bistro' },
      sticker: 'Sedan 2023'
    },
    offer: {
      id: 'utbud',
      kicker: 'Utbudet',
      title: 'Mat, fika och Närkeråvaror.',
      lead: 'Det här finns hos FM Bistro. Fråga personalen om dagens rätter och priser.',
      mode: 'cards',
      cards: [
        { title: 'Varm mat', tag: 'Lunch och kväll', text: 'Lasagne, pasta och bakad potatis, med veganska, vegetariska och glutenfria alternativ.' },
        { title: 'Sallader', tag: 'Lättare', text: 'Sallader att äta i bistroytan eller ta med.' },
        { title: 'Fika', tag: 'Sött', text: 'Dubai-choklad, kaffe och koffeinfritt kaffe.' },
        { title: 'Närke', tag: 'Lokalt', text: 'Närkeråvaror i sortimentet. Uteservering mot plan 1.' }
      ]
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Miljön på plan 2.',
      lead: 'Två bilder från FM Bistro i Marieberg Galleria.',
      tint: true,
      items: [
        { name: 'salong', w: 1200, h: 900, alt: 'Borden och stolarna i bistroytan hos FM Bistro', caption: 'Bistroytan', ratio: '4 / 3' },
        { name: 'bistro', w: 398, h: 299, alt: 'Bistroytan sedd från andra hållet hos FM Bistro', caption: 'Från salen', ratio: '4 / 3' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/fm.marieberg/" target="_blank" rel="noopener noreferrer">@fm.marieberg<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Hitta och parkera.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 10–20, lör 10–18 och sön 11–18.' },
        { title: 'Parkering', text: 'Gratis parkering vid Marieberg Galleria. Bistro ligger på plan 2.' },
        { title: 'Kost', text: 'Veganskt, vegetariskt och glutenfritt finns på menyn.' }
      ]
    },
    cta: { title: 'Ät hos FM Bistro i Marieberg.', text: 'Ta vägen till plan 2 i Marieberg Galleria eller ring 073-526 05 21.', label: 'Vägbeskrivning', href: 'https://www.google.com/maps/search/?api=1&query=FM%20Bistro%2C%20Varuv%C3%A4gen%2012%2C%20%C3%96rebro', external: true },
    variant: 'ring',
    deco: '◆'
  },
  {
    slug: 'restaurang-erbil',
    key: 'erbil',
    name: 'Restaurang Erbil',
    type: 'Restaurant',
    kind: 'Kurdisk och mellanösternsk restaurang',
    title: 'Restaurang Erbil – kurdisk mat på Drottninggatan i Örebro',
    description:
      'Restaurang Erbil på Drottninggatan 39 i Örebro. Kurdisk och mellanösternsk mat, halal, falafel, shawarma och lamm. Takeaway och catering.',
    footerTagline: 'Kurdisk restaurang på Drottninggatan 39 i Örebro. Takeaway och catering.',
    directions: 'Ligger på Drottninggatan 39 i centrala Örebro. Nära bussar och parkeringshus.',
    phoneLabel: '019-505 01 20',
    phoneHref: 'tel:+46195050120',
    street: 'Drottninggatan 39',
    postal: '702 22',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '11–19.15' },
      { day: 'Lördag', time: '13–18.30' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Google. En annan källa anger stängning 19.30 på vardagar.',
    instagram: { label: 'Restaurang Erbil på Instagram', href: 'https://www.instagram.com/restaurangerbil/' },
    links: [
      { label: 'Instagram', text: '@restaurangerbil', href: 'https://www.instagram.com/restaurangerbil/' },
      { label: 'Facebook', text: 'Restaurang Erbil på Facebook', href: 'https://www.facebook.com/restaurangerbil/' }
    ],
    fonts: { display: 'Rokkitt', body: 'Asap' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: { w: 358, h: 123 },
    logoH: 34,
    brandSize: 'clamp(1.25rem,4.4vw,1.65rem)',
    theme: {
      paper: '#f8efe4',
      paper2: '#eddcc8',
      card: '#fffaf2',
      ink: '#2a1410',
      ink2: '#4a2820',
      muted: '#72564b',
      accent: '#8f1f1a',
      accent2: '#e3b04b',
      accent3: '#f2dfc6',
      heroBg: '#8f1f1a',
      heroInk: '#fff5e8',
      heroHl: '#f4cc7a',
      heroMuted: '#f0d5c8',
      frameBorder: '#e3b04b',
      frameShadow: '#4a0d0a',
      stickerBg: '#e3b04b',
      stickerInk: '#2a1410',
      tickBg: '#2a1410',
      tickInk: '#fff5e8',
      tickStar: '#e3b04b',
      ctaBg: '#e3b04b',
      ctaInk: '#2a1410',
      footerBg: '#2a1410',
      footerMuted: '#eed9cb'
    },
    badge: { num: '4,3', strong: 'av 5 på Google', small: '229 omdömen' },
    hero: {
      eyebrow: 'Drottninggatan 39 · Örebro',
      titleHtml: 'Kurdisk mat mitt <span class="nb-hl">i Örebro.</span>',
      lead:
        'Restaurang Erbil på Drottninggatan 39. Kurdisk och mellanösternsk mat, halal, takeaway och catering.',
      chips: ['Halal', 'Takeaway', 'Catering'],
      sticker: 'Drottninggatan 39',
      image: { name: 'hero', w: 900, h: 1200, alt: 'Entrén till Restaurang Erbil på Drottninggatan' },
      ratio: '3 / 4',
      frame: 'tilt'
    },
    ticker: ['Falafel', 'Shawarma', 'Lammssoppa', 'Lammlägg', 'Lamm Bulgur', 'Halal'],
    about: {
      kicker: 'Om Restaurang Erbil',
      title: 'Hål i väggen med hemlagat.',
      paras: [
        'Restaurang Erbil ligger på Drottninggatan 39 i Örebro och serverar kurdisk och mellanösternsk mat. Visit Örebro har beskrivit stället som ett hål i väggen.',
        'På menyn finns bland annat falafel, shawarma, lammssoppa, lammlägg och Lamm Bulgur. Köket är halal och här finns takeaway och catering.'
      ]
    },
    offer: {
      id: 'utbud',
      kicker: 'Utbudet',
      title: 'Från köket i Erbil.',
      lead: 'Ett urval av det som står på menyn. Ring för priser och dagens rätter.',
      mode: 'cards',
      cards: [
        { title: 'Lamm', tag: 'Kökets favorit', text: 'Lammssoppa, lammlägg och Lamm Bulgur.' },
        { title: 'Falafel och shawarma', tag: 'Snabbt', text: 'Falafel och shawarma, att äta på plats eller ta med.' },
        { title: 'Kyckling', tag: 'På menyn', text: 'Halv kyckling och lammlägg finns på menyn.' },
        { title: 'Catering', tag: 'Till sällskap', text: 'Takeaway och catering. Ring för beställning.' }
      ]
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Mat och entré.',
      lead: 'Två bilder från Restaurang Erbil.',
      tint: true,
      items: [
        { name: 'mat', w: 360, h: 640, alt: 'Erbil special med sallad och bröd hos Restaurang Erbil', caption: 'Erbil special', ratio: '4 / 5' },
        { name: 'fasad', w: 900, h: 696, alt: 'Fönstret och entrén till Restaurang Erbil', caption: 'Drottninggatan 39', ratio: '4 / 3' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/restaurangerbil/" target="_blank" rel="noopener noreferrer">@restaurangerbil<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Tider och beställning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 11–19.15 och lör 13–18.30 enligt Google. En annan källa anger stängning 19.30 på vardagar.' },
        { title: 'Beställ', text: 'Takeaway och catering. Ring 019-505 01 20.' },
        { title: 'Halal', text: 'Köket är halal och maten är kurdisk och mellanösternsk.' }
      ]
    },
    cta: { title: 'Beställ från Restaurang Erbil.', text: 'Ring 019-505 01 20 eller titta in på Drottninggatan 39.', label: 'Ring för beställning', href: 'tel:+46195050120' },
    variant: 'block',
    deco: '✦'
  },
  {
    slug: 'levelup',
    key: 'levelup',
    name: 'LevelUp',
    type: 'Store',
    kind: 'Spelbutik och retrospel',
    title: 'LevelUp – spelbutik med retro och Pokémon på Nygatan',
    description:
      'LevelUp på Nygatan 19 i Örebro. PS4, PS5, Switch, Pokémon-kort, figurer, Skylanders, LEGO och retrospel. Se öppettider och hitta hit.',
    footerTagline: 'Spelbutik på Nygatan 19 i Örebro. TV-spel, Pokémon-kort och retrospel.',
    directions: 'Ligger på Nygatan 19 i centrala Örebro. Nära bussar och parkeringshus.',
    phoneLabel: '072-237 56 77',
    phoneHref: 'tel:+46722375677',
    street: 'Nygatan 19',
    postal: '702 11',
    locality: 'Örebro',
    hours: [
      { day: 'Måndag', time: '16.30–20' },
      { day: 'Torsdag', time: '16.30–20' },
      { day: 'Lördag', time: '12–16' },
      { day: 'Övriga dagar', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Google, december 2026.',
    instagram: { label: 'LevelUp på Instagram', href: 'https://www.instagram.com/levelup_regaming/' },
    links: [
      { label: 'Instagram', text: '@levelup_regaming', href: 'https://www.instagram.com/levelup_regaming/' }
    ],
    fonts: { display: 'Big Shoulders Display', body: 'IBM Plex Sans' },
    displayWeight: 800,
    displayTrack: '0.01em',
    logo: null,
    brandSize: 'clamp(1.5rem,5vw,2rem)',
    theme: {
      paper: '#efeef5',
      paper2: '#dfdcee',
      card: '#fbfaff',
      ink: '#17122b',
      ink2: '#2c2548',
      muted: '#5a5473',
      accent: '#5b2bd9',
      accent2: '#45e0c8',
      accent3: '#e2dcf7',
      heroBg: '#5b2bd9',
      heroInk: '#f4f2ff',
      heroHl: '#59f0d6',
      heroMuted: '#d9d2fb',
      frameBorder: '#45e0c8',
      frameShadow: '#22104f',
      stickerBg: '#45e0c8',
      stickerInk: '#17122b',
      tickBg: '#17122b',
      tickInk: '#f4f2ff',
      tickStar: '#45e0c8',
      ctaBg: '#45e0c8',
      ctaInk: '#17122b',
      footerBg: '#120e24',
      footerMuted: '#d5d0ee'
    },
    badge: { num: '4,7', strong: 'av 5 på Google', small: '6 omdömen' },
    hero: {
      eyebrow: 'Nygatan 19 · Örebro',
      titleHtml: 'Spel, retro och <span class="nb-hl">Pokémon-kort.</span>',
      lead:
        'LevelUp på Nygatan 19. TV-spel till PS4, PS5 och Switch, Pokémon-kort, figurer, Skylanders, LEGO och retrospel.',
      chips: ['TV-spel', 'Pokémon', 'Retro', 'Figurer'],
      sticker: 'Nygatan 19',
      image: { name: 'hero', w: 640, h: 640, alt: 'Neonskylten LevelUp i butiken' },
      ratio: '1 / 1'
    },
    ticker: ['PS4', 'PS5', 'Switch', 'Pokémon-kort', 'Skylanders', 'LEGO', 'Retro'],
    about: {
      kicker: 'Om LevelUp',
      title: 'Neo och Erik bakom disken.',
      paras: [
        'LevelUp ligger på Nygatan 19 i Örebro. Neo och Erik driver butiken som handlar om re-gaming: spela igen, samla igen, byta och sälja.',
        'Här finns TV-spel till PS4, PS5 och Switch, Pokemon-kort, figurer, Skylanders, LEGO och retrospel. Butiken har 4,7 av 5 i betyg på Google.'
      ],
      image: { name: 'entre', w: 361, h: 640, alt: 'Entrén till LevelUp på Nygatan 19' },
      sticker: 'Re-gaming'
    },
    offer: {
      id: 'utbud',
      kicker: 'Utbudet',
      title: 'Spel och samlarobjekt.',
      lead: 'Det här finns i butiken. Hör av dig om du letar efter något särskilt.',
      mode: 'cards',
      cards: [
        { title: 'TV-spel', tag: 'PS4 · PS5 · Switch', text: 'Spel till PS4, PS5 och Nintendo Switch, både nyare och äldre titlar.' },
        { title: 'Retrospel', tag: 'Nostalgi', text: 'Retrospel och äldre konsoler för dig som gillar spelhistoria.' },
        { title: 'Pokémon-kort', tag: 'Samla', text: 'Pokémon-kort för både spel och samlande.' },
        { title: 'Figurer och LEGO', tag: 'Hylla', text: 'Figurer, Skylanders och LEGO. Klädmärket Cheatcode finns också.' }
      ]
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Butiken och skylten.',
      lead: 'Två bilder från LevelUp på Nygatan 19.',
      tint: true,
      items: [
        { name: 'entre', w: 361, h: 640, alt: 'Butiksentrén med skylt hos LevelUp', caption: 'Entrén', ratio: '4 / 5' },
        { name: 'skylt', w: 640, h: 352, alt: 'Skylten med LevelUp-logotyp', caption: 'LevelUp', ratio: '16 / 9' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/levelup_regaming/" target="_blank" rel="noopener noreferrer">@levelup_regaming<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Öppettider och loppmarknad.',
      cards: [
        { title: 'Öppettider', text: 'Mån 16.30–20, tors 16.30–20 och lör 12–16. Övriga dagar stängt enligt Google.' },
        { title: 'Retromässor', text: 'LevelUp säljer också på retromässor. Följ @levelup_regaming för datum.' },
        { title: 'Kontakt', text: 'Ring 072-237 56 77.' }
      ]
    },
    cta: { title: 'Kika in hos LevelUp.', text: 'Nygatan 19 i Örebro. Ring 072-237 56 77 om du söker ett särskilt spel.', label: 'Vägbeskrivning', href: 'https://www.google.com/maps/search/?api=1&query=LevelUp%2C%20Nygatan%2019%2C%20%C3%96rebro', external: true },
    variant: 'stripe',
    deco: '✚'
  },
  {
    slug: 'stallbacken-design',
    key: 'stallbacken',
    name: 'Stallbacken Design',
    type: 'Store',
    kind: 'Inredningsbutik',
    title: 'Stallbacken Design – inredning och presenter på Kungsgatan',
    description:
      'Stallbacken Design på Kungsgatan 1 i Örebro. Skandinavisk design, presenter och inredning från HKliving, Ib Laursen, Maileg, Liljebergs och Solstickan.',
    footerTagline: 'Inredningsbutik på Kungsgatan 1 i Örebro. Design, presenter och säsong.',
    directions: 'Ligger på Kungsgatan 1 i centrala Örebro. Nära bussar och parkeringshus.',
    phoneLabel: '070-597 53 31',
    phoneHref: 'tel:+46705975331',
    street: 'Kungsgatan 1',
    postal: '702 11',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10–18' },
      { day: 'Lördag', time: '10–15' },
      { day: 'Söndagar i advent', time: '11–16' }
    ],
    hoursNote: 'Tider enligt butikens egna kanaler, december 2026.',
    instagram: { label: 'Stallbacken Design på Instagram', href: 'https://www.instagram.com/stallbackendesign/' },
    links: [
      { label: 'Instagram', text: '@stallbackendesign', href: 'https://www.instagram.com/stallbackendesign/' },
      { label: 'Facebook', text: 'Stallbacken Design på Facebook', href: 'https://www.facebook.com/p/Stallbacken-design-100057300945509/' }
    ],
    fonts: { display: 'Jost', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: { w: 310, h: 200 },
    logoH: 46,
    brandSize: 'clamp(1.2rem,4vw,1.6rem)',
    theme: {
      paper: '#f5f1f8',
      paper2: '#e7dff0',
      card: '#fffbfe',
      ink: '#1d1630',
      ink2: '#372a52',
      muted: '#615577',
      accent: '#5a3d8a',
      accent2: '#e6c9a8',
      accent3: '#e9e0f3',
      heroBg: '#e9def4',
      heroInk: '#1d1630',
      heroHl: '#5a3d8a',
      heroMuted: '#4b3d63',
      frameBorder: '#1d1630',
      frameShadow: '#5a3d8a',
      stickerBg: '#e6c9a8',
      stickerInk: '#1d1630',
      tickBg: '#5a3d8a',
      tickInk: '#f8f4fb',
      tickStar: '#e6c9a8',
      ctaBg: '#e6c9a8',
      ctaInk: '#1d1630',
      footerBg: '#1d1630',
      footerMuted: '#ddd2e9'
    },
    badge: { num: '2 000+', strong: 'följare på Instagram', small: 'sedan 1998' },
    hero: {
      eyebrow: 'Kungsgatan 1 · Örebro',
      titleHtml: 'Den lilla butiken med <span class="nb-hl">stort utbud.</span>',
      lead:
        'Stallbacken Design på Kungsgatan 1. Skandinavisk design, presenter och inredning till hemmet, med nya varor varje säsong.',
      chips: ['Design', 'Presenter', 'Inredning', 'Säsong'],
      sticker: 'Sedan 1998',
      image: { name: 'hero', w: 384, h: 384, alt: 'Fjärilsdekoration i butiken hos Stallbacken Design' },
      ratio: '1 / 1'
    },
    ticker: ['HKliving', 'Ib Laursen', 'Maileg', 'Liljebergs', 'Solstickan'],
    about: {
      kicker: 'Om Stallbacken Design',
      title: 'Sedan 1998 på Kungsgatan.',
      paras: [
        'Stallbacken Design är butiken på Kungsgatan 1 i Örebro som har sålt skandinavisk design och presenter sedan 1998. Bolaget har varit aktiebolag sedan dess.',
        'Här finns varumärken som HKliving, Ib Laursen, Maileg, Liljebergs och Solstickan. Butiken har över 2 000 följare på Instagram och nya varor kommer inför varje säsong och högtid.'
      ],
      image: { name: 'butik', w: 634, h: 634, alt: 'Skylten till Stallbacken Design på Kungsgatan' },
      sticker: 'Kungsgatan 1'
    },
    offer: {
      id: 'utbud',
      kicker: 'Utbudet',
      title: 'Design, presenter och säsong.',
      lead: 'Ett urval av vad butiken brukar ha. Sortimentet växlar över året.',
      mode: 'cards',
      cards: [
        { title: 'Inredning', tag: 'Hemmet', text: 'Porslin, ljus, textilier och prydnadssaker till hemmet.' },
        { title: 'Presenter', tag: 'Tips', text: 'Presenter till barn och vuxna, bland annat från Maileg och Ib Laursen.' },
        { title: 'Varumärken', tag: 'Utvalt', text: 'HKliving, Ib Laursen, Maileg, Liljebergs och Solstickan.' },
        { title: 'Säsong', tag: 'Advent', text: 'Nyvaror till högtider. Söndagar i advent håller butiken öppet 11–16.' }
      ]
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Från butiken.',
      lead: 'Inredning och säsong på Kungsgatan 1.',
      tint: true,
      items: [
        { name: 'inredning', w: 384, h: 384, alt: 'Hyllor med inredning i butiken hos Stallbacken Design', caption: 'I butiken', ratio: '1 / 1' },
        { name: 'jul', w: 360, h: 640, alt: 'Säsongsvaror med jul- och vinterskylt hos Stallbacken Design', caption: 'Säsong', ratio: '4 / 5' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/stallbackendesign/" target="_blank" rel="noopener noreferrer">@stallbackendesign<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Öppettider och läge.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 10–18 och lör 10–15. Söndagar i advent 11–16.' },
        { title: 'Läge', text: 'Kungsgatan 1, mitt i centrala Örebro.' },
        { title: 'Följ butiken', text: '@stallbackendesign visar nyheter och öppettider.' }
      ]
    },
    cta: { title: 'Titta in hos Stallbacken Design.', text: 'Kungsgatan 1 i Örebro. Ring 070-597 53 31 om du undrar över något i butiken.', label: 'Vägbeskrivning', href: 'https://www.google.com/maps/search/?api=1&query=Stallbacken%20Design%2C%20Kungsgatan%201%2C%20%C3%96rebro', external: true },
    variant: 'block',
    deco: '✿'
  },
  {
    slug: 'aterbruket-lindbacka',
    key: 'aterbruket',
    name: 'Återbruket i Lindbacka',
    type: 'Store',
    kind: 'Återbruk och vintage',
    title: 'Återbruket i Lindbacka – möbler och vintage i Örebro',
    description:
      'Återbruket i Lindbacka, 705 93 Örebro. Möbler, design, vintage och antik i den gamla fabriken. Öppet lördag och söndag 11–14.',
    footerTagline: 'Återbruk och vintage i den gamla fabriken på Lindbacka, Örebro.',
    directions: 'Ligger i den gamla fabriken på Lindbacka bruk, cirka 20 minuter med cykel från Örebro centrum. Parkering finns framför.',
    phoneLabel: '070-282 54 39',
    phoneHref: 'tel:+46702825439',
    street: 'Lindbacka',
    postal: '705 93',
    locality: 'Örebro',
    hours: [
      { day: 'Lördag', time: '11–14' },
      { day: 'Söndag', time: '11–14' },
      { day: 'Mån–fre', time: 'Stängt' }
    ],
    hoursNote: 'Öppetdagarna kan variera. Kolla @aterbruket_lindbacka innan du åker.',
    instagram: { label: 'Återbruket i Lindbacka på Instagram', href: 'https://www.instagram.com/aterbruket_lindbacka/' },
    links: [
      { label: 'Instagram', text: '@aterbruket_lindbacka', href: 'https://www.instagram.com/aterbruket_lindbacka/' }
    ],
    fonts: { display: 'Bree Serif', body: 'Cabin' },
    displayWeight: 400,
    displayTrack: '-0.01em',
    logo: null,
    brandSize: 'clamp(1.25rem,4.2vw,1.65rem)',
    theme: {
      paper: '#f1efe3',
      paper2: '#e0e0cb',
      card: '#fffdf5',
      ink: '#1b2418',
      ink2: '#33402d',
      muted: '#59634f',
      accent: '#2f5a3a',
      accent2: '#e0b94a',
      accent3: '#e3e6d0',
      heroBg: '#2f5a3a',
      heroInk: '#f6f2e2',
      heroHl: '#f0cd6c',
      heroMuted: '#d3e0d0',
      frameBorder: '#e0b94a',
      frameShadow: '#102214',
      stickerBg: '#e0b94a',
      stickerInk: '#1b2418',
      tickBg: '#e0b94a',
      tickInk: '#1b2418',
      tickStar: '#2f5a3a',
      ctaBg: '#e0b94a',
      ctaInk: '#1b2418',
      footerBg: '#172116',
      footerMuted: '#d6dfd0'
    },
    badge: { num: '4 991', strong: 'följare på Instagram', small: 'öppet lör och sön' },
    hero: {
      eyebrow: 'Lindbacka · Örebro',
      titleHtml: 'Möbler och vintage i <span class="nb-hl">gamla fabriken.</span>',
      lead:
        'Återbruket i Lindbacka. Möbler, design, vintage och antik i den gamla fabriken, öppet på helgen.',
      chips: ['Möbler', 'Design', 'Vintage', 'Antik'],
      sticker: 'Lindbacka bruk',
      image: { name: 'hero', w: 640, h: 640, alt: 'Möbler och lampor i den gamla fabriken hos Återbruket i Lindbacka' },
      ratio: '1 / 1'
    },
    ticker: ['Möbler', 'Design', 'Vintage', 'Antik', 'Återbruk'],
    about: {
      kicker: 'Om Återbruket',
      title: 'Hitta hem i fabriken.',
      paras: [
        'Återbruket i Lindbacka håller till i den gamla fabriken på Lindbacka bruk i Örebro. Här finns möbler, design, vintage och antik, och butiken köper också in föremål.',
        'Det tar cirka 20 minuter att cykla från centrala Örebro. Öppetdagarna ligger på helgen och kan variera, så kolla Instagram innan du åker.'
      ],
      image: { name: 'butik', w: 640, h: 640, alt: 'Miljön i den gamla fabriken på Lindbacka bruk' },
      sticker: 'Lör och sön'
    },
    offer: {
      id: 'utbud',
      kicker: 'Utbudet',
      title: 'Möbler, lampor och design.',
      lead: 'Det här hittar du hos Återbruket. Sortimentet byts ut hela tiden.',
      mode: 'cards',
      cards: [
        { title: 'Möbler', tag: 'Återbruk', text: 'Begagnade möbler med karaktär, från olika decennier.' },
        { title: 'Lampor', tag: 'Belysning', text: 'Golvlampor, bordslampor och taklampor i äldre design.' },
        { title: 'Design och antik', tag: 'Utvalt', text: 'Prylar, inredning och antika föremål.' },
        { title: 'Inköp', tag: 'Sälj till oss', text: 'Butiken köper och säljer. Hör av dig via Instagram eller telefon.' }
      ]
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Från lagret och salen.',
      lead: 'Möbler, lampor och inredning från Lindbacka.',
      tint: true,
      items: [
        { name: 'mobler', w: 640, h: 640, alt: 'Möbler i salen hos Återbruket i Lindbacka', caption: 'Möbler', ratio: '1 / 1' },
        { name: 'lampor-1', w: 640, h: 640, alt: 'Lampor hos Återbruket i Lindbacka', caption: 'Lampor', ratio: '1 / 1' },
        { name: 'inredning', w: 640, h: 640, alt: 'Inredningsdetaljer hos Återbruket i Lindbacka', caption: 'Inredning', ratio: '1 / 1' },
        { name: 'lampor-2', w: 640, h: 639, alt: 'Äldre belysning hos Återbruket i Lindbacka', caption: 'Belysning', ratio: '1 / 1' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/aterbruket_lindbacka/" target="_blank" rel="noopener noreferrer">@aterbruket_lindbacka<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Helgöppet i Lindbacka.',
      cards: [
        { title: 'Öppettider', text: 'Lör och sön 11–14 enligt Instagram. Öppetdagarna kan variera, kolla @aterbruket_lindbacka före besöket.' },
        { title: 'Hitta hit', text: 'Lindbacka bruk, 705 93 Örebro. Cirka 20 minuter med cykel från centrum. Parkering finns.' },
        { title: 'Kontakt', text: 'Ring 070-282 54 39.' }
      ]
    },
    cta: { title: 'Upptäck Återbruket i Lindbacka.', text: 'Öppet helger 11–14 enligt Instagram. Ring 070-282 54 39 vid frågor.', label: 'Vägbeskrivning', href: 'https://www.google.com/maps/search/?api=1&query=%C3%85terbruket%20i%20Lindbacka%2C%20%C3%96rebro', external: true },
    variant: 'dots',
    deco: '✿'
  },
  {
    slug: 'continyou-design-vintage',
    key: 'continyou',
    name: 'ContinYou Design & Vintage',
    wordmark: 'ContinYou',
    type: 'Store',
    kind: 'Vintage och design',
    title: 'ContinYou Design & Vintage – vintage på Lindbacka bruk',
    description:
      'ContinYou Design & Vintage på Lindbacka bruk i Örebro. Vintage, design och möbler. Helgöppet och arrangör av höstmarknaden på innergården.',
    footerTagline: 'Vintage och design på Lindbacka bruk, 705 93 Örebro. Helgöppet.',
    directions: 'Ligger på Lindbacka bruk, 705 93 Örebro. Cirka 20 minuter med cykel från centrum. Parkering finns.',
    street: 'Lindbacka bruk',
    postal: '705 93',
    locality: 'Örebro',
    hours: [
      { day: 'Lördag', time: '11–14' },
      { day: 'Söndag', time: '11–14' },
      { day: 'Mån–fre', time: 'Stängt' }
    ],
    hoursNote: 'Helgöppet enligt Lindbacka bruk. Se @continyoudesignvintage för aktuella tider.',
    instagram: { label: 'ContinYou på Instagram', href: 'https://www.instagram.com/continyoudesignvintage/' },
    links: [
      { label: 'Instagram', text: '@continyoudesignvintage', href: 'https://www.instagram.com/continyoudesignvintage/' }
    ],
    fonts: { display: 'Bodoni Moda', body: 'Jost' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    brandSize: 'clamp(1.2rem,4vw,1.6rem)',
    theme: {
      paper: '#f8f0ec',
      paper2: '#eeddd6',
      card: '#fffaf7',
      ink: '#241a1c',
      ink2: '#433236',
      muted: '#6e5b60',
      accent: '#8a4b5c',
      accent2: '#7d8a4e',
      accent3: '#f0dfd7',
      heroBg: '#8a4b5c',
      heroInk: '#fbf1ea',
      heroHl: '#e9d48f',
      heroMuted: '#efd9d5',
      frameBorder: '#e9d48f',
      frameShadow: '#43202b',
      stickerBg: '#e9d48f',
      stickerInk: '#241a1c',
      tickBg: '#7d8a4e',
      tickInk: '#fbf1ea',
      tickStar: '#e9d48f',
      ctaBg: '#e9d48f',
      ctaInk: '#241a1c',
      footerBg: '#241a1c',
      footerMuted: '#e5d5d1'
    },
    badge: { num: 'Höstmarknad', strong: 'på innergården', small: 'årligen i oktober' },
    hero: {
      eyebrow: 'Lindbacka bruk · Örebro',
      titleHtml: 'Vintage och design <span class="nb-hl">vid Lindbacka bruk.</span>',
      lead:
        'ContinYou Design & Vintage på Lindbacka bruk. Vintage, design och möbler i gammal miljö, helgöppet.',
      chips: ['Vintage', 'Design', 'Möbler'],
      sticker: 'Lindbacka bruk',
      image: { name: 'hero', w: 640, h: 640, alt: 'Den gamla industribyggnaden på Lindbacka bruk' },
      ratio: '1 / 1'
    },
    ticker: ['Vintage', 'Design', 'Möbler', 'Höstmarknad', 'Lindbacka bruk'],
    about: {
      kicker: 'Om ContinYou',
      title: 'Vintage i bruksmiljö.',
      paras: [
        'ContinYou Design & Vintage håller till på Lindbacka bruk i Örebro. Här finns vintage, design och möbler i en gammal industrimiljö.',
        'ContinYou arrangerar också den årliga höstmarknaden på innergården, med bland annat silversmide, keramik, hantverk, blommor och mat. Marknaden hölls i oktober 2026.'
      ],
      image: { name: 'lindbacka-1', w: 1200, h: 994, alt: 'Ljus sal med bord och växter på Lindbacka bruk' },
      sticker: 'Höstmarknad i oktober'
    },
    offer: {
      id: 'utbud',
      kicker: 'Utbudet',
      title: 'Vintage, design och marknad.',
      lead: 'Det här finns hos ContinYou. Kontakta via Instagram för frågor och aktuella tider.',
      mode: 'cards',
      cards: [
        { title: 'Vintage', tag: 'Begagnat med stil', text: 'Utvalda äldre föremål och prylar.' },
        { title: 'Design', tag: 'Hemmet', text: 'Design och inredning till hemmet.' },
        { title: 'Möbler', tag: 'Karaktär', text: 'Äldre möbler i bruksmiljön på Lindbacka.' },
        { title: 'Höstmarknaden', tag: 'Innergården', text: 'Årlig marknad med hantverk, silversmide, keramik, blommor, mat och fika.' }
      ]
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Lindbacka bruk.',
      lead: 'Två bilder från Lindbacka bruk, miljön där marknaden håller till.',
      tint: true,
      items: [
        { name: 'lindbacka-1', w: 1200, h: 994, alt: 'Ljus sal med bord och växter på Lindbacka bruk', caption: 'Salen på bruket', ratio: '4 / 3' },
        { name: 'lindbacka-2', w: 1200, h: 1600, alt: 'Kaffe och bakverk på Lindbacka bruk', caption: 'Fika på bruket', ratio: '3 / 4' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/continyoudesignvintage/" target="_blank" rel="noopener noreferrer">@continyoudesignvintage<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Besök och kontakt.',
      cards: [
        { title: 'Öppettider', text: 'Helgöppet enligt Lindbacka bruk, lör och sön 11–14. Se @continyoudesignvintage för aktuella tider.' },
        { title: 'Hitta hit', text: 'Lindbacka bruk, 705 93 Örebro. Cirka 20 minuter med cykel från centrum.' },
        { title: 'Kontakt', text: 'Ingen telefon. Skicka ett meddelande via @continyoudesignvintage på Instagram.' }
      ]
    },
    cta: { title: 'Följ ContinYou inför nästa besök.', text: 'Skicka ett meddelande på Instagram för frågor om utbud, öppettider och höstmarknaden.', label: 'Skicka meddelande', href: 'https://www.instagram.com/continyoudesignvintage/', external: true },
    variant: 'wave',
    deco: '✦'
  }
];
