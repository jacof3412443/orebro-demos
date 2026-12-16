import type { SiteConfig } from '../types';

const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=Jakobsgatan+23B%2C+703+54+%C3%96rebro';
const bookingUrl = 'https://www.bokadirekt.se/places/rs-barber-134476';
const instagram = 'https://www.instagram.com/rsbarber.1/';

export const rsBarber: SiteConfig = {
  slug: 'rs-barber',
  brand: 'rsbarber',
  name: 'RS Barber',
  category: 'Barbershop',
  tagline: 'Barbershop på Jakobsgatan 23B',
  seoTitle: 'RS Barber – klippning, skägg och rakning på Jakobsgatan 23B, Örebro',
  description:
    'RS Barber är en barbershop på Jakobsgatan 23B i Örebro. Klippning 250 kr, klippning med skägg 300 kr. Öppet alla dagar 10–20. Boka tid via Bokadirekt.',
  logo: { kind: 'img', onDark: '/logos/rs-barber-light.webp', onLight: '/logos/rs-barber-dark.webp', alt: 'RS Barber logotyp' },
  favicon: '/logos/favicon-rsbarber.svg',
  headerCta: { label: 'Boka tid', href: bookingUrl, external: true },
  business: {
    schemaType: 'BarberShop',
    phone: '070-047 62 36',
    phoneHref: 'tel:+46700476236',
    address: { street: 'Jakobsgatan 23B', postalCode: '703 54', city: 'Örebro', country: 'SE' },
    mapUrl,
    socialProfiles: [instagram, bookingUrl],
    rating: {
      value: 5.0,
      display: '5,0',
      count: '226 betyg',
      source: 'Bokadirekt',
      sourceLabel: 'på Bokadirekt',
      url: bookingUrl
    },
    booking: { url: bookingUrl, label: 'Boka på Bokadirekt' }
  },
  openingHours: [{ label: 'Alla dagar', days: [0, 1, 2, 3, 4, 5, 6], opens: '10:00', closes: '20:00' }],
  hoursNote:
    'Enligt Bokadirekt och Google Maps (november–december 2026). Kontrollera aktuella tider vid bokning.',
  nav: [
    { label: 'Tjänster', href: '#tjanster' },
    { label: 'Om', href: '#om' },
    { label: 'Galleri', href: '#galleri' },
    { label: 'Hitta hit', href: '#hitta-hit' },
    { label: 'Kontakt', href: '#kontakt' }
  ],
  hero: {
    eyebrow: 'Barbershop på Jakobsgatan 23B',
    title: 'Klippning och skägg i Örebro',
    titleHighlight: 'Örebro',
    subtitle:
      'Barbershop på Jakobsgatan 23B med fokus på klippning, skäggtrim och rakning. Klassisk stil möter nya trender – med över sex års erfarenhet i branschen.',
    image: '/images/rsbarber/hero.webp',
    imageAlt: 'Fasaden till RS Barber på Jakobsgatan med skyltfönster och logotyp',
    imagePosition: '10% 50%',
    primaryCta: { label: 'Boka tid', href: bookingUrl, external: true },
    secondaryCta: { label: 'Se priser', href: '#tjanster' },
    highlights: ['5,0 av 5 på Bokadirekt', '6+ år i branschen', 'Alla dagar 10–20']
  },
  services: {
    id: 'tjanster',
    eyebrow: 'Tjänster och priser',
    title: 'Rent, skarpt och genomtänkt',
    intro:
      'Två tjänster går att boka online. Skäggtrim och rakning erbjuds också – fråga vid bokning.',
    items: [
      {
        title: 'Klippning',
        description: 'Klippning efter din stil, med fokus på form och detaljer.',
        icon: 'scissors',
        price: '250 kr',
        meta: '30 min'
      },
      {
        title: 'Klippning och skägg',
        description: 'Klippning och skäggformning i samma besök.',
        icon: 'razor',
        price: '300 kr',
        meta: '30 min'
      },
      {
        title: 'Skägg och rakning',
        description: 'Skäggtrim och rakning med känsla för detaljer. Kontakta salongen för pris.',
        icon: 'comb'
      }
    ],
    note: 'Priser och tider enligt Bokadirekt (december 2026). E-post saknas och kompletteras tillsammans med ägaren.'
  },
  about: {
    eyebrow: 'Om salongen',
    title: 'Personlig barberarupplevelse på Jakobsgatan',
    paragraphs: [
      'RS Barber erbjuder klippning, skäggtrim och rakning med känsla för stil och detaljer. Med över sex års erfarenhet i branschen blir varje besök en personlig upplevelse i en avslappnad miljö.',
      'Klassisk stil kombineras med de senaste trenderna. Boka tid via Bokadirekt eller hör av dig på Instagram.'
    ],
    image: '/images/rsbarber/about.webp',
    imageAlt: 'RS Barbers logotyp på mörk botten med tunna mässingsränder',
    imageRatio: '4 / 5',
    facts: [
      { label: 'Adress', value: 'Jakobsgatan 23B' },
      { label: 'Betyg', value: '5,0 av 5 (226)' },
      { label: 'Öppet', value: 'Alla dagar 10–20' },
      { label: 'Instagram', value: '@rsbarber.1' }
    ]
  },
  gallery: {
    eyebrow: 'Från Instagram och Bokadirekt',
    title: 'Friskt från stolen',
    images: [
      { src: '/images/rsbarber/gallery-1.webp', alt: 'Kund med fade och lockigt hår i stolen hos RS Barber' },
      { src: '/images/rsbarber/gallery-2.webp', alt: 'Barberare trimmar en fade med maskin' },
      { src: '/images/rsbarber/gallery-3.webp', alt: 'Barberare klipper överkammen med maskin' },
      { src: '/images/rsbarber/gallery-4.webp', alt: 'Interiör med spegel och handfat hos RS Barber' },
      { src: '/images/rsbarber/gallery-5.webp', alt: 'Kund i RS Barber-kappa med logotypen på ryggen' }
    ]
  },
  proof: {
    eyebrow: 'Betyg',
    title: 'Omdömen och fakta',
    facts: [
      { value: '6+ år', label: 'I branschen' },
      { value: 'Alla dagar 10–20', label: 'Enligt Bokadirekt' },
      { value: 'Jakobsgatan 23B', label: 'Örebro' }
    ]
  },
  ctaBanner: {
    title: 'Dags för en klippning?',
    text: 'Boka tid online – eller hör av dig på Instagram om du vill fråga något först.',
    button: { label: 'Boka på Bokadirekt', href: bookingUrl, external: true }
  },
  contact: {
    eyebrow: 'Kontakt och bokning',
    title: 'Boka tid eller hör av dig',
    intro:
      'Boka tid direkt via Bokadirekt. Har du frågor om klippning, skägg eller rakning går det bra att ringa eller skicka ett meddelande på Instagram.',
    channels: [
      { label: 'Bokning', text: 'Boka på Bokadirekt', href: bookingUrl, icon: 'calendar', external: true },
      { label: 'Telefon', text: '070-047 62 36', href: 'tel:+46700476236', icon: 'phone' },
      { label: 'Instagram', text: '@rsbarber.1', href: instagram, icon: 'instagram', external: true }
    ],
    note: 'Telefonnummer enligt Google Maps. E-post saknas och kompletteras tillsammans med ägaren.'
  },
  demoNote:
    'Demosida framtagen till Alvin. Bilderna kommer från @rsbarber.1 på Instagram och från salongens Bokadirekt-sida. Logotypen är bolagets egen, från Bokadirekt. Öppettider, tjänster och priser är hämtade från Bokadirekt i december 2026; telefonnummer från Google Maps. Uppgifterna behöver bekräftas av ägaren.',
  overview: {
    summary:
      'Barbershop på Jakobsgatan med klippning, skägg och rakning. Aktivt Instagram med inlägg 14 november 2026.',
    proof: 'Bion länkar bara till Bokadirekt. rsbarber.se är inte registrerad.'
  }
};
