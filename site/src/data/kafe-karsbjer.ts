import type { Business } from './types';

export const kafeKarsbjer: Business = {
  slug: 'kafe-karsbjer',
  brand: 'karsbjer',
  name: 'Kafé Karsbjer',
  displayName: 'Kafé Karsbjer',
  sub: 'Wadköping, Örebro',
  category: 'Kafé & hantverksbageri',
  mark: { kind: 'text', text: 'KK', alt: 'Kafé Karsbjer' },
  seo: {
    title: 'Kafé Karsbjer – hantverksbageri och fika i Wadköping, Örebro',
    description:
      'Kafé Karsbjer är ett hantverksbageri i Wadköping, Örebro. Nygräddat bröd, söta bakverk och kaffe från lokala Pennybridge Roasters. Öppet tis–sön 10–16.'
  },
  nav: [
    { label: 'Om', href: '#om' },
    { label: 'Meny', href: '#meny' },
    { label: 'Galleri', href: '#galleri' },
    { label: 'Hitta hit', href: '#hitta-hit' }
  ],
  headerCta: {
    label: 'Instagram',
    href: 'https://www.instagram.com/kafe_karsbjer/',
    icon: 'instagram',
    primary: true,
    external: true
  },
  hero: {
    eyebrow: 'Kafé och hantverksbageri i Wadköping',
    title: 'Fika och nybakat i',
    titleAccent: 'Wadköping',
    lead:
      'Ett litet hantverksbageri i en bagarstuga mitt i historiska Wadköping. Här finns nygräddat bröd, söta bakverk och kaffe från lokala Pennybridge Roasters.',
    image: {
      src: '/images/karsbjer/karsbjer-2.webp',
      alt: 'Nybakad pain au chocolat och en bulle från Kafé Karsbjer'
    },
    showcase: {
      label: 'Visa ur utbudet',
      items: [
        { label: 'Pain au chocolat', src: '/images/karsbjer/karsbjer-2.webp', alt: 'Nybakad pain au chocolat och en bulle från Kafé Karsbjer' },
        { label: 'Kanelbulle & kaffe', src: '/images/karsbjer/karsbjer-3.webp', alt: 'Kanelbulle med pärlsocker och en kopp kaffe' },
        { label: 'Tårtbitar', src: '/images/karsbjer/karsbjer-4.webp', alt: 'Tårtbitar med choklad på brickor' },
        { label: 'Till helgen', src: '/images/karsbjer/karsbjer-6.webp', alt: 'Nygräddade bullar med texten inför helgen' }
      ]
    },
    primary: {
      label: 'Se dagens bakverk',
      href: 'https://www.instagram.com/kafe_karsbjer/',
      icon: 'instagram',
      primary: true,
      external: true
    },
    secondary: { label: 'Hitta till bagarstugan', href: '#hitta-hit', icon: 'pin' },
    badges: [
      { strong: '4,7 av 5', label: '18 omdömen på Google' },
      { strong: 'Tis–sön 10–16', label: 'Måndag stängt' },
      { strong: 'Wadköping', label: 'Bertil Waldéns gata 1A' }
    ]
  },
  about: {
    kicker: 'Om bageriet',
    title: 'Ett litet bageri i historiska Wadköping',
    paragraphs: [
      'Kafé Karsbjer håller till i en bagarstuga i Wadköping. Här kan du slå dig ner för en fika eller köpa med dig nybakat bröd hem.',
      'I disken finns bland annat kanelbullar, pain au chocolat och annat säsongsbetonat fika. Kaffet kommer från lokala Pennybridge Roasters.'
    ],
    image: {
      src: '/images/karsbjer/karsbjer-1.webp',
      alt: 'Bakelser och bullar i disken på Kafé Karsbjer'
    },
    facts: [
      { label: 'Adress', value: 'Bertil Waldéns gata 1A, Wadköping' },
      { label: 'Öppet', value: 'Tis–sön 10–16' },
      { label: 'Instagram', value: '@kafe_karsbjer' },
      { label: 'Kaffe', value: 'Pennybridge Roasters' }
    ]
  },
  services: {
    id: 'meny',
    kicker: 'Meny & utbud',
    title: 'Bakat för fika – och för att ta med hem',
    intro:
      'Ett urval av det som syns i flödet och i disken. Sortimentet följer säsongen och kan variera från dag till dag.',
    items: [
      {
        name: 'Kanelbullar & bakverk',
        desc: 'Klassiska bullar, croissanter och söta bakverk – ofta med säsongens smaker.'
      },
      {
        name: 'Färskt bröd',
        desc: 'Hantverksbakat bröd och matiga alternativ, som pretzlar, bagels och frallor.'
      },
      {
        name: 'Kaffe & fika',
        desc: 'Kaffe från lokala Pennybridge Roasters, att njuta på plats eller ta med hem.'
      }
    ],
    note: 'Aktuell meny och priser är inte publicerade än. [fyll i meny och priser tillsammans med ägaren]'
  },
  gallery: {
    id: 'galleri',
    kicker: 'Från Instagram',
    title: 'Dagens bakverk i flödet',
    intro: 'Bilderna är hämtade från kontots egna inlägg på Instagram.',
    items: [
      {
        src: '/images/karsbjer/karsbjer-3.webp',
        alt: 'Kanelbulle med pärlsocker och kaffe',
        caption: 'Kanelbulle & kaffe'
      },
      {
        src: '/images/karsbjer/karsbjer-4.webp',
        alt: 'Tårtbitar med choklad på brickor',
        caption: 'Tårtbitar'
      },
      {
        src: '/images/karsbjer/karsbjer-5.webp',
        alt: 'Kanelbulle och bakelse på brickor',
        caption: 'Dagens bakverk'
      },
      {
        src: '/images/karsbjer/karsbjer-6.webp',
        alt: 'Nygräddade bullar med texten inför helgen',
        caption: 'Till helgen'
      }
    ]
  },
  visit: {
    id: 'hitta-hit',
    kicker: 'Hitta hit',
    title: 'Öppettider & kontakt',
    hours: [
      { day: 'Måndag', time: 'Stängt', closed: true },
      { day: 'Tisdag', time: '10–16' },
      { day: 'Onsdag', time: '10–16' },
      { day: 'Torsdag', time: '10–16' },
      { day: 'Fredag', time: '10–16' },
      { day: 'Lördag', time: '10–16' },
      { day: 'Söndag', time: '10–16' }
    ],
    hoursNote:
      'Tiderna är hämtade från kontots Instagram-bio och Google Maps. Kontrollera avvikelser kring helger och högtider.',
    address: { line1: 'Bertil Waldéns gata 1A', line2: '702 15 Örebro' },
    phone: '072-157 48 73',
    phoneNote: 'Telefonnummer enligt Google Maps. Bekräftas av ägaren.',
    mapHref:
      'https://www.google.com/maps/search/?api=1&query=Bertil+Wald%C3%A9ns+gata+1A%2C+702+15+%C3%96rebro',
    actions: [
      {
        label: 'Följ på Instagram',
        href: 'https://www.instagram.com/kafe_karsbjer/',
        icon: 'instagram',
        primary: true,
        external: true
      },
      {
        label: 'Vägbeskrivning',
        href: 'https://www.google.com/maps/search/?api=1&query=Bertil+Wald%C3%A9ns+gata+1A%2C+702+15+%C3%96rebro',
        icon: 'pin',
        external: true
      }
    ]
  },
  cta: {
    title: 'Sugen på en fika?',
    text: 'Följ flödet för dagens bakverk – eller kom förbi bagarstugan i Wadköping tis–sön.',
    actions: [
      {
        label: '@kafe_karsbjer',
        href: 'https://www.instagram.com/kafe_karsbjer/',
        icon: 'instagram',
        primary: true,
        external: true
      }
    ]
  },
  demoNote:
    'Demosida framtagen till Alvin. Bilderna kommer från @kafe_karsbjer på Instagram. Öppettider och telefonnummer är hämtade från Instagram och Google Maps i december 2026 och behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild.',
  overview: {
    summary:
      'Hantverksbageri i Wadköping med nybakat bröd, fika och lokalrostat kaffe. Aktivt Instagram med senaste inlägg 13 december 2026.',
    proof: 'Ingen hemsidelänk i bion. kafekarsbjer.se är inte registrerad.'
  }
};
