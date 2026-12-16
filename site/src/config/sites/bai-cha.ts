import type { SiteConfig } from '../types';

const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Drottninggatan+27%2C+702+23+%C3%96rebro';
const instagram = 'https://www.instagram.com/baicha.orebro/';

export const baiCha: SiteConfig = {
  slug: 'bai-cha',
  brand: 'baicha',
  name: 'Bai Cha',
  category: 'Bubble tea och café',
  tagline: 'Bubble tea-café på Drottninggatan 27',
  seoTitle: 'Bai Cha – bubble tea och desserter på Drottninggatan 27, Örebro',
  description:
    'Bai Cha var först med bubble tea i Örebro. Bubble tea, milkshakes och desserter på Drottninggatan 27. Öppet mån–fre 10–19, lör 10–17, sön 11–17.',
  logo: { kind: 'lockup', sub: 'Bubble tea sedan 2020', alt: 'Bai Cha logotyp' },
  favicon: '/logos/favicon-baicha.svg',
  headerCta: { label: 'Instagram', href: instagram, external: true },
  business: {
    schemaType: 'CafeOrCoffeeShop',
    phone: '073-646 25 38',
    phoneHref: 'tel:+46736462538',
    address: { street: 'Drottninggatan 27', postalCode: '702 23', city: 'Örebro', country: 'SE' },
    mapUrl,
    socialProfiles: [instagram],
    rating: {
      value: 4.2,
      display: '4,2',
      count: '169 omdömen',
      source: 'Google',
      sourceLabel: 'på Google',
      url: mapUrl
    }
  },
  openingHours: [
    { label: 'Måndag–fredag', days: [0, 1, 2, 3, 4], opens: '10:00', closes: '19:00' },
    { label: 'Lördag', days: [5], opens: '10:00', closes: '17:00' },
    { label: 'Söndag', days: [6], opens: '11:00', closes: '17:00' }
  ],
  hoursNote:
    'Tiderna är hämtade från Google Maps och sidan Vågen och Krämaren. Foodora visar andra tider. Kontrollera med stället.',
  nav: [
    { label: 'Utbud', href: '#meny' },
    { label: 'Om', href: '#om' },
    { label: 'Galleri', href: '#galleri' },
    { label: 'Hitta hit', href: '#hitta-hit' },
    { label: 'Kontakt', href: '#kontakt' }
  ],
  hero: {
    eyebrow: 'Bubble tea-café på Drottninggatan 27',
    title: 'Örebros första bubble tea-café',
    titleHighlight: 'bubble tea-café',
    subtitle:
      'Bubble tea, milkshakes och desserter sedan 2020. Hos Bai Cha på Drottninggatan hittar du söta drycker och smaker som tiramisu, crème brûlée och mango.',
    image: '/images/baicha/hero.webp',
    imageAlt: 'En Bai Cha-kopp med kolasås och tapiokapärlor framför den gröna neonskylten',
    imagePosition: '50% 58%',
    primaryCta: { label: 'Se veckans smaker', href: instagram, external: true },
    secondaryCta: { label: 'Hitta till caféet', href: '#hitta-hit' },
    highlights: ['Sedan 2020', '4,2 av 5 på Google', 'Drottninggatan 27']
  },
  services: {
    id: 'meny',
    eyebrow: 'Meny och utbud',
    title: 'Bubbel, milkshake och något sött',
    intro:
      'Ett urval av drycker och desserter som syns i flödet. Den fulla menyn kan variera under året.',
    items: [
      {
        title: 'Bubble tea',
        description: 'Söta drycker med tapiokapärlor och smaker som tiramisu och crème brûlée.',
        icon: 'cup'
      },
      {
        title: 'Milkshakes och desserter',
        description: 'Till exempel Dulce de Leche-milkshake och Mango Sticky Rice.',
        icon: 'sparkles'
      },
      {
        title: 'Säsongsdrycker',
        description: 'Nya smaker dyker upp i flödet – bland annat grönt te med vattenmelon.',
        icon: 'leaf'
      }
    ],
    note: 'Aktuell meny och priser är inte publicerade än. [fyll i meny och priser tillsammans med ägaren] Se Instagram för nyheter.'
  },
  about: {
    eyebrow: 'Om Bai Cha',
    title: 'Färgstarkt, sött och mitt i city',
    paragraphs: [
      'Bai Cha öppnade 2020 och var först i Örebro med bubble tea. Här serveras söta drycker med tapiokapärlor och desserter i en lokal inspirerad av Taiwan.',
      'Utbudet varierar över säsong – från crème brûlée och mango till sommarens gröna te med vattenmelon. Nya smaker dyker upp i Instagramflödet.'
    ],
    image: '/images/baicha/about.webp',
    imageAlt: 'En hand räcker över en Bai Cha-kopp med kolasås och tapiokapärlor',
    imageRatio: '3 / 2',
    imagePosition: '50% 50%',
    facts: [
      { label: 'Adress', value: 'Drottninggatan 27' },
      { label: 'Öppet', value: 'Mån–fre 10–19' },
      { label: 'Sedan', value: '2020' },
      { label: 'Instagram', value: '@baicha.orebro' }
    ]
  },
  gallery: {
    eyebrow: 'Från Instagram',
    title: 'Sött i flödet',
    images: [
      {
        src: '/images/baicha/gallery-1.webp',
        alt: 'Mango sticky rice med färska mangobitar från Bai Cha'
      },
      {
        src: '/images/baicha/gallery-2.webp',
        alt: 'Mango sticky rice i en mugg från Bai Cha'
      },
      {
        src: '/images/baicha/gallery-3.webp',
        alt: 'Grönt te med vattenmelon och is från Bai Cha'
      },
      {
        src: '/images/baicha/gallery-4.webp',
        alt: 'Dulce de Leche-milkshake med vispad grädde och kolasås'
      }
    ]
  },
  proof: {
    eyebrow: 'Betyg',
    title: 'Omdömen och fakta',
    facts: [
      { value: 'Sedan 2020', label: 'Först i Örebro med bubble tea' },
      { value: 'Drottninggatan 27', label: 'Mitt i city' },
      { value: 'Mån–fre 10–19', label: 'Lör 10–17, sön 11–17' }
    ]
  },
  ctaBanner: {
    title: 'Sugen på något sött?',
    text: 'Följ flödet för nya smaker och säsongsdrycker. Vi finns på Drottninggatan 27 mitt i city.',
    button: { label: '@baicha.orebro', href: instagram, external: true }
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Hör av dig till Bai Cha',
    intro:
      'Frågor om smaker, öppettider eller beställningar? Ring eller skicka ett meddelande på Instagram.',
    channels: [
      { label: 'Telefon', text: '073-646 25 38', href: 'tel:+46736462538', icon: 'phone' },
      { label: 'Instagram', text: '@baicha.orebro', href: instagram, icon: 'instagram', external: true }
    ],
    note: 'Telefonnummer enligt Foodora (Bubble Bee AB). E-post saknas och kompletteras tillsammans med ägaren.'
  },
  demoNote:
    'Demosida framtagen till Alvin. Bilderna kommer från @baicha.orebro på Instagram samt från Krämarens butikssida. Öppettider är hämtade från Google Maps och Vågen och Krämaren i december 2026; telefonnummer från Foodora. Allt behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild framtagen för demosidan.',
  overview: {
    summary:
      'Örebros första bubble tea-café med drycker och desserter. Aktivt Instagram med senaste inlägg 29 oktober 2026.',
    proof: 'Ingen hemsidelänk i bion. baicha.se är inte registrerad.'
  }
};
