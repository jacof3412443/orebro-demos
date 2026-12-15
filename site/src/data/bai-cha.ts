import type { Business } from './types';

export const baiCha: Business = {
  slug: 'bai-cha',
  brand: 'baicha',
  name: 'Bai Cha',
  displayName: 'Bai Cha',
  sub: 'Bubble tea, Örebro',
  category: 'Bubble tea & café',
  mark: { kind: 'text', text: 'BC', alt: 'Bai Cha' },
  seo: {
    title: 'Bai Cha – bubble tea och desserter på Drottninggatan 27, Örebro',
    description:
      'Bai Cha var först med bubble tea i Örebro. Bubble tea, milkshakes och desserter på Drottninggatan 27. Öppet mån–fre 10–19, lör 10–17, sön 11–17.'
  },
  nav: [
    { label: 'Om', href: '#om' },
    { label: 'Meny', href: '#meny' },
    { label: 'Galleri', href: '#galleri' },
    { label: 'Hitta hit', href: '#hitta-hit' }
  ],
  headerCta: {
    label: 'Instagram',
    href: 'https://www.instagram.com/baicha.orebro/',
    icon: 'instagram',
    primary: true,
    external: true
  },
  hero: {
    eyebrow: 'Bubble tea-café, Drottninggatan 27',
    title: 'Örebros första',
    titleAccent: 'bubble tea-café',
    lead:
      'Bubble tea, milkshakes och desserter sedan 2020. Hos Bai Cha på Drottninggatan hittar du söta drycker och smaker som tiramisu, crème brûlée och mango.',
    image: {
      src: '/images/baicha/baicha-6.webp',
      alt: 'Dulce de Leche Milkshake med vispad grädde och kolasås från Bai Cha'
    },
    showcase: {
      label: 'Välj en smak',
      items: [
        { label: 'Dulce de Leche', src: '/images/baicha/baicha-6.webp', alt: 'Dulce de Leche Milkshake med vispad grädde och kolasås' },
        { label: 'Crème Brûlée', src: '/images/baicha/baicha-2.webp', alt: 'Crème Brûlée i en mugg från Bai Cha' },
        { label: 'Mango Sticky Rice', src: '/images/baicha/baicha-4.webp', alt: 'Mango Sticky Rice i en mugg från Bai Cha' },
        { label: 'Grönt te', src: '/images/baicha/baicha-5.webp', alt: 'Grönt te med vattenmelon i en genomskinlig mugg' }
      ]
    },
    primary: {
      label: 'Se veckans smaker',
      href: 'https://www.instagram.com/baicha.orebro/',
      icon: 'instagram',
      primary: true,
      external: true
    },
    secondary: { label: 'Hitta till caféet', href: '#hitta-hit', icon: 'pin' },
    badges: [
      { strong: 'Sedan 2020', label: 'Först i Örebro med bubble tea' },
      { strong: '4,2 av 5', label: '169 omdömen på Google' },
      { strong: 'Drottninggatan 27', label: 'Mitt i city' }
    ]
  },
  about: {
    kicker: 'Om Bai Cha',
    title: 'Färgstarkt, sött och mitt i city',
    paragraphs: [
      'Bai Cha öppnade 2020 och var först i Örebro med bubble tea. Här serveras söta drycker med tapiokapärlor och desserter i en lokal inspirerad av Taiwan.',
      'Utbudet varierar över säsong – från crème brûlée och mango till sommarens gröna te med vattenmelon. Nya smaker dyker upp i Instagramflödet.'
    ],
    image: {
      src: '/images/baicha/baicha-2.webp',
      alt: 'Crème Brûlée i en plastmugg med sugrör från Bai Cha'
    },
    facts: [
      { label: 'Adress', value: 'Drottninggatan 27, Örebro' },
      { label: 'Öppet', value: 'Mån–fre 10–19' },
      { label: 'Instagram', value: '@baicha.orebro' },
      { label: 'Sedan', value: '2020' }
    ]
  },
  services: {
    id: 'meny',
    kicker: 'Meny & utbud',
    title: 'Bubbel, milkshake och något sött',
    intro:
      'Ett urval av drycker och desserter som syns i flödet. Den fulla menyn kan variera under året.',
    items: [
      {
        name: 'Bubble tea',
        desc: 'Söta drycker med tapiokapärlor och smaker som tiramisu och crème brûlée.'
      },
      {
        name: 'Milkshakes & desserter',
        desc: 'Till exempel Dulce de Leche Milkshake och Mango Sticky Rice.'
      },
      {
        name: 'Säsongsdrycker',
        desc: 'Nya smaker dyker upp i flödet – bland annat grönt te med vattenmelon.'
      }
    ],
    note: 'Aktuell meny och priser är inte publicerade än. [fyll i meny och priser tillsammans med ägaren] Se Instagram för nyheter.'
  },
  gallery: {
    id: 'galleri',
    kicker: 'Från Instagram',
    title: 'Sött i flödet',
    intro: 'Bilderna är hämtade från kontots egna inlägg på Instagram.',
    items: [
      {
        src: '/images/baicha/baicha-4.webp',
        alt: 'Mango Sticky Rice i en mugg från Bai Cha',
        caption: 'Mango Sticky Rice'
      },
      {
        src: '/images/baicha/baicha-3.webp',
        alt: 'Mango Sticky Rice med färska mangobitar',
        caption: 'Med mango'
      },
      {
        src: '/images/baicha/baicha-5.webp',
        alt: 'Grönt te med vattenmelon i en genomskinlig mugg',
        caption: 'Grönt te & vattenmelon'
      },
      {
        src: '/images/baicha/baicha-2.webp',
        alt: 'Crème Brûlée i en mugg',
        caption: 'Crème Brûlée'
      },
      {
        src: '/images/baicha/baicha-6.webp',
        alt: 'Dulce de Leche Milkshake Deluxe',
        caption: 'Dulce de Leche Milkshake'
      }
    ]
  },
  visit: {
    id: 'hitta-hit',
    kicker: 'Hitta hit',
    title: 'Öppettider & kontakt',
    hours: [
      { day: 'Måndag–fredag', time: '10–19' },
      { day: 'Lördag', time: '10–17' },
      { day: 'Söndag', time: '11–17' }
    ],
    hoursNote:
      'Tiderna är hämtade från Google Maps och sidan Vågen & Krämaren. Foodora visar andra tider – kontrollera med stället.',
    address: { line1: 'Drottninggatan 27', line2: '702 23 Örebro' },
    phone: '073-646 25 38',
    phoneNote: 'Telefonnummer enligt Foodora (Bubble Bee AB). Bekräftas av ägaren.',
    mapHref:
      'https://www.google.com/maps/search/?api=1&query=Drottninggatan+27%2C+702+23+%C3%96rebro',
    actions: [
      {
        label: 'Följ på Instagram',
        href: 'https://www.instagram.com/baicha.orebro/',
        icon: 'instagram',
        primary: true,
        external: true
      },
      {
        label: 'Vägbeskrivning',
        href: 'https://www.google.com/maps/search/?api=1&query=Drottninggatan+27%2C+702+23+%C3%96rebro',
        icon: 'pin',
        external: true
      }
    ]
  },
  cta: {
    title: 'Sugen på något sött?',
    text: 'Följ flödet för nya smaker och säsongsdrycker. Vi finns på Drottninggatan 27 mitt i city.',
    actions: [
      {
        label: '@baicha.orebro',
        href: 'https://www.instagram.com/baicha.orebro/',
        icon: 'instagram',
        primary: true,
        external: true
      }
    ]
  },
  demoNote:
    'Demosida framtagen till Alvin. Bilderna kommer från @baicha.orebro på Instagram. Öppettider är hämtade från Google Maps och Vågen & Krämaren i december 2026; telefonnummer från Foodora. Allt behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild.',
  overview: {
    summary:
      'Örebros första bubble tea-café med drycker och desserter. Aktivt Instagram med senaste inlägg 29 oktober 2026.',
    proof: 'Ingen hemsidelänk i bion. baicha.se är inte registrerad.'
  }
};
