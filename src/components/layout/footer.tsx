import Link from "next/link";

import { ApplyButton } from "@/components/apply/apply-button";
import { serviceCategories } from "@/data/services";
import { siteConfig } from "@/data/site";

const legalLinks = [
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms-of-service" },
  { label: "Contact", href: "/contact" },
];

/** Closing call to action + quiet mono footer, in the nuro editorial style. */
function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-col">
        <div className="border-t border-white/[0.09] py-20 md:py-28">
          <h2 className="display-2">
            Bring Us <span className="xp-accent">The Problem.</span>
          </h2>
          <p className="mt-5 max-w-xl">
            Tell us what you want to build or fix. We will reply with an honest plan, whether or not you hire us.
          </p>
          <ApplyButton className="mt-9" />
        </div>

        <div className="border-t border-white/[0.09] py-10">
          <nav aria-label="Services" className="flex flex-wrap gap-x-6 gap-y-3">
            {serviceCategories.map((category) => (
              <Link key={category.slug} href={`/services/${category.slug}`} className="label-mono footer-link">
                {category.title}
              </Link>
            ))}
          </nav>

          <nav aria-label="Legal" className="mt-8 flex flex-wrap gap-6">
            {legalLinks.map((link) => (
              <Link key={link.href} href={link.href} className="label-mono footer-link !text-text-secondary">
                {link.label}
              </Link>
            ))}
          </nav>

          <p className="label-mono text-text-muted mt-6 !leading-6 !tracking-[0.14em]">
            © {year} {siteConfig.legalName} ·{" "}
            <a href={`tel:${siteConfig.phone}`} className="footer-link">{siteConfig.phoneDisplay}</a> ·{" "}
            <a href={`mailto:${siteConfig.email}`} className="footer-link normal-case">{siteConfig.email}</a> ·{" "}
            <a href={`https://wa.me/${siteConfig.whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="footer-link">
              WhatsApp
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export { Footer };
