import type { Business } from './types';

export const rsBarber: Business = {
  slug: 'rs-barber',
  brand: 'rsbarber',
  name: 'RS Barber',
  displayName: 'RS Barber',
  sub: 'Barbershop, Örebro',
  category: 'Barbershop',
  mark: { kind: 'img', src: '/images/rsbarber/rs-logo.webp', alt: 'RS Barber logotyp' },
  seo: {
    title: 'RS Barber – klippning, skägg och rakning på Jakobsgatan 23B, Örebro',
    description:
      'RS Barber är en barbershop på Jakobsgatan 23B i Örebro. Klippning 250 kr, klippning med skägg 300 kr. Öppet alla dagar 10–20. Boka tid via Bokadirekt.'
  },
  nav: [
    { label: 'Om', href: '#om' },
    { label: 'Tjänster & priser', href: '#tjanster' },
    { label: 'Galleri', href: '#galleri' },
    { label: 'Hitta hit', href: '#hitta-hit' }
  ],
  headerCta: {
    label: 'Boka tid',
    href: 'https://www.bokadirekt.se/places/rs-barber-134476',
    icon: 'calendar',
    primary: true,
    external: true
  },
  hero: {
    eyebrow: 'Barbershop, Jakobsgatan 23B',
    title: 'Klippning och skägg i',
    titleAccent: 'Örebro',
    lead:
      'Barbershop på Jakobsgatan 23B med fokus på klippning, skäggtrim och rakning. Klassisk stil möter nya trender – med över sex års erfarenhet i branschen.',
    image: {
      src: '/images/rsbarber/rs-hero-a.webp',
      alt: 'Barberare som trimmar en skinfade med maskin hos RS Barber'
    },
    showcase: {
      label: 'Välj tjänst',
      items: [
        { label: 'Klippning', src: '/images/rsbarber/rs-hero-a.webp', alt: 'Barberare som trimmar en skinfade med maskin' },
        { label: 'Klippning med skägg', src: '/images/rsbarber/rs-hero-b.webp', alt: 'Barberare som klipper en kund, svartvitt' },
        { label: 'Fade', src: '/images/rsbarber/rsbarber-7.webp', alt: 'Fade och styling framifrån' },
        { label: 'I stolen', src: '/images/rsbarber/rsbarber-5.webp', alt: 'Kund i RS Barber-kappa' }
      ]
    },
    primary: {
      label: 'Boka tid',
      href: 'https://www.bokadirekt.se/places/rs-barber-134476',
      icon: 'calendar',
      primary: true,
      external: true
    },
    secondary: { label: 'Se priser', href: '#tjanster' },
    badges: [
      { strong: '5,0 av 5', label: '226 betyg på Bokadirekt' },
      { strong: '6+ år', label: 'I branschen' },
      { strong: 'Alla dagar 10–20', label: 'Enligt Bokadirekt' }
    ]
  },
  about: {
    kicker: 'Om salongen',
    title: 'Personlig barberarupplevelse på Jakobsgatan',
    paragraphs: [
      'RS Barber erbjuder klippning, skäggtrim och rakning med känsla för stil och detaljer. Med över sex års erfarenhet i branschen blir varje besök en personlig upplevelse i en avslappnad miljö.',
      'Klassisk stil kombineras med de senaste trenderna. Boka tid via Bokadirekt eller hör av dig på Instagram.'
    ],
    image: {
      src: '/images/rsbarber/rs-hero-b.webp',
      alt: 'Barberare som klipper en kund i svartvitt'
    },
    facts: [
      { label: 'Adress', value: 'Jakobsgatan 23B' },
      { label: 'Betyg', value: '5,0 av 5 (226)' },
      { label: 'Öppet', value: 'Alla dagar 10–20' },
      { label: 'Instagram', value: '@rsbarber.1' }
    ]
  },
  services: {
    id: 'tjanster',
    kicker: 'Tjänster & priser',
    title: 'Rent, skarpt och genomtänkt',
    intro:
      'Två tjänster går att boka online. Skäggtrim och rakning erbjuds också – fråga vid bokning.',
    items: [
      {
        name: 'Klippning',
        desc: 'Klippning efter din stil, med fokus på form och detaljer.',
        price: '250 kr',
        meta: '30 min'
      },
      {
        name: 'Klippning + skägg',
        desc: 'Klippning och skäggformning i samma besök.',
        price: '300 kr',
        meta: '30 min'
      },
      {
        name: 'Skägg & rakning',
        desc: 'Skäggtrim och rakning med känsla för detaljer. Kontakta salongen för pris.'
      }
    ],
    note: 'Priser och tider enligt Bokadirekt (december 2026). E-post saknas och kompletteras tillsammans med ägaren.'
  },
  gallery: {
    id: 'galleri',
    kicker: 'Från Instagram',
    title: 'Friskt från stolen',
    intro: 'Bilderna är hämtade från kontots egna inlägg och reels på Instagram.',
    items: [
      {
        src: '/images/rsbarber/rsbarber-5.webp',
        alt: 'Kund i RS Barber-kappa',
        caption: 'RS Barber'
      },
      {
        src: '/images/rsbarber/rsbarber-4.webp',
        alt: 'Klippning med maskin i salongen',
        caption: 'Klippning'
      },
      {
        src: '/images/rsbarber/rsbarber-7.webp',
        alt: 'Fade och styling framifrån',
        caption: 'Fade'
      },
      {
        src: '/images/rsbarber/rsbarber-1.webp',
        alt: 'Barberare och kund i salongen',
        caption: 'Från salongen'
      },
      {
        src: '/images/rsbarber/rs-hero-b.webp',
        alt: 'Barberare som klipper en kund, svartvitt',
        caption: 'I stolen'
      }
    ]
  },
  visit: {
    id: 'hitta-hit',
    kicker: 'Hitta hit',
    title: 'Öppettider & bokning',
    hours: [
      { day: 'Måndag–fredag', time: '10–20' },
      { day: 'Lördag', time: '10–20' },
      { day: 'Söndag', time: '10–20' }
    ],
    hoursNote:
      'Enligt Bokadirekt och Google Maps (november–december 2026). Kontrollera aktuella tider vid bokning.',
    address: { line1: 'Jakobsgatan 23B', line2: '703 54 Örebro' },
    phone: '070-047 62 36',
    phoneNote: 'Telefonnummer enligt Google Maps. Bekräftas av ägaren.',
    mapHref:
      'https://www.google.com/maps/search/?api=1&query=Jakobsgatan+23B%2C+703+54+%C3%96rebro',
    actions: [
      {
        label: 'Boka på Bokadirekt',
        href: 'https://www.bokadirekt.se/places/rs-barber-134476',
        icon: 'calendar',
        primary: true,
        external: true
      },
      {
        label: 'Följ på Instagram',
        href: 'https://www.instagram.com/rsbarber.1/',
        icon: 'instagram',
        external: true
      },
      {
        label: 'Vägbeskrivning',
        href: 'https://www.google.com/maps/search/?api=1&query=Jakobsgatan+23B%2C+703+54+%C3%96rebro',
        icon: 'pin',
        external: true
      }
    ]
  },
  cta: {
    title: 'Dags för en klippning?',
    text: 'Boka tid online – eller hör av dig på Instagram om du vill fråga något först.',
    actions: [
      {
        label: 'Boka på Bokadirekt',
        href: 'https://www.bokadirekt.se/places/rs-barber-134476',
        icon: 'calendar',
        primary: true,
        external: true
      }
    ]
  },
  demoNote:
    'Demosida framtagen till Alvin. Bilderna kommer från @rsbarber.1 på Instagram. Logotypen är hämtad från en av kontots egna bilder. Öppettider, tjänster och priser är hämtade från Bokadirekt i december 2026; telefonnummer från Google Maps. Uppgifterna behöver bekräftas av ägaren.',
  overview: {
    summary:
      'Barbershop på Jakobsgatan med klippning, skägg och rakning. Aktivt Instagram med inlägg 14 november 2026.',
    proof: 'Bion länkar bara till Bokadirekt. rsbarber.se är inte registrerad.'
  }
};
