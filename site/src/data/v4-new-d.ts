import type { Site } from './v4-new';

export const sitesD: Site[] = [
  {
    slug: 'showcase-nails-orebro',
    key: 'showcase',
    name: 'Showcase Nails Örebro',
    type: 'NailSalon',
    kind: 'Nagelstudio',
    title: 'Showcase Nails Örebro – naglar och fransar på Järnvägsgatan',
    description:
      'Showcase Nails Örebro på Järnvägsgatan 9 i Örebro. Akryl och gele, manikyr, pedikyr och fransar. Se öppettider och boka via Bokadirekt.',
    footerTagline: 'Nagelstudio på Järnvägsgatan 9 i Örebro. Akryl, gele, manikyr och fransar.',
    directions: 'Ligger på Järnvägsgatan 9 i centrala Örebro, nära Resecentrum. Gångavstånd från tåg, buss och parkering.',
    phoneLabel: '076-305 78 89',
    phoneHref: 'tel:+46763057889',
    street: 'Järnvägsgatan 9',
    postal: '703 62',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10–19' },
      { day: 'Lördag', time: '10–16' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    links: [
      { label: 'Bokadirekt', text: 'Boka hos Showcase Nails', href: 'https://www.bokadirekt.se/places/showcase-nails-orebro-55409' }
    ],
    fonts: { display: 'Baloo 2', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#fbf0f2', paper2: '#f0dbe0', card: '#fff8f9', ink: '#28151d', ink2: '#472632', muted: '#7b5b66',
      accent: '#5b2338', accent2: '#c2517a', accent3: '#f1d7df', heroBg: '#5b2338', heroInk: '#fff2f5', heroHl: '#ffc4d4',
      heroMuted: '#eacfd7', frameBorder: '#f2a8bd', frameShadow: '#2e0e1c', stickerBg: '#f2a8bd', stickerInk: '#28151d',
      tickBg: '#8a2c4d', tickInk: '#fff2f5', tickStar: '#ffc4d4', ctaBg: '#f2a8bd', ctaInk: '#28151d', footerBg: '#211017', footerMuted: '#ecd6dc'
    },
    badge: { num: '10–19', strong: 'mån–fre', small: 'lör 10–16' },
    hero: {
      eyebrow: 'Järnvägsgatan 9 · City',
      titleHtml: 'Naglar med <span class="nb-hl">färg och form.</span>',
      lead: 'Showcase Nails Örebro på Järnvägsgatan 9. Akryl och gele, manikyr, pedikyr och fransar, med personal som har många års erfarenhet.',
      chips: ['Akryl och gele', 'Manikyr', 'Pedikyr', 'Fransar'],
      sticker: 'Järnvägsgatan 9',
      image: { name: 'hero', w: 900, h: 1200, alt: 'Händer med färgade naglar hos Showcase Nails Örebro' },
      ratio: '4 / 5'
    },
    ticker: ['Naglar', 'Akryl', 'Gele', 'Manikyr', 'Fransar'],
    about: {
      kicker: 'Om Showcase Nails',
      title: 'Nagelvård mitt i city.',
      paras: [
        'Showcase Nails Örebro ligger på Järnvägsgatan 9. Här finns akryl och gele, manikyr, pedikyr och fransar.',
        'Personalen har flera års erfarenhet och salongen beskriver sig som en plats där du ska känna dig trygg och säker.'
      ],
      image: { name: 'naglar', w: 886, h: 1182, alt: 'Hand med ljusa naglar och ring hos Showcase Nails Örebro' },
      sticker: 'Trygg nagelvård'
    },
    offer: {
      id: 'utbud', kicker: 'Behandlingar', title: 'Akryl, gele och fransar.', lead: 'Salongen har ett brett utbud av nagel- och fransbehandlingar. Aktuella priser och erbjudanden finns på Bokadirekt.',
      mode: 'cards',
      cards: [
        { title: 'Akryl och gele', tag: 'Förlängning', text: 'Nytt set eller påfyllning, i naturlig, fransk eller färgad stil.' },
        { title: 'Manikyr', tag: 'Händer', text: 'Manikyr och gellack för händer.' },
        { title: 'Pedikyr', tag: 'Fötter', text: 'Fotvård och pedikyr.' },
        { title: 'Fransar', tag: 'Singel, mix och volym', text: 'Fransförlängning i flera modeller.' }
      ],
      note: 'Priser och erbjudanden kan variera. Se <a class="text-link" href="https://www.bokadirekt.se/places/showcase-nails-orebro-55409" target="_blank" rel="noopener noreferrer">Bokadirekt<span class="sr"> (öppnas i ny flik)</span></a> för aktuell lista.'
    },
    gallery: {
      kicker: 'Från salongen', title: 'Naglar i olika stilar.', lead: 'Fem bilder från Showcase Nails Örebro.', tint: true,
      items: [
        { name: 'naglar-1', w: 555, h: 1200, alt: 'Blå och rosa naglar hos Showcase Nails Örebro', caption: 'Färg och mönster', ratio: '9 / 16' },
        { name: 'naglar-2', w: 915, h: 1144, alt: 'Svarta spetsnaglar hos Showcase Nails Örebro', caption: 'Svart spets', ratio: '4 / 5' },
        { name: 'naglar-3', w: 555, h: 1200, alt: 'Mönstrade naglar med rött och svart hos Showcase Nails Örebro', caption: 'Mönster', ratio: '9 / 16' },
        { name: 'naglar-4', w: 675, h: 1200, alt: 'Färgstarka naglar med orange och lila hos Showcase Nails Örebro', caption: 'Färgstarkt', ratio: '9 / 16' },
        { name: 'naglar-5', w: 915, h: 1144, alt: 'Röda och mönstrade naglar hos Showcase Nails Örebro', caption: 'Rött och mönster', ratio: '4 / 5' }
      ],
      note: 'Se fler bilder och boka tid på <a class="text-link" href="https://www.bokadirekt.se/places/showcase-nails-orebro-55409" target="_blank" rel="noopener noreferrer">Bokadirekt<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 10–19 och lör 10–16. Stängt på söndag enligt Bokadirekt.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 076-305 78 89.' },
        { title: 'Läge', text: 'Järnvägsgatan 9 i centrala Örebro, nära Resecentrum.' }
      ]
    },
    cta: { title: 'Boka en tid hos Showcase Nails.', text: 'Ring 076-305 78 89 eller boka direkt via Bokadirekt.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/showcase-nails-orebro-55409', external: true },
    variant: 'dots',
    deco: '✿'
  },
  {
    slug: 'mymy-nails',
    key: 'mymy',
    name: 'Mymy nails',
    type: 'NailSalon',
    kind: 'Nagelstudio',
    title: 'Mymy nails – naglar och pedikyr på Västra Vintergatan i Örebro',
    description:
      'Mymy nails på Västra Vintergatan 11 i Örebro. Nagelförlängning, manikyr, pedikyr och tånaglar. Se priser, öppettider och boka via Bokadirekt.',
    footerTagline: 'Nagelstudio på Västra Vintergatan 11 i Örebro. Naglar, manikyr och pedikyr.',
    directions: 'Ligger på Västra Vintergatan 11 i Örebro. Nära buss och gatuparkering i området.',
    phoneLabel: '076-288 98 77',
    phoneHref: 'tel:+46762889877',
    street: 'Västra Vintergatan 11',
    postal: '703 44',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10–18' },
      { day: 'Lör–sön', time: '10–16' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    instagram: { label: 'Mymy nails på Instagram', href: 'https://www.instagram.com/mymynails89/' },
    links: [
      { label: 'Instagram', text: '@mymynails89', href: 'https://www.instagram.com/mymynails89/' },
      { label: 'Bokadirekt', text: 'Boka hos Mymy nails', href: 'https://www.bokadirekt.se/places/mymy-nails-133648' }
    ],
    fonts: { display: 'Bodoni Moda', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#fbf1ef', paper2: '#f0dedb', card: '#fff8f7', ink: '#2c161a', ink2: '#4a282e', muted: '#7c5f64',
      accent: '#8a2f3f', accent2: '#c98a5e', accent3: '#f0ddd8', heroBg: '#8a2f3f', heroInk: '#fff5f2', heroHl: '#ffd0c2',
      heroMuted: '#ecd2d2', frameBorder: '#e7b98b', frameShadow: '#4a121d', stickerBg: '#e7b98b', stickerInk: '#2c161a',
      tickBg: '#6d2a3a', tickInk: '#fff5f2', tickStar: '#ffd0c2', ctaBg: '#e7b98b', ctaInk: '#2c161a', footerBg: '#221114', footerMuted: '#ecd7d8'
    },
    badge: { num: '5,0', strong: 'av 5 på Bokadirekt', small: '24 omdömen' },
    hero: {
      eyebrow: 'Västra Vintergatan 11 · Örebro',
      titleHtml: 'Naglar som <span class="nb-hl">håller.</span>',
      lead: 'Mymy nails på Västra Vintergatan 11. Nagelförlängning, manikyr, pedikyr och tånaglar, med öppet alla dagar.',
      chips: ['Nagelförlängning', 'Manikyr', 'Pedikyr', 'Tånaglar'],
      sticker: 'Västra Vintergatan 11',
      image: { name: 'hero', w: 1200, h: 926, alt: 'Händer med röda naglar och guldringar hos Mymy nails' },
      ratio: '4 / 3'
    },
    ticker: ['Naglar', 'Gellack', 'Pedikyr', 'Tånaglar', 'Manikyr'],
    about: {
      kicker: 'Om Mymy nails',
      title: 'Nagelvård alla dagar.',
      paras: [
        'Mymy nails ligger på Västra Vintergatan 11 i Örebro. Här gör du nagelförlängning i gele eller akryl, manikyr och pedikyr.',
        'Salongen har 5,0 av 5 i betyg efter 24 omdömen på Bokadirekt och har öppet alla dagar i veckan.'
      ],
      image: { name: 'naglar', w: 1200, h: 1051, alt: 'Ljusa naglar med franskt mönster hos Mymy nails' },
      sticker: 'Naglar och pedikyr'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Naglar och fotvård.', lead: 'Ett urval ur prislistan. Hela listan finns på Bokadirekt.',
      mode: 'prices',
      prices: [
        { title: 'Naglar', items: [
          { name: 'Manikyr med gellack', price: '390 kr' },
          { name: 'Nagelförlängning gelé eller akryl med gellack', price: '600 kr' },
          { name: 'Påfyllning gelé eller akryl med gellack', price: '550 kr' },
          { name: 'Borttagning gelé eller akryl', price: '290 kr' }
        ]},
        { title: 'Fotvård', tone: 'soft', items: [
          { name: 'Pedikyr med gellack', price: '600 kr' },
          { name: 'Pedikyr utan gellack', price: '500 kr' },
          { name: 'Tånagelförlängning', price: '600 kr' },
          { name: 'Påfyllning tånaglarna', price: '550 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Fråga salongen om aktuella tider och tillägg.'
    },
    gallery: {
      kicker: 'Från salongen', title: 'Naglar i fokus.', lead: 'Tre bilder från Mymy nails.', tint: true,
      items: [
        { name: 'naglar-1', w: 1200, h: 950, alt: 'Långa naglar med ljus design hos Mymy nails', caption: 'Ljus design', ratio: '4 / 3' },
        { name: 'naglar-2', w: 1087, h: 1200, alt: 'Naglar med svart spetsdesign hos Mymy nails', caption: 'Spets', ratio: '9 / 10' },
        { name: 'naglar-3', w: 1200, h: 1085, alt: 'Rosa naglar med detaljer hos Mymy nails', caption: 'Rosa', ratio: '10 / 9' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/mymynails89/" target="_blank" rel="noopener noreferrer">@mymynails89<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 10–18 och lör–sön 10–16 enligt Bokadirekt.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 076-288 98 77.' },
        { title: 'Läge', text: 'Västra Vintergatan 11 i Örebro.' }
      ]
    },
    cta: { title: 'Boka en tid hos Mymy nails.', text: 'Boka via Bokadirekt eller ring 076-288 98 77.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/mymy-nails-133648', external: true },
    variant: 'ring',
    deco: '❋'
  },
  {
    slug: 'studion',
    key: 'studion',
    name: 'Studio.',
    type: 'BeautySalon',
    kind: 'Fransar, bryn, naglar och läppar',
    title: 'Studio. – fransar, bryn och naglar på Karlsdalsallén i Örebro',
    description:
      'Studio. på Karlsdalsallén 14C i Örebro. Fransar, bryn, läppar och naglar. Se priser, öppettider och boka via Bokadirekt.',
    footerTagline: 'Skönhetssalong på Karlsdalsallén 14C i Örebro. Fransar, bryn och naglar.',
    directions: 'Ligger på Karlsdalsallén 14C i Örebro. Parkering finns i anslutning till salongen.',
    phoneLabel: '070-300 77 52',
    phoneHref: 'tel:+46703007752',
    street: 'Karlsdalsallén 14C',
    postal: '702 40',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10–18' },
      { day: 'Lör–sön', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    instagram: { label: 'Studio. på Instagram', href: 'https://www.instagram.com/studion.se/' },
    links: [
      { label: 'Instagram', text: '@studion.se', href: 'https://www.instagram.com/studion.se/' },
      { label: 'Bokadirekt', text: 'Boka hos Studio.', href: 'https://www.bokadirekt.se/places/studio-59242' }
    ],
    fonts: { display: 'Jost', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '0',
    logo: { w: 266, h: 64 },
    logoH: 34,
    theme: {
      paper: '#f4efe6', paper2: '#e7dfd1', card: '#fdf9f2', ink: '#1e1b18', ink2: '#35302b', muted: '#6c645b',
      accent: '#25211f', accent2: '#b8904e', accent3: '#e9e0d2', heroBg: '#25211f', heroInk: '#f6f0e6', heroHl: '#e6c88b',
      heroMuted: '#cfc7bc', frameBorder: '#d9b36a', frameShadow: '#0f0d0c', stickerBg: '#d9b36a', stickerInk: '#1e1b18',
      tickBg: '#5f5145', tickInk: '#f6f0e6', tickStar: '#e6c88b', ctaBg: '#d9b36a', ctaInk: '#1e1b18', footerBg: '#1a1715', footerMuted: '#dad2c6'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '710 omdömen' },
    hero: {
      eyebrow: 'Karlsdalsallén 14C · Örebro',
      titleHtml: 'Fransar, bryn och <span class="nb-hl">naglar.</span>',
      lead: 'Studio. på Karlsdalsallén 14C. Fransar, bryn, läppar och naglar i en lugn salong.',
      chips: ['Fransar', 'Bryn', 'Naglar', 'Läppar'],
      sticker: 'Karlsdalsallén 14C',
      image: { name: 'hero', w: 767, h: 1200, alt: 'Ljus salong med spegel och stol hos Studio.' },
      ratio: '3 / 4'
    },
    ticker: ['Fransar', 'Bryn', 'Naglar', 'Läppar', 'Boka tid'],
    about: {
      kicker: 'Om Studio.',
      title: 'En paus för dig.',
      paras: [
        'Studio. ligger på Karlsdalsallén 14C i Örebro. Här finns fransar, bryn, läppar, makeup och naglar.',
        'Salongen har 4,9 av 5 i betyg efter 710 omdömen på Bokadirekt. Boka tid online och kom osminkad till behandlingen.'
      ],
      image: { name: 'skylt', w: 1064, h: 1200, alt: 'Skylten Studio. med blommor framför hos Studio.' },
      sticker: 'Fransar och bryn'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Fransar, bryn och naglar.', lead: 'Ett urval ur prislistan. Hela listan finns på Bokadirekt.',
      mode: 'prices',
      prices: [
        { title: 'Fransar och bryn', items: [
          { name: 'Lash lift inkl. keratin', price: '1045 kr' },
          { name: 'Brow lift inkl. keratin', price: '945 kr' },
          { name: 'BrowStay', price: '750 kr' },
          { name: 'Kombo lash lift och browstay', price: '1545 kr' },
          { name: 'Färg och form av bryn', price: '645 kr' }
        ]},
        { title: 'Naglar', tone: 'soft', items: [
          { name: 'Nytt set förlängning gele, enkel', price: '945 kr' },
          { name: 'Nytt set förlängning gele, fransk', price: '1045 kr' },
          { name: 'Påfyllning förlängning gele, enkel', price: '795 kr' },
          { name: 'Nytt set förstärkning, enkel', price: '745 kr' }
        ]},
        { title: 'Läppar', items: [
          { name: 'Lip Blush', price: '3350 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Läs igenom informationen om varje behandling innan du bokar.'
    },
    gallery: {
      kicker: 'Från salongen', title: 'Läppar och färg.', lead: 'Bildbanken har en bild utöver hero och salong. Se fler på Instagram.', tint: true,
      items: [
        { name: 'behandling', w: 1200, h: 594, alt: 'Närbild på läppar efter behandling hos Studio.', caption: 'Läppar', ratio: '2 / 1' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/studion.se/" target="_blank" rel="noopener noreferrer">@studion.se<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 10–18 enligt Bokadirekt. Stängt lör–sön.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 070-300 77 52.' },
        { title: 'Inför besöket', text: 'Kom osminkad och undvik stark hudvård dagarna innan behandling.' }
      ]
    },
    cta: { title: 'Boka en tid hos Studio.', text: 'Boka via Bokadirekt eller ring 070-300 77 52.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/studio-59242', external: true },
    variant: 'stripe',
    deco: '●'
  },
  {
    slug: 'kenzai-beauty-clinic',
    key: 'kenzai',
    name: 'KENZAI Beauty Clinic',
    type: 'BeautySalon',
    kind: 'Hudvårdsklinik',
    title: 'KENZAI Beauty Clinic – hudvård på Termikgatan i Örebro',
    description:
      'KENZAI Beauty Clinic på Termikgatan 9 i Örebro. Ansiktsbehandlingar med Dermalogica, fransar, bryn och vaxning. Se priser och boka.',
    footerTagline: 'Hudvårdsklinik på Termikgatan 9 i Örebro. Ansiktsbehandlingar, fransar och bryn.',
    directions: 'Ligger på Termikgatan 9 i Södra Ladugårdsängen i Örebro. Parkering finns i området.',
    phoneLabel: '073-533 83 96',
    phoneHref: 'tel:+46735338396',
    street: 'Termikgatan 9',
    postal: '702 39',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10–18' },
      { day: 'Lör–sön', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    instagram: { label: 'KENZAI Beauty Clinic på Instagram', href: 'https://www.instagram.com/kenzaibeautyclinic/' },
    links: [
      { label: 'Instagram', text: '@kenzaibeautyclinic', href: 'https://www.instagram.com/kenzaibeautyclinic/' },
      { label: 'Bokadirekt', text: 'Boka hos KENZAI Beauty Clinic', href: 'https://www.bokadirekt.se/places/kenzai-beauty-clinic-48562' }
    ],
    fonts: { display: 'Bodoni Moda', body: 'Cabin' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: { w: 537, h: 200 },
    logoH: 42,
    theme: {
      paper: '#f5f1e8', paper2: '#e8e1d3', card: '#fffdf7', ink: '#222a23', ink2: '#374238', muted: '#69736a',
      accent: '#3f4f41', accent2: '#b3914f', accent3: '#eae2d4', heroBg: '#3f4f41', heroInk: '#f8f4ea', heroHl: '#e6c98f',
      heroMuted: '#d4dcd2', frameBorder: '#c9a86a', frameShadow: '#1c261d', stickerBg: '#c9a86a', stickerInk: '#222a23',
      tickBg: '#7a5a3a', tickInk: '#f8f4ea', tickStar: '#e6c98f', ctaBg: '#d8bd86', ctaInk: '#222a23', footerBg: '#1b221c', footerMuted: '#d8ded4'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '656 omdömen' },
    hero: {
      eyebrow: 'Termikgatan 9 · Örebro',
      titleHtml: 'Hudvård med <span class="nb-hl">resultat.</span>',
      lead: 'KENZAI Beauty Clinic på Termikgatan 9. Hudvårdsklinik med Dermalogica, fransar, bryn och vaxning.',
      chips: ['Dermalogica', 'Ansiktsbehandling', 'Fransar', 'Bryn'],
      sticker: 'Termikgatan 9',
      image: { name: 'hero', w: 1020, h: 638, alt: 'Närbild på ansikte med fuktig hud hos KENZAI Beauty Clinic' },
      ratio: '16 / 10'
    },
    ticker: ['Hudvård', 'Ansikte', 'Fransar', 'Bryn', 'Dermalogica'],
    about: {
      kicker: 'Om KENZAI',
      title: 'Kliniken på Södra Ladugårdsängen.',
      paras: [
        'KENZAI Beauty Clinic är den första kliniken i Södra Ladugårdsängen, på Termikgatan 9 i Örebro.',
        'Här görs ansiktsbehandlingar med varumärken som Dermalogica, Permalift och Semilac. Kliniken har 4,9 av 5 i betyg efter 656 omdömen på Bokadirekt.'
      ],
      image: { name: 'salong', w: 900, h: 1200, alt: 'Behandlingsrum med fåtölj hos KENZAI Beauty Clinic' },
      sticker: 'Hudvårdsklinik'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Ansikte, fransar och bryn.', lead: 'Ett urval ur prislistan. Hela listan finns på Bokadirekt.',
      mode: 'prices',
      prices: [
        { title: 'Ansiktsbehandlingar', items: [
          { name: 'Dermalogica PRO Calm', price: '1000 kr' },
          { name: 'Dermalogica PRO Clear', price: '1000 kr' },
          { name: 'Dermalogica PRO Bright', price: '1000 kr' },
          { name: 'Ansiktsmassage', price: '495 kr' },
          { name: 'Ansiktsmassage, 30 min', price: '495 kr', note: 'Fråga kliniken om tider' }
        ]},
        { title: 'Fransar och bryn', tone: 'soft', items: [
          { name: 'Lash Lift inkl. färg och keratin', price: '800 kr' },
          { name: 'Brow Lift inkl. färg och keratin', price: '750 kr' },
          { name: 'Kombo lash och brow lift', price: '1295 kr' },
          { name: 'Brynformning', price: '295 kr' },
          { name: 'Fransförlängning volym, nytt set', price: '1299 kr' }
        ]},
        { title: 'Hårborttagning', items: [
          { name: 'Vaxning ögonbryn', price: '299 kr' },
          { name: 'Trådning bryn', price: '309 kr' },
          { name: 'Trådning bryn inkl. färg', price: '359 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Fråga kliniken om aktuella tider och tillägg.'
    },
    gallery: {
      kicker: 'Från kliniken', title: 'Salong, team och produkter.', lead: 'Fyra bilder från KENZAI Beauty Clinic.', tint: true,
      items: [
        { name: 'terapeut', w: 820, h: 1151, alt: 'Terapeut i svart klänning på KENZAI Beauty Clinic', caption: 'Teamet', ratio: '5 / 7' },
        { name: 'produkter', w: 1200, h: 750, alt: 'Hudvårdsprodukter i hylla hos KENZAI Beauty Clinic', caption: 'Produkter', ratio: '16 / 10' },
        { name: 'skylt', w: 1200, h: 750, alt: 'Skylt med texten You look sexy today hos KENZAI Beauty Clinic', caption: 'I kliniken', ratio: '16 / 10' },
        { name: 'hylla', w: 1024, h: 1024, alt: 'Hylla med hudvårdsprodukter hos KENZAI Beauty Clinic', caption: 'Sortimentet', ratio: '1 / 1' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/kenzaibeautyclinic/" target="_blank" rel="noopener noreferrer">@kenzaibeautyclinic<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 10–18 enligt Bokadirekt. Stängt lör–sön.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 073-533 83 96.' },
        { title: 'Läge', text: 'Termikgatan 9 i Södra Ladugårdsängen i Örebro.' }
      ]
    },
    cta: { title: 'Boka en tid hos KENZAI.', text: 'Boka via Bokadirekt eller ring 073-533 83 96.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/kenzai-beauty-clinic-48562', external: true },
    variant: 'block',
    deco: '✦'
  },
  {
    slug: 'beauty-by-s',
    key: 'beautybys',
    name: 'Beauty By S',
    type: 'BeautySalon',
    kind: 'Hudvård, spa och massage',
    title: 'Beauty By S – hudvård och spa på Rudbecksgatan i Örebro',
    description:
      'Beauty By S på Rudbecksgatan 52F i Örebro. Kemisk peeling, microneedling, PRX-T33, spa och massage. Se priser och boka via Bokadirekt.',
    footerTagline: 'Hudvård, spa och massage på Rudbecksgatan 52F i Örebro.',
    directions: 'Ligger på Rudbecksgatan 52F i Örebro, söder om centrum. Nära buss och gatuparkering.',
    phoneLabel: '072-363 79 41',
    phoneHref: 'tel:+46723637941',
    street: 'Rudbecksgatan 52F',
    postal: '702 23',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '13–18:30' },
      { day: 'Lördag', time: '11–17' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    instagram: { label: 'Beauty By S på Instagram', href: 'https://www.instagram.com/beauty.spa.2022/' },
    links: [
      { label: 'Instagram', text: '@beauty.spa.2022', href: 'https://www.instagram.com/beauty.spa.2022/' },
      { label: 'Bokadirekt', text: 'Boka hos Beauty By S', href: 'https://www.bokadirekt.se/places/beauty-by-s-49545' }
    ],
    fonts: { display: 'Big Shoulders Display', body: 'Asap' },
    displayWeight: 800,
    displayTrack: '0.01em',
    logo: { w: 129, h: 200 },
    logoH: 46,
    theme: {
      paper: '#f4efe6', paper2: '#e7dfd2', card: '#fbf7f0', ink: '#1c1b19', ink2: '#34312d', muted: '#6d6861',
      accent: '#1c1c1c', accent2: '#b78d4c', accent3: '#e8e0d2', heroBg: '#1c1c1c', heroInk: '#f7f1e6', heroHl: '#e0b977',
      heroMuted: '#c9c4ba', frameBorder: '#d0a35c', frameShadow: '#0a0a0a', stickerBg: '#d0a35c', stickerInk: '#1c1b19',
      tickBg: '#5c4632', tickInk: '#f7f1e6', tickStar: '#e0b977', ctaBg: '#d0a35c', ctaInk: '#1c1b19', footerBg: '#171615', footerMuted: '#d6d0c6'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '543 omdömen' },
    hero: {
      eyebrow: 'Rudbecksgatan 52F · Örebro',
      titleHtml: 'Hudvård och spa <span class="nb-hl">för alla.</span>',
      lead: 'Beauty By S på Rudbecksgatan 52F. Hudvård, spa, massage och behandlingar av hud, fransar och fot.',
      chips: ['Hudvård', 'Spa', 'Massage', 'PRX-T33'],
      sticker: 'Rudbecksgatan 52F',
      image: { name: 'hero', w: 940, h: 788, alt: 'Porträtt av salongens grundare hos Beauty By S' },
      ratio: '5 / 4'
    },
    ticker: ['Hudvård', 'Spa', 'Massage', 'Peeling', 'Microneedling'],
    about: {
      kicker: 'Om Beauty By S',
      title: 'Lugn och lyx i vardagen.',
      paras: [
        'Beauty By S ligger på Rudbecksgatan 52F i Örebro. Salongen erbjuder hudvård, spa, massage och kostrådgivning.',
        'Här finns behandlingar för ansikte, fransar, bryn och fötter. Salongen har 4,9 av 5 i betyg efter 543 omdömen på Bokadirekt.'
      ],
      image: { name: 'massage', w: 1024, h: 1024, alt: 'Massagebehandling hos Beauty By S' },
      sticker: 'Hudvård och spa'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Hudvård och behandlingar.', lead: 'Ett urval ur prislistan. Hela listan finns på Bokadirekt.',
      mode: 'prices',
      prices: [
        { title: 'Kemisk peeling och microneedling', items: [
          { name: 'Kemisk peeling och microneedling, full face', price: '2195 kr' },
          { name: 'Kemisk peeling och microneedling, face och hals', price: '2699 kr' },
          { name: 'Kemisk peeling och microneedling, face, hals och dekolletage', price: '3399 kr' }
        ]},
        { title: 'PRX-T33', tone: 'soft', items: [
          { name: 'PRX-T33 face, 50–60 min', price: '1995 kr' },
          { name: 'Microneedling med PRX-T33, ansikte', price: '2890 kr' },
          { name: 'PRX-T33 full face och hals, 60–80 min', price: '2495 kr' },
          { name: 'PRX-T33 kur, 4 gånger', price: '5985 kr' }
        ]},
        { title: 'Kurer och lyx', items: [
          { name: 'Akne-kur, 6 gånger', price: '6995 kr' },
          { name: 'Ansiktsbehandling och halvkroppsmassage', price: '1999 kr' },
          { name: 'Spa-pedikyr med lack', price: '999 kr' },
          { name: 'Färgning av fransar och ögonbryn', price: '550 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Fråga salongen om aktuella tider och vad som passar din hud.'
    },
    gallery: {
      kicker: 'Från salongen', title: 'Behandlingar och resultat.', lead: 'Fem bilder från Beauty By S.', tint: true,
      items: [
        { name: 'resultat', w: 1200, h: 1123, alt: 'Före och efter behandling av huden hos Beauty By S', caption: 'Före och efter', ratio: '1 / 1' },
        { name: 'behandling', w: 960, h: 960, alt: 'Behandling av ansikte med handskar hos Beauty By S', caption: 'Behandling', ratio: '1 / 1' },
        { name: 'produkt', w: 885, h: 1184, alt: 'Hudvårdsprodukt från Dr Belter hos Beauty By S', caption: 'Produkter', ratio: '3 / 4' },
        { name: 'produkter', w: 302, h: 403, alt: 'Behandlingsprodukter uppställda hos Beauty By S', caption: 'I salongen', ratio: '3 / 4' },
        { name: 'akne', w: 461, h: 403, alt: 'Behandling mot akne hos Beauty By S', caption: 'Aknebehandling', ratio: '4 / 3' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/beauty.spa.2022/" target="_blank" rel="noopener noreferrer">@beauty.spa.2022<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 13–18:30 och lör 11–17 enligt Bokadirekt. Stängt på söndag.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 072-363 79 41.' },
        { title: 'Läge', text: 'Rudbecksgatan 52F i Örebro.' }
      ]
    },
    cta: { title: 'Boka en tid hos Beauty By S.', text: 'Boka via Bokadirekt eller ring 072-363 79 41.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/beauty-by-s-49545', external: true },
    variant: 'wave',
    deco: '◆'
  },
  {
    slug: 'setara-beauty-bar',
    key: 'setara',
    name: 'Setara Beauty Bar',
    type: 'BeautySalon',
    kind: 'Fransar, bryn och hudvård',
    title: 'Setara Beauty Bar – fransar, bryn och hudvård i Örebro',
    description:
      'Setara Beauty Bar på Köpmangatan 49 i Örebro. Lash lift, brow lift, ansiktsbehandling, kemisk peeling och öronhåltagning. Se priser och boka.',
    footerTagline: 'Skönhetsbar på Köpmangatan 49 i Örebro. Fransar, bryn och hudvård.',
    directions: 'Ligger på Köpmangatan 49 i Örebro, i stadskärnan. Gångavstånd från Stortorget och parkering i city.',
    phoneLabel: '076-763 19 95',
    phoneHref: 'tel:+46767631995',
    street: 'Köpmangatan 49',
    postal: '702 23',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10–20' },
      { day: 'Lördag', time: '11–20' },
      { day: 'Söndag', time: '11–18' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    instagram: { label: 'Setara Beauty Bar på Instagram', href: 'https://www.instagram.com/setarabeautybar/' },
    links: [
      { label: 'Instagram', text: '@setarabeautybar', href: 'https://www.instagram.com/setarabeautybar/' },
      { label: 'Bokadirekt', text: 'Boka hos Setara Beauty Bar', href: 'https://www.bokadirekt.se/places/setara-beauty-bar-55601' }
    ],
    fonts: { display: 'Bree Serif', body: 'Jost' },
    displayWeight: 400,
    displayTrack: '-0.01em',
    logo: { w: 474, h: 200 },
    logoH: 42,
    theme: {
      paper: '#f8f2e9', paper2: '#ecdfd0', card: '#fffaf2', ink: '#2a1e17', ink2: '#443327', muted: '#7a6757',
      accent: '#7c5f4a', accent2: '#c59158', accent3: '#eddfd0', heroBg: '#7c5f4a', heroInk: '#fbf5ec', heroHl: '#f6d3a7',
      heroMuted: '#e9d6c9', frameBorder: '#e2bd85', frameShadow: '#3b2a1e', stickerBg: '#e2bd85', stickerInk: '#2a1e17',
      tickBg: '#4f3c30', tickInk: '#fbf5ec', tickStar: '#f6d3a7', ctaBg: '#e2bd85', ctaInk: '#2a1e17', footerBg: '#231913', footerMuted: '#e7d7c8'
    },
    badge: { num: '4,8', strong: 'av 5 på Bokadirekt', small: '138 omdömen' },
    hero: {
      eyebrow: 'Köpmangatan 49 · Örebro',
      titleHtml: 'Bryn och fransar <span class="nb-hl">i fokus.</span>',
      lead: 'Setara Beauty Bar på Köpmangatan 49. Lash lift, brow lift, ansiktsbehandling och kemisk peeling.',
      chips: ['Bryn', 'Fransar', 'Ansiktsbehandling', 'Peeling'],
      sticker: 'Köpmangatan 49',
      image: { name: 'hero', w: 1080, h: 1080, alt: 'Närbild på ögonbryn och fransar hos Setara Beauty Bar' },
      ratio: '1 / 1'
    },
    ticker: ['Bryn', 'Fransar', 'Hudvård', 'Peeling', 'Öronhåltagning'],
    about: {
      kicker: 'Om Setara Beauty Bar',
      title: 'Skönhet med precision.',
      paras: [
        'Setara Beauty Bar ligger på Köpmangatan 49 i Örebro. Här finns behandlingar för bryn, fransar, ansikte och hud.',
        'Salongen har 4,8 av 5 i betyg efter 138 omdömen på Bokadirekt. Betalning sker med Swish på plats, Apple Pay eller Qliro vid bokning.'
      ],
      image: { name: 'ansikte', w: 1200, h: 750, alt: 'Närbild på hud i ansiktet hos Setara Beauty Bar' },
      sticker: 'Fransar och bryn'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Bryn, fransar och hud.', lead: 'Ett urval ur prislistan. Hela listan finns på Bokadirekt.',
      mode: 'prices',
      prices: [
        { title: 'Fransar och bryn', items: [
          { name: 'Lash Lift och Brow Lift Combo', price: '950 kr' },
          { name: 'Brow Lift inkl. brynfärgning och formning', price: '699 kr' },
          { name: 'Lash lift inkl. färgning', price: '699 kr' },
          { name: 'Färgning av fransar och bryn samt formning', price: '449 kr' },
          { name: 'Halal Brows, henna bryn', price: '750 kr' }
        ]},
        { title: 'Ansiktsbehandling', tone: 'soft', items: [
          { name: 'Klassisk ansiktsbehandling med huvudmassage', price: '999 kr' },
          { name: 'Refined Beauty Boost, lash och brow lift plus 30 min ansiktsbehandling', price: '1599 kr' },
          { name: 'Ansiktsbehandling inkl. färgning av fransar och bryn', price: '1250 kr' },
          { name: 'Klassisk ansiktsbehandling, kur 4 gånger', price: '3100 kr' }
        ]},
        { title: 'Peeling och piercing', items: [
          { name: 'Kemisk peeling acne', price: '1199 kr' },
          { name: 'BioRePeel TCA 35 procent', price: '1349 kr' },
          { name: 'Kemisk peeling pigment', price: '1199 kr' },
          { name: 'Öronhåltagning 1 hål, öronsnibb', price: '290 kr' },
          { name: 'Öronhåltagning 1 hål, helix eller brosk', price: '395 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Fråga salongen om aktuella tider och tillägg.'
    },
    gallery: {
      kicker: 'Från salongen', title: 'Fransar och bryn.', lead: 'Fyra bilder från Setara Beauty Bar.', tint: true,
      items: [
        { name: 'fransar', w: 736, h: 920, alt: 'Fransar och bryn i närbild hos Setara Beauty Bar', caption: 'Fransar', ratio: '4 / 5' },
        { name: 'bryn', w: 960, h: 1200, alt: 'Ögonbryn efter behandling hos Setara Beauty Bar', caption: 'Bryn', ratio: '4 / 5' },
        { name: 'bryn-2', w: 1200, h: 750, alt: 'Bryn och ögon i närbild hos Setara Beauty Bar', caption: 'Närbild', ratio: '16 / 10' },
        { name: 'modell', w: 552, h: 1200, alt: 'Porträtt av modell hos Setara Beauty Bar', caption: 'Resultat', ratio: '9 / 20' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/setarabeautybar/" target="_blank" rel="noopener noreferrer">@setarabeautybar<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och betalning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 10–20, lör 11–20 och sön 11–18 enligt Bokadirekt.' },
        { title: 'Betalning', text: 'Swish på plats, Apple Pay eller Qliro vid bokning.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 076-763 19 95.' }
      ]
    },
    cta: { title: 'Boka en tid hos Setara.', text: 'Boka via Bokadirekt eller ring 076-763 19 95.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/setara-beauty-bar-55601', external: true },
    variant: 'dots',
    deco: '✺'
  },
  {
    slug: 'fix-m-beauty-station',
    key: 'fixm',
    name: 'Fix M Beauty Station',
    type: 'BeautySalon',
    kind: 'Naglar, fransar och hudvård',
    title: 'Fix M Beauty Station – naglar och fransar i centrala Örebro',
    description:
      'Fix M Beauty Station på Södra Strandgatan 3 i Örebro. Naglar, gellack, pedikyr och fransar. Se priser, öppettider och boka via Bokadirekt.',
    footerTagline: 'Skönhetsstudio på Södra Strandgatan 3 i Örebro. Naglar, fransar och pedikyr.',
    directions: 'Ligger på Södra Strandgatan 3 i centrala Örebro, nära Strömmen och Stortorget.',
    phoneLabel: '076-071 01 58',
    phoneHref: 'tel:+46760710158',
    street: 'Södra Strandgatan 3',
    postal: '702 10',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10:30–19' },
      { day: 'Lör–sön', time: '10:30–14' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    instagram: { label: 'Fix M Beauty Station på Instagram', href: 'https://www.instagram.com/fixm_beauty_station/' },
    links: [
      { label: 'Instagram', text: '@fixm_beauty_station', href: 'https://www.instagram.com/fixm_beauty_station/' },
      { label: 'Bokadirekt', text: 'Boka hos Fix M Beauty Station', href: 'https://www.bokadirekt.se/places/fix-m-beauty-station-54718' }
    ],
    fonts: { display: 'Bodoni Moda', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: { w: 223, h: 200 },
    logoH: 46,
    theme: {
      paper: '#f8f1e6', paper2: '#ece1d1', card: '#fffbf3', ink: '#221d19', ink2: '#3c332b', muted: '#74685d',
      accent: '#2b2622', accent2: '#c69a58', accent3: '#eae0d1', heroBg: '#2b2622', heroInk: '#fbf3e3', heroHl: '#f0c98b',
      heroMuted: '#d5cabd', frameBorder: '#e0b56f', frameShadow: '#100d0b', stickerBg: '#e0b56f', stickerInk: '#221d19',
      tickBg: '#6f5740', tickInk: '#fbf3e3', tickStar: '#f0c98b', ctaBg: '#e0b56f', ctaInk: '#221d19', footerBg: '#1b1714', footerMuted: '#dcd2c5'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '209 omdömen' },
    hero: {
      eyebrow: 'Södra Strandgatan 3 · City',
      titleHtml: 'Naglar och fransar <span class="nb-hl">i city.</span>',
      lead: 'Fix M Beauty Station på Södra Strandgatan 3. Naglar, gellack, pedikyr och fransar, med öppet alla dagar.',
      chips: ['Naglar', 'Fransar', 'Pedikyr', 'Gellack'],
      sticker: 'Södra Strandgatan 3',
      image: { name: 'hero', w: 1200, h: 750, alt: 'Färgade naglar på händer hos Fix M Beauty Station' },
      ratio: '16 / 10'
    },
    ticker: ['Naglar', 'Fransar', 'Gellack', 'Pedikyr', 'Manikyr'],
    about: {
      kicker: 'Om Fix M Beauty Station',
      title: 'Skönhet i lugn miljö.',
      paras: [
        'Fix M Beauty Station ligger på Södra Strandgatan 3 i centrala Örebro. Här görs naglar, fransar och pedikyr.',
        'Studion har 4,9 av 5 i betyg efter 209 omdömen på Bokadirekt och har öppet alla dagar i veckan.'
      ],
      image: { name: 'spa', w: 1182, h: 886, alt: 'Spa-miljö med ljus och produkter hos Fix M Beauty Station' },
      sticker: 'Naglar och fransar'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Naglar, fransar och pedikyr.', lead: 'Ett urval ur prislistan. Hela listan finns på Bokadirekt.',
      mode: 'prices',
      prices: [
        { title: 'Händer och naglar', items: [
          { name: 'Gellack händer', price: '299 kr' },
          { name: 'Klassisk manikyr spa inkl. färg', price: '350 kr' },
          { name: 'Akrylförstärkning och gellack', price: '450 kr' },
          { name: 'Nagelförlängning nytt set akryl', price: '550 kr' }
        ]},
        { title: 'Fransar', tone: 'soft', items: [
          { name: 'Fransförlängning single', price: '750 kr' },
          { name: 'Fransförlängning wetlook', price: '850 kr' },
          { name: 'Fransförlängning wispy', price: '950 kr' },
          { name: 'Påfyllning singel, 3 veckor', price: '650 kr' }
        ]},
        { title: 'Fötter', items: [
          { name: 'Spa pedikyr inkl. färg', price: '550 kr' },
          { name: 'Gellack fötter', price: '350 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Studiorabatter finns för studenter och pensionärer, fråga vid bokning.'
    },
    gallery: {
      kicker: 'Från studion', title: 'Naglar och fransar.', lead: 'Sju bilder från Fix M Beauty Station.', tint: true,
      items: [
        { name: 'fransar', w: 1200, h: 750, alt: 'Fransförlängning i närbild hos Fix M Beauty Station', caption: 'Fransar', ratio: '16 / 10' },
        { name: 'naglar-1', w: 886, h: 1182, alt: 'Ljusa naglar med franskt mönster hos Fix M Beauty Station', caption: 'Fransk manikyr', ratio: '3 / 4' },
        { name: 'fransar-2', w: 1200, h: 750, alt: 'Öga med fransförlängning hos Fix M Beauty Station', caption: 'Fransar', ratio: '16 / 10' },
        { name: 'naglar-2', w: 1024, h: 1024, alt: 'Naglar med brunt och vitt mönster hos Fix M Beauty Station', caption: 'Mönster', ratio: '1 / 1' },
        { name: 'naglar-3', w: 886, h: 1182, alt: 'Röda naglar med mönster hos Fix M Beauty Station', caption: 'Röda', ratio: '3 / 4' },
        { name: 'naglar-4', w: 886, h: 1182, alt: 'Ljusa naglar med glitter hos Fix M Beauty Station', caption: 'Glitter', ratio: '3 / 4' },
        { name: 'naglar-5', w: 1200, h: 971, alt: 'Korta ljusa naglar hos Fix M Beauty Station', caption: 'Korta naglar', ratio: '5 / 4' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/fixm_beauty_station/" target="_blank" rel="noopener noreferrer">@fixm_beauty_station<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 10:30–19 och lör–sön 10:30–14 enligt Bokadirekt.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 076-071 01 58.' },
        { title: 'Läge', text: 'Södra Strandgatan 3 i centrala Örebro.' }
      ]
    },
    cta: { title: 'Boka en tid hos Fix M.', text: 'Boka via Bokadirekt eller ring 076-071 01 58.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/fix-m-beauty-station-54718', external: true },
    variant: 'stripe',
    deco: '✿'
  },
  {
    slug: 'evinsbeauty',
    key: 'evins',
    name: "Evin's Beauty",
    type: 'BeautySalon',
    kind: 'Fransar, löshår och bryn',
    title: "Evin's Beauty – fransar och löshår på Järnvägsgatan i Örebro",
    description:
      "Evin's Beauty på Järnvägsgatan 34 i Örebro. Fransförlängning, lash lift, brow lift och löshår. Se priser, öppettider och boka via Bokadirekt.",
    footerTagline: 'Salong på Järnvägsgatan 34 i Örebro. Fransar, löshår och bryn.',
    directions: 'Ligger på Järnvägsgatan 34 i centrala Örebro, nära Resecentrum. Gångavstånd från tåg, buss och parkering.',
    phoneLabel: '070-796 44 39',
    phoneHref: 'tel:+46707964439',
    street: 'Järnvägsgatan 34',
    postal: '703 62',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–tor', time: '8–18' },
      { day: 'Fredag', time: '8–15' },
      { day: 'Lör–sön', time: '8–14' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    instagram: { label: "Evin's Beauty på Instagram", href: 'https://www.instagram.com/evinsbeauty/' },
    links: [
      { label: 'Instagram', text: '@evinsbeauty', href: 'https://www.instagram.com/evinsbeauty/' },
      { label: 'Bokadirekt', text: "Boka hos Evin's Beauty", href: 'https://www.bokadirekt.se/places/evinsbeauty-135104' }
    ],
    fonts: { display: 'Jost', body: 'Asap' },
    displayWeight: 700,
    displayTrack: '0',
    logo: { w: 274, h: 124 },
    logoH: 40,
    theme: {
      paper: '#f6f0e9', paper2: '#e9e0d6', card: '#fdf9f3', ink: '#221f1c', ink2: '#3a3530', muted: '#736a61',
      accent: '#59514b', accent2: '#b9956f', accent3: '#e9dfd4', heroBg: '#59514b', heroInk: '#fbf5ee', heroHl: '#efd2b4',
      heroMuted: '#d8cdc3', frameBorder: '#d9b28d', frameShadow: '#2b2521', stickerBg: '#d9b28d', stickerInk: '#221f1c',
      tickBg: '#7a5c48', tickInk: '#fbf5ee', tickStar: '#efd2b4', ctaBg: '#d9b28d', ctaInk: '#221f1c', footerBg: '#1b1816', footerMuted: '#dbd2c8'
    },
    badge: { num: '5,0', strong: 'av 5 på Bokadirekt', small: '122 omdömen' },
    hero: {
      eyebrow: 'Järnvägsgatan 34 · City',
      titleHtml: 'Fransar som <span class="nb-hl">märks.</span>',
      lead: "Evin's Beauty på Järnvägsgatan 34. Fransförlängning, lash lift, brow lift och löshår.",
      chips: ['Fransar', 'Löshår', 'Bryn', 'Biomicroneedling'],
      sticker: 'Järnvägsgatan 34',
      image: { name: 'hero', w: 1200, h: 750, alt: 'Öga med långa fransar hos Evin\'s Beauty' },
      ratio: '16 / 10'
    },
    ticker: ['Fransar', 'Löshår', 'Bryn', 'Lash lift', 'Brow lift'],
    about: {
      kicker: "Om Evin's Beauty",
      title: 'Fransar och hår i fokus.',
      paras: [
        "Evin's Beauty ligger på Järnvägsgatan 34 i centrala Örebro. Salongen fokuserar på fransar, löshår och utbildning.",
        'Här finns lash lift, brow lift och certifierade fransutbildningar. Salongen har 5,0 av 5 i betyg efter 122 omdömen på Bokadirekt.'
      ],
      image: { name: 'salong', w: 1200, h: 750, alt: "Behandlingsrum hos Evin's Beauty" },
      sticker: 'Fransar och löshår'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Fransar, löshår och hudvård.', lead: 'Ett urval ur prislistan. Hela listan finns på Bokadirekt.',
      mode: 'prices',
      prices: [
        { title: 'Nytt sett fransar', items: [
          { name: 'Nytt sett singelfransar', price: '779 kr' },
          { name: 'Nytt sett volymfransar', price: '779 kr' },
          { name: 'Nytt sett mixfransar', price: '779 kr' },
          { name: 'Nytt sett designfransar', price: '900 kr' },
          { name: 'Nytt sett extrem volym', price: '879 kr' },
          { name: 'Combo nytt sett valfria fransar och browlift', price: '1350 kr' }
        ]},
        { title: 'Löshår', tone: 'soft', items: [
          { name: '100 g tejp, 45–50 cm', price: '4000 kr' },
          { name: '125 g tejp, 45–50 cm', price: '4775 kr' },
          { name: '150 g tejp, 45–50 cm', price: '5550 kr' },
          { name: 'Isättning när du tar med eget hår', price: '995 kr' }
        ]},
        { title: 'Hudvård', items: [
          { name: 'Biomicroneedling, ansikte', price: '1295 kr' },
          { name: 'Biomicroneedling, kur om 3 behandlingar', price: '3295 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Fråga salongen om aktuella tider och tillägg.'
    },
    gallery: {
      kicker: 'Från salongen', title: 'Fransar, bryn och hår.', lead: "Fyra bilder från Evin's Beauty.", tint: true,
      items: [
        { name: 'bryn', w: 414, h: 259, alt: "Bryn och öga i närbild hos Evin's Beauty", caption: 'Bryn', ratio: '16 / 10' },
        { name: 'loshar-1', w: 1200, h: 750, alt: "Löshår i vågor hos Evin's Beauty", caption: 'Löshår', ratio: '16 / 10' },
        { name: 'loshår-2', w: 1200, h: 750, alt: "Långt löshår med lockar hos Evin's Beauty", caption: 'Löshår', ratio: '16 / 10' },
        { name: 'utbildning', w: 1200, h: 750, alt: "Diplom och utbildningsbevis i salongen hos Evin's Beauty", caption: 'Utbildning', ratio: '16 / 10' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/evinsbeauty/" target="_blank" rel="noopener noreferrer">@evinsbeauty<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–tor 8–18, fre 8–15 och lör–sön 8–14 enligt Bokadirekt.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 070-796 44 39.' },
        { title: 'Läge', text: 'Järnvägsgatan 34 i centrala Örebro.' }
      ]
    },
    cta: { title: "Boka en tid hos Evin's Beauty.", text: 'Boka via Bokadirekt eller ring 070-796 44 39.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/evinsbeauty-135104', external: true },
    variant: 'ring',
    deco: '◐'
  },
  {
    slug: 'goldfinger-barber',
    key: 'goldfinger',
    name: 'Goldfinger Barber',
    type: 'HairSalon',
    kind: 'Barbershop',
    title: 'Goldfinger Barber – barbershop på Trädgårdsgatan i Örebro',
    description:
      'Goldfinger Barber på Trädgårdsgatan 3B i Örebro. Herrklippning, skin fade och skäggtrimning. Se priser, öppettider och ring.',
    footerTagline: 'Barbershop på Trädgårdsgatan 3B i Örebro. Klippning, fade och skägg.',
    directions: 'Ligger på Trädgårdsgatan 3B i centrala Örebro, nära Stortorget. Parkeringshus finns i närheten.',
    phoneLabel: '076-055 99 17',
    phoneHref: 'tel:+46760559917',
    street: 'Trädgårdsgatan 3B',
    postal: '702 12',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–lör', time: '10–18' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    instagram: { label: 'Goldfinger Barber på Instagram', href: 'https://www.instagram.com/goldfinger_barberr/' },
    links: [
      { label: 'Instagram', text: '@goldfinger_barberr', href: 'https://www.instagram.com/goldfinger_barberr/' },
      { label: 'Bokadirekt', text: 'Boka hos Goldfinger Barber', href: 'https://www.bokadirekt.se/places/goldfinger-barber-140657' }
    ],
    fonts: { display: 'Big Shoulders Display', body: 'Karla' },
    displayWeight: 800,
    displayTrack: '0.02em',
    logo: { w: 319, h: 200 },
    logoH: 48,
    brandCase: 'uppercase',
    theme: {
      paper: '#f3eee3', paper2: '#e8e0d0', card: '#fbf7ee', ink: '#171512', ink2: '#2f2b26', muted: '#6b655c',
      accent: '#151310', accent2: '#c9a251', accent3: '#e9e1d2', heroBg: '#151310', heroInk: '#f7f1e3', heroHl: '#e3bd74',
      heroMuted: '#c9c1b3', frameBorder: '#d3aa5a', frameShadow: '#050504', stickerBg: '#d3aa5a', stickerInk: '#171512',
      tickBg: '#3a332b', tickInk: '#f7f1e3', tickStar: '#e3bd74', ctaBg: '#d3aa5a', ctaInk: '#171512', footerBg: '#12100e', footerMuted: '#d2ccc0'
    },
    badge: { num: '10–18', strong: 'mån–lör', small: 'drop in eller ring' },
    hero: {
      eyebrow: 'Trädgårdsgatan 3B · City',
      titleHtml: 'Klippning med <span class="nb-hl">skarpa linjer.</span>',
      lead: 'Goldfinger Barber på Trädgårdsgatan 3B. Herrklippning, skin fade och skäggtrimning.',
      chips: ['Herrklippning', 'Skin fade', 'Skägg', 'Studentrabatt'],
      sticker: 'Trädgårdsgatan 3B',
      image: { name: 'hero', w: 1200, h: 750, alt: 'Kund med nymodig fade i stolen hos Goldfinger Barber' },
      ratio: '16 / 10'
    },
    ticker: ['Herrklippning', 'Fade', 'Skägg', 'Barbershop', 'City'],
    about: {
      kicker: 'Om Goldfinger Barber',
      title: 'Hantverk i stolen.',
      paras: [
        'Goldfinger Barber ligger på Trädgårdsgatan 3B i centrala Örebro. Här görs herrklippning, skin fade och skäggtrimning.',
        'Salongen satsar på personlig service och noga utfört arbete, från klassisk klippning till skägg och fade.'
      ],
      image: { name: 'skägg', w: 1200, h: 750, alt: 'Kund med skägg och välkammad frisyr hos Goldfinger Barber' },
      sticker: 'Barbershop'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Klippning och skägg.', lead: 'Prislistan hos Goldfinger Barber. Fråga i salongen om du vill lägga till skägg.',
      mode: 'prices',
      prices: [
        { title: 'Klippning', items: [
          { name: 'Hårklippning', price: '300 kr' },
          { name: 'Skin fade', price: '300 kr' },
          { name: 'Studentklippning', price: '220 kr' },
          { name: 'Pensionärsklippning', price: '280 kr' },
          { name: 'Barnklippning', price: '200 kr' }
        ]},
        { title: 'Skägg och kombo', tone: 'soft', items: [
          { name: 'Skäggtrimning', price: '200 kr' },
          { name: 'Hårklippning och skäggtrimning', price: '350 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Ring för lediga tider.'
    },
    gallery: {
      kicker: 'Från salongen', title: 'Fade i fokus.', lead: 'Bildbanken har en bild utöver hero och porträtt. Se fler på Instagram.', tint: true,
      items: [
        { name: 'fade', w: 1200, h: 750, alt: 'Kund med fade och mörkt hår hos Goldfinger Barber', caption: 'Fade', ratio: '16 / 10' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/goldfinger_barberr/" target="_blank" rel="noopener noreferrer">@goldfinger_barberr<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–lör 10–18 enligt Bokadirekt. Stängt på söndag.' },
        { title: 'Boka tid', text: 'Ring 076-055 99 17 eller boka via Bokadirekt.' },
        { title: 'Läge', text: 'Trädgårdsgatan 3B i centrala Örebro.' }
      ]
    },
    cta: { title: 'Boka en tid hos Goldfinger Barber.', text: 'Ring 076-055 99 17 eller boka via Bokadirekt.', label: 'Ring Goldfinger Barber', href: 'tel:+46760559917' },
    variant: 'block',
    deco: '✦'
  },
  {
    slug: 'ab-barbershop-vaster',
    key: 'abbarber',
    name: 'AB Barbershop Väster',
    type: 'HairSalon',
    kind: 'Barbershop',
    title: 'AB Barbershop Väster – klippning och skägg på Kilsgatan i Örebro',
    description:
      'AB Barbershop Väster på Kilsgatan 8 i Örebro. Herrklippning, skäggtrimning, combo och ansiktsbehandling. Se priser, öppettider och boka.',
    footerTagline: 'Barbershop på Kilsgatan 8 i Örebro. Klippning, skägg och ansiktsbehandling.',
    directions: 'Ligger på Kilsgatan 8 i Väster i Örebro. Gatuparkering finns i området.',
    phoneLabel: '073-616 49 47',
    phoneHref: 'tel:+46736164947',
    street: 'Kilsgatan 8',
    postal: '703 54',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–lör', time: '10–19' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    instagram: { label: 'AB Barbershop Väster på Instagram', href: 'https://www.instagram.com/a.b.barbershop/' },
    links: [
      { label: 'Instagram', text: '@a.b.barbershop', href: 'https://www.instagram.com/a.b.barbershop/' },
      { label: 'Bokadirekt', text: 'Boka hos AB Barbershop Väster', href: 'https://www.bokadirekt.se/places/ab-barbershop-vaster-130815' }
    ],
    fonts: { display: 'Rokkitt', body: 'Cabin' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: { w: 134, h: 132 },
    logoH: 44,
    theme: {
      paper: '#f0ede4', paper2: '#e3ded0', card: '#faf7ef', ink: '#141a2b', ink2: '#26304a', muted: '#5f6678',
      accent: '#141a2b', accent2: '#b9924a', accent3: '#e6e1d3', heroBg: '#141a2b', heroInk: '#f2efe6', heroHl: '#e5c07a',
      heroMuted: '#c8c9ce', frameBorder: '#d8b05a', frameShadow: '#05070f', stickerBg: '#d8b05a', stickerInk: '#141a2b',
      tickBg: '#6b2a22', tickInk: '#f2efe6', tickStar: '#e5c07a', ctaBg: '#d8b05a', ctaInk: '#141a2b', footerBg: '#0f1422', footerMuted: '#cfcdc8'
    },
    badge: { num: '4,8', strong: 'av 5 på Bokadirekt', small: '43 omdömen' },
    hero: {
      eyebrow: 'Kilsgatan 8 · Väster',
      titleHtml: 'Barbershop <span class="nb-hl">på Väster.</span>',
      lead: 'AB Barbershop Väster på Kilsgatan 8. Herrklippning, skäggtrimning, combo och ansiktsbehandling.',
      chips: ['Herrklippning', 'Skägg', 'Ansiktsbehandling', 'Combo'],
      sticker: 'Kilsgatan 8',
      image: { name: 'hero', w: 757, h: 1200, alt: 'Barberare och kund i salongen hos AB Barbershop Väster' },
      ratio: '3 / 4'
    },
    ticker: ['Barbershop', 'Klippning', 'Skägg', 'Fade', 'Ansiktsbehandling'],
    about: {
      kicker: 'Om AB Barbershop Väster',
      title: 'Precision och hantverk.',
      paras: [
        'AB Barbershop Väster ligger på Kilsgatan 8 i Örebro. Här finns klippning, skäggtrimning, combo och ansiktsbehandlingar.',
        'Salongen har 4,8 av 5 i betyg efter 43 omdömen på Bokadirekt. Ring eller boka tid online.'
      ],
      image: { name: 'klippning', w: 618, h: 1200, alt: 'Barberare som klipper en kund hos AB Barbershop Väster' },
      sticker: 'Barbershop'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Klippning, skägg och combo.', lead: 'Ett urval ur prislistan. Hela listan finns på Bokadirekt.',
      mode: 'prices',
      prices: [
        { title: 'Klippning', items: [
          { name: 'Hårklippning, kort', price: '300 kr' },
          { name: 'Hårklippning, lång', price: '350 kr' },
          { name: 'Pensionärsklippning', price: '250 kr' },
          { name: 'Barnklippning', price: '250 kr' }
        ]},
        { title: 'Skägg', tone: 'soft', items: [
          { name: 'Skäggtrimning, kort', price: '150 kr' },
          { name: 'Skäggtrimning, lång', price: '300 kr' },
          { name: 'Färgning av skägg', price: '150 kr' }
        ]},
        { title: 'Combo och ansikte', items: [
          { name: 'Hårklippning med tvätt, kort', price: '350 kr' },
          { name: 'Hårklippning med tvätt, lång', price: '400 kr' },
          { name: 'Hårklippning och skäggtrimning, kort', price: '400 kr' },
          { name: 'Hårklippning och skäggtrimning, lång', price: '450 kr' },
          { name: 'Hårklippning och skäggtrimning med tvätt, kort', price: '450 kr' },
          { name: 'Hårklippning och skäggtrimning med tvätt, lång', price: '475 kr' },
          { name: 'Ansiktsbehandling, 1 st', price: '75 kr' },
          { name: '4 behandlingar och ansiktsbastu', price: '400 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Fråga salongen om aktuella tider och tillägg.'
    },
    gallery: {
      kicker: 'Från salongen', title: 'Klippning och rakning.', lead: 'Sex bilder från AB Barbershop Väster.', tint: true,
      items: [
        { name: 'rakning', w: 1200, h: 800, alt: 'Rakning med kniv hos AB Barbershop Väster', caption: 'Rakning', ratio: '3 / 2' },
        { name: 'skägg', w: 800, h: 1200, alt: 'Skäggtrimning i svartvitt hos AB Barbershop Väster', caption: 'Skägg', ratio: '2 / 3' },
        { name: 'fade', w: 960, h: 1200, alt: 'Kund med fade och skägg hos AB Barbershop Väster', caption: 'Fade', ratio: '4 / 5' },
        { name: 'klippning-2', w: 640, h: 960, alt: 'Barberare som arbetar med en kunds hår hos AB Barbershop Väster', caption: 'Klippning', ratio: '2 / 3' },
        { name: 'salong', w: 757, h: 1200, alt: 'Salongens interiör med speglar hos AB Barbershop Väster', caption: 'Salongen', ratio: '3 / 4' },
        { name: 'klippning-3', w: 900, h: 1200, alt: 'Barberare klipper en kund i stolen hos AB Barbershop Väster', caption: 'I stolen', ratio: '3 / 4' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/a.b.barbershop/" target="_blank" rel="noopener noreferrer">@a.b.barbershop<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–lör 10–19 enligt Bokadirekt. Stängt på söndag.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 073-616 49 47.' },
        { title: 'Läge', text: 'Kilsgatan 8 i Väster i Örebro.' }
      ]
    },
    cta: { title: 'Boka en tid hos AB Barbershop Väster.', text: 'Boka via Bokadirekt eller ring 073-616 49 47.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/ab-barbershop-vaster-130815', external: true },
    variant: 'wave',
    deco: '◆'
  },
  {
    slug: 'studio-svahn',
    key: 'svahn',
    name: 'Studio Svahn',
    type: 'BeautySalon',
    kind: 'Massage och Pilates',
    title: 'Studio Svahn – massage och Pilates på Nygatan i Örebro',
    description:
      'Studio Svahn på Nygatan 38 i Örebro. Klassisk massage, lymfmassage, käkledsbehandling och Pilates. Se priser, öppettider och boka.',
    footerTagline: 'Massage och Pilates på Nygatan 38 i Örebro. För kropp och sinne.',
    directions: 'Ligger på Nygatan 38 i centrala Örebro. Gångavstånd från Stortorget och parkering i city.',
    phoneLabel: '070-795 53 66',
    phoneHref: 'tel:+46707955366',
    street: 'Nygatan 38',
    postal: '702 11',
    locality: 'Örebro',
    hours: [
      { day: 'Måndag', time: '9–17' },
      { day: 'Tis–tor', time: '9–19' },
      { day: 'Onsdag', time: '9–15' },
      { day: 'Fredag', time: '9–16' },
      { day: 'Söndag', time: '8:30–14:30' },
      { day: 'Lördag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026. Onsdag och torsdag har olika tider, kolla innan du bokar.',
    instagram: { label: 'Studio Svahn på Instagram', href: 'https://www.instagram.com/studiosvahn/' },
    links: [
      { label: 'Instagram', text: '@studiosvahn', href: 'https://www.instagram.com/studiosvahn/' },
      { label: 'Bokadirekt', text: 'Boka hos Studio Svahn', href: 'https://www.bokadirekt.se/places/studio-svahn-body-mind-48293' }
    ],
    fonts: { display: 'Jost', body: 'Cabin' },
    displayWeight: 700,
    displayTrack: '0',
    logo: { w: 200, h: 200 },
    logoH: 50,
    theme: {
      paper: '#f7f1e8', paper2: '#e9dfd2', card: '#fdf9f2', ink: '#1e2a2a', ink2: '#324443', muted: '#657575',
      accent: '#2f6f75', accent2: '#d39a7d', accent3: '#e9ded2', heroBg: '#2f6f75', heroInk: '#fbf4ec', heroHl: '#f6cdb8',
      heroMuted: '#d2e2df', frameBorder: '#e8b49a', frameShadow: '#153b3f', stickerBg: '#e8b49a', stickerInk: '#1e2a2a',
      tickBg: '#8a5a47', tickInk: '#fbf4ec', tickStar: '#f6cdb8', ctaBg: '#e8b49a', ctaInk: '#1e2a2a', footerBg: '#1a2829', footerMuted: '#d5e0de'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '358 omdömen' },
    hero: {
      eyebrow: 'Nygatan 38 · City',
      titleHtml: 'Massage och <span class="nb-hl">Pilates.</span>',
      lead: 'Studio Svahn på Nygatan 38. Klassisk massage, lymfmassage, käkledsbehandling och Pilates.',
      chips: ['Massage', 'Lymfmassage', 'Käkleder', 'Pilates'],
      sticker: 'Nygatan 38',
      image: { name: 'hero', w: 810, h: 506, alt: 'Behandlingsrum med massagebänk hos Studio Svahn' },
      ratio: '16 / 10'
    },
    ticker: ['Massage', 'Lymfmassage', 'Käkleder', 'Pilates', 'Återhämtning'],
    about: {
      kicker: 'Om Studio Svahn',
      title: 'Tid för kroppen.',
      paras: [
        'Studio Svahn ligger på Nygatan 38 i Örebro. Lisa Svahn är certifierad massageterapeut och Pilatesinstruktör.',
        'Här finns klassisk massage, lymfmassage, behandling av käkleder och Pilates. Studio Svahn har 4,9 av 5 i betyg efter 358 omdömen på Bokadirekt.'
      ],
      image: { name: 'rum', w: 1080, h: 675, alt: 'Lugnt rum med massagebänk hos Studio Svahn' },
      sticker: 'Massage och Pilates'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Massage och Pilates.', lead: 'Ett urval ur prislistan. Hela listan finns på Bokadirekt.',
      mode: 'prices',
      prices: [
        { title: 'Massage', items: [
          { name: 'Massage, 30 min', price: '650 kr' },
          { name: 'Massage, 45 min', price: '750 kr' },
          { name: 'Massage, 60 min', price: '850 kr' },
          { name: 'Massage, 75 min', price: '995 kr' },
          { name: 'Massage, 90 min', price: '1200 kr' },
          { name: 'Klippkort 3 gånger à 60 min', price: '2300 kr' }
        ]},
        { title: 'Lymfmassage och käkleder', tone: 'soft', items: [
          { name: 'Lymfmassage, 60 min', price: '850 kr' },
          { name: 'Lymfmassage, 75 min', price: '995 kr' },
          { name: 'Lymfmassage, 90 min', price: '1200 kr' },
          { name: 'Käkledsbehandling, fokus käkar, nacke och axlar, 75 min', price: '995 kr' },
          { name: 'Käkledsbehandling helhet, 90 min', price: '1200 kr' }
        ]},
        { title: 'Ansikte och Pilates', items: [
          { name: 'Ansikts- och huvudmassage, 30 min', price: '650 kr' },
          { name: 'Ansikts- och huvudmassage lyx, 45 min', price: '750 kr' },
          { name: 'Pilates drop in', price: '200 kr' },
          { name: 'Privat Pilates, 75 min', price: '750 kr' },
          { name: 'Privat Pilates, 5 gånger', price: '3250 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Fråga studio om aktuella tider och tillägg.'
    },
    gallery: {
      kicker: 'Från studion', title: 'Rum, händer och oljor.', lead: 'Fyra bilder från Studio Svahn.', tint: true,
      items: [
        { name: 'massage', w: 810, h: 507, alt: 'Massage med varma stenar hos Studio Svahn', caption: 'Massage', ratio: '16 / 10' },
        { name: 'oljor', w: 810, h: 506, alt: 'Massageoljor och handdukar hos Studio Svahn', caption: 'Oljor', ratio: '16 / 10' },
        { name: 'terapeut', w: 815, h: 1200, alt: 'Lisa Svahn på Studio Svahn', caption: 'Lisa Svahn', ratio: '2 / 3' },
        { name: 'fasad', w: 810, h: 506, alt: 'Byggnaden med ingången till Studio Svahn', caption: 'På Nygatan', ratio: '16 / 10' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/studiosvahn/" target="_blank" rel="noopener noreferrer">@studiosvahn<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån 9–17, tis 9–19, ons 9–15, tor 9–19, fre 9–16 och sön 8:30–14:30 enligt Bokadirekt. Stängt på lördag.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 070-795 53 66.' },
        { title: 'Läge', text: 'Nygatan 38 i centrala Örebro.' }
      ]
    },
    cta: { title: 'Boka en tid hos Studio Svahn.', text: 'Boka via Bokadirekt eller ring 070-795 53 66.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/studio-svahn-body-mind-48293', external: true },
    variant: 'dots',
    deco: '✺'
  },
  {
    slug: 'southcut-barbershop',
    key: 'southcut',
    name: 'Southcut Barbershop',
    type: 'HairSalon',
    kind: 'Barbershop',
    title: 'Southcut Barbershop – barbershop på Rudbecksgatan i Örebro',
    description:
      'Southcut Barbershop på Rudbecksgatan 1 i Örebro. Oldschool-barbershop i k-märkt hus på söder. Boka tid via Valei eller ring.',
    footerTagline: 'Barbershop på Rudbecksgatan 1 i Örebro. Oldschool-stil i k-märkt hus.',
    directions: 'Ligger på Rudbecksgatan 1 i södra Örebro. Ett k-märkt hus med entré från gatan. Gångavstånd från centrum.',
    phoneLabel: '070-606 03 65',
    phoneHref: 'tel:+46706060365',
    street: 'Rudbecksgatan 1',
    postal: '702 11',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–lör', time: 'Tider via bokning' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tiderna varierar. Boka tid via Valei eller ring 070-606 03 65.',
    instagram: { label: 'Southcut Barbershop på Instagram', href: 'https://www.instagram.com/southcutbarbershop/' },
    links: [
      { label: 'Instagram', text: '@southcutbarbershop', href: 'https://www.instagram.com/southcutbarbershop/' },
      { label: 'Boka tid', text: 'Boka via Valei', href: 'https://southcut.valei.com/' }
    ],
    fonts: { display: 'Big Shoulders Display', body: 'IBM Plex Sans' },
    displayWeight: 800,
    displayTrack: '0.02em',
    logo: null,
    brandCase: 'uppercase',
    theme: {
      paper: '#f1ede4', paper2: '#e4ded1', card: '#faf7f0', ink: '#1b1b1b', ink2: '#33302c', muted: '#6c665d',
      accent: '#1b1b1b', accent2: '#c9553f', accent3: '#e7e0d3', heroBg: '#1b1b1b', heroInk: '#f4efe5', heroHl: '#e98b73',
      heroMuted: '#c9c2b8', frameBorder: '#c9553f', frameShadow: '#070707', stickerBg: '#c9553f', stickerInk: '#fbf3e8',
      tickBg: '#7a2f23', tickInk: '#f4efe5', tickStar: '#f0b39f', ctaBg: '#c9553f', ctaInk: '#fbf3e8', footerBg: '#141414', footerMuted: '#d0c9bf'
    },
    badge: { num: '4,9', strong: 'av 5 på Google', small: '134 omdömen' },
    hero: {
      eyebrow: 'Rudbecksgatan 1 · Söder',
      titleHtml: 'Oldschool <span class="nb-hl">på söder.</span>',
      lead: 'Southcut Barbershop på Rudbecksgatan 1. En barbershop med egen stil, i ett k-märkt hus söder om centrum.',
      chips: ['Barbershop', 'Oldschool', 'Söder', 'Boka tid'],
      sticker: 'Rudbecksgatan 1',
      image: { name: 'hero', w: 1400, h: 789, alt: 'Bild från Southcut Barbershop på Rudbecksgatan 1' },
      ratio: '16 / 9'
    },
    ticker: ['Barbershop', 'Oldschool', 'Söder', 'Klippning', 'Skägg'],
    about: {
      kicker: 'Om Southcut',
      title: 'Egen stil i gammalt hus.',
      paras: [
        'Southcut Barbershop ligger på Rudbecksgatan 1 i Örebro, i ett k-märkt hus med en dörr från 1800-talet.',
        'Miljön är inspirerad av oldschool-barbershops, med krom och en Husqvarna Rex Williers från 1937 i skyltfönstret. Butiken har 4,9 av 5 i betyg på Google efter 134 omdömen.'
      ],
      image: { name: 'inredning', w: 447, h: 447, alt: 'Inredningen med hyllor och spegel hos Southcut Barbershop' },
      sticker: 'Oldschool'
    },
    offer: {
      id: 'utbud', kicker: 'I salongen', title: 'Klippning och skägg.', lead: 'Boka tid via Valei eller ring för att höra om tider och priser.',
      mode: 'cards',
      cards: [
        { title: 'Klippning', tag: 'Herrklippning', text: 'Klippning i barberarstol med känsla för detaljer.' },
        { title: 'Skägg', tag: 'Trimning', text: 'Skäggvård och trimning som passar din stil.' },
        { title: 'Boka tid', tag: 'Via Valei', text: 'Boka online via Valei eller ring salongen.' },
        { title: 'Söder', tag: 'Rudbecksgatan 1', text: 'Ligger i södra Örebro, nära centrum.' }
      ]
    },
    gallery: {
      kicker: 'Från salongen', title: 'Klippning, team och rum.', lead: 'Fem bilder från Southcut Barbershop.', tint: true,
      items: [
        { name: 'klippning', w: 554, h: 554, alt: 'Kund får sin frisyr klippt hos Southcut Barbershop', caption: 'Klippning', ratio: '1 / 1' },
        { name: 'barberare', w: 447, h: 447, alt: 'Barberare i förkläde hos Southcut Barbershop', caption: 'Barberaren', ratio: '1 / 1' },
        { name: 'salong', w: 399, h: 501, alt: 'Interiör med speglar och stolar hos Southcut Barbershop', caption: 'Salongen', ratio: '4 / 5' },
        { name: 'team', w: 554, h: 554, alt: 'Teamet utanför Southcut Barbershop', caption: 'Teamet', ratio: '1 / 1' },
        { name: 'svartvitt', w: 594, h: 336, alt: 'Svartvitt kort över salongen hos Southcut Barbershop', caption: 'I svartvitt', ratio: '16 / 9' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/southcutbarbershop/" target="_blank" rel="noopener noreferrer">@southcutbarbershop<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider och bokning.',
      cards: [
        { title: 'Boka tid', text: 'Boka via Valei eller ring 070-606 03 65. Tiderna varierar, kolla bokningssidan.' },
        { title: 'Läge', text: 'Rudbecksgatan 1 i södra Örebro, i ett k-märkt hus.' },
        { title: 'Parkering', text: 'Gatuparkering finns i området. Gångavstånd från centrum.' }
      ]
    },
    cta: { title: 'Boka en tid hos Southcut.', text: 'Boka via Valei eller ring 070-606 03 65.', label: 'Boka tid via Valei', href: 'https://southcut.valei.com/', external: true },
    variant: 'block',
    deco: '◗'
  },
  {
    slug: 'essenza-clinic-head-spa',
    key: 'essenza',
    name: 'Essenza Clinic & Head Spa',
    type: 'BeautySalon',
    kind: 'Head spa och hårvård',
    title: 'Essenza Clinic & Head Spa – head spa på Vallare Walls gata i Örebro',
    description:
      'Essenza Clinic & Head Spa på Vallare Walls gata 22 i Örebro. Head spa, hårbottenanalys och hårvård. Gratis parkering utanför. Se priser och boka.',
    footerTagline: 'Head spa och hårvård på Vallare Walls gata 22 i Örebro. Gratis parkering utanför.',
    directions: 'Ligger på Vallare Walls gata 22 i Örebro. Gott om gratis parkering utanför salongen.',
    phoneLabel: '073-698 10 08',
    phoneHref: 'tel:+46736981008',
    street: 'Vallare Walls gata 22',
    postal: '703 81',
    locality: 'Örebro',
    hours: [
      { day: 'Mån–fre', time: '10–20' },
      { day: 'Lördag', time: '11–16' },
      { day: 'Söndag', time: 'Stängt' }
    ],
    hoursNote: 'Tider enligt Bokadirekt, december 2026.',
    instagram: { label: 'Essenza Clinic & Head Spa på Instagram', href: 'https://www.instagram.com/essenzaclinicheadspa/' },
    links: [
      { label: 'Instagram', text: '@essenzaclinicheadspa', href: 'https://www.instagram.com/essenzaclinicheadspa/' },
      { label: 'Bokadirekt', text: 'Boka hos Essenza', href: 'https://www.bokadirekt.se/places/essenza-clinic-head-spa-134443' }
    ],
    fonts: { display: 'Bodoni Moda', body: 'Karla' },
    displayWeight: 700,
    displayTrack: '-0.01em',
    logo: null,
    theme: {
      paper: '#f7f0e7', paper2: '#e9dfd2', card: '#fdf8f1', ink: '#241b20', ink2: '#3e3037', muted: '#76656f',
      accent: '#3a2b33', accent2: '#c98d5d', accent3: '#eadfd6', heroBg: '#3a2b33', heroInk: '#fbf2e8', heroHl: '#f2c59f',
      heroMuted: '#d9cbd2', frameBorder: '#e0a676', frameShadow: '#1d1218', stickerBg: '#e0a676', stickerInk: '#241b20',
      tickBg: '#7a4a52', tickInk: '#fbf2e8', tickStar: '#f2c59f', ctaBg: '#e0a676', ctaInk: '#241b20', footerBg: '#1d1418', footerMuted: '#ddd0d5'
    },
    badge: { num: '4,9', strong: 'av 5 på Bokadirekt', small: '48 omdömen' },
    hero: {
      eyebrow: 'Vallare Walls gata 22 · Örebro',
      titleHtml: 'Head spa för <span class="nb-hl">hår och hårbotten.</span>',
      lead: 'Essenza Clinic & Head Spa på Vallare Walls gata 22. Head spa, hårbottenanalys och hårvård i lugn miljö.',
      chips: ['Head spa', 'Hårbottenanalys', 'Hårvård', 'Gratis parkering'],
      sticker: 'Vallare Walls gata 22',
      image: { name: 'hero', w: 960, h: 600, alt: 'Kund som får head spa-behandling hos Essenza Clinic & Head Spa' },
      ratio: '16 / 10'
    },
    ticker: ['Head spa', 'Hårbotten', 'Hårvård', 'Massage', 'Gratis parkering'],
    about: {
      kicker: 'Om Essenza',
      title: 'Avkoppling och hårvård.',
      paras: [
        'Essenza Clinic & Head Spa ligger på Vallare Walls gata 22 i Örebro. Här görs head spa med djup rengöring av hårbotten, massage och vårdande produkter.',
        'Salongen har 4,9 av 5 i betyg efter 48 omdömen på Bokadirekt. Gratis parkering finns utanför.'
      ],
      image: { name: 'rum', w: 960, h: 600, alt: 'Behandlingsrum med head spa-bänk hos Essenza Clinic & Head Spa' },
      sticker: 'Head spa'
    },
    offer: {
      id: 'priser', kicker: 'Priser', title: 'Head spa och hårvård.', lead: 'Ett urval ur prislistan. Hela listan finns på Bokadirekt.',
      mode: 'prices',
      prices: [
        { title: 'Head spa', items: [
          { name: 'Head spa med hår- och hårbottenanalys', price: '1500 kr' },
          { name: 'Head spa utan analys', price: '1200 kr' },
          { name: 'Head spa, vardagar 10–14', price: '960 kr', note: '20 procent rabatt' },
          { name: 'Återbesök, head spa massage utan mikrokamera', price: '900 kr' }
        ]},
        { title: 'Hårvård', tone: 'soft', items: [
          { name: 'Hårbottenanalys med mikrokamera', price: '300 kr' },
          { name: 'Hårbottenkur', price: '495 kr' },
          { name: 'Hårbottenkur med analys', price: '695 kr' },
          { name: 'Hårtvätt med infravärmefön', price: '400 kr' }
        ]},
        { title: 'Ansikte', items: [
          { name: 'Facelift, ansiktsmassage', price: '900 kr' },
          { name: 'Head spa massage', price: '1000 kr' }
        ]}
      ],
      note: 'Priser enligt Bokadirekt, december 2026. Fråga salongen om aktuella tider och tillägg.'
    },
    gallery: {
      kicker: 'Från salongen', title: 'Rum, produkter och behandling.', lead: 'Fem bilder från Essenza Clinic & Head Spa.', tint: true,
      items: [
        { name: 'salong', w: 942, h: 589, alt: 'Lounge med fåtöljer och litet bord hos Essenza Clinic & Head Spa', caption: 'Loungen', ratio: '16 / 10' },
        { name: 'head-spa', w: 478, h: 298, alt: 'Head spa-bänk med belysning hos Essenza Clinic & Head Spa', caption: 'Head spa', ratio: '16 / 10' },
        { name: 'produkter', w: 478, h: 298, alt: 'Produkter och ljus i behandlingsrummet hos Essenza Clinic & Head Spa', caption: 'Produkter', ratio: '16 / 10' },
        { name: 'behandling', w: 480, h: 300, alt: 'Behandling med vatten och massage hos Essenza Clinic & Head Spa', caption: 'Behandling', ratio: '16 / 10' },
        { name: 'vatten', w: 481, h: 300, alt: 'Rum med vatten och ljus hos Essenza Clinic & Head Spa', caption: 'I rummet', ratio: '16 / 10' }
      ],
      note: 'Se fler bilder på <a class="text-link" href="https://www.instagram.com/essenzaclinicheadspa/" target="_blank" rel="noopener noreferrer">@essenzaclinicheadspa<span class="sr"> (öppnas i ny flik)</span></a>.'
    },
    info: {
      kicker: 'Bra att veta', title: 'Tider, parkering och bokning.',
      cards: [
        { title: 'Öppettider', text: 'Mån–fre 10–20 och lör 11–16 enligt Bokadirekt. Stängt på söndag.' },
        { title: 'Parkering', text: 'Gott om gratis parkering utanför salongen.' },
        { title: 'Boka tid', text: 'Boka via Bokadirekt eller ring 073-698 10 08.' }
      ]
    },
    cta: { title: 'Boka en tid hos Essenza.', text: 'Boka via Bokadirekt eller ring 073-698 10 08.', label: 'Boka via Bokadirekt', href: 'https://www.bokadirekt.se/places/essenza-clinic-head-spa-134443', external: true },
    variant: 'ring',
    deco: '✿'
  }
];
