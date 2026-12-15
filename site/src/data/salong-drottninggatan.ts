import type { Business } from './types';

export const salongDrottninggatan: Business = {
  slug: 'salong-drottninggatan',
  brand: 'salong',
  name: 'Salong Drottninggatan',
  displayName: 'Salong Drottninggatan',
  sub: 'Barbershop, Örebro',
  category: 'Barbershop & frisör',
  mark: { kind: 'text', text: 'SD', alt: 'Salong Drottninggatan' },
  seo: {
    title: 'Salong Drottninggatan – barbershop och herrklippning i centrala Örebro',
    description:
      'Salong Drottninggatan Barbershop på Drottninggatan 21 i Örebro. Herrklippning 360 kr, skinfade från 360 kr, skäggtrimning 290 kr. 4,8 av 5 i betyg. Boka via Bokadirekt.'
  },
  nav: [
    { label: 'Om', href: '#om' },
    { label: 'Tjänster & priser', href: '#tjanster' },
    { label: 'Galleri', href: '#galleri' },
    { label: 'Hitta hit', href: '#hitta-hit' }
  ],
  headerCta: {
    label: 'Boka tid',
    href: 'https://www.bokadirekt.se/places/salong-drottninggatan-barbershop-55295',
    icon: 'calendar',
    primary: true,
    external: true
  },
  hero: {
    eyebrow: 'Barbershop, Drottninggatan 21',
    title: 'Barbershop mitt på',
    titleAccent: 'Drottninggatan',
    lead:
      'Herrklippning, skinfade och skäggtrim i en lugn salong mitt i centrala Örebro. Salong Drottninggatan har 4,8 av 5 i betyg från 391 omdömen på Bokadirekt.',
    image: {
      src: '/images/salongdrottninggatan/salong-3.webp',
      alt: 'Herrklippning med ljust hår stylat uppåt hos Salong Drottninggatan'
    },
    showcase: {
      label: 'Välj tjänst',
      items: [
        { label: 'Herrklippning', src: '/images/salongdrottninggatan/salong-3.webp', alt: 'Herrklippning med ljust hår stylat uppåt' },
        { label: 'Maskinklippning', src: '/images/salongdrottninggatan/salong-5.webp', alt: 'Klippning med maskin bakifrån' },
        { label: 'Klassisk herrklippning', src: '/images/salongdrottninggatan/salong-4.webp', alt: 'Svartvit bild av herrklippning med volym' },
        { label: 'Fade & skägg', src: '/images/salongdrottninggatan/salong-6.webp', alt: 'Fade och skäggstyling' }
      ]
    },
    primary: {
      label: 'Boka stolen',
      href: 'https://www.bokadirekt.se/places/salong-drottninggatan-barbershop-55295',
      icon: 'calendar',
      primary: true,
      external: true
    },
    secondary: { label: 'Se priser', href: '#tjanster' },
    badges: [
      { strong: '4,8 av 5', label: '391 betyg på Bokadirekt' },
      { strong: 'Drottninggatan 21', label: 'Mitt i centrala Örebro' },
      { strong: 'Mån–fre 10–18', label: 'Lör 10–16' }
    ]
  },
  about: {
    kicker: 'Om salongen',
    title: 'Enkel, noggrann och mitt i city',
    paragraphs: [
      'Salong Drottninggatan Barbershop ligger på Drottninggatan 21 i centrala Örebro. Här görs herrklippning, skinfade, skäggtrimning och maskinklippning – enkelt, noggrant och utan krångel.',
      'Frisören Rawa står bakom stolen. Boka tid via Bokadirekt eller hör av dig på Instagram.'
    ],
    image: {
      src: '/images/salongdrottninggatan/salong-4.webp',
      alt: 'Svartvit bild av herrklippning med volym'
    },
    facts: [
      { label: 'Adress', value: 'Drottninggatan 21' },
      { label: 'Betyg', value: '4,8 av 5 (391)' },
      { label: 'Öppet', value: 'Mån–fre 10–18' },
      { label: 'Instagram', value: '@salong_drottninggatan' }
    ]
  },
  services: {
    id: 'tjanster',
    kicker: 'Tjänster & priser',
    title: 'Klippning för vardag och fest',
    intro:
      'Ett urval av tjänsterna. Fler alternativ, som maskinklippning och extra långt hår, finns på bokningssidan.',
    items: [
      {
        name: 'Herrklippning & styling',
        desc: 'Klippning med styling.',
        price: '360 kr',
        meta: '30 min'
      },
      {
        name: 'Skinfade',
        desc: 'Fade med maskin och kniv.',
        price: 'Från 360 kr',
        meta: 'Från 30 min'
      },
      {
        name: 'Skäggtrimning',
        desc: 'Formning och trimning av skägg.',
        price: '290 kr',
        meta: '30 min'
      },
      {
        name: 'Hårklippning med skägg',
        desc: 'Klippning och skägg i samma besök.',
        price: '590 kr',
        meta: '60 min'
      },
      {
        name: 'Pensionärer',
        desc: 'Klippning för pensionärer.',
        price: '300 kr',
        meta: '30 min'
      },
      {
        name: 'Studenter & ungdomar',
        desc: 'Klippning för studenter och ungdomar.',
        price: '340 kr',
        meta: '30 min'
      }
    ],
    note: 'Priser och tider enligt Bokadirekt (december 2026). E-post saknas och kompletteras tillsammans med ägaren.'
  },
  gallery: {
    id: 'galleri',
    kicker: 'Från Instagram',
    title: 'Klippningar & produkter',
    intro: 'Bilderna är hämtade från kontots egna inlägg på Instagram.',
    items: [
      {
        src: '/images/salongdrottninggatan/salong-1.webp',
        alt: 'Hårvårdsprodukter i hyllan på salongen',
        caption: 'Produkter'
      },
      {
        src: '/images/salongdrottninggatan/salong-2.webp',
        alt: 'Produkthylla på salongen',
        caption: 'I salongen'
      },
      {
        src: '/images/salongdrottninggatan/salong-5.webp',
        alt: 'Klippning med maskin bakifrån',
        caption: 'Maskinklippning'
      },
      {
        src: '/images/salongdrottninggatan/salong-6.webp',
        alt: 'Fade och skäggstyling',
        caption: 'Fade & skägg'
      },
      {
        src: '/images/salongdrottninggatan/salong-4.webp',
        alt: 'Svartvit bild av herrklippning med volym',
        caption: 'Klassisk herrklippning'
      }
    ]
  },
  visit: {
    id: 'hitta-hit',
    kicker: 'Hitta hit',
    title: 'Öppettider & bokning',
    hours: [
      { day: 'Måndag–fredag', time: '10–18' },
      { day: 'Lördag', time: '10–16' },
      { day: 'Söndag', time: 'Stängt', closed: true }
    ],
    hoursNote:
      'Enligt Bokadirekt (november 2026). Kontrollera aktuella tider vid bokning.',
    address: { line1: 'Drottninggatan 21', line2: '702 10 Örebro' },
    phone: '019-611 00 66',
    phoneNote: 'Telefonnummer enligt Bolagsfakta. Bekräftas av ägaren.',
    mapHref:
      'https://www.google.com/maps/search/?api=1&query=Drottninggatan+21%2C+702+10+%C3%96rebro',
    actions: [
      {
        label: 'Boka på Bokadirekt',
        href: 'https://www.bokadirekt.se/places/salong-drottninggatan-barbershop-55295',
        icon: 'calendar',
        primary: true,
        external: true
      },
      {
        label: 'Följ på Instagram',
        href: 'https://www.instagram.com/salong_drottninggatan/',
        icon: 'instagram',
        external: true
      },
      {
        label: 'Vägbeskrivning',
        href: 'https://www.google.com/maps/search/?api=1&query=Drottninggatan+21%2C+702+10+%C3%96rebro',
        icon: 'pin',
        external: true
      }
    ]
  },
  cta: {
    title: 'Boka din tid i city',
    text: 'Herrklippning, skinfade och skägg på Drottninggatan 21. Boka direkt via Bokadirekt.',
    actions: [
      {
        label: 'Boka på Bokadirekt',
        href: 'https://www.bokadirekt.se/places/salong-drottninggatan-barbershop-55295',
        icon: 'calendar',
        primary: true,
        external: true
      }
    ]
  },
  demoNote:
    'Demosida framtagen till Alvin. Bilderna kommer från @salong_drottninggatan på Instagram. Öppettider, tjänster och priser är hämtade från Bokadirekt i december 2026; telefonnummer från Bolagsfakta. Uppgifterna behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild.',
  overview: {
    summary:
      'Barbershop och frisör på Drottninggatan med herrklippning, skinfade och skägg. Aktivt Instagram med inlägg 27 november 2026.',
    proof: 'Bion länkar bara till Bokadirekt. salongdrottninggatan.se är inte registrerad.'
  }
};
