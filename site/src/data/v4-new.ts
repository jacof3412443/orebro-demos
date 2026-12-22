import type { FontName } from '../utils/fonts';
import { sitesA } from './v4-new-a';
import { sitesB } from './v4-new-b';
import { sitesC } from './v4-new-c';
import { sitesD } from './v4-new-d';
import { gbgSites } from './gbg-new';
import { gbg2Sites } from './gbg2-new';

export type Img = {
  name: string;
  w: number;
  h: number;
  alt: string;
  caption?: string;
  ratio?: string;
};

export type PriceItem = { name: string; price: string; note?: string };
export type PriceGroup = { title: string; tone?: 'accent' | 'soft' | ''; items: PriceItem[] };
export type CardItem = { title: string; text: string; tag?: string; items?: string[] };

export type Theme = {
  paper: string;
  paper2: string;
  card: string;
  ink: string;
  ink2?: string;
  muted: string;
  accent: string;
  accent2: string;
  accent3: string;
  heroBg: string;
  heroInk: string;
  heroHl: string;
  heroMuted?: string;
  heroMark?: string;
  frameBorder?: string;
  frameShadow?: string;
  stickerBg?: string;
  stickerInk?: string;
  tickBg?: string;
  tickInk?: string;
  tickStar?: string;
  ctaBg?: string;
  ctaInk?: string;
  footerBg?: string;
  footerInk?: string;
  footerMuted?: string;
  headerBg?: string;
  headerInk?: string;
  headerLine?: string;
  logoBlend?: string;
  line?: string;
  chipBorder?: string;
};

export type LinkItem = { label: string; text: string; href: string };

export type Site = {
  slug: string;
  key: string;
  name: string;
  wordmark?: string;
  type: string;
  kind: string;
  title: string;
  description: string;
  footerTagline: string;
  directions: string;
  phoneLabel?: string;
  phoneHref?: string;
  street: string;
  postal: string;
  locality: string;
  mapQuery?: string;
  mapUrl?: string;
  hours: { day: string; time: string }[];
  hoursNote?: string;
  instagram?: { label: string; href: string };
  links: LinkItem[];
  fonts: { display: FontName; body: FontName };
  displayWeight?: number;
  displayTrack?: string;
  brandSize?: string;
  brandCase?: string;
  logo?: { w: number; h: number } | null;
  logoH?: number;
  theme: Theme;
  badge: { num: string; strong: string; small: string };
  hero: {
    eyebrow: string;
    titleHtml: string;
    lead: string;
    chips?: string[];
    sticker: string;
    image: Img;
    ratio: string;
    frame?: 'arch' | 'tilt';
  };
  ticker: string[];
  about: {
    kicker: string;
    title: string;
    paras: string[];
    image?: Img;
    sticker?: string;
  };
  offer: {
    id: string;
    kicker: string;
    title: string;
    lead?: string;
    note?: string;
    tint?: boolean;
    mode: 'prices' | 'cards';
    prices?: PriceGroup[];
    cards?: CardItem[];
  };
  gallery: {
    kicker: string;
    title: string;
    lead?: string;
    note?: string;
    tint?: boolean;
    items: Img[];
  };
  info?: {
    kicker: string;
    title: string;
    lead?: string;
    cards: { title: string; text: string; items?: string[] }[];
  };
  cta: { title: string; text: string; label: string; href: string; external?: boolean };
  variant: 'dots' | 'ring' | 'stripe' | 'block' | 'wave';
  deco: string;
};

export const allSites: Site[] = [...sitesA, ...sitesB, ...sitesC, ...sitesD, ...gbgSites, ...gbg2Sites];

export const getSite = (slug: string): Site => {
  const found = allSites.find((x) => x.slug === slug);
  if (!found) throw new Error(`Okänd v4-sida: ${slug}`);
  return found;
};
