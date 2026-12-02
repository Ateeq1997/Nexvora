/**
 * Photography from Unsplash (https://unsplash.com/license: free for
 * commercial use, no attribution required), downloaded into
 * public/images/photos/<unsplash-id>.jpg and served from our own domain.
 * Hotlinking was unreliable: when images.unsplash.com answered slowly, the
 * Next.js image optimizer timed out and the photo never appeared.
 *
 * To add a photo: download https://images.unsplash.com/photo-<id>?fm=jpg&fit=crop&w=1600&q=78
 * to public/images/photos/<id>.jpg, then reference it with photo("<id>", alt).
 *
 * These are illustrative stock photos. They show the kind of work a service
 * involves; none of them depict the company's staff, office or clients,
 * so keep alt text descriptive rather than claiming otherwise.
 */
export type Photo = {
  src: string;
  alt: string;
};

function localPhoto(id: string) {
  return `/images/photos/${id}.jpg`;
}

function photo(id: string, alt: string): Photo {
  return { src: localPhoto(id), alt };
}

export const pagePhotos = {
  homeHero: photo(
    "1522202176988-66273c2fd55f",
    "A team smiling and collaborating on laptops around a table"
  ),
  homeHeroInset: photo(
    "1542744094-3a31f272c490",
    "A developer reviewing an interface design on a large monitor"
  ),
  ctaBackground: photo(
    "1556761175-5973dc0f32e7",
    "A team gathered for a project presentation in a bright office"
  ),
  about: photo(
    "1600880292203-757bb62b4baf",
    "Two colleagues celebrating a successful result with a high five"
  ),
  aboutMission: photo(
    "1551434678-e076c223a692",
    "Developers working side by side at their desks"
  ),
  services: photo(
    "1512758017271-d7b84c2113f1",
    "A planning wall covered in sticky notes from a strategy workshop"
  ),
  analytics: photo(
    "1504868584819-f8e8b4b6d7e3",
    "Laptop displaying performance charts"
  ),
  contact: photo(
    "1515378791036-0648a3ef77b2",
    "A person typing a message on a laptop"
  ),
  contactWorld: photo(
    "1524661135-423995f22d0b",
    "A world map marked with destinations"
  ),
  privacy: photo(
    "1454165804606-c3d57bc86b40",
    "Two people reviewing paperwork beside their laptops"
  ),
  terms: photo("1450101499163-c8848c66ca85", "A person signing a document"),
} satisfies Record<string, Photo>;

export const categoryPhotos: Record<string, Photo> = {
  ecommerce: photo(
    "1607082348824-0a96f2a4b9da",
    "Red and black shopping bags representing online retail"
  ),
  development: photo(
    "1547658719-da2b51169166",
    "Code and a web design shown side by side on a monitor and devices"
  ),
  "ai-solutions": photo(
    "1677442136019-21780ecad995",
    "Abstract illustration of the letters AI"
  ),
  "seo-search": photo(
    "1560472354-b33ff0c44a43",
    "A search performance report with clicks and impressions"
  ),
  "digital-marketing": photo(
    "1533750349088-cd871a92f312",
    "A desk with marketing strategy notes and books"
  ),
  "design-creative": photo(
    "1559028012-481c04fa702d",
    "A design application open on large monitors"
  ),
};

/** Homepage section photos, chosen to differ where a category repeats a card. */
export const homeSectionPhotos: Record<string, Photo> = {
  development: photo(
    "1555066931-4365d14bab8c",
    "Laptop with application code on screen"
  ),
  ecommerce: photo(
    "1559526324-4b87b5e36e44",
    "A laptop showing an online store revenue dashboard"
  ),
  "ai-solutions": categoryPhotos["ai-solutions"],
  "seo-search": categoryPhotos["seo-search"],
  "digital-marketing": photo(
    "1551288049-bebda4e38f71",
    "A screen showing marketing analytics charts"
  ),
  "design-creative": categoryPhotos["design-creative"],
};

export const servicePhotos: Record<string, Photo> = {
  "shopify-development": photo(
    "1563013544-824ae1b704d3",
    "A shopper entering card details to buy online on a laptop"
  ),
  "wordpress-development": photo(
    "1488590528505-98d2b5aba04b",
    "WordPress theme PHP code on a laptop screen"
  ),
  "woocommerce-development": photo(
    "1586880244406-556ebe35f282",
    "A person browsing an online store on a laptop"
  ),
  "ecommerce-store-migration": photo(
    "1499951360447-b19be8fe80f5",
    "A laptop and desktop monitor set up side by side on a desk"
  ),
  "ecommerce-maintenance-support": photo(
    "1517694712202-14dd9538aa97",
    "A laptop displaying source code during maintenance work"
  ),
  "mobile-app-development": photo(
    "1551650975-87deedd944c3",
    "Hand holding a phone running a mobile dashboard app"
  ),
  "web-app-development": photo(
    "1498050108023-c5249f4df085",
    "Laptop and monitor set up for web development"
  ),
  "custom-software-development": photo(
    "1571171637578-41bc2dd41cd2",
    "Monitors displaying software source code"
  ),
  "ai-development": photo(
    "1518770660439-4636190af475",
    "Close-up of a computer circuit board"
  ),
  "ai-agents": photo(
    "1485827404703-89b55fcc595e",
    "A friendly white humanoid robot"
  ),
  "business-automation": photo(
    "1516110833967-0b5716ca1387",
    "Robotic arms performing precise automated work"
  ),
  "custom-ai-solutions": photo(
    "1600132806370-bf17e65e942f",
    "Technical blueprint-style system diagrams"
  ),
  seo: photo(
    "1543286386-713bdd548da4",
    "A hand-drawn growth chart on a wooden desk"
  ),
  "gbp-optimization": photo(
    "1556740738-b6a63e27c4df",
    "A local business owner serving a customer at the counter"
  ),
  "google-search-console": categoryPhotos["seo-search"],
  "website-indexing": photo(
    "1558494949-ef010cbdcc31",
    "Rows of networked servers in a data center"
  ),
  aeo: photo(
    "1543512214-318c7553f230",
    "A voice assistant smart speaker on a table"
  ),
  geo: photo(
    "1620712943543-bcc4688e7485",
    "A robot reading, representing AI-generated answers"
  ),
  "digital-marketing": photo(
    "1557838923-2985c318be48",
    "Letter tiles spelling digital marketing"
  ),
  "social-media-marketing": photo(
    "1611926653458-09294b3142bf",
    "A phone showing a folder of social media apps"
  ),
  "social-media-management": photo(
    "1563986768609-322da13575f3",
    "A person managing accounts on a laptop and a phone"
  ),
  "digital-advertising": pagePhotos.analytics,
  "logo-design": photo(
    "1572044162444-ad60f128bdea",
    "A designer sketching on a graphics tablet beside color swatches"
  ),
  "graphic-design": photo(
    "1561070791-2526d30994b5",
    "Printed color palettes and design layouts"
  ),
  "ui-ux-design": photo(
    "1586717791821-3f44a563fa4c",
    "A designer sketching interface wireframes on a tablet"
  ),
  "creative-design": photo(
    "1558655146-9f40138edfeb",
    "A designer drawing on a tablet with a stylus"
  ),
};
