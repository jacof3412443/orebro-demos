import type { Site } from './v4-new';

export const sitesA: Site[] = [
  {
    slug: 'tt-nails',
    key: 'tt',
    name: 'T&T Nails',
    type: 'NailSalon',
    kind: 'Nagelstudio',
    title: 'T&T Nails – naglar på Skolgatan 40 i Örebro',
    description:
      'T&T Nails på Skolgatan 40 i Örebro. Manikyr, gellack, nagelförstärkning och pedikyr. Se priser, bilder och boka tid via Bokadirekt.',
    footerTagline: 'Nagelstudio på Skolgatan 40 i Örebro. Manikyr, gellack och pedikyr.',
    directions: 'Ligger på Skolgatan 40 i Örebro. Gatuparkering i kvarteren och bussar i området.',
    phoneLabel: '072-012 18 69',
    phoneHref: 'tel:+46720121869',
    street: 'Skolgatan 40',
    postal: '703 64',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '09–19' },
      { day: 'Lördag', time: '12–17' },
      { day: 'Söndag', time: '11–16' }
    ],
    hoursNote: 'Tider enligt Bokadirekt.',
    instagram: { label: 'T&T Nails på Instagram', href: 'https://www.instagram.com/ttnails.orebro/' },
    links: [
      { label: 'Bokning', text: 'Boka tid på Bokadirekt', href: 'https://www.bokadirekt.se/places/tt-nails-orebro-133834' },
      { label: 'Instagram', text: '@ttnails.orebro', href: 'https://www.instagram.com/ttnails.orebro/' }
    ],
    fonts: { display: 'Baloo 2', body: 'Karla' },
    displayWeight: 800,
    displayTrack: '-0.02em',
    logo: { w: 191, h: 200 },
    logoH: 46,
    theme: {
      paper: '#fff4f7',
      paper2: '#ffe4ee',
      card: '#fffafc',
      ink: '#2a1522',
      ink2: '#4a2a3c',
      muted: '#6d4b5c',
      accent: '#e64c8a',
      accent2: '#ffd84d',
      accent3: '#ffe1ec',
      heroBg: '#ffd9e8',
      heroInk: '#2a1522',
      heroHl: '#c9316f',
      heroMuted: '#5a3448',
      frameBorder: '#2a1522',
      frameShadow: '#e64c8a',
      stickerBg: '#ffd84d',
      stickerInk: '#2a1522',
      tickBg: '#e64c8a',
      tickInk: '#fff4f7',
      tickStar: '#ffd84d',
      ctaBg: '#ffd84d',
      ctaInk: '#2a1522',
      footerBg: '#2a1522',
      footerMuted: '#ffd9e8'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '456 betyg' },
    hero: {
      eyebrow: 'Skolgatan 40 · Örebro',
      titleHtml: 'Naglar med <span class="nb-hl">färg och glans.</span>',
      lead:
        'T&T Nails är nagelstudion på Skolgatan 40. Manikyr, gellack, nagelförstärkning och pedikyr. Boka din tid via Bokadirekt.',
      chips: ['Manikyr', 'Gellack', 'Pedikyr'],
      sticker: 'Skolgatan 40',
      image: { name: 'hero', w: 1400, h: 875, alt: 'Hand med guldfärgade naglar och blommor hos T&T Nails' },
      ratio: '4 / 3'
    },
    ticker: ['Manikyr', 'Gellack', 'Nagelförstärkning', 'Pedikyr', 'Nail art'],
    about: {
      kicker: 'Om T&T Nails',
      title: 'En studio för hela handen.',
      paras: [
        'T&T Nails ligger på Skolgatan 40 i Örebro. Här görs manikyr, gellack, nagelförstärkning och pedikyr, och du bokar tid direkt via Bokadirekt.',
        'Salongen har 4,9 av 5 i betyg på Bokadirekt med 456 betyg. Lediga tider och hela prislistan hittar du i bokningen.'
      ]
    },
    offer: {
      id: 'priser',
      kicker: 'Priser',
      title: 'Priser för händer och fötter.',
      lead: 'Ett urval ur prislistan. Fler tjänster och alla lediga tider finns hos Bokadirekt.',
      mode: 'prices',
      prices: [
        {
          title: 'Manikyr',
          tone: 'accent',
          items: [
            { name: 'Manikyr med vanlig färg', price: '250 kr' },
            { name: 'Manikyr med gellack', price: '290 kr' },
            { name: 'Manikyr, fransk', price: '320 kr' },
            { name: 'Manikyr med gellack, återbesök', price: '320 kr' }
          ]
        },
        {
          title: 'Nagelförlängning och förstärkning',
          tone: '',
          items: [
            { name: 'Nagelförlängning i gelé med gellack', price: '430 kr' },
            { name: 'Nagelförlängning, fransk, ombre, chrome eller cat eye', price: '480 kr' },
            { name: 'Nagelförstärkning, ombre, fransk, chrome eller glitter', price: '450 kr' },
            { name: 'Återbesök naglar med gellack', price: '290 kr' }
          ]
        },
        {
          title: 'Pedikyr',
          tone: 'soft',
          items: [
            { name: 'Pedikyr med vanlig färg', price: '350 kr' },
            { name: 'Pedikyr med gellack', price: '390 kr' },
            { name: 'Pedikyr med tånagelförlängning, gellack', price: '520 kr' },
            { name: 'Pedikyr med tånagelförlängning, fransk eller cat eye', price: '540 kr' }
          ]
        },
        {
          title: 'Paket och borttagning',
          tone: '',
          items: [
            { name: 'Paket manikyr och pedikyr', note: 'Ingår vanlig färg', price: '620 kr' },
            { name: 'Paket nagelförlängning och pedikyr, gellack', price: '820 kr' },
            { name: 'Paket nagelförlängning och pedikyr, fransk, ombre eller cat eye', price: '840 kr' },
            { name: 'Borttagning av konstmaterial eller gellack', price: '150 kr' }
          ]
        }
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Ändringar kan ske hos salongen.'
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Naglar från stolen.',
      lead: 'Färg, former och detaljer. Fler bilder finns på Instagram.',
      tint: true,
      items: [
        { name: 'nails-1', w: 1178, h: 736, alt: 'Naglar med svart och gula spetsar hos T&T Nails', caption: 'Svart och gult', ratio: '4 / 3' },
        { name: 'nails-2', w: 1179, h: 737, alt: 'Naglar med fjärilsdekor hos T&T Nails', caption: 'Fjärilar', ratio: '4 / 3' },
        { name: 'nails-3', w: 1200, h: 750, alt: 'Svarta naglar med vitt mönster från T&T Nails', caption: 'Nail art', ratio: '4 / 3' },
        { name: 'nails-4', w: 1200, h: 750, alt: 'Röda mandelformade naglar från T&T Nails', caption: 'Röda mandlar', ratio: '4 / 3' },
        { name: 'nails-5', w: 1200, h: 750, alt: 'Ljusrosa naglar med orkidé hos T&T Nails', caption: 'Ljusrosa', ratio: '4 / 3' },
        { name: 'nails-6', w: 1200, h: 750, alt: 'Naglar med gulddekor hos T&T Nails', caption: 'Gulddekor', ratio: '4 / 3' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/ttnails.orebro/" target="_blank" rel="noopener noreferrer">@ttnails.orebro<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Boka, tid och betalning.',
      cards: [
        { title: 'Boka tid', text: 'Alla tider bokas via Bokadirekt. Välj tjänst och se när det finns ledigt.' },
        { title: 'Priser', text: 'Prislistan på sidan är ett urval. Hela listan finns i bokningen.' },
        { title: 'Följ salongen', text: 'Nya naglar och lediga tider läggs ut på @ttnails.orebro.' }
      ]
    },
    cta: { title: 'Boka din tid hos T&T Nails.', text: 'Välj tjänst och tid i Bokadirekt. Undrar du över något? Ring 072-012 18 69.', label: 'Boka tid', href: 'https://www.bokadirekt.se/places/tt-nails-orebro-133834', external: true },
    variant: 'dots',
    deco: '✦'
  },
  {
    slug: 'gh-nails',
    key: 'gh',
    name: 'GH Nails i Örebro',
    type: 'NailSalon',
    kind: 'Nagelstudio',
    title: 'GH Nails – nagelstudio på Åstadalsvägen i Örebro',
    description:
      'GH Nails på Åstadalsvägen 1H i Örebro. Gelé och akryl, spa manikyr och pedikyr. Se priser, bilder och boka tid via Bokadirekt.',
    footerTagline: 'Nagelstudio på Åstadalsvägen 1H. Gelé, akryl och spa för händer och fötter.',
    directions: 'Ligger på Åstadalsvägen 1H i Örebro. Bilparkering finns i anslutning till fastigheten.',
    phoneLabel: '073-515 22 74',
    phoneHref: 'tel:+46735152274',
    street: 'Åstadalsvägen 1H',
    postal: '702 81',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '09–19' },
      { day: 'Lördag', time: '10–17' },
      { day: 'Söndag', time: '11–16' }
    ],
    hoursNote: 'Tider enligt Bokadirekt.',
    instagram: { label: 'GH Nails på Instagram', href: 'https://www.instagram.com/ghnailsiorebro/' },
    links: [
      { label: 'Bokning', text: 'Boka tid på Bokadirekt', href: 'https://www.bokadirekt.se/places/gh-nails-i-orebro-135302' },
      { label: 'Instagram', text: '@ghnailsiorebro', href: 'https://www.instagram.com/ghnailsiorebro/' }
    ],
    fonts: { display: 'Bodoni Moda', body: 'Jost' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: { w: 200, h: 200 },
    logoH: 44,
    theme: {
      paper: '#f7f3ea',
      paper2: '#efe8d8',
      card: '#fffdf7',
      ink: '#17150f',
      ink2: '#3a352a',
      muted: '#655d4b',
      accent: '#17150f',
      accent2: '#d8b862',
      accent3: '#efe3c4',
      heroBg: '#17150f',
      heroInk: '#f7f3ea',
      heroHl: '#d8b862',
      heroMuted: '#d9d1bf',
      frameBorder: '#d8b862',
      frameShadow: '#5a4a22',
      stickerBg: '#d8b862',
      stickerInk: '#17150f',
      tickBg: '#d8b862',
      tickInk: '#17150f',
      tickStar: '#17150f',
      ctaBg: '#d8b862',
      ctaInk: '#17150f',
      footerBg: '#17150f',
      footerMuted: '#d9d1bf'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '273 betyg' },
    hero: {
      eyebrow: 'Åstadalsvägen 1H · Örebro',
      titleHtml: 'Naglar med precision <span class="nb-hl">och glans.</span>',
      lead:
        'GH Nails på Åstadalsvägen 1H. Gelé och akryl, spa manikyr och pedikyr. Elin och Alex har över åtta år i branschen.',
      chips: ['Gelé', 'Akryl', 'Spa manikyr', 'Spa pedikyr'],
      sticker: 'Elin och Alex',
      image: { name: 'hero', w: 1200, h: 750, alt: 'Ljus fransk manikyr med mandelformade naglar hos GH Nails' },
      ratio: '4 / 3'
    },
    ticker: ['Gelé', 'Akryl', 'DIP-IN', 'Spa manikyr', 'Spa pedikyr'],
    about: {
      kicker: 'Om GH Nails',
      title: 'Elin och Alex vid stolen.',
      paras: [
        'GH Nails drivs av Elin och Alex. Elin har mer än åtta år i nagelbranschen och Alex mer än tio år. Tillsammans tar de emot på Åstadalsvägen 1H.',
        'Salongen har 4,9 av 5 i betyg på Bokadirekt med 273 betyg. Boka gelé, akryl, spa manikyr eller pedikyr direkt online.'
      ],
      image: { name: 'salon', w: 1200, h: 750, alt: 'Receptionen och blommorna hos GH Nails' },
      sticker: 'Åstadalsvägen 1H'
    },
    offer: {
      id: 'priser',
      kicker: 'Priser',
      title: 'Priser för naglar och spa.',
      lead: 'Ett urval ur prislistan. Fler tjänster och lediga tider hittar du i bokningen.',
      mode: 'prices',
      prices: [
        {
          title: 'Nytt set',
          tone: 'accent',
          items: [
            { name: 'Gelé nagelförlängning, nytt set, händer', price: 'från 745 kr' },
            { name: 'Gelé nagelförlängning, nytt set, fötter', price: 'från 845 kr' },
            { name: 'Gel-X nagelförlängning, nytt set', price: 'från 745 kr' },
            { name: 'DIP-IN nagelförlängning, nytt set', price: 'från 745 kr' }
          ]
        },
        {
          title: 'Förstärkning och påfyllning',
          tone: '',
          items: [
            { name: 'Gelé nagelförstärkning, nytt set', price: 'från 645 kr' },
            { name: 'DIP-IN nagelförstärkning', price: 'från 595 kr' },
            { name: 'Gelé påfyllning, händer', price: 'från 545 kr' },
            { name: 'DIP-IN återbesök, korta eller medellånga naglar', price: 'från 545 kr' }
          ]
        },
        {
          title: 'Spa för händer och fötter',
          tone: 'soft',
          items: [
            { name: 'Spa manikyr', price: 'från 345 kr' },
            { name: 'Spa massage manikyr', price: 'från 545 kr' },
            { name: 'Spa pedikyr', price: 'från 495 kr' },
            { name: 'Spa manikyr och spa pedikyr', price: 'från 795 kr' }
          ]
        },
        {
          title: 'Snabbvisit',
          tone: '',
          items: [
            { name: 'Gellack express, händer', price: 'från 345 kr' },
            { name: 'Borttagning av gellack, händer', price: 'från 245 kr' }
          ]
        }
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Priserna är från-priser. Ändringar kan ske hos salongen.'
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Naglar i närbild.',
      lead: 'Ett urval av set från salongen. Fler bilder finns på Instagram.',
      tint: true,
      items: [
        { name: 'nails-1', w: 1200, h: 750, alt: 'Rosa naglar med presenter från GH Nails', caption: 'Gellack', ratio: '4 / 3' },
        { name: 'nails-2', w: 1200, h: 750, alt: 'Nudefärgade naglar med glans från GH Nails', caption: 'Nude', ratio: '4 / 3' },
        { name: 'nails-3', w: 1200, h: 750, alt: 'Mörkblå cat-eye naglar hos GH Nails', caption: 'Cat eye', ratio: '4 / 3' },
        { name: 'nails-4', w: 1200, h: 750, alt: 'Mörkröda naglar från GH Nails', caption: 'Mörkrött', ratio: '4 / 3' },
        { name: 'nails-5', w: 1200, h: 750, alt: 'Rosa franska naglar från GH Nails', caption: 'Fransk manikyr', ratio: '4 / 3' },
        { name: 'nails-6', w: 1200, h: 750, alt: 'Röda mandelformade naglar från GH Nails', caption: 'Röda mandlar', ratio: '4 / 3' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/ghnailsiorebro/" target="_blank" rel="noopener noreferrer">@ghnailsiorebro<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Boka och hitta hit.',
      cards: [
        { title: 'Boka tid', text: 'Välj tjänst och tid via Bokadirekt. Elin och Alex bokas i samma kalender.' },
        { title: 'Erfarenhet', text: 'Elin har över åtta år i yrket och Alex över tio år.' },
        { title: 'Parkering', text: 'Salongen ligger på Åstadalsvägen 1H med parkering i anslutning till fastigheten.' }
      ]
    },
    cta: { title: 'Boka din tid hos GH Nails.', text: 'Välj tjänst och tid i Bokadirekt. Undrar du över något? Ring 073-515 22 74.', label: 'Boka tid', href: 'https://www.bokadirekt.se/places/gh-nails-i-orebro-135302', external: true },
    variant: 'ring',
    deco: '◆'
  },
  {
    slug: 'mia-vu-beauty',
    key: 'miavu',
    name: 'Mia Vu Beauty',
    type: 'BeautySalon',
    kind: 'Fransar, bryn och naglar',
    title: 'Mia Vu Beauty – fransar, bryn och naglar på Olaigatan',
    description:
      'Mia Vu Beauty på Olaigatan 7 i Örebro. Fransförlängning, browlift, brynfärg och naglar. Se priser och boka tid via Bokadirekt.',
    footerTagline: 'Fransar, bryn och naglar på Olaigatan 7 i Örebro.',
    directions: 'Ligger på Olaigatan 7 i centrala Örebro. Nära buss och parkeringshus.',
    phoneLabel: '070-090 85 37',
    phoneHref: 'tel:+46700908537',
    street: 'Olaigatan 7',
    postal: '703 39',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '09–18.30' },
      { day: 'Lördag', time: '10–15.30' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt. Betalning sker på plats.',
    instagram: { label: 'Mia Vu Beauty på Instagram', href: 'https://www.instagram.com/miavu.beauty/' },
    links: [
      { label: 'Bokning', text: 'Boka tid på Bokadirekt', href: 'https://www.bokadirekt.se/places/mia-vu-beauty-61624' },
      { label: 'Instagram', text: '@miavu.beauty', href: 'https://www.instagram.com/miavu.beauty/' }
    ],
    fonts: { display: 'Bodoni Moda', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#fbf1e8',
      paper2: '#f3e0d5',
      card: '#fffaf5',
      ink: '#2b1418',
      ink2: '#4a2830',
      muted: '#72525a',
      accent: '#8c2f39',
      accent2: '#e8c7b8',
      accent3: '#f3ddd5',
      heroBg: '#8c2f39',
      heroInk: '#fbeee4',
      heroHl: '#f2c9a8',
      heroMuted: '#f1d9d1',
      frameBorder: '#f2c9a8',
      frameShadow: '#3d1219',
      stickerBg: '#f2c9a8',
      stickerInk: '#2b1418',
      tickBg: '#2b1418',
      tickInk: '#fbeee4',
      tickStar: '#e8c7b8',
      ctaBg: '#f2c9a8',
      ctaInk: '#2b1418',
      footerBg: '#2b1418',
      footerMuted: '#e8d2ca'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '109 betyg' },
    hero: {
      eyebrow: 'Olaigatan 7 · Örebro',
      titleHtml: 'Fransar, bryn och naglar i <span class="nb-hl">Örebro.</span>',
      lead:
        'Mia Vu Beauty på Olaigatan 7. Fransförlängning, browlift, brynfärg och naglar. Betalning sker på plats.',
      chips: ['Fransar', 'Bryn', 'Naglar'],
      sticker: 'Olaigatan 7',
      image: { name: 'hero', w: 1399, h: 749, alt: 'Fransk manikyr på händer hos Mia Vu Beauty' },
      ratio: '4 / 3'
    },
    ticker: ['Singelfransar', 'Volymfransar', 'Browlift', 'Brynfärg', 'Gellack'],
    about: {
      kicker: 'Om Mia Vu Beauty',
      title: 'Fransar, bryn och naglar under ett tak.',
      paras: [
        'Mia Vu Beauty ligger på Olaigatan 7 i Örebro. Här kan du boka fransförlängning, lash lift, browlift, brynfärg och nagelbehandlingar.',
        'Salongen har 4,9 av 5 i betyg på Bokadirekt med 109 betyg. Betalning sker på plats i salongen.'
      ],
      image: { name: 'hands', w: 798, h: 798, alt: 'Händer med rosa naglar hos Mia Vu Beauty' },
      sticker: 'Betalning på plats'
    },
    offer: {
      id: 'priser',
      kicker: 'Priser',
      title: 'Priser för fransar, bryn och naglar.',
      lead: 'Ett urval ur prislistan. Alla tjänster och tider finns i bokningen.',
      mode: 'prices',
      prices: [
        {
          title: 'Fransar',
          tone: 'accent',
          items: [
            { name: 'Volymfransar, nytt set', price: '995 kr' },
            { name: 'Volymfransar, påfyllning', price: '945 kr' },
            { name: 'Mix fransar, påfyllning', price: '745 kr' },
            { name: 'Singel fransar, påfyllning', price: '645 kr' },
            { name: 'Lash lift inklusive färg och keratin', price: '695 kr' }
          ]
        },
        {
          title: 'Bryn',
          tone: '',
          items: [
            { name: 'Browlift inklusive färg och keratin', price: '595 kr' },
            { name: 'Brynplock och färg', price: '400 kr' },
            { name: 'Lash lift och brow lift inklusive färg och keratin', price: '1 195 kr' }
          ]
        },
        {
          title: 'Naglar',
          tone: 'soft',
          items: [
            { name: 'Geléförlängning, ombre, cat eye, chrome eller fransk', price: 'från 550 kr' },
            { name: 'Gelé förstärkning', price: 'från 480 kr' },
            { name: 'Manikyr med gellack', price: 'från 390 kr' },
            { name: 'Pedikyr, enbart gellack', price: '390 kr' }
          ]
        }
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Betalning sker på plats.'
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Detaljerna i närbild.',
      lead: 'Naglar, fransar och bryn från salongen på Olaigatan.',
      tint: true,
      items: [
        { name: 'nails-1', w: 1115, h: 940, alt: 'Röda och vita naglar med dekoration hos Mia Vu Beauty', caption: 'Röd och vit nail art', ratio: '4 / 3' },
        { name: 'nails-2', w: 917, h: 1143, alt: 'Hand med ringar och ljustrosa naglar hos Mia Vu Beauty', caption: 'Ljustrosa', ratio: '1 / 1' },
        { name: 'nails-3', w: 1182, h: 886, alt: 'Nudefärgade mandelnaglar hos Mia Vu Beauty', caption: 'Nudefärgat', ratio: '4 / 3' },
        { name: 'nails-4', w: 1075, h: 974, alt: 'Ljus manikyr med ring hos Mia Vu Beauty', caption: 'Ljus manikyr', ratio: '4 / 3' },
        { name: 'lashes', w: 1200, h: 370, alt: 'Fransar i närbild hos Mia Vu Beauty', caption: 'Fransar', ratio: '16 / 7' },
        { name: 'hands-2', w: 1200, h: 1200, alt: 'Före och efter för fransar och bryn hos Mia Vu Beauty', caption: 'Fransar och bryn', ratio: '1 / 1' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/miavu.beauty/" target="_blank" rel="noopener noreferrer">@miavu.beauty<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Boka och betala.',
      cards: [
        { title: 'Betalning', text: 'Betalning sker på plats i salongen. Inga förskottsbetalningar.' },
        { title: 'Boka tid', text: 'Boka fransar, bryn eller naglar via Bokadirekt.' },
        { title: 'Adress', text: 'Olaigatan 7, mitt i centrala Örebro.' }
      ]
    },
    cta: { title: 'Boka din tid hos Mia Vu Beauty.', text: 'Välj behandling och tid i Bokadirekt. Undrar du över något? Ring 070-090 85 37.', label: 'Boka tid', href: 'https://www.bokadirekt.se/places/mia-vu-beauty-61624', external: true },
    variant: 'wave',
    deco: '✦'
  },
  {
    slug: 'skonhetsstuga',
    key: 'stuga',
    name: 'Skönhetsstuga',
    type: 'BeautySalon',
    kind: 'Hudvård och skönhet',
    title: 'Skönhetsstuga – hudvård och skönhet på Fatbursgatan i Örebro',
    description:
      'Skönhetsstuga på Fatbursgatan 2 i Örebro. Ansiktsbehandlingar, peeling, HydraFacial, laser och hårborttagning. Öppet alla dagar 09–20.',
    footerTagline: 'Hudvård och skönhet på Fatbursgatan 2 i Örebro. Öppet alla dagar.',
    directions: 'Ligger på Fatbursgatan 2 i Örebro. Gatuparkering i närheten och bussar mot centrum.',
    phoneLabel: '073-379 81 82',
    phoneHref: 'tel:+46733798182',
    street: 'Fatbursgatan 2',
    postal: '702 43',
    locality: 'Örebro',
    hours: [
      { day: 'Måndag', time: '09–20' },
      { day: 'Tisdag', time: '09–20' },
      { day: 'Onsdag', time: '09–20' },
      { day: 'Torsdag', time: '09–20' },
      { day: 'Fredag', time: '09–20' },
      { day: 'Lördag', time: '09–20' },
      { day: 'Söndag', time: '09–20' }
    ],
    hoursNote: 'Tider enligt Bokadirekt. Öppet alla dagar.',
    instagram: { label: 'Skönhetsstuga på Instagram', href: 'https://www.instagram.com/skonhetsstuga_orebro/' },
    links: [
      { label: 'Bokning', text: 'Boka tid på Bokadirekt', href: 'https://www.bokadirekt.se/places/skonhetsstuga-130118' },
      { label: 'Instagram', text: '@skonhetsstuga_orebro', href: 'https://www.instagram.com/skonhetsstuga_orebro/' }
    ],
    fonts: { display: 'Bree Serif', body: 'Cabin' },
    displayWeight: 400,
    displayTrack: '-0.01em',
    logo: null,
    brandSize: 'clamp(1.3rem,4.4vw,1.72rem)',
    theme: {
      paper: '#f6f4ec',
      paper2: '#e6eadf',
      card: '#fffdf8',
      ink: '#1d2b24',
      ink2: '#33453c',
      muted: '#56675d',
      accent: '#3f6652',
      accent2: '#f2b9b0',
      accent3: '#e3ebe0',
      heroBg: '#dfe8dc',
      heroInk: '#1d2b24',
      heroHl: '#b0574f',
      heroMuted: '#3c4f45',
      frameBorder: '#1d2b24',
      frameShadow: '#3f6652',
      stickerBg: '#f2b9b0',
      stickerInk: '#1d2b24',
      tickBg: '#3f6652',
      tickInk: '#f6f4ec',
      tickStar: '#f2b9b0',
      ctaBg: '#f2b9b0',
      ctaInk: '#1d2b24',
      footerBg: '#1d2b24',
      footerMuted: '#d6e0d6'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '82 betyg' },
    hero: {
      eyebrow: 'Fatbursgatan 2 · Örebro',
      titleHtml: 'Hudvård och skönhet <span class="nb-hl">alla dagar.</span>',
      lead:
        'Skönhetsstuga på Fatbursgatan 2. Ansiktsbehandlingar, kemisk peeling, HydraFacial och laser. Öppet alla dagar 09–20.',
      chips: ['Ansikte', 'Laser', 'Hårborttagning', 'Fransar och bryn'],
      sticker: 'Öppet alla dagar',
      image: { name: 'hero', w: 1400, h: 1690, alt: 'Behandlingsrummet med apparat hos Skönhetsstuga' },
      ratio: '4 / 5',
      frame: 'arch'
    },
    ticker: ['Ansiktsbehandling', 'Kemisk peeling', 'HydraFacial', 'Laser', 'Hårborttagning'],
    about: {
      kicker: 'Om Skönhetsstuga',
      title: 'En stuga för hud och skönhet.',
      paras: [
        'Skönhetsstuga ligger på Fatbursgatan 2 i Örebro. Här görs ansiktsbehandlingar, kemisk peeling, HydraFacial, laserbehandlingar och hårborttagning.',
        'Salongen har 4,9 av 5 i betyg på Bokadirekt med 82 betyg och har öppet alla dagar 09–20. Boka tid online.'
      ],
      image: { name: 'rum', w: 1200, h: 2133, alt: 'Interiören i behandlingsrummet hos Skönhetsstuga' }
    },
    offer: {
      id: 'priser',
      kicker: 'Priser',
      title: 'Behandlingar och priser.',
      lead: 'Ett urval ur prislistan. Fler behandlingar finns i bokningen.',
      mode: 'prices',
      prices: [
        {
          title: 'Ansikte',
          tone: 'accent',
          items: [
            { name: 'Ansiktsbehandling Deep Pure', price: '549 kr' },
            { name: 'Kemisk peeling', price: '799 kr' },
            { name: 'HydraFacial', price: '1 299 kr' }
          ]
        },
        {
          title: 'Laser och hårborttagning',
          tone: '',
          items: [
            { name: 'Paket laserbehandling', note: 'Mest populära paketet', price: '1 099 kr' },
            { name: 'Hårborttagning, överläpp', price: '179 kr' },
            { name: 'Hårborttagning, hela ansiktet', price: '449 kr' },
            { name: 'Hårborttagning, hela ben', price: '899 kr' }
          ]
        },
        {
          title: 'Fransar, bryn och trådning',
          tone: 'soft',
          items: [
            { name: 'Browlift inklusive form och styling', price: '600 kr' },
            { name: 'Lash lift', price: '600 kr' },
            { name: 'Browlift och lash lift, paket', price: '1 000 kr' },
            { name: 'Trådning av hela ansiktet', price: '300 kr' }
          ]
        }
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Ändringar kan ske hos salongen.'
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Före och efter.',
      lead: 'Bilder från behandlingar och rummet på Fatbursgatan.',
      tint: true,
      items: [
        { name: 'behandling-1', w: 1080, h: 1080, alt: 'Före och efter hudbehandling hos Skönhetsstuga', caption: 'Före och efter', ratio: '1 / 1' },
        { name: 'behandling-2', w: 860, h: 1024, alt: 'Behandling med apparat hos Skönhetsstuga', caption: 'Behandling', ratio: '1 / 1' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/skonhetsstuga_orebro/" target="_blank" rel="noopener noreferrer">@skonhetsstuga_orebro<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Öppet alla dagar.',
      cards: [
        { title: 'Öppettider', text: 'Alla dagar 09–20 enligt Bokadirekt.' },
        { title: 'Boka tid', text: 'Välj behandling och tid i Bokadirekt.' },
        { title: 'Frågor', text: 'Ring 073-379 81 82 om du vill ha hjälp att välja behandling.' }
      ]
    },
    cta: { title: 'Boka din tid hos Skönhetsstuga.', text: 'Välj behandling och tid i Bokadirekt. Undrar du över något? Ring 073-379 81 82.', label: 'Boka tid', href: 'https://www.bokadirekt.se/places/skonhetsstuga-130118', external: true },
    variant: 'wave',
    deco: '✿'
  },
  {
    slug: 'sadaf-brows-beauty',
    key: 'sadaf',
    name: 'Sadaf Brows&beauty',
    type: 'BeautySalon',
    kind: 'PMU, bryn och fransar',
    title: 'Sadaf Brows&beauty – PMU, bryn och fransar på Ekersgatan',
    description:
      'Sadaf Brows&beauty på Ekersgatan 5 i Örebro. Microblading 3D, puderbryn, läpptatuering, eyeliner och lash lift. Se priser och boka tid.',
    footerTagline: 'Certifierad PMU-artist på Ekersgatan 5 i Örebro. Bryn, fransar och läppar.',
    directions: 'Ligger på Ekersgatan 5 i Örebro. Gatuparkering i området och bussar längs Ekersgatan.',
    phoneLabel: '076-648 98 97',
    phoneHref: 'tel:+46766489897',
    street: 'Ekersgatan 5',
    postal: '703 42',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–lör', time: '08–18' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt.',
    instagram: { label: 'Sadaf Brows&beauty på Instagram', href: 'https://www.instagram.com/sadaf_browsandbeauty/' },
    links: [
      { label: 'Bokning', text: 'Boka tid på Bokadirekt', href: 'https://www.bokadirekt.se/places/sadaf-browsbeauty-58743' },
      { label: 'Instagram', text: '@sadaf_browsandbeauty', href: 'https://www.instagram.com/sadaf_browsandbeauty/' }
    ],
    fonts: { display: 'Rokkitt', body: 'Asap' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#f8f2ea',
      paper2: '#ece2d4',
      card: '#fffdf8',
      ink: '#12201f',
      ink2: '#2a3d3b',
      muted: '#586866',
      accent: '#0f4c4c',
      accent2: '#e6a15c',
      accent3: '#e1ebe5',
      heroBg: '#0f4c4c',
      heroInk: '#fff7ec',
      heroHl: '#f1b77b',
      heroMuted: '#d4e4df',
      frameBorder: '#e6a15c',
      frameShadow: '#082a2a',
      stickerBg: '#e6a15c',
      stickerInk: '#12201f',
      tickBg: '#e6a15c',
      tickInk: '#12201f',
      tickStar: '#0f4c4c',
      ctaBg: '#e6a15c',
      ctaInk: '#12201f',
      footerBg: '#0b2a2a',
      footerMuted: '#cfe0db'
    },
    badge: { num: '4,7', strong: 'av 5 på Bokadirekt', small: '152 betyg' },
    hero: {
      eyebrow: 'Ekersgatan 5 · Örebro',
      titleHtml: 'Bryn, fransar och <span class="nb-hl">PMU i Örebro.</span>',
      lead:
        'Sadaf Brows&beauty på Ekersgatan 5. Microblading, puderbryn, läpptatuering och lash lift av en certifierad PMU-artist.',
      chips: ['Microblading', 'Puderbryn', 'Läpptatuering', 'Lash lift'],
      sticker: 'Certifierad PMU-artist',
      image: { name: 'hero', w: 640, h: 640, alt: 'Bryn och fransar i närbild hos Sadaf Brows&beauty' },
      ratio: '1 / 1',
      frame: 'tilt'
    },
    ticker: ['Microblading', 'Kombobryn', 'Puderbryn', 'Läpptatuering', 'Eyeliner', 'Lash lift'],
    about: {
      kicker: 'Om Sadaf Brows&beauty',
      title: 'Bryn med form och färg.',
      paras: [
        'Sadaf Brows&beauty ligger på Ekersgatan 5 i Örebro. Här görs microblading, puderbryn, kombobryn, eyeliner, läpptatuering och lash lift.',
        'Salongen drivs av en certifierad PMU-artist och har 4,7 av 5 i betyg på Bokadirekt med 152 betyg. På Instagram följer över 5 000 personer arbetet.'
      ]
    },
    offer: {
      id: 'priser',
      kicker: 'Priser',
      title: 'Priser för bryn, läppar och fransar.',
      lead: 'Ett urval ur prislistan. Läs mer om förberedelser och eftervård i bokningen.',
      mode: 'prices',
      prices: [
        {
          title: 'Bryn',
          tone: 'accent',
          items: [
            { name: 'Microblading 3D, nytt set', price: '2 800 kr' },
            { name: 'Kombobryn', price: '2 900 kr' },
            { name: 'Puderbryn', price: '2 900 kr' },
            { name: 'Påfyllning inom 60 dagar, befintliga kunder', price: '600 kr' },
            { name: 'Laser ögonbryn', price: '950 kr' }
          ]
        },
        {
          title: 'Läppar och ögonlinje',
          tone: '',
          items: [
            { name: 'Läpptatuering, nytt set', price: '3 290 kr' },
            { name: 'Fransmarkering, lashliner', price: '2 600 kr' },
            { name: 'Eyeliner med skuggning', price: '2 900 kr' }
          ]
        },
        {
          title: 'Fransar',
          tone: 'soft',
          items: [{ name: 'Lash lift', price: '700 kr' }]
        }
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Ändringar kan ske hos salongen.'
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Bryn, fransar och läppar.',
      lead: 'Närbilder från arbetet på Ekersgatan 5.',
      tint: true,
      items: [
        { name: 'fransar', w: 801, h: 1282, alt: 'Fransar och bryn i närbild hos Sadaf Brows&beauty', caption: 'Fransar', ratio: '4 / 5' },
        { name: 'bryn', w: 1200, h: 751, alt: 'Bryn i närbild hos Sadaf Brows&beauty', caption: 'Bryn', ratio: '4 / 3' },
        { name: 'lappar', w: 747, h: 468, alt: 'Läppar efter behandling hos Sadaf Brows&beauty', caption: 'Läppar', ratio: '4 / 3' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/sadaf_browsandbeauty/" target="_blank" rel="noopener noreferrer">@sadaf_browsandbeauty<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Före och efter besöket.',
      cards: [
        { title: 'Boka tid', text: 'Boka microblading, puderbryn eller lash lift via Bokadirekt.' },
        { title: 'Påfyllning', text: 'Påfyllning inom 60 dagar kostar 600 kr.' },
        { title: 'Instagram', text: '@sadaf_browsandbeauty visar före och efter, läkning och lediga tider.' }
      ]
    },
    cta: { title: 'Boka din tid hos Sadaf Brows&beauty.', text: 'Välj behandling och tid i Bokadirekt. Undrar du över något? Ring 076-648 98 97.', label: 'Boka tid', href: 'https://www.bokadirekt.se/places/sadaf-browsbeauty-58743', external: true },
    variant: 'block',
    deco: '❋'
  },
  {
    slug: 'amazing-orebro',
    key: 'amazing',
    name: 'Amazing',
    type: 'BeautySalon',
    kind: 'Salong, hudvård och festklänningar',
    title: 'Amazing – salong, hudvård och festklänningar på Kungsgatan',
    description:
      'Amazing på Kungsgatan 29 i Örebro. Klippning, färg, fransar, hudvård, massage, naglar och kvällsklänningar. Se priser och boka tid.',
    footerTagline: 'Salong och klinik på Kungsgatan 29 i Örebro. Hår, hud, massage och klänningar.',
    directions: 'Ligger på Kungsgatan 29 i centrala Örebro. Nära bussar och parkeringshus.',
    phoneLabel: '073-423 78 33',
    phoneHref: 'tel:+46734237833',
    street: 'Kungsgatan 29',
    postal: '702 11',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '09–18' },
      { day: 'Lördag', time: 'Endast bokning' },
      { day: 'Söndag', time: 'Endast bokning' }
    ],
    hoursNote: 'Helger endast efter tidsbokning.',
    instagram: { label: 'Amazing på Instagram', href: 'https://www.instagram.com/amazingorebro/' },
    links: [
      { label: 'Bokning', text: 'Boka tid på Bokadirekt', href: 'https://www.bokadirekt.se/places/amazing-53229' },
      { label: 'Instagram', text: '@amazingorebro', href: 'https://www.instagram.com/amazingorebro/' }
    ],
    fonts: { display: 'Big Shoulders Display', body: 'Asap' },
    displayWeight: 800,
    displayTrack: '-0.01em',
    logo: { w: 200, h: 200 },
    logoH: 46,
    theme: {
      paper: '#f6f1e7',
      paper2: '#efe6d4',
      card: '#fffdf7',
      ink: '#141414',
      ink2: '#333333',
      muted: '#5f5b52',
      accent: '#141414',
      accent2: '#ffcf24',
      accent3: '#f3e6c8',
      heroBg: '#ffcf24',
      heroInk: '#141414',
      heroHl: '#b3201b',
      heroMuted: '#3a342a',
      frameBorder: '#141414',
      frameShadow: '#141414',
      stickerBg: '#141414',
      stickerInk: '#ffcf24',
      tickBg: '#141414',
      tickInk: '#f6f1e7',
      tickStar: '#ffcf24',
      ctaBg: '#ffcf24',
      ctaInk: '#141414',
      footerBg: '#141414',
      footerMuted: '#ded8ca'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '222 betyg' },
    hero: {
      eyebrow: 'Kungsgatan 29 · Örebro',
      titleHtml: 'Salong, hudvård och <span class="nb-hl">festklänningar.</span>',
      lead:
        'Amazing på Kungsgatan 29. Klippning, färg, hudvård, massage, naglar och kvällsklänningar under samma tak.',
      chips: ['Frisör', 'Hudterapeut', 'Massage', 'Kvällsklänningar'],
      sticker: 'Kungsgatan 29',
      image: { name: 'hero', w: 886, h: 1182, alt: 'Blont, vågigt hår stylat hos Amazing' },
      ratio: '3 / 4',
      frame: 'tilt'
    },
    ticker: ['Klippning', 'Balayage', 'Fransar och bryn', 'Ansiktsbehandling', 'Massage', 'Klänningar'],
    about: {
      kicker: 'Om Amazing',
      title: 'Flera yrken under samma tak.',
      paras: [
        'Amazing ligger på Kungsgatan 29 i Örebro. Här finns en hudterapeut, en frisör med gesällbrev, en nagelteknolog, en spaterapeut och en massör.',
        'Utöver hårvård, hudvård och massage finns kvällsklänningar i salongen. Salongen har 4,9 av 5 i betyg på Bokadirekt med 222 betyg.'
      ],
      image: { name: 'salong', w: 694, h: 1509, alt: 'Salongsinteriören hos Amazing på Kungsgatan' },
      sticker: 'Hår, hud och fest'
    },
    offer: {
      id: 'priser',
      kicker: 'Priser',
      title: 'Priser för hår, hud och kropp.',
      lead: 'Ett urval ur prislistan. Alla tjänster och tider hittar du i bokningen.',
      mode: 'prices',
      prices: [
        {
          title: 'Hår och skägg',
          tone: 'accent',
          items: [
            { name: 'Damklippning', price: '580 kr' },
            { name: 'Herrklippning', price: '490 kr' },
            { name: 'Skäggklippning', price: '300 kr' },
            { name: 'Klippning barn 0–7 år', price: '380 kr' },
            { name: 'Balayage, kort hår', price: 'från 2 300 kr' }
          ]
        },
        {
          title: 'Fransar och bryn',
          tone: '',
          items: [
            { name: 'Frans- och brynfärg', price: '450 kr' },
            { name: 'Brynfärg', price: '350 kr' }
          ]
        },
        {
          title: 'Hud och kropp',
          tone: 'soft',
          items: [
            { name: 'Friskvård, ansiktsbehandling', price: '800 kr' },
            { name: 'Ansiktsbehandling med frans och bryn', price: '1 600 kr' },
            { name: 'Massage, rygg', price: '750 kr' },
            { name: 'Microneedling, ansikte', price: '1 795 kr' },
            { name: 'Hårborttagning Soprano Ice, axill', price: '1 090 kr' }
          ]
        },
        {
          title: 'Mer i salongen',
          tone: '',
          items: [
            { name: 'Öronhål ett', price: '349 kr' },
            { name: 'Öronhål två', price: '499 kr' },
            { name: 'Vaxning halva ben', price: '650 kr' }
          ]
        }
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Kvällsklänningar finns i salongen. Ändringar kan ske.'
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Från salongen och stolen.',
      lead: 'Hår, naglar, klänningar och gesällbrevet på väggen.',
      tint: true,
      items: [
        { name: 'hands', w: 886, h: 1182, alt: 'Hand med ring och ljus manikyr hos Amazing', caption: 'Naglar', ratio: '3 / 4' },
        { name: 'portratt', w: 768, h: 1365, alt: 'Kvinna sittande utomhus med påse från Amazing', caption: 'Utanför salongen', ratio: '3 / 4' },
        { name: 'klanning', w: 886, h: 1182, alt: 'Kvinna i röd kvällsklänning hos Amazing', caption: 'Kvällsklänning', ratio: '3 / 4' },
        { name: 'gesallbrev', w: 886, h: 1182, alt: 'Gesällbrev hos Amazing', caption: 'Hantverk', ratio: '3 / 4' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/amazingorebro/" target="_blank" rel="noopener noreferrer">@amazingorebro<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Boka och planera.',
      cards: [
        { title: 'Öppettider', text: 'Måndag till fredag 09–18. Helger endast efter tidsbokning.' },
        { title: 'Boka tid', text: 'Välj tjänst och tid via Bokadirekt. Flera yrkesroller finns i samma salong.' },
        { title: 'Klänningar', text: 'Kvällsklänningar finns i salongen. Fråga personalen om storlekar och lån.' }
      ]
    },
    cta: { title: 'Boka din tid hos Amazing.', text: 'Välj tjänst och tid i Bokadirekt. Undrar du över något? Ring 073-423 78 33.', label: 'Boka tid', href: 'https://www.bokadirekt.se/places/amazing-53229', external: true },
    variant: 'stripe',
    deco: '★'
  },
  {
    slug: 'klippstugan-zina',
    key: 'klipp',
    name: 'Klippstugan – Zina Frisör',
    wordmark: 'Klippstugan',
    type: 'HairSalon',
    kind: 'Frisör',
    title: 'Klippstugan – Zina Frisör på Landbotorpsallén i Örebro',
    description:
      'Klippstugan – Zina Frisör på Landbotorpsallén 24 i Örebro. Klippning, färg, balayage, slingor och makeup. Zina har 24 års erfarenhet.',
    footerTagline: 'Frisör på Landbotorpsallén 24 i Örebro. Klippning, färg och makeup.',
    directions: 'Ligger på Landbotorpsallén 24 i Örebro. Gatuparkering i området och bussar i närheten.',
    phoneLabel: '073-028 08 11',
    phoneHref: 'tel:+46730280811',
    street: 'Landbotorpsallén 24',
    postal: '702 43',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10–19' },
      { day: 'Lördag', time: '11–18' },
      { day: 'Söndag', time: '12–18' }
    ],
    hoursNote: 'Tider enligt Bokadirekt.',
    instagram: { label: 'Klippstugan på Instagram', href: 'https://www.instagram.com/frisorzina/' },
    links: [
      { label: 'Bokning', text: 'Boka tid på Bokadirekt', href: 'https://www.bokadirekt.se/places/klippstugan-zina-frisor-47197' },
      { label: 'Instagram', text: '@frisorzina', href: 'https://www.instagram.com/frisorzina/' }
    ],
    fonts: { display: 'Bree Serif', body: 'Karla' },
    displayWeight: 400,
    displayTrack: '-0.015em',
    logo: null,
    brandSize: 'clamp(1.25rem,4.2vw,1.65rem)',
    theme: {
      paper: '#fbf2e6',
      paper2: '#f1e2cd',
      card: '#fffaf2',
      ink: '#2b1a12',
      ink2: '#4a3125',
      muted: '#6f594b',
      accent: '#b24a2e',
      accent2: '#f0c86a',
      accent3: '#f7e3c8',
      heroBg: '#f6dfc8',
      heroInk: '#2b1a12',
      heroHl: '#a83f24',
      heroMuted: '#5c4030',
      frameBorder: '#2b1a12',
      frameShadow: '#b24a2e',
      stickerBg: '#f0c86a',
      stickerInk: '#2b1a12',
      tickBg: '#b24a2e',
      tickInk: '#fbf2e6',
      tickStar: '#f0c86a',
      ctaBg: '#f0c86a',
      ctaInk: '#2b1a12',
      footerBg: '#2b1a12',
      footerMuted: '#eedcc9'
    },
    badge: { num: '4,7', strong: 'av 5 på Bokadirekt', small: '395 betyg' },
    hero: {
      eyebrow: 'Landbotorpsallén 24 · Örebro',
      titleHtml: 'Frisör med <span class="nb-hl">24 års erfarenhet.</span>',
      lead:
        'Klippstugan på Landbotorpsallén 24. Klippning, färg, balayage, slingor och makeup. Zina har arbetat som frisör i 24 år.',
      chips: ['Klippning', 'Färg', 'Balayage', 'Makeup'],
      sticker: 'Zina · 24 år',
      image: { name: 'hero', w: 1400, h: 876, alt: 'Långt, vågigt blont hår färgat hos Klippstugan' },
      ratio: '4 / 3'
    },
    ticker: ['Klippning', 'Färg', 'Balayage', 'Slingor', 'Makeup', 'Trådning'],
    about: {
      kicker: 'Om Klippstugan',
      title: 'Zina och saxen.',
      paras: [
        'Klippstugan drivs av Zina på Landbotorpsallén 24 i Örebro. Hon har 24 år i yrket och tar emot för klippning, färg, balayage, slingor och makeup.',
        'Salongen har 4,7 av 5 i betyg på Bokadirekt med 395 betyg. Boka din tid online eller ring.'
      ],
      image: { name: 'zina', w: 1200, h: 1200, alt: 'Zina, frisören bakom Klippstugan' },
      sticker: '24 år i yrket'
    },
    offer: {
      id: 'priser',
      kicker: 'Priser',
      title: 'Priser för hår och makeup.',
      lead: 'Ett urval ur prislistan. Längd och tjocklek kan påverka priset för färg.',
      mode: 'prices',
      prices: [
        {
          title: 'Klippning',
          tone: 'accent',
          items: [
            { name: 'Herrklippning', price: '340 kr' },
            { name: 'Herrklippning student', price: '300 kr' },
            { name: 'Damklippning, kort hår', price: 'från 350 kr' },
            { name: 'Damklippning, långt hår', price: 'från 490 kr' },
            { name: 'Barn 1–10 år', price: 'från 290 kr' },
            { name: 'Pensionär', price: 'från 300 kr' },
            { name: 'Klippning och skägg', price: '499 kr' }
          ]
        },
        {
          title: 'Färg',
          tone: '',
          items: [
            { name: 'Blekning, kort hår', price: 'från 950 kr' },
            { name: 'Blekning, långt hår', price: 'från 1 499 kr' },
            { name: 'Balayage, kort hår', price: 'från 1 499 kr' },
            { name: 'Balayage, långt hår', price: 'från 1 699 kr' },
            { name: 'Slingor med folie, kort hår', price: 'från 1 399 kr' },
            { name: 'Nyansering', price: 'från 950 kr' }
          ]
        },
        {
          title: 'Makeup och bryn',
          tone: 'soft',
          items: [
            { name: 'Trådning av hela ansiktet', price: '390 kr' },
            { name: 'Formning och färgning av ögonbryn', price: '290 kr' },
            { name: 'Fransar och bryn, paket', price: '390 kr' },
            { name: 'Makeup', price: '700 kr' },
            { name: 'Bröllopsmakeup', price: '1 499 kr' }
          ]
        }
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Ändringar kan ske hos salongen.'
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Hår från stolen.',
      lead: 'Klippningar, färger och styles. Fler bilder finns på Instagram.',
      tint: true,
      items: [
        { name: 'har-1', w: 1200, h: 751, alt: 'Långt brunt, vågigt hår hos Klippstugan', caption: 'Långt och vågigt', ratio: '4 / 3' },
        { name: 'har-2', w: 1200, h: 751, alt: 'Långt, lockat ljusblont hår utomhus efter besök hos Klippstugan', caption: 'Varma toner', ratio: '4 / 3' },
        { name: 'har-3', w: 1200, h: 750, alt: 'Kort blont hår bakifrån hos Klippstugan', caption: 'Kort och blont', ratio: '4 / 3' },
        { name: 'har-4', w: 1200, h: 750, alt: 'Blont hår med ljusa slingor hos Klippstugan', caption: 'Slingor', ratio: '4 / 3' },
        { name: 'har-5', w: 776, h: 485, alt: 'Brunett med makeup hos Klippstugan', caption: 'Makeup', ratio: '4 / 3' },
        { name: 'har-6', w: 1200, h: 750, alt: 'Kort herrklippning bakifrån hos Klippstugan', caption: 'Herrklippning', ratio: '4 / 3' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/frisorzina/" target="_blank" rel="noopener noreferrer">@frisorzina<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Boka tid hos Zina.',
      cards: [
        { title: 'Erfarenhet', text: 'Zina har 24 år i yrket.' },
        { title: 'Öppettider', text: 'Mån–fre 10–19, lör 11–18 och sön 12–18 enligt Bokadirekt.' },
        { title: 'Boka tid', text: 'Boka klippning, färg eller makeup via Bokadirekt.' }
      ]
    },
    cta: { title: 'Boka din tid hos Klippstugan.', text: 'Välj tjänst och tid i Bokadirekt. Undrar du över något? Ring 073-028 08 11.', label: 'Boka tid', href: 'https://www.bokadirekt.se/places/klippstugan-zina-frisor-47197', external: true },
    variant: 'dots',
    deco: '✂'
  },
  {
    slug: 'tarees-barbershop',
    key: 'tarees',
    name: 'TAREES BARBERSHOP',
    type: 'HairSalon',
    kind: 'Barbershop',
    title: 'Tarees Barbershop – klippning och skägg på Folkungagatan',
    description:
      'Tarees Barbershop på Folkungagatan 5A i Örebro. Klippning, fade, skäggtrimning och rakar. Se priser och boka tid via Bokadirekt.',
    footerTagline: 'Barbershop på Folkungagatan 5A i Örebro. Klippning, skägg och rakar.',
    directions: 'Ligger på Folkungagatan 5A i Örebro. Gatuparkering i området och bussar i närheten.',
    phoneLabel: '076-225 52 55',
    phoneHref: 'tel:+46762255255',
    street: 'Folkungagatan 5A',
    postal: '703 42',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–ons', time: '11–18' },
      { day: 'Tors–fre', time: '11–20' },
      { day: 'Lördag', time: '11–18' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt.',
    instagram: undefined,
    links: [
      { label: 'Bokning', text: 'Boka tid på Bokadirekt', href: 'https://www.bokadirekt.se/places/tarees-barbershop-138570' }
    ],
    fonts: { display: 'Big Shoulders Display', body: 'IBM Plex Sans' },
    displayWeight: 800,
    displayTrack: '0em',
    logo: { w: 195, h: 200 },
    logoH: 46,
    brandSize: 'clamp(1.3rem,4.4vw,1.75rem)',
    brandCase: 'uppercase',
    theme: {
      paper: '#f1eee6',
      paper2: '#e3dfd2',
      card: '#fffdf8',
      ink: '#101010',
      ink2: '#2b2b2b',
      muted: '#5c5a54',
      accent: '#101010',
      accent2: '#f5d547',
      accent3: '#e9e4d5',
      heroBg: '#101010',
      heroInk: '#f1eee6',
      heroHl: '#f5d547',
      heroMuted: '#cfcbc0',
      frameBorder: '#f5d547',
      frameShadow: '#3a3a3a',
      stickerBg: '#f5d547',
      stickerInk: '#101010',
      tickBg: '#f5d547',
      tickInk: '#101010',
      tickStar: '#101010',
      ctaBg: '#f5d547',
      ctaInk: '#101010',
      footerBg: '#101010',
      footerMuted: '#cfcbc0'
    },
    badge: { num: '5,0', strong: 'av 5 på Bokadirekt', small: '5 betyg' },
    hero: {
      eyebrow: 'Folkungagatan 5A · Örebro',
      titleHtml: 'Barbershop med <span class="nb-hl">fokus på detaljer.</span>',
      lead:
        'Tarees Barbershop på Folkungagatan 5A. Klippning, fade, skäggtrimning och rakar. Tareq tar emot i lugn och trevlig miljö.',
      chips: ['Fade', 'Klippning', 'Skägg'],
      sticker: 'Tareq',
      image: { name: 'hero', w: 1242, h: 776, alt: 'Kund med fade sittande i stolen hos Tarees Barbershop' },
      ratio: '4 / 3'
    },
    ticker: ['Klippning', 'Fade', 'Skäggtrimning', 'Rakning', 'Barnklippning'],
    about: {
      kicker: 'Om Tarees Barbershop',
      title: 'Stolen, saxen och Tareq.',
      paras: [
        'Tarees Barbershop ligger på Folkungagatan 5A i Örebro. Tareq är barberaren bakom stolen och tar emot för klippning, fade, skäggtrimning och rakning.',
        'Boka tid via Bokadirekt. Salongen har 5,0 av 5 i betyg på Bokadirekt.'
      ],
      image: { name: 'salong', w: 768, h: 1365, alt: 'Barbershopsstolen och spegeln hos Tarees Barbershop' },
      sticker: 'Folkungagatan 5A'
    },
    offer: {
      id: 'priser',
      kicker: 'Priser',
      title: 'Priser för hår och skägg.',
      lead: 'Klippning, skägg och favoriten kombinerad.',
      mode: 'prices',
      prices: [
        {
          title: 'Klippning',
          tone: 'accent',
          items: [
            { name: 'Klippning, kort hår', price: '299 kr' },
            { name: 'Klippning, långt hår', price: '349 kr' },
            { name: 'Hårklippning barn', price: '249 kr' },
            { name: 'Student eller pensionär', price: '249 kr' }
          ]
        },
        {
          title: 'Skägg och kombination',
          tone: '',
          items: [
            { name: 'Skäggtrimning', price: '199 kr' },
            { name: 'Hår- och skäggklippning', price: '399 kr' }
          ]
        }
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Ändringar kan ske hos salongen.'
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Klippningar från stolen.',
      lead: 'Fade, skägg och färdiga resultat.',
      tint: true,
      items: [
        { name: 'klippning-1', w: 1170, h: 731, alt: 'Barberare klipper kund hos Tarees Barbershop', caption: 'I stolen', ratio: '4 / 3' },
        { name: 'klippning-2', w: 600, h: 375, alt: 'Salongsinteriör hos Tarees Barbershop', caption: 'Salongen', ratio: '4 / 3' },
        { name: 'klippning-3', w: 768, h: 1365, alt: 'Kund med gul cape efter klippning hos Tarees Barbershop', caption: 'Klippt', ratio: '3 / 4' }
      ]
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Boka tid.',
      cards: [
        { title: 'Boka tid', text: 'Boka klippning, skäggtrimning eller kombinationen via Bokadirekt.' },
        { title: 'Öppettider', text: 'Mån–ons 11–18, tors–fre 11–20 och lör 11–18.' },
        { title: 'Priser', text: 'Klippning från 299 kr och hår med skägg för 399 kr.' }
      ]
    },
    cta: { title: 'Boka din tid hos Tarees Barbershop.', text: 'Välj tjänst och tid i Bokadirekt. Undrar du över något? Ring 076-225 52 55.', label: 'Boka tid', href: 'https://www.bokadirekt.se/places/tarees-barbershop-138570', external: true },
    variant: 'stripe',
    deco: '✂'
  },
  {
    slug: 'diyar-barbershop',
    key: 'diyar',
    name: 'Diyar barbershop',
    type: 'HairSalon',
    kind: 'Barbershop',
    title: 'Diyar barbershop – fade, klippning och skägg på Rudbecksgatan',
    description:
      'Diyar barbershop på Rudbecksgatan 133 i Örebro. Klippning, fade, skäggtrimning och rakning. Se priser, bilder och boka tid via Bokadirekt.',
    footerTagline: 'Barbershop på Rudbecksgatan 133 i Örebro. Klippning, fade och skägg.',
    directions: 'Ligger på Rudbecksgatan 133 i Örebro. Gatuparkering i området och bussar längs gatan.',
    phoneLabel: '076-006 83 82',
    phoneHref: 'tel:+46760068382',
    street: 'Rudbecksgatan 133',
    postal: '702 80',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10–18' },
      { day: 'Lördag', time: '10–15' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt.',
    instagram: { label: 'Diyar barbershop på Instagram', href: 'https://www.instagram.com/barbershopdiyar/' },
    links: [
      { label: 'Bokning', text: 'Boka tid på Bokadirekt', href: 'https://www.bokadirekt.se/places/diyar-barbershop-133140' },
      { label: 'Instagram', text: '@barbershopdiyar', href: 'https://www.instagram.com/barbershopdiyar/' }
    ],
    fonts: { display: 'Big Shoulders Display', body: 'IBM Plex Sans' },
    displayWeight: 800,
    displayTrack: '0.005em',
    logo: { w: 277, h: 200 },
    logoH: 42,
    theme: {
      paper: '#f2f0e8',
      paper2: '#e3e1d6',
      card: '#fffdf8',
      ink: '#0e1320',
      ink2: '#25304a',
      muted: '#566076',
      accent: '#1f3a8a',
      accent2: '#e0b23a',
      accent3: '#e4e2d2',
      heroBg: '#12224a',
      heroInk: '#f2f0e8',
      heroHl: '#e0b23a',
      heroMuted: '#c9d0e2',
      frameBorder: '#e0b23a',
      frameShadow: '#060a14',
      stickerBg: '#e0b23a',
      stickerInk: '#0e1320',
      tickBg: '#e0b23a',
      tickInk: '#0e1320',
      tickStar: '#1f3a8a',
      ctaBg: '#e0b23a',
      ctaInk: '#0e1320',
      footerBg: '#0a1020',
      footerMuted: '#c9d0e2'
    },
    badge: { num: '5,0', strong: 'av 5 på Bokadirekt', small: '375 betyg' },
    hero: {
      eyebrow: 'Rudbecksgatan 133 · Örebro',
      titleHtml: 'Fade, klippning och skägg i <span class="nb-hl">Örebro.</span>',
      lead:
        'Diyar barbershop på Rudbecksgatan 133. Klippning, fade, skäggtrimning och rakning. Boka tid hos Diyar eller Ibrahim via Bokadirekt.',
      chips: ['Fade', 'Skägg', 'Rakning'],
      sticker: 'Rudbecksgatan 133',
      image: { name: 'hero', w: 1400, h: 875, alt: 'Kund med fade från sidan hos Diyar barbershop' },
      ratio: '4 / 3'
    },
    ticker: ['Fade', 'Klippning', 'Skäggtrimning', 'Rakning', 'Barnklippning'],
    about: {
      kicker: 'Om Diyar barbershop',
      title: 'Stil, precision och skägg.',
      paras: [
        'Diyar barbershop ligger på Rudbecksgatan 133 i Örebro. Diyar och Ibrahim tar emot för klippning, fade, skäggtrimning och rakning.',
        'Salongen har 5,0 av 5 i betyg på Bokadirekt med 375 betyg. Boka din tid online eller ring.'
      ],
      image: { name: 'salong', w: 1200, h: 750, alt: 'Salongsinteriören med stolar och speglar hos Diyar barbershop' },
      sticker: 'Fade och skägg'
    },
    offer: {
      id: 'priser',
      kicker: 'Priser',
      title: 'Priser för klippning och skägg.',
      lead: 'Ett urval ur prislistan. Alla tjänster och lediga tider hittar du i bokningen.',
      mode: 'prices',
      prices: [
        {
          title: 'Klippning',
          tone: 'accent',
          items: [
            { name: 'Klippning', price: '370 kr' },
            { name: 'Klippning och styling', price: '350 kr' },
            { name: 'Klippning, extra långt hår', price: '450 kr' },
            { name: 'Barnklippning upp till 12 år', price: '275 kr' },
            { name: 'Pensionärsklippning', price: '250 kr' }
          ]
        },
        {
          title: 'Skägg och student',
          tone: '',
          items: [
            { name: 'Skäggtrimning', price: '290 kr' },
            { name: 'Studentklippning', price: '290 kr' },
            { name: 'Student, hårklippning och skäggtrimning', price: '450 kr' }
          ]
        }
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Ändringar kan ske hos salongen.'
    },
    gallery: {
      kicker: 'Galleri',
      title: 'Fade, skägg och färdiga klippningar.',
      lead: 'Från stolen på Rudbecksgatan. Fler bilder finns på Instagram.',
      tint: true,
      items: [
        { name: 'fade', w: 1200, h: 750, alt: 'Kund med fade i stolen hos Diyar barbershop', caption: 'Fade', ratio: '4 / 3' },
        { name: 'skagg', w: 1200, h: 750, alt: 'Skäggtrimning i närbild hos Diyar barbershop', caption: 'Skägg', ratio: '4 / 3' },
        { name: 'fade-2', w: 886, h: 1182, alt: 'Kort fade från sidan hos Diyar barbershop', caption: 'Kort och skarpt', ratio: '3 / 4' },
        { name: 'portratt', w: 800, h: 674, alt: 'Kund med helskägg efter besök hos Diyar barbershop', caption: 'Helskägg', ratio: '4 / 3' },
        { name: 'butik', w: 1200, h: 749, alt: 'Entrén till Diyar barbershop på Rudbecksgatan', caption: 'Butiken', ratio: '4 / 3' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/barbershopdiyar/" target="_blank" rel="noopener noreferrer">@barbershopdiyar<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Boka tid hos Diyar eller Ibrahim.',
      cards: [
        { title: 'Boka tid', text: 'Välj barberare, tjänst och tid via Bokadirekt.' },
        { title: 'Öppettider', text: 'Mån–fre 10–18 och lör 10–15. Stängt på söndag.' },
        { title: 'Betyg', text: '5,0 av 5 i betyg på Bokadirekt med 375 betyg.' }
      ]
    },
    cta: { title: 'Boka din tid hos Diyar barbershop.', text: 'Välj tjänst och tid i Bokadirekt. Undrar du över något? Ring 076-006 83 82.', label: 'Boka tid', href: 'https://www.bokadirekt.se/places/diyar-barbershop-133140', external: true },
    variant: 'block',
    deco: '✦'
  },
  {
    slug: 'piercing-orebro',
    key: 'piercing',
    name: 'Piercing Örebro',
    type: 'LocalBusiness',
    kind: 'Piercingstudio och smyckesbutik',
    title: 'Piercing Örebro – studio och smyckesbutik på Norrgatan',
    description:
      'Piercing Örebro på Norrgatan 31C. Fullständig piercingstudio och smyckesbutik med över 20 års erfarenhet. Se priser, regler och boka tid.',
    footerTagline: 'Piercingstudio och smyckesbutik på Norrgatan 31C i Örebro.',
    directions: 'Ligger på Norrgatan 31C i centrala Örebro. Nära bussar och parkeringshus.',
    phoneLabel: '072-441 40 42',
    phoneHref: 'tel:+46724414042',
    street: 'Norrgatan 31C',
    postal: '703 56',
    locality: 'Örebro',
    hours: [
      { day: 'Måndag', time: 'Stängt' },
      { day: 'Tisdag', time: '12–16.30' },
      { day: 'Onsdag', time: '12–16.30' },
      { day: 'Torsdag', time: '14–18' },
      { day: 'Fredag', time: '12–18' },
      { day: 'Lördag', time: 'Stängt' },
      { day: 'Söndag', time: '12–16.30' }
    ],
    hoursNote: 'Tider enligt Google, december 2026. Se boka.se för aktuella tider.',
    instagram: { label: 'Piercing Örebro på Instagram', href: 'https://www.instagram.com/piercingorebro/' },
    links: [
      { label: 'Bokning', text: 'Boka tid på boka.se', href: 'https://boka.se/piercingorebro' },
      { label: 'Instagram', text: '@piercingorebro', href: 'https://www.instagram.com/piercingorebro/' },
      { label: 'Facebook', text: 'Piercing Örebro på Facebook', href: 'https://www.facebook.com/orebropiercing' }
    ],
    fonts: { display: 'Big Shoulders Display', body: 'IBM Plex Sans' },
    displayWeight: 800,
    displayTrack: '0.01em',
    logo: { w: 200, h: 200 },
    logoH: 48,
    brandSize: 'clamp(1.3rem,4.4vw,1.72rem)',
    brandCase: 'uppercase',
    theme: {
      paper: '#edeae2',
      paper2: '#dfdbd0',
      card: '#fffdf7',
      ink: '#0b0b0b',
      ink2: '#2b2b2b',
      muted: '#5a5750',
      accent: '#0b0b0b',
      accent2: '#b8ff3d',
      accent3: '#e6e2d6',
      heroBg: '#b8ff3d',
      heroInk: '#0b0b0b',
      heroHl: '#0b0b0b',
      heroMuted: '#232323',
      frameBorder: '#0b0b0b',
      frameShadow: '#0b0b0b',
      stickerBg: '#0b0b0b',
      stickerInk: '#b8ff3d',
      tickBg: '#0b0b0b',
      tickInk: '#edeae2',
      tickStar: '#b8ff3d',
      ctaBg: '#b8ff3d',
      ctaInk: '#0b0b0b',
      footerBg: '#0b0b0b',
      footerMuted: '#d8d4c9'
    },
    badge: { num: '4,9', strong: 'av 5 på boka.se', small: '566 betyg' },
    hero: {
      eyebrow: 'Norrgatan 31C · Örebro',
      titleHtml: 'Piercing och smycken med <span class="nb-hl">20 års erfarenhet.</span>',
      lead:
        'Piercing Örebro på Norrgatan 31C. Fullständig piercingstudio och smyckesbutik med över 20 års erfarenhet i branschen.',
      chips: ['Piercing', 'Smycken', 'Åldersgräns 18 år'],
      sticker: 'Sedan 20 år tillbaka',
      image: { name: 'hero', w: 640, h: 640, alt: 'Smycken i väggmontret hos Piercing Örebro' },
      ratio: '1 / 1'
    },
    ticker: ['Daith', 'Helix', 'Industrial', 'Smycken', 'Piercing'],
    about: {
      kicker: 'Om Piercing Örebro',
      title: 'Studio och butik sedan 20 år.',
      paras: [
        'Piercing Örebro är en fullständig piercingstudio och smyckesbutik på Norrgatan 31C. Verksamheten har över 20 års branscherfarenhet och utför piercingar med säkerhet och hygien i fokus.',
        'I butiken finns piercingsmycken av hög kvalitet. Studion använder inte piercingpistoler. Den som är under 18 år måste komma i sällskap med en vårdnadshavare som visar legitimation.'
      ]
    },
    offer: {
      id: 'priser',
      kicker: 'Priser',
      title: 'Utvalda piercingar och priser.',
      lead: 'Här är tre priser från bokningen. Fler piercingar och priser finns hos boka.se.',
      mode: 'prices',
      prices: [
        {
          title: 'Piercing',
          tone: 'accent',
          items: [
            { name: 'Daith', price: '650 kr' },
            { name: 'Helix', price: '575 kr' },
            { name: 'Industrial', price: '750 kr' }
          ]
        }
      ],
      note: 'Priser enligt boka.se, december 2026. Fler piercingar, priser och smycken finns i bokningen och i butiken.'
    },
    gallery: {
      kicker: 'Från studion',
      title: 'Säkerhet och kunskap.',
      lead: 'Två bilder från Piercing Örebro och deras bokning.',
      tint: true,
      items: [
        { name: 'info-1', w: 256, h: 256, alt: 'Informationsbild från Piercing Örebro om säker piercing', caption: 'Säkerhet i studion', ratio: '1 / 1' },
        { name: 'info-2', w: 256, h: 256, alt: 'Informationsbild från Piercing Örebro om piercingpistoler', caption: 'Inga piercingpistoler', ratio: '1 / 1' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/piercingorebro/" target="_blank" rel="noopener noreferrer">@piercingorebro<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta',
      title: 'Ålder, betalning och bokning.',
      cards: [
        { title: 'Åldersgräns', text: '18-årsgräns. Är du under 18 år måste en vårdnadshavare följa med och visa legitimation.' },
        { title: 'Betalning', text: 'Kort, Swish och kontant.' },
        { title: 'Boka tid', text: 'Boka via boka.se eller ring. Dropp in gäller endast om det finns ledig tid.' }
      ]
    },
    cta: { title: 'Boka din tid hos Piercing Örebro.', text: 'Välj piercing och tid på boka.se. Undrar du över något? Ring 072-441 40 42.', label: 'Boka tid', href: 'https://boka.se/piercingorebro', external: true },
    variant: 'stripe',
    deco: '✕'
  }
];
