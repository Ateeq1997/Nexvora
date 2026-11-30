export type SocialLink = {
  label: string;
  href: string;
  icon: string;
};

export type PostalAddressParts = {
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  postalCode: string;
  /** ISO 3166-1 alpha-2 country code, e.g. "US". */
  addressCountry: string;
};

export type OpeningHours = {
  /** schema.org day names, e.g. "Monday". */
  days: string[];
  /** 24-hour "HH:MM". */
  opens: string;
  closes: string;
};

export type SiteConfig = {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  whatsappNumber: string;
  address: string;
  /** The same address split into parts, for structured data. */
  postalAddress: PostalAddressParts;
  businessHours: string;
  /** The same hours in machine-readable form, for structured data. */
  openingHours: OpeningHours;
  /** BCP 47 language tag of the site content. */
  language: string;
  /** Open Graph locale, e.g. "en_US". */
  locale: string;
  /** ISO date the site content was last meaningfully updated. */
  lastUpdated: string;
  /** Google Maps embed URL; the contact page shows a photo until it's set. */
  mapEmbedUrl?: string;
  social: SocialLink[];
};
