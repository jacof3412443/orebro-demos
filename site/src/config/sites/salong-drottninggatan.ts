import type { SiteConfig } from '../types';

const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Drottninggatan+21%2C+702+10+%C3%96rebro';
const bookingUrl =
  'https://www.bokadirekt.se/places/salong-drottninggatan-barbershop-55295';
const instagram = 'https://www.instagram.com/salong_drottninggatan/';

export const salongDrottninggatan: SiteConfig = {
  slug: 'salong-drottninggatan',
  brand: 'salong',
  name: 'Salong Drottninggatan',
  category: 'Barbershop och frisör',
  tagline: 'Barbershop på Drottninggatan 21',
  seoTitle: 'Salong Drottninggatan – barbershop och herrklippning i centrala Örebro',
  description:
    'Salong Drottninggatan Barbershop på Drottninggatan 21 i Örebro. Herrklippning 360 kr, skinfade från 360 kr, skäggtrimning 290 kr. 4,8 av 5 i betyg. Boka via Bokadirekt.',
  logo: { kind: 'lockup', sub: 'Barbershop i centrala Örebro', alt: 'Salong Drottninggatan logotyp' },
  favicon: '/logos/favicon-salong.svg',
  headerCta: { label: 'Boka tid', href: bookingUrl, external: true },
  business: {
    schemaType: 'BarberShop',
    phone: '019-611 00 66',
    phoneHref: 'tel:+46196110066',
    address: { street: 'Drottninggatan 21', postalCode: '702 10', city: 'Örebro', country: 'SE' },
    mapUrl,
    socialProfiles: [instagram, bookingUrl],
    rating: {
      value: 4.8,
      display: '4,8',
      count: '391 betyg',
      source: 'Bokadirekt',
      sourceLabel: 'på Bokadirekt',
      url: bookingUrl
    },
    booking: { url: bookingUrl, label: 'Boka på Bokadirekt' }
  },
  openingHours: [
    { label: 'Måndag–fredag', days: [0, 1, 2, 3, 4], opens: '10:00', closes: '18:00' },
    { label: 'Lördag', days: [5], opens: '10:00', closes: '16:00' },
    { label: 'Söndag', days: [6], closed: true }
  ],
  hoursNote: 'Enligt Bokadirekt (november 2026). Kontrollera aktuella tider vid bokning.',
  nav: [
    { label: 'Tjänster', href: '#tjanster' },
    { label: 'Om', href: '#om' },
    { label: 'Galleri', href: '#galleri' },
    { label: 'Hitta hit', href: '#hitta-hit' },
    { label: 'Kontakt', href: '#kontakt' }
  ],
  hero: {
    eyebrow: 'Barbershop på Drottninggatan 21',
    title: 'Barbershop mitt på Drottninggatan',
    titleHighlight: 'Drottninggatan',
    subtitle:
      'Herrklippning, skinfade och skäggtrim i en lugn salong mitt i centrala Örebro. Salong Drottninggatan har 4,8 av 5 i betyg från 391 omdömen på Bokadirekt.',
    image: '/images/salongdrottninggatan/hero.webp',
    imageAlt: 'Entrén till Salong Drottninggatan Barbershop på Drottninggatan 21',
    imagePosition: '50% 35%',
    primaryCta: { label: 'Boka stolen', href: bookingUrl, external: true },
    secondaryCta: { label: 'Se priser', href: '#tjanster' },
    highlights: ['4,8 av 5 på Bokadirekt', 'Drottninggatan 21', 'Mån–fre 10–18']
  },
  services: {
    id: 'tjanster',
    eyebrow: 'Tjänster och priser',
    title: 'Klippning för vardag och fest',
    intro:
      'Ett urval av tjänsterna. Fler alternativ, som maskinklippning och extra långt hår, finns på bokningssidan.',
    items: [
      {
        title: 'Herrklippning och styling',
        description: 'Klippning med styling.',
        icon: 'scissors',
        price: '360 kr',
        meta: '30 min'
      },
      {
        title: 'Skinfade',
        description: 'Fade med maskin och kniv.',
        icon: 'razor',
        price: 'Från 360 kr',
        meta: 'Från 30 min'
      },
      {
        title: 'Skäggtrimning',
        description: 'Formning och trimning av skägg.',
        icon: 'comb',
        price: '290 kr',
        meta: '30 min'
      },
      {
        title: 'Hårklippning med skägg',
        description: 'Klippning och skägg i samma besök.',
        icon: 'razor',
        price: '590 kr',
        meta: '60 min'
      },
      {
        title: 'Pensionärer',
        description: 'Klippning för pensionärer.',
        icon: 'scissors',
        price: '300 kr',
        meta: '30 min'
      },
      {
        title: 'Studenter och ungdomar',
        description: 'Klippning för studenter och ungdomar.',
        icon: 'scissors',
        price: '340 kr',
        meta: '30 min'
      }
    ],
    note: 'Priser och tider enligt Bokadirekt (december 2026). E-post saknas och kompletteras tillsammans med ägaren.'
  },
  about: {
    eyebrow: 'Om salongen',
    title: 'Enkel, noggrann och mitt i city',
    paragraphs: [
      'Salong Drottninggatan Barbershop ligger på Drottninggatan 21 i centrala Örebro. Här görs herrklippning, skinfade, skäggtrimning och maskinklippning – enkelt, noggrant och utan krångel.',
      'Frisören Rawa står bakom stolen. Boka tid via Bokadirekt eller hör av dig på Instagram.'
    ],
    image: '/images/salongdrottninggatan/about.webp',
    imageAlt: 'Fade och skäggstyling i profil hos Salong Drottninggatan',
    imageRatio: '3 / 4',
    imagePosition: '50% 40%',
    facts: [
      { label: 'Adress', value: 'Drottninggatan 21' },
      { label: 'Betyg', value: '4,8 av 5 (391)' },
      { label: 'Öppet', value: 'Mån–fre 10–18' },
      { label: 'Instagram', value: '@salong_drottninggatan' }
    ]
  },
  gallery: {
    eyebrow: 'Från Instagram och Bokadirekt',
    title: 'Klippningar och produkter',
    images: [
      { src: '/images/salongdrottninggatan/gallery-1.webp', alt: 'Herrklippning med ljust hår stylat uppåt' },
      { src: '/images/salongdrottninggatan/gallery-2.webp', alt: 'Svartvit bild av herrklippning bakifrån' },
      { src: '/images/salongdrottninggatan/gallery-3.webp', alt: 'Svartvit bild av pojke med sidbena utomhus' },
      { src: '/images/salongdrottninggatan/gallery-4.webp', alt: 'Fade och skäggstyling i profil' },
      { src: '/images/salongdrottninggatan/gallery-5.webp', alt: 'Hårvårdsprodukter i hyllan på salongen' }
    ]
  },
  proof: {
    eyebrow: 'Betyg',
    title: 'Omdömen och fakta',
    facts: [
      { value: 'Drottninggatan 21', label: 'Mitt i centrala Örebro' },
      { value: 'Mån–fre 10–18', label: 'Lör 10–16, sön stängt' },
      { value: 'Rawa', label: 'Frisör bakom stolen' }
    ]
  },
  ctaBanner: {
    title: 'Boka din tid i city',
    text: 'Herrklippning, skinfade och skägg på Drottninggatan 21. Boka direkt via Bokadirekt.',
    button: { label: 'Boka på Bokadirekt', href: bookingUrl, external: true }
  },
  contact: {
    eyebrow: 'Kontakt och bokning',
    title: 'Boka tid eller hör av dig',
    intro:
      'Boka tid direkt via Bokadirekt. Har du frågor om klippning eller skägg går det bra att ringa eller skicka ett meddelande på Instagram.',
    channels: [
      { label: 'Bokning', text: 'Boka på Bokadirekt', href: bookingUrl, icon: 'calendar', external: true },
      { label: 'Telefon', text: '019-611 00 66', href: 'tel:+46196110066', icon: 'phone' },
      { label: 'Instagram', text: '@salong_drottninggatan', href: instagram, icon: 'instagram', external: true }
    ],
    note: 'Telefonnummer enligt Bolagsfakta. E-post saknas och kompletteras tillsammans med ägaren.'
  },
  demoNote:
    'Demosida framtagen till Alvin. Bilderna kommer från @salong_drottninggatan på Instagram och från salongens Bokadirekt-sida. Öppettider, tjänster och priser är hämtade från Bokadirekt i december 2026; telefonnummer från Bolagsfakta. Uppgifterna behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild framtagen för demosidan.',
  overview: {
    summary:
      'Barbershop och frisör på Drottninggatan med herrklippning, skinfade och skägg. Aktivt Instagram med inlägg 27 november 2026.',
    proof: 'Bion länkar bara till Bokadirekt. salongdrottninggatan.se är inte registrerad.'
  }
};
