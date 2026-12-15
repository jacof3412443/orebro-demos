// Datamodell för en demosajt. Allt innehåll ligger i typade objekt i src/data/.
export type BrandKey = 'karsbjer' | 'baicha' | 'hairbykiiba' | 'rsbarber' | 'salong';

export type IconName = 'calendar' | 'instagram' | 'pin' | 'phone' | 'arrow';

export interface Action {
  label: string;
  href: string;
  icon?: IconName;
  /** true = fylld knapp, false = ramlös/länk */
  primary?: boolean;
  external?: boolean;
}

export interface Badge {
  strong: string;
  label: string;
}

export interface ServiceItem {
  name: string;
  desc: string;
  price?: string;
  meta?: string;
}

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

export interface ShowcaseItem {
  label: string;
  src: string;
  alt: string;
}

export interface HoursRow {
  day: string;
  time: string;
  closed?: boolean;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Business {
  slug: string;
  brand: BrandKey;
  name: string;
  displayName: string;
  sub: string;
  category: string;
  mark: { kind: 'text' | 'img'; text?: string; src?: string; alt?: string };
  seo: { title: string; description: string };
  nav: { label: string; href: string }[];
  headerCta: Action;
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    lead: string;
    image: { src: string; alt: string };
    showcase: { label: string; items: ShowcaseItem[] };
    primary: Action;
    secondary: Action;
    badges: Badge[];
  };
  about: {
    kicker: string;
    title: string;
    paragraphs: string[];
    image: { src: string; alt: string };
    facts: Fact[];
  };
  services: {
    id: string;
    kicker: string;
    title: string;
    intro: string;
    items: ServiceItem[];
    note: string;
  };
  gallery: {
    id: string;
    kicker: string;
    title: string;
    intro: string;
    items: GalleryItem[];
  };
  visit: {
    id: string;
    kicker: string;
    title: string;
    hours: HoursRow[];
    hoursNote: string;
    address: { line1: string; line2: string };
    phone?: string;
    phoneNote?: string;
    emailNote?: boolean;
    actions: Action[];
    mapHref: string;
  };
  cta: {
    title: string;
    text: string;
    actions: Action[];
  };
  demoNote: string;
  overview: {
    summary: string;
    proof: string;
  };
}
