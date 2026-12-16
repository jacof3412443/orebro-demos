import type { SiteConfig } from '../types';

const mapUrl =
  'https://www.google.com/maps/search/?api=1&query=Bertil+Wald%C3%A9ns+gata+1A%2C+702+15+%C3%96rebro';

export const kafeKarsbjer: SiteConfig = {
  slug: 'kafe-karsbjer',
  brand: 'karsbjer',
  name: 'Kafé Karsbjer',
  category: 'Kafé och hantverksbageri',
  tagline: 'Kafé och hantverksbageri i Wadköping',
  seoTitle: 'Kafé Karsbjer – hantverksbageri och fika i Wadköping, Örebro',
  description:
    'Kafé Karsbjer är ett hantverksbageri i Wadköping, Örebro. Nygräddat bröd, söta bakverk och kaffe från lokala Pennybridge Roasters. Öppet tis–sön 10–16.',
  logo: { kind: 'lockup', sub: 'Bagarstuga i Wadköping', alt: 'Kafé Karsbjer logotyp' },
  favicon: '/logos/favicon-karsbjer.svg',
  headerCta: {
    label: 'Instagram',
    href: 'https://www.instagram.com/kafe_karsbjer/',
    external: true
  },
  business: {
    schemaType: 'Bakery',
    phone: '072-157 48 73',
    phoneHref: 'tel:+46721574873',
    address: { street: 'Bertil Waldéns gata 1A', postalCode: '702 15', city: 'Örebro', country: 'SE' },
    mapUrl,
    socialProfiles: ['https://www.instagram.com/kafe_karsbjer/'],
    rating: {
      value: 4.7,
      display: '4,7',
      count: '18 omdömen',
      source: 'Google',
      sourceLabel: 'på Google',
      url: mapUrl
    }
  },
  openingHours: [
    { label: 'Måndag', days: [0], closed: true },
    { label: 'Tisdag', days: [1], opens: '10:00', closes: '16:00' },
    { label: 'Onsdag', days: [2], opens: '10:00', closes: '16:00' },
    { label: 'Torsdag', days: [3], opens: '10:00', closes: '16:00' },
    { label: 'Fredag', days: [4], opens: '10:00', closes: '16:00' },
    { label: 'Lördag', days: [5], opens: '10:00', closes: '16:00' },
    { label: 'Söndag', days: [6], opens: '10:00', closes: '16:00' }
  ],
  hoursNote:
    'Tiderna är hämtade från kontots Instagram-bio och Google Maps. Kontrollera avvikelser kring helger och högtider.',
  nav: [
    { label: 'Utbud', href: '#meny' },
    { label: 'Om', href: '#om' },
    { label: 'Galleri', href: '#galleri' },
    { label: 'Hitta hit', href: '#hitta-hit' },
    { label: 'Kontakt', href: '#kontakt' }
  ],
  hero: {
    eyebrow: 'Kafé och hantverksbageri i Wadköping',
    title: 'Fika och nybakat i Wadköping',
    titleHighlight: 'Wadköping',
    subtitle:
      'Ett litet hantverksbageri i en bagarstuga mitt i historiska Wadköping. Här finns nygräddat bröd, söta bakverk och kaffe från lokala Pennybridge Roasters.',
    image: '/images/karsbjer/karsbjer-3.webp',
    imageAlt: 'Kanelbulle med pärlsocker och en kopp kaffe från Kafé Karsbjer',
    imagePosition: '50% 50%',
    primaryCta: {
      label: 'Se dagens bakverk',
      href: 'https://www.instagram.com/kafe_karsbjer/',
      external: true
    },
    secondaryCta: { label: 'Hitta till bagarstugan', href: '#hitta-hit' },
    highlights: ['4,7 av 5 på Google', 'Tis–sön 10–16', 'Bertil Waldéns gata 1A']
  },
  services: {
    id: 'meny',
    eyebrow: 'Meny och utbud',
    title: 'Bakat för fika – och för att ta med hem',
    intro:
      'Ett urval av det som syns i flödet och i disken. Sortimentet följer säsongen och kan variera från dag till dag.',
    items: [
      {
        title: 'Kanelbullar och bakverk',
        description: 'Klassiska bullar, croissanter och söta bakverk – ofta med säsongens smaker.',
        icon: 'croissant'
      },
      {
        title: 'Färskt bröd',
        description: 'Hantverksbakat bröd och matiga alternativ, som pretzlar, bagels och frallor.',
        icon: 'bread'
      },
      {
        title: 'Kaffe och fika',
        description: 'Kaffe från lokala Pennybridge Roasters, att njuta på plats eller ta med hem.',
        icon: 'coffee'
      }
    ],
    note: 'Aktuell meny och priser är inte publicerade än. [fyll i meny och priser tillsammans med ägaren]'
  },
  about: {
    eyebrow: 'Om bageriet',
    title: 'Ett litet bageri i historiska Wadköping',
    paragraphs: [
      'Kafé Karsbjer håller till i en bagarstuga i Wadköping. Här kan du slå dig ner för en fika eller köpa med dig nybakat bröd hem.',
      'I disken finns bland annat kanelbullar, pain au chocolat och annat säsongsbetonat fika. Kaffet kommer från lokala Pennybridge Roasters.'
    ],
    image: '/images/karsbjer/karsbjer-1.webp',
    imageAlt: 'Bakelser och bullar i disken på Kafé Karsbjer',
    imageRatio: '1 / 1',
    facts: [
      { label: 'Adress', value: 'Bertil Waldéns gata 1A' },
      { label: 'Öppet', value: 'Tis–sön 10–16' },
      { label: 'Kaffe', value: 'Pennybridge Roasters' },
      { label: 'Instagram', value: '@kafe_karsbjer' }
    ]
  },
  gallery: {
    eyebrow: 'Från Instagram',
    title: 'Dagens bakverk i disken',
    images: [
      {
        src: '/images/karsbjer/karsbjer-2.webp',
        alt: 'Nybakad pain au chocolat och en bulle från Kafé Karsbjer'
      },
      {
        src: '/images/karsbjer/karsbjer-4.webp',
        alt: 'Tårtbitar med choklad på brickor'
      },
      {
        src: '/images/karsbjer/karsbjer-3.webp',
        alt: 'Kanelbulle med pärlsocker och en kopp kaffe'
      },
      {
        src: '/images/karsbjer/karsbjer-1.webp',
        alt: 'Bakelser och bullar i disken på Kafé Karsbjer'
      }
    ]
  },
  proof: {
    eyebrow: 'Betyg',
    title: 'Omdömen och fakta',
    facts: [
      { value: 'Tis–sön 10–16', label: 'Måndag stängt' },
      { value: 'Wadköping', label: 'Bertil Waldéns gata 1A' },
      { value: 'Pennybridge Roasters', label: 'Lokalrostat kaffe' }
    ]
  },
  ctaBanner: {
    title: 'Sugen på en fika?',
    text: 'Följ flödet för dagens bakverk – eller kom förbi bagarstugan i Wadköping tis–sön.',
    button: {
      label: '@kafe_karsbjer',
      href: 'https://www.instagram.com/kafe_karsbjer/',
      external: true
    }
  },
  contact: {
    eyebrow: 'Kontakt',
    title: 'Hör av dig till bagarstugan',
    intro:
      'Frågor om dagens bakverk eller beställningar? Ring eller skicka ett meddelande på Instagram.',
    channels: [
      { label: 'Telefon', text: '072-157 48 73', href: 'tel:+46721574873', icon: 'phone' },
      {
        label: 'Instagram',
        text: '@kafe_karsbjer',
        href: 'https://www.instagram.com/kafe_karsbjer/',
        icon: 'instagram',
        external: true
      }
    ],
    note: 'Telefonnummer enligt Google Maps. E-post saknas och kompletteras tillsammans med ägaren.'
  },
  demoNote:
    'Demosida framtagen till Alvin. Bilderna kommer från @kafe_karsbjer på Instagram. Öppettider och telefonnummer är hämtade från Instagram och Google Maps i december 2026 och behöver bekräftas av ägaren. Logotypen är en tillfällig ordbild framtagen för demosidan.',
  overview: {
    summary:
      'Hantverksbageri i Wadköping med nybakat bröd, fika och lokalrostat kaffe. Aktivt Instagram med senaste inlägg 13 december 2026.',
    proof: 'Ingen hemsidelänk i bion. kafekarsbjer.se är inte registrerad.'
  }
};
