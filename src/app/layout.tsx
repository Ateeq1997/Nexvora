import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { ApplyPanel } from "@/components/apply/apply-panel";
import { AiChat } from "@/components/chat/ai-chat";
import { CustomCursor } from "@/components/field/custom-cursor";
import { ParticleField } from "@/components/field/particle-field";
import { SmokeBackground } from "@/components/field/smoke-background";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { HideOnHome } from "@/components/layout/hide-on-home";
import { JsonLd } from "@/components/seo/json-ld";
import { Toaster } from "@/components/ui/sonner";
import { siteConfig } from "@/data/site";
import { bodyFont, displayFont, monoFont, serifFont } from "@/lib/fonts";
import { organizationSchema, websiteSchema } from "@/lib/schema";

import "./globals.css";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const defaultTitle = `${siteConfig.name} | ${siteConfig.tagline}`;

// Search-console ownership tags, set per environment (see .env.example).
const verificationOther: Record<string, string> = {};
if (process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION) {
  verificationOther["msvalidate.01"] =
    process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION;
}

export const viewport: Viewport = {
  themeColor: "#05070d",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    template: `%s | ${siteConfig.name}`,
    default: defaultTitle,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "technology",
  referrer: "origin-when-cross-origin",
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: defaultTitle,
    description: siteConfig.description,
  },
  // Only the card type lives here. Title, description and image are filled
  // from each page's own Open Graph data; setting them here would make
  // every page share the home page's Twitter card.
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    yandex: process.env.NEXT_PUBLIC_YANDEX_SITE_VERIFICATION || undefined,
    other: verificationOther,
  },
  // Icons are handled by the app/icon.tsx and app/apple-icon.tsx file
  // conventions, which Next.js picks up and links automatically.
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodyFont.variable} ${displayFont.variable} ${serifFont.variable} ${monoFont.variable}`}
      suppressHydrationWarning
    >
      {/* Browser extensions (e.g. Grammarly) inject attributes into <body>
          before React hydrates; suppress that one-level attribute mismatch. */}
      <body
        className="flex min-h-screen flex-col antialiased"
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="focus-visible:ring-ring/50 sr-only bg-white px-4 py-3 text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus-visible:ring-[3px] focus-visible:outline-none"
        >
          Skip to main content
        </a>
        <JsonLd nodes={[organizationSchema(), websiteSchema()]} />
        <SmokeBackground />
        <ParticleField />
        <Header />
        <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
          {children}
        </main>
        <HideOnHome>
          <Footer />
        </HideOnHome>
        <ApplyPanel />
        <AiChat />
        <CustomCursor />
        <Toaster />
        <Analytics />
        <SpeedInsights />
        {GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}');
              `}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
