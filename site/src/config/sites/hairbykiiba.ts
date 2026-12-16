import type { SiteConfig } from '../types';

const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=Tr%C3%A4dg%C3%A5rdsgatan+22B%2C+702+12+%C3%96rebro';
const bookingUrl = 'https://www.bokadirekt.se/places/hairbykiiba-132437';
const instagram = 'https://www.instagram.com/Hairbykiiba/';

export const hairbyKiiba: SiteConfig = {
  slug: 'hairbykiiba',
  brand: 'hairbykiiba',
  name: 'HairbyKiiba',
  category: 'Frisör och hårfärg',
  tagline: 'Frisör på Trädgårdsgatan 22B',
  seoTitle: 'HairbyKiiba – frisör med fokus på färg och balayage i Örebro',
  description:
    'HairbyKiiba på Trädgårdsgatan 22B i Örebro. Klippning, färg, balayage, styling och extensions. 4,9 av 5 i betyg. Boka tid via Bokadirekt.',
  logo: { kind: 'img', onDark: '/logos/hairbykiiba-light.webp', onLight: '/logos/hairbykiiba-dark.webp', alt: 'HairbyKiiba logotyp' },
  favicon: '/logos/favicon-hairbykiiba.svg',
  headerCta: { label: 'Boka tid', href: bookingUrl, external: true },
  business: {
    schemaType: 'HairSalon',
    phone: '073-643 11 90',
    phoneHref: 'tel:+46736431190',
    address: { street: 'Trädgårdsgatan 22B', postalCode: '702 12', city: 'Örebro', country: 'SE' },
    mapUrl,
    socialProfiles: [instagram, bookingUrl],
    rating: {
      value: 4.9,
      display: '4,9',
      count: '114 betyg',
      source: 'Bokadirekt',
      sourceLabel: 'på Bokadirekt',
      url: bookingUrl
    },
    booking: { url: bookingUrl, label: 'Boka på Bokadirekt' }
  },
  openingHours: [
    { label: 'Måndag–torsdag', days: [0, 1, 2, 3], opens: '10:00', closes: '17:00' },
    { label: 'Fredag', days: [4], opens: '10:00', closes: '18:00' },
    { label: 'Lördag', days: [5], opens: '12:00', closes: '18:00' },
    { label: 'Söndag', days: [6], closed: true }
  ],
  hoursNote:
    'Tider enligt Bokadirekt. Helger gäller endast efter överenskommelse. Kontrollera aktuella tider vid bokning.',
  nav: [
    { label: 'Tjänster', href: '#tjanster' },
    { label: 'Om', href: '#om' },
    { label: 'Galleri', href: '#galleri' },
    { label: 'Hitta hit', href: '#hitta-hit' },
    { label: 'Kontakt', href: '#kontakt' }
  ],
  hero: {
    eyebrow: 'Frisör på Trädgårdsgatan 22B',
    title: 'Färg, balayage och frisyrer i Örebro',
    titleHighlight: 'Örebro',
    subtitle:
      'Hos HairbyKiiba möts du av en erfaren frisör som brinner för färg. Salongen ligger på Trädgårdsgatan 22B inne hos FRISÖR&CO – mitt i Örebro.',
    image: '/images/hairbykiiba/hero.webp',
    imageAlt: 'Kvinna med långt, vågigt blont hår i salongen hos HairbyKiiba',
    imagePosition: '35% 50%',
    primaryCta: { label: 'Boka din tid', href: bookingUrl, external: true },
    secondaryCta: { label: 'Se färgjobben', href: '#galleri' },
    highlights: ['4,9 av 5 på Bokadirekt', '11+ år som frisör', 'Trädgårdsgatan 22B']
  },
  services: {
    id: 'tjanster',
    eyebrow: 'Tjänster',
    title: 'Från klippning till färg och styling',
    intro:
      'Ett urval av tjänsterna som går att boka. Hela utbudet med tider och priser finns på bokningssidan.',
    items: [
      { title: 'Klippning', description: 'Dam-, herr- och barnklippning samt luggklippning.', icon: 'scissors' },
      { title: 'Färg och balayage', description: 'Bottenfärg, slingor och balayage – Kiibas specialitet.', icon: 'droplet' },
      { title: 'Styling', description: 'Fön, festfrisyrer och bruduppsättning.', icon: 'wind' },
      { title: 'Extensions', description: 'Keratinextensions i olika längder och volymer.', icon: 'sparkles' },
      { title: 'Fransar och bryn', description: 'Brynplock samt färgning av bryn och fransar.', icon: 'eye' },
      { title: 'Skäggtrim', description: 'Skäggtrimning som tillägg till klippning.', icon: 'comb' }
    ],
    note: 'Priser, kampanjer och lediga tider finns på Bokadirekt. E-post saknas och kompletteras tillsammans med ägaren.'
  },
  about: {
    eyebrow: 'Om salongen',
    title: 'Färg och form med elva års erfarenhet',
    paragraphs: [
      'Kiiba har över elva års erfarenhet som frisör och beskriver färgbehandlingar – särskilt balayage – som sitt specialområde. Arbetet utgår alltid från dina önskemål och hårets förutsättningar.',
      'Salongen ligger inne hos FRISÖR&CO på Trädgårdsgatan 22B. Boka tid via Bokadirekt eller skicka ett meddelande på Instagram.'
    ],
    image: '/images/hairbykiiba/about.webp',
    imageAlt: 'Långt, rakt blont hår färgat hos HairbyKiiba',
    imageRatio: '3 / 2',
    imagePosition: '50% 40%',
    facts: [
      { label: 'Adress', value: 'Trädgårdsgatan 22B' },
      { label: 'Betyg', value: '4,9 av 5 (114)' },
      { label: 'Öppet', value: 'Mån–tors 10–17' },
      { label: 'Instagram', value: '@hairbykiiba' }
    ]
  },
  gallery: {
    eyebrow: 'Från Instagram och Bokadirekt',
    title: 'Hår från salongsstolen',
    images: [
      { src: '/images/hairbykiiba/gallery-1.webp', alt: 'Långt blont hår med mjuka nyanser' },
      { src: '/images/hairbykiiba/gallery-2.webp', alt: 'Ljust, rakt hår bakifrån' },
      { src: '/images/hairbykiiba/gallery-3.webp', alt: 'Långt ljust hår bakifrån' },
      { src: '/images/hairbykiiba/gallery-4.webp', alt: 'Kort blont bobfrisyr' },
      { src: '/images/hairbykiiba/gallery-5.webp', alt: 'Uppsatt brunt hår med knut' }
    ]
  },
  proof: {
    eyebrow: 'Betyg',
    title: 'Omdömen och fakta',
    facts: [
      { value: '11+ år', label: 'Erfarenhet som frisör' },
      { value: 'Balayage', label: 'Specialområde' },
      { value: 'Trädgårdsgatan 22B', label: 'Hos FRISÖR&CO' }
    ]
  },
  ctaBanner: {
    title: 'Redo för ny färg?',
    text: 'Boka tid via Bokadirekt eller skicka ett meddelande på Instagram. Vi utgår alltid från dina önskemål.',
    button: { label: 'Boka på Bokadirekt', href: bookingUrl, external: true }
  },
  contact: {
    eyebrow: 'Kontakt och bokning',
    title: 'Boka tid eller hör av dig',
    intro:
      'Boka direkt via Bokadirekt. Vill du hellre skicka ett meddelande går det bra via SMS eller Instagram.',
    channels: [
      { label: 'Bokning', text: 'Boka på Bokadirekt', href: bookingUrl, icon: 'calendar', external: true },
      { label: 'Telefon och SMS', text: '073-643 11 90', href: 'tel:+46736431190', icon: 'phone' },
      { label: 'Instagram', text: '@hairbykiiba', href: instagram, icon: 'instagram', external: true }
    ],
    note: 'Telefonnummer enligt kontots Instagram-bio. E-post saknas och kompletteras tillsammans med ägaren.',
    image: {
      src: '/images/hairbykiiba/storefront.webp',
      alt: 'Entrén till FRISÖR&CO på Trädgårdsgatan 22B där HairbyKiiba håller till'
    }
  },
  demoNote:
    'Demosida framtagen till Alvin. Bilderna kommer från @hairbykiiba på Instagram och från salongens Bokadirekt-sida. Öppettider, tjänster och betyg är hämtade från Bokadirekt i december 2026; telefonnummer från Instagram-bion. Uppgifterna behöver bekräftas av ägaren. Logotypen är hämtad från salongens Bokadirekt-sida.',
  overview: {
    summary:
      'Frisör med fokus på färg och balayage, verksam hos FRISÖR&CO. Aktivt Instagram med inlägg 15 december 2026.',
    proof: 'Bion länkar bara till Bokadirekt. hairbykiiba.se är inte registrerad.'
  }
};
