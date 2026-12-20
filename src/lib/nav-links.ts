export type NavLink = {
  label: string;
  href: string;
};

/** Main navigation (the header adds "Apply", which opens the questionnaire). */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];
