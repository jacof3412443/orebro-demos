import type { Business } from './types';

export const hairbyKiiba: Business = {
  slug: 'hairbykiiba',
  brand: 'hairbykiiba',
  name: 'HairbyKiiba',
  displayName: 'HairbyKiiba',
  sub: 'Frisör, Örebro',
  category: 'Frisör & hårfärg',
  mark: { kind: 'text', text: 'K', alt: 'HairbyKiiba' },
  seo: {
    title: 'HairbyKiiba – frisör med fokus på färg och balayage i Örebro',
    description:
      'HairbyKiiba på Trädgårdsgatan 22B i Örebro. Klippning, färg, balayage, styling och extensions. 4,9 av 5 i betyg. Boka tid via Bokadirekt.'
  },
  nav: [
    { label: 'Om', href: '#om' },
    { label: 'Tjänster', href: '#tjanster' },
    { label: 'Galleri', href: '#galleri' },
    { label: 'Hitta hit', href: '#hitta-hit' }
  ],
  headerCta: {
    label: 'Boka tid',
    href: 'https://www.bokadirekt.se/places/hairbykiiba-132437',
    icon: 'calendar',
    primary: true,
    external: true
  },
  hero: {
    eyebrow: 'Frisör, Trädgårdsgatan 22B',
    title: 'Färg, balayage och frisyrer i',
    titleAccent: 'Örebro',
    lead:
      'Hos HairbyKiiba möts du av en erfaren frisör som brinner för färg. Salongen ligger på Trädgårdsgatan 22B inne hos FRISÖR&CO – mitt i Örebro.',
    image: {
      src: '/images/hairbykiiba/hairbykiiba-1.webp',
      alt: 'Långt blont hår med mjuka nyanser hos HairbyKiiba'
    },
    showcase: {
      label: 'Välj tjänst',
      items: [
        { label: 'Balayage', src: '/images/hairbykiiba/hairbykiiba-1.webp', alt: 'Långt blont hår med mjuka nyanser efter balayage' },
        { label: 'Ansiktsramande slingor', src: '/images/hairbykiiba/hairbykiiba-7.webp', alt: 'Ansiktsramande slingor i långt blont hår' },
        { label: 'Ljust & rakt', src: '/images/hairbykiiba/hairbykiiba-2.webp', alt: 'Ljust, rakt hår färgat hos HairbyKiiba' },
        { label: 'Kort bob', src: '/images/hairbykiiba/hairbykiiba-6.webp', alt: 'Kort blont bobfrisyr' }
      ]
    },
    primary: {
      label: 'Boka din tid',
      href: 'https://www.bokadirekt.se/places/hairbykiiba-132437',
      icon: 'calendar',
      primary: true,
      external: true
    },
    secondary: { label: 'Se färgjobben', href: '#galleri' },
    badges: [
      { strong: '4,9 av 5', label: '114 betyg på Bokadirekt' },
      { strong: '11+ år', label: 'Erfarenhet som frisör' },
      { strong: 'Balayage', label: 'Specialområde' }
    ]
  },
  about: {
    kicker: 'Om salongen',
    title: 'Färg och form med elva års erfarenhet',
    paragraphs: [
      'Kiiba har över elva års erfarenhet som frisör och beskriver färgbehandlingar – särskilt balayage – som sitt specialområde. Arbetet utgår alltid från dina önskemål och hårets förutsättningar.',
      'Salongen ligger inne hos FRISÖR&CO på Trädgårdsgatan 22B. Boka tid via Bokadirekt eller skicka ett meddelande på Instagram.'
    ],
    image: {
      src: '/images/hairbykiiba/hairbykiiba-7.webp',
      alt: 'Ansiktsramande slingor i långt blont hår'
    },
    facts: [
      { label: 'Adress', value: 'Trädgårdsgatan 22B' },
      { label: 'Betyg', value: '4,9 av 5 (114)' },
      { label: 'Öppet', value: 'Mån–tors 10–17' },
      { label: 'Instagram', value: '@hairbykiiba' }
    ]
  },
  services: {
    id: 'tjanster',
    kicker: 'Tjänster',
    title: 'Från klippning till färg och styling',
    intro:
      'Ett urval av tjänsterna som går att boka. Hela utbudet med tider och priser finns på bokningssidan.',
    items: [
      { name: 'Klippning', desc: 'Dam-, herr- och barnklippning samt luggklippning.' },
      { name: 'Färg & balayage', desc: 'Bottenfärg, slingor och balayage – Kiibas specialitet.' },
      { name: 'Styling', desc: 'Fön, festfrisyrer och bruduppsättning.' },
      { name: 'Extensions', desc: 'Keratinextensions i olika längder och volymer.' },
      { name: 'Fransar & bryn', desc: 'Brynplock samt färgning av bryn och fransar.' },
      { name: 'Skäggtrim', desc: 'Skäggtrimning som tillägg till klippning.' }
    ],
    note: 'Priser, kampanjer och lediga tider finns på Bokadirekt. E-post saknas och kompletteras tillsammans med ägaren.'
  },
  gallery: {
    id: 'galleri',
    kicker: 'Från Instagram',
    title: 'Hår från salongsstolen',
    intro: 'Bilderna är hämtade från kontots egna inlägg på Instagram.',
    items: [
      {
        src: '/images/hairbykiiba/hairbykiiba-1.webp',
        alt: 'Långt blont hår med mjuka nyanser',
        caption: 'Mjuk blond'
      },
      {
        src: '/images/hairbykiiba/hairbykiiba-7.webp',
        alt: 'Ansiktsramande slingor i blont hår',
        caption: 'Ansiktsramande slingor'
      },
      {
        src: '/images/hairbykiiba/hairbykiiba-2.webp',
        alt: 'Ljust, rakt hår färgat hos HairbyKiiba',
        caption: 'Ljust & rakt'
      },
      {
        src: '/images/hairbykiiba/hairbykiiba-3.webp',
        alt: 'Långt ljust hår bakifrån',
        caption: 'Långt & ljust'
      },
      {
        src: '/images/hairbykiiba/hairbykiiba-6.webp',
        alt: 'Kort blont bobfrisyr',
        caption: 'Kort bob'
      }
    ]
  },
  visit: {
    id: 'hitta-hit',
    kicker: 'Hitta hit',
    title: 'Öppettider & bokning',
    hours: [
      { day: 'Måndag–torsdag', time: '10–17' },
      { day: 'Fredag', time: '10–18' },
      { day: 'Lördag', time: '12–18 *' },
      { day: 'Söndag', time: 'Stängt', closed: true }
    ],
    hoursNote:
      'Tider enligt Bokadirekt. * Helger gäller endast efter överenskommelse. Kontrollera aktuella tider vid bokning.',
    address: { line1: 'Trädgårdsgatan 22B', line2: '702 12 Örebro' },
    phone: '073-643 11 90',
    phoneNote: 'Bokning och frågor via SMS. Numret står i kontots Instagram-bio.',
    mapHref:
      'https://www.google.com/maps/search/?api=1&query=Tr%C3%A4dg%C3%A5rdsgatan+22B%2C+702+12+%C3%96rebro',
    actions: [
      {
        label: 'Boka på Bokadirekt',
        href: 'https://www.bokadirekt.se/places/hairbykiiba-132437',
        icon: 'calendar',
        primary: true,
        external: true
      },
      {
        label: 'Följ på Instagram',
        href: 'https://www.instagram.com/Hairbykiiba/',
        icon: 'instagram',
        external: true
      },
      {
        label: 'Vägbeskrivning',
        href: 'https://www.google.com/maps/search/?api=1&query=Tr%C3%A4dg%C3%A5rdsgatan+22B%2C+702+12+%C3%96rebro',
        icon: 'pin',
        external: true
      }
    ]
  },
  cta: {
    title: 'Redo för ny färg?',
    text: 'Boka tid via Bokadirekt eller skicka ett meddelande på Instagram. Vi utgår alltid från dina önskemål.',
    actions: [
      {
        label: 'Boka på Bokadirekt',
        href: 'https://www.bokadirekt.se/places/hairbykiiba-132437',
        icon: 'calendar',
        primary: true,
        external: true
      }
    ]
  },
  demoNote:
    'Demosida framtagen till Alvin. Bilderna kommer från @hairbykiiba på Instagram. Öppettider, tjänster och betyg är hämtade från Bokadirekt i december 2026; telefonnummer från Instagram-bion. Uppgifterna behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild.',
  overview: {
    summary:
      'Frisör med fokus på färg och balayage, verksam hos FRISÖR&CO. Aktivt Instagram med inlägg 15 december 2026.',
    proof: 'Bion länkar bara till Bokadirekt. hairbykiiba.se är inte registrerad.'
  }
};
