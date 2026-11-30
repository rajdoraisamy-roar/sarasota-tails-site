export type NewsletterProvider =
  | "none"
  | "buttondown"
  | "kit"
  | "beehiiv"
  | "mailerlite"
  | "custom";

export type AnalyticsProvider = "none" | "plausible" | "cloudflare" | "ga4";

export interface NavItem {
  label: string;
  href: string;
}

export interface Step {
  title: string;
  body: string;
}

export interface PlaceCard {
  tag: string;
  title: string;
  body: string;
  verification?: string;
}

export interface DirectoryEntry {
  category: string;
  /** Official name once verified. Leave empty and set placeholder=true until then. */
  name: string;
  phone?: string;
  url?: string;
  hours?: string;
  notes?: string;
  verified: boolean;
  placeholder: boolean;
}

export interface PhotoCredit {
  file: string;
  alt: string;
  photographer?: string;
  source: "unsplash" | "pexels" | "other";
  pageUrl: string;
  note?: string;
}

export interface SocialLink {
  label: string;
  /** Handle without a leading @, e.g. "sarasotatails". */
  handle?: string;
  /** Official profile URL. Leave empty until the account exists — do not invent a live link. */
  url: string;
}

export interface Market {
  id: string;
  /** Full publication name, e.g. "Sarasota Tails". */
  brand: string;
  /** Town word in the wordmark, so a later market is "[Town] Tails". */
  brandTown: string;
  /** Shared suffix for this family of sites. */
  brandSuffix: string;
  /** Compact handle without @, e.g. "sarasotatails". */
  handle: string;
  regionName: string;
  state: string;
  stateAbbr: string;
  tagline: string;
  geographyCaption: string;
  counties: string[];
  seo: {
    pageTitle: string;
    metaDescription: string;
    ogTitle: string;
    ogDescription: string;
  };
  contactEmail: string;
  social: SocialLink[];
  hero: {
    eyebrow: string;
    headingBefore: string;
    headingEmphasis: string;
    headingAfter: string;
    lede1: string;
    lede2: string;
    ctaPrimaryLabel: string;
    ctaPrimaryHref: string;
    ctaSecondaryLabel: string;
    ctaSecondaryHref: string;
    image: string;
    imageAlt: string;
  };
  triage: {
    eyebrow: string;
    heading: string;
    kicker: string;
    steps: Step[];
    note: string;
  };
  found: {
    eyebrow: string;
    heading: string;
    kicker: string;
    steps: Step[];
    note: string;
  };
  adopt: {
    eyebrow: string;
    heading: string;
    kicker: string;
    questions: Step[];
    note: string;
  };
  places: {
    eyebrow: string;
    heading: string;
    kicker: string;
    cards: PlaceCard[];
    note: string;
  };
  newsletter: {
    eyebrow: string;
    heading: string;
    body: string;
    ctaLabel: string;
    cadence: string;
    note: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
  };
  directory: {
    heading: string;
    intro: string;
    entries: DirectoryEntry[];
  };
  photos: PhotoCredit[];
  footerLine: string;
}
