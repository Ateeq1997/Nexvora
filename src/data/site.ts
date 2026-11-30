import type { SiteConfig } from "@/types/site";

export const siteConfig: SiteConfig = {
  name: "Nexvora Digital",
  legalName: "Nexvora Digital",
  tagline: "Development, AI & Growth for Ambitious Brands",
  description:
    "Nexvora Digital is a technology and digital growth agency building web and mobile products, Shopify and WordPress ecommerce stores, AI solutions, and full-funnel marketing for ambitious brands.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.nexvoradigital.com",
  // TODO: replace with real inbox
  email: "hello@nexvoradigital.com",
  // TODO: replace with real phone number
  phone: "+15551234567",
  phoneDisplay: "+1 (555) 123-4567",
  // TODO: replace with real WhatsApp number (digits only, international format)
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "15551234567",
  // TODO: replace with real business address
  address: "123 Market Street, Suite 400, San Francisco, CA 94103",
  // TODO: keep in sync with `address` above
  postalAddress: {
    streetAddress: "123 Market Street, Suite 400",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    postalCode: "94103",
    addressCountry: "US",
  },
  // TODO: replace with real business hours and timezone
  businessHours: "Monday – Friday, 9:00 AM – 6:00 PM (EST)",
  // TODO: keep in sync with `businessHours` above
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  language: "en-US",
  locale: "en_US",
  // Bump this whenever page content changes meaningfully; it feeds the
  // sitemap's lastmod and each page's schema.org dateModified.
  lastUpdated: "2026-11-30",
  social: [
    // TODO: replace with real social profile URLs
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/company/nexvora-digital",
      icon: "Linkedin",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/nexvoradigital",
      icon: "Facebook",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/nexvoradigital",
      icon: "Instagram",
    },
    { label: "X", href: "https://x.com/nexvoradigital", icon: "X" },
  ],
};
