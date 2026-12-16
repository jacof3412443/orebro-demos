// Datamodell för en bolagssajt. Bygger på Chalets konfigurationsformat
// (en config per sajt) och utökas med logotyp, betygskälla och kontaktkanaler.

export type BrandKey = 'karsbjer' | 'baicha' | 'hairbykiiba' | 'rsbarber' | 'salong';

export type IconName =
  | 'bread'
  | 'croissant'
  | 'coffee'
  | 'cake'
  | 'cup'
  | 'leaf'
  | 'scissors'
  | 'droplet'
  | 'wind'
  | 'eye'
  | 'comb'
  | 'razor'
  | 'sparkles'
  | 'instagram'
  | 'phone'
  | 'pin'
  | 'calendar';

export interface Action {
  label: string;
  href: string;
  primary?: boolean;
  external?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

/** days: 0 = måndag ... 6 = söndag (samma ordning som schema.org kräver i JSON-LD). */
export interface HoursRow {
  label: string;
  days: number[];
  opens?: string;
  closes?: string;
  closed?: boolean;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: IconName;
  price?: string;
  meta?: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Rating {
  value: number;
  /** Visas med svenskt decimalkomma, t.ex. "4,7". */
  display: string;
  /** T.ex. "18 omdömen". */
  count: string;
  /** T.ex. "Google" eller "Bokadirekt". */
  source: string;
  /** T.ex. "på Google" eller "på Bokadirekt". */
  sourceLabel: string;
  url: string;
}

export type LogoConfig =
  | { kind: 'lockup'; sub?: string; alt: string }
  | { kind: 'img'; onDark: string; onLight: string; alt: string };

export interface ContactChannel {
  label: string;
  text: string;
  href: string;
  icon: IconName;
  external?: boolean;
}

export interface SiteConfig {
  slug: string;
  brand: BrandKey;
  name: string;
  category: string;
  tagline: string;
  seoTitle: string;
  description: string;
  logo: LogoConfig;
  favicon: string;
  headerCta: Action;
  business: {
    schemaType: 'Bakery' | 'CafeOrCoffeeShop' | 'HairSalon' | 'BarberShop';
    phone: string;
    phoneHref: string;
    address: { street: string; postalCode: string; city: string; country: string };
    mapUrl: string;
    socialProfiles: string[];
    rating: Rating;
    booking?: { url: string; label: string };
  };
  openingHours: HoursRow[];
  hoursNote: string;
  nav: NavItem[];
  hero: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    imagePosition?: string;
    primaryCta: Action;
    secondaryCta: Action;
    highlights: string[];
  };
  services: {
    id: string;
    eyebrow: string;
    title: string;
    intro: string;
    items: ServiceItem[];
    note?: string;
  };
  about: {
    eyebrow: string;
    title: string;
    paragraphs: string[];
    image: string;
    imageAlt: string;
    imageRatio: string;
    imagePosition?: string;
    facts: Fact[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    images: GalleryImage[];
  };
  proof: {
    eyebrow: string;
    title: string;
    facts: Fact[];
  };
  ctaBanner: {
    title: string;
    text: string;
    button: Action;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    channels: ContactChannel[];
    note?: string;
    image?: { src: string; alt: string };
  };
  demoNote: string;
  overview: {
    summary: string;
    proof: string;
  };
}
