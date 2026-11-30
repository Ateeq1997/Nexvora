import type { ServiceDetail } from "@/types/service-details";

/**
 * Detail-page content for the Ecommerce Development category (Shopify,
 * WordPress, WooCommerce, migration and maintenance). Merged into
 * `serviceDetails` in ./service-details.ts.
 */
export const ecommerceServiceDetails: Record<string, ServiceDetail> = {
  "shopify-development": {
    slug: "shopify-development",
    title: "Shopify Development",
    metaTitle: "Shopify Development Services | Nexvora Digital",
    metaDescription:
      "Custom Shopify and Shopify Plus development: theme builds, app integrations and checkout optimization for fast, high-converting stores that scale with sales.",
    heroHeadline: "Shopify Stores Built to Sell, Not Just to Launch",
    heroSubheadline:
      "Custom Shopify themes, app integrations and conversion-focused storefronts, built so your store loads fast, ranks well and sells more.",
    intro: [
      "Shopify makes it easy to open a store. Turning that store into a reliable sales channel takes more work. Off-the-shelf themes get slower with every app you install, generic product pages don't answer your buyers' questions, and a checkout that hasn't been tuned quietly loses sales every day. We build Shopify stores around how your customers actually shop, then engineer them to stay fast as your catalogue and traffic grow.",
      "We handle the whole build: custom Online Store 2.0 themes, product and collection architecture, app selection and integration, payment and shipping setup, and the technical SEO that helps your products get found. Whether you're launching your first store, redesigning an existing one or moving to Shopify Plus, you get a store that your team can run day to day without calling a developer for every change.",
    ],
    whatsIncluded: [
      {
        title: "Custom Theme Development",
        description:
          "Bespoke Online Store 2.0 themes built with Liquid and reusable sections, so your team can edit pages in the theme editor without breaking the design.",
      },
      {
        title: "Store Setup & Configuration",
        description:
          "Products, variants, collections, taxes, shipping zones, payment gateways and markets set up correctly from day one, including multi-currency where needed.",
      },
      {
        title: "App Integration & Custom Apps",
        description:
          "We choose and integrate the apps you actually need for reviews, subscriptions, upsells, ERP and email, and build custom app functionality when nothing off the shelf fits.",
      },
      {
        title: "Conversion-Focused Product Pages",
        description:
          "Product and collection templates designed around buying decisions: clear variant selection, trust signals, delivery information and fast add-to-cart.",
      },
      {
        title: "Speed & Core Web Vitals",
        description:
          "Lean code, optimized images, deferred scripts and an audit of app bloat, so your storefront passes Core Web Vitals on mobile.",
      },
      {
        title: "Shopify SEO Foundations",
        description:
          "Clean URL structure, product and breadcrumb structured data, canonical handling for variants and collections, and optimized meta templates across the store.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Mobile First",
        description:
          "Most ecommerce traffic now comes from phones, so a store that feels slow or clumsy on mobile loses most of its potential buyers.",
      },
      {
        statOrPoint: "Every Second",
        description:
          "of load time affects conversion rate. A fast theme is one of the cheapest ways to increase revenue from the traffic you already have.",
      },
      {
        statOrPoint: "1 Platform",
        description:
          "Shopify brings hosting, security, payments and checkout together, so your team can spend its time on selling instead of on servers.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discovery & Store Planning",
        description:
          "We map your catalogue, customer journey, integrations and growth goals, then plan the store's information architecture and app stack.",
      },
      {
        step: 2,
        title: "UX & Visual Design",
        description:
          "We design the homepage, collection, product, cart and key content templates for mobile first, and you approve them before development starts.",
      },
      {
        step: 3,
        title: "Theme Build & Integrations",
        description:
          "We build the custom theme, configure the store, connect apps and third-party systems, and load or import your product data.",
      },
      {
        step: 4,
        title: "QA, Launch & Handover",
        description:
          "We test checkout, payments, emails and devices, launch with redirects and tracking in place, and train your team to run the store.",
      },
    ],
    deliverables: [
      "Fully configured Shopify or Shopify Plus store",
      "Custom Online Store 2.0 theme with editable sections",
      "Product, collection and page templates",
      "Payment, shipping, tax and app integrations",
      "GA4 and Meta pixel conversion tracking",
      "Store management training and handover guide",
    ],
    idealFor: [
      "D2C brands launching or relaunching an online store",
      "Retailers moving from marketplaces to their own storefront",
      "Growing stores whose current theme is slow or limiting",
      "Brands that are scaling up to Shopify Plus",
    ],
    tools: [
      "Shopify",
      "Shopify Plus",
      "Liquid",
      "Online Store 2.0",
      "Shopify CLI",
      "Klaviyo",
      "GA4",
    ],
    faqs: [
      {
        question: "How long does it take to build a Shopify store?",
        answer:
          "A store built on a customized premium theme usually takes 3-5 weeks. A fully custom theme with integrations usually takes 6-10 weeks. We give you a firm timeline once we've scoped your catalogue and features.",
      },
      {
        question: "Do you build custom Shopify themes or use templates?",
        answer:
          "Both. If budget or speed matters most, we customize a premium theme. If you need a distinct brand experience or specific functionality, we build a custom Online Store 2.0 theme. We'll recommend whichever fits your goals.",
      },
      {
        question: "Can you work on our existing Shopify store?",
        answer:
          "Yes. We regularly take over existing stores to improve speed, redesign key templates, clean up app bloat or add new features, without rebuilding everything from scratch.",
      },
      {
        question: "Do you develop for Shopify Plus?",
        answer:
          "Yes. We build on Shopify Plus, including checkout extensibility, Shopify Functions, B2B features, multiple storefronts and automation with Shopify Flow.",
      },
    ],
    relatedServices: [
      "woocommerce-development",
      "ecommerce-store-migration",
      "ui-ux-design",
    ],
    turnaround: "4-10 weeks",
    engagementModel: "Fixed-scope project",
  },

  "wordpress-development": {
    slug: "wordpress-development",
    title: "WordPress Development",
    metaTitle: "WordPress Development Services | Nexvora Digital",
    metaDescription:
      "Custom WordPress website development: bespoke themes, Gutenberg blocks and plugins, built for speed, security and SEO, and easy for your team to manage.",
    heroHeadline: "WordPress Websites That Are Fast, Secure and Easy to Run",
    heroSubheadline:
      "Custom WordPress themes, blocks and plugins, engineered for performance and SEO and built so your team can publish without a developer.",
    intro: [
      "WordPress powers a large share of the web because it's flexible and easy to edit. That flexibility is also why so many WordPress sites end up slow, insecure and hard to maintain: page builders pile up, plugins conflict, and simple updates start to feel risky. We build WordPress the disciplined way, with a lightweight custom theme, a small set of well-chosen plugins, and code that's version-controlled and documented.",
      "Your team gets a site that's easy to update with custom Gutenberg blocks designed around your content, and your visitors get pages that load quickly and are easy to use on any device. Every build includes technical SEO, security hardening and performance tuning. When you're ready to sell online, the same site can add WooCommerce without a rebuild.",
    ],
    whatsIncluded: [
      {
        title: "Custom Theme Development",
        description:
          "A lightweight, hand-coded theme built from your design, with no heavy page builder slowing down every page.",
      },
      {
        title: "Custom Gutenberg Blocks",
        description:
          "Reusable blocks for your own content types, such as heroes, case studies, pricing and FAQs, so editors build pages quickly while the design stays consistent.",
      },
      {
        title: "Plugin Development & Integration",
        description:
          "Custom plugins for business-specific features, plus careful integration of CRMs, forms, booking tools and marketing platforms.",
      },
      {
        title: "Performance Optimization",
        description:
          "Caching, image optimization, critical CSS and script management, tuned to pass Core Web Vitals on mobile and desktop.",
      },
      {
        title: "Security Hardening",
        description:
          "Least-privilege user roles, hardened configuration, firewall rules, automated backups and a vetted plugin stack that reduces attack surface.",
      },
      {
        title: "Technical SEO Setup",
        description:
          "Clean permalinks, XML sitemaps, schema markup, canonical tags and optimized meta templates, so search engines can crawl and understand every page.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "40%+",
        description:
          "of all websites run on WordPress, so you get a large ecosystem, plenty of available talent, and no lock-in to a single agency.",
      },
      {
        statOrPoint: "Faster Pages",
        description:
          "lead to better rankings and more enquiries. A custom theme usually outperforms a page-builder site by a wide margin.",
      },
      {
        statOrPoint: "Full Ownership",
        description:
          "Your content, code and data stay yours, hosted where you choose, with no platform fees for features you already paid to build.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discovery & Sitemap",
        description:
          "We define your goals, audiences, content types and integrations, then plan the sitemap and page structure around them.",
      },
      {
        step: 2,
        title: "Design & Content Modelling",
        description:
          "We design key templates and map every content type to custom blocks and fields, so editing works the way your team works.",
      },
      {
        step: 3,
        title: "Development & Integration",
        description:
          "We build the theme, blocks and any custom plugins in a staging environment, then connect your forms, CRM and analytics.",
      },
      {
        step: 4,
        title: "Launch & Training",
        description:
          "We migrate content, set up redirects, run speed and security checks, go live, and train your team on the editor.",
      },
    ],
    deliverables: [
      "Custom WordPress theme and Gutenberg block library",
      "Responsive, accessible page templates",
      "Configured SEO, caching and security plugins",
      "Content migration and 301 redirect map",
      "Staging environment and Git repository",
      "Editor training and documentation",
    ],
    idealFor: [
      "Businesses replacing a slow page-builder website",
      "Content-heavy sites such as blogs, publishers and resource hubs",
      "Companies that want full ownership of their website",
      "Teams that publish often and need a simple editor",
    ],
    tools: [
      "WordPress",
      "Gutenberg",
      "PHP",
      "Advanced Custom Fields",
      "Yoast / Rank Math",
      "WP Rocket",
      "Cloudflare",
    ],
    faqs: [
      {
        question: "Do you use page builders like Elementor?",
        answer:
          "We usually build with native Gutenberg blocks and a custom theme because it's faster and easier to maintain. If your team already relies on a page builder, we can work with it and keep performance under control.",
      },
      {
        question: "How long does a WordPress website take to build?",
        answer:
          "Most business websites take 4-8 weeks from kickoff to launch, depending on the number of templates, integrations and how much content needs to be migrated.",
      },
      {
        question: "Will I be able to edit the website myself?",
        answer:
          "Yes. We build custom blocks around your content, so your team can create and update pages without touching code, and we include training at handover.",
      },
      {
        question: "Can you fix or speed up our existing WordPress site?",
        answer:
          "Yes. We audit existing sites for performance, security and plugin issues, then fix the problems with the biggest impact first, which is often faster and cheaper than a rebuild.",
      },
    ],
    relatedServices: [
      "woocommerce-development",
      "ecommerce-maintenance-support",
      "seo",
    ],
    turnaround: "4-8 weeks",
    engagementModel: "Fixed-scope project",
  },

  "woocommerce-development": {
    slug: "woocommerce-development",
    title: "WooCommerce Development",
    metaTitle: "WooCommerce Development Services | Nexvora Digital",
    metaDescription:
      "WooCommerce development for WordPress: custom stores, payment and shipping integrations, and performance tuning, for online shops you fully own and control.",
    heroHeadline: "WooCommerce Stores You Fully Own and Control",
    heroSubheadline:
      "Custom WooCommerce development on WordPress: flexible catalogues, integrated payments and fast checkouts, with no platform lock-in.",
    intro: [
      "WooCommerce gives you something hosted platforms can't: complete control over your store, your data and your code. You can sell physical products, digital downloads, subscriptions, bookings or B2B pricing, all on a WordPress site that also handles your content marketing. That flexibility only pays off if the store is built well. A poorly built WooCommerce store gets slow, fragile and expensive to run.",
      "We build WooCommerce stores that are fast, secure and stable. We use a lean custom theme, a minimal plugin stack, and custom code where off-the-shelf extensions fall short. We integrate your payment gateways, shipping carriers, inventory and accounting tools, optimize product and category pages for search, and tune the cart and checkout so fewer customers drop out before paying.",
    ],
    whatsIncluded: [
      {
        title: "Custom Store Design & Build",
        description:
          "A bespoke WooCommerce theme with shop, category, product, cart and checkout templates designed around your products and customers.",
      },
      {
        title: "Payment Gateway Integration",
        description:
          "Stripe, PayPal, Apple Pay, Google Pay and regional gateways, set up securely with clear checkout flows and fraud protection.",
      },
      {
        title: "Shipping, Tax & Inventory",
        description:
          "Live carrier rates, shipping zones, tax rules and stock management, configured to match how you actually fulfil orders.",
      },
      {
        title: "Custom Extensions & Features",
        description:
          "Product configurators, subscriptions, wholesale pricing, bookings and custom checkout fields, built as clean plugins rather than fragile workarounds.",
      },
      {
        title: "ERP, CRM & Marketing Integrations",
        description:
          "Two-way sync with accounting, inventory, CRM and email platforms, so orders, customers and stock stay accurate everywhere.",
      },
      {
        title: "Store Speed & SEO",
        description:
          "Optimized product queries, caching that works with carts, image optimization and product schema markup to help pages rank and load fast.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "No Lock-In",
        description:
          "WooCommerce is open source, so you own your store and can choose your host, developers and extensions freely.",
      },
      {
        statOrPoint: "No Platform Fees",
        description:
          "WooCommerce itself charges no transaction fees, so you pay only your payment processor, which helps margins as you grow.",
      },
      {
        statOrPoint: "Content + Commerce",
        description:
          "Your blog, guides and product pages share one WordPress site, which makes content-led SEO much easier to scale.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Requirements & Catalogue Mapping",
        description:
          "We document your product types, pricing rules, fulfilment and integrations, then plan the store architecture around them.",
      },
      {
        step: 2,
        title: "Store Design",
        description:
          "We design the shop, product, cart and checkout experience for mobile first and sign it off with you before the build begins.",
      },
      {
        step: 3,
        title: "Build, Integrate & Import",
        description:
          "We build the theme and custom features, connect payments and third-party systems, and import products, customers and orders.",
      },
      {
        step: 4,
        title: "Test & Launch",
        description:
          "We test real orders end to end, including payments, emails, stock and refunds, then launch with tracking, redirects and backups in place.",
      },
    ],
    deliverables: [
      "Custom WooCommerce store on WordPress",
      "Configured payments, shipping and tax",
      "Product data import and category structure",
      "Third-party integrations (ERP, CRM, email)",
      "Ecommerce tracking in GA4",
      "Admin training and store documentation",
    ],
    idealFor: [
      "Businesses that want full ownership of their store and data",
      "Brands combining content marketing with ecommerce",
      "Stores with complex products, pricing or B2B rules",
      "Existing WordPress sites ready to start selling online",
    ],
    tools: [
      "WooCommerce",
      "WordPress",
      "PHP",
      "Stripe",
      "PayPal",
      "WooCommerce Subscriptions",
      "Redis",
    ],
    faqs: [
      {
        question: "Should I choose Shopify or WooCommerce?",
        answer:
          "Shopify suits brands that want a fully hosted platform with less technical upkeep. WooCommerce suits businesses that want full ownership, deeper customization and no platform transaction fees. We build on both and will recommend the right fit for your catalogue, budget and team.",
      },
      {
        question: "Can you add WooCommerce to my existing WordPress site?",
        answer:
          "Yes. If your current site is in good shape, we can add WooCommerce and design the store templates to match it, without rebuilding the whole website.",
      },
      {
        question: "Is WooCommerce secure enough for online payments?",
        answer:
          "Yes, when it's built and maintained properly. Payments run through PCI-compliant gateways like Stripe or PayPal, and we harden the site, keep plugins updated and set up monitoring and backups.",
      },
      {
        question: "Can WooCommerce handle a large product catalogue?",
        answer:
          "Yes. With good hosting, object caching, optimized queries and the High-Performance Order Storage feature enabled, WooCommerce comfortably runs stores with thousands of products and high order volumes.",
      },
    ],
    relatedServices: [
      "shopify-development",
      "wordpress-development",
      "ecommerce-maintenance-support",
    ],
    turnaround: "6-10 weeks",
    engagementModel: "Fixed-scope project",
  },

  "ecommerce-store-migration": {
    slug: "ecommerce-store-migration",
    title: "Store Migration",
    metaTitle: "Ecommerce Store Migration Services | Nexvora Digital",
    metaDescription:
      "Move to Shopify or WooCommerce without losing data, rankings or sales. We migrate products, customers, orders and URLs with a full 301 redirect plan.",
    heroHeadline: "Switch Platforms Without Losing Sales or Rankings",
    heroSubheadline:
      "Safe, SEO-preserving migrations to Shopify or WooCommerce, covering products, customers, orders, URLs and redirects.",
    intro: [
      "Replatforming is one of the riskiest projects an online store can take on. Done badly, it costs you search rankings that took years to earn, breaks customer accounts, and leaves gaps in your order history. Done well, customers notice a faster and better store and nothing else. We plan every migration so the move is uneventful for your customers and your revenue.",
      "We migrate stores to Shopify or WooCommerce from Magento, BigCommerce, Wix, Squarespace, OpenCart, PrestaShop and custom platforms, as well as between Shopify and WooCommerce. Every project includes a complete data map, a URL-by-URL redirect plan, test migrations on staging, and a carefully timed cutover with search performance monitored afterwards.",
    ],
    whatsIncluded: [
      {
        title: "Migration Audit & Data Mapping",
        description:
          "A full inventory of products, variants, categories, customers, orders, reviews and content, mapped field by field to the new platform.",
      },
      {
        title: "Product & Customer Data Transfer",
        description:
          "Clean, validated transfer of catalogue data, images, customer accounts and order history, with duplicates and errors fixed along the way.",
      },
      {
        title: "SEO-Preserving 301 Redirects",
        description:
          "Every old product, category and content URL is redirected to its new equivalent, so rankings and backlinks carry over to the new store.",
      },
      {
        title: "Design & Theme Rebuild",
        description:
          "We rebuild your storefront on the new platform, keeping what works for customers and fixing the UX problems that were holding back conversion.",
      },
      {
        title: "Integration Reconnection",
        description:
          "Payment, shipping, ERP, email and marketing tools are reconnected and tested, so operations carry on the morning after launch.",
      },
      {
        title: "Post-Launch Monitoring",
        description:
          "We monitor Search Console, 404 errors, crawl stats, rankings and conversion rate after go-live and fix issues as soon as they appear.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Rankings at Risk",
        description:
          "Migrations without a proper redirect plan often lose organic traffic for months. A planned migration keeps that equity.",
      },
      {
        statOrPoint: "Zero Data Loss",
        description:
          "Customer accounts, order history and reviews carry real business value, and every record should arrive intact.",
      },
      {
        statOrPoint: "Minimal Downtime",
        description:
          "A rehearsed cutover lets your store keep taking orders throughout the switch, with no long maintenance window.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Audit & Plan",
        description:
          "We audit your current store, export and analyse its data and URLs, and build the migration plan, redirect map and timeline.",
      },
      {
        step: 2,
        title: "Build the New Store",
        description:
          "We set up the new platform, rebuild the theme and integrations, and configure products, taxes and shipping.",
      },
      {
        step: 3,
        title: "Test Migrations",
        description:
          "We run full test migrations on staging and verify data, redirects, checkout and integrations before anything goes live.",
      },
      {
        step: 4,
        title: "Cutover & Monitor",
        description:
          "We run a final delta migration, switch DNS at a low-traffic time, and monitor search and sales closely for the following weeks.",
      },
    ],
    deliverables: [
      "Migration plan and data mapping document",
      "Migrated products, customers, orders and content",
      "Complete 301 redirect map, implemented and tested",
      "Rebuilt storefront on Shopify or WooCommerce",
      "Reconnected payments, shipping and integrations",
      "Post-launch SEO and error monitoring report",
    ],
    idealFor: [
      "Stores on Magento 1/2 or other ageing platforms",
      "Brands outgrowing Wix, Squarespace or a basic store builder",
      "Businesses moving between Shopify and WooCommerce",
      "Stores with valuable organic traffic they can't afford to lose",
    ],
    tools: [
      "Shopify",
      "WooCommerce",
      "Matrixify",
      "Screaming Frog",
      "Google Search Console",
      "Custom Migration Scripts",
    ],
    faqs: [
      {
        question: "Will I lose my Google rankings when I migrate?",
        answer:
          "Not if the migration is planned properly. We redirect every important URL, keep or improve page content and metadata, and monitor Search Console after launch. Small, short-lived fluctuations are normal, and a well-run migration recovers quickly.",
      },
      {
        question: "Can customer passwords be migrated?",
        answer:
          "Password hashes generally can't be transferred between platforms for security reasons. We migrate customer accounts and order history, then set up a smooth account activation email so customers can log in again quickly.",
      },
      {
        question: "How long does a store migration take?",
        answer:
          "Most migrations take 4-10 weeks depending on catalogue size, custom functionality, integrations and whether the design is being rebuilt or refreshed.",
      },
      {
        question: "Which platforms can you migrate from?",
        answer:
          "We regularly migrate from Magento, BigCommerce, Wix, Squarespace, OpenCart, PrestaShop and custom-built platforms, as well as between Shopify and WooCommerce in either direction.",
      },
    ],
    relatedServices: [
      "shopify-development",
      "woocommerce-development",
      "website-indexing",
    ],
    turnaround: "4-10 weeks",
    engagementModel: "Fixed-scope project",
  },

  "ecommerce-maintenance-support": {
    slug: "ecommerce-maintenance-support",
    title: "Store Maintenance & Support",
    metaTitle: "Shopify & WooCommerce Maintenance | Nexvora Digital",
    metaDescription:
      "Monthly Shopify and WooCommerce maintenance: updates, security, backups, speed monitoring and on-demand development, to keep your online store running smoothly.",
    heroHeadline: "Keep Your Store Fast, Secure and Always Selling",
    heroSubheadline:
      "Ongoing Shopify and WooCommerce care plans covering updates, security, speed and the development requests your store needs every month.",
    intro: [
      "An online store is never finished. Plugins and apps release updates, payment providers change their APIs, browsers change, and your marketing team always has another landing page or promotion to launch. Without regular maintenance, small problems build up into slow pages, broken checkouts and security risks, and those usually surface during your busiest week.",
      "Our maintenance plans give you a dedicated ecommerce team on retainer. We handle updates, backups, uptime and security monitoring, and performance checks proactively. A monthly block of development hours covers new features, design changes and fixes. Every month you get a clear report on what we did and what we recommend next.",
    ],
    whatsIncluded: [
      {
        title: "Updates & Compatibility",
        description:
          "Core, theme, plugin and app updates tested on staging first, so updates never break your live checkout.",
      },
      {
        title: "Security & Backups",
        description:
          "Malware scanning, firewall monitoring, vulnerability patching and daily off-site backups with tested restore procedures.",
      },
      {
        title: "Uptime & Checkout Monitoring",
        description:
          "Round-the-clock uptime checks plus automated tests of your key purchase journeys, with alerts the moment something fails.",
      },
      {
        title: "Speed & Core Web Vitals",
        description:
          "Monthly performance reviews that track Core Web Vitals and catch app or plugin bloat before it slows the store down.",
      },
      {
        title: "On-Demand Development Hours",
        description:
          "A monthly block of developer time for new features, landing pages, design tweaks and integrations, prioritized by you.",
      },
      {
        title: "Monthly Health Report",
        description:
          "A plain-language summary of updates, incidents, performance trends and recommended improvements for the month ahead.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Downtime Costs",
        description:
          "Every hour a checkout is broken is revenue lost. Proactive monitoring catches problems before your customers do.",
      },
      {
        statOrPoint: "Peak Season",
        description:
          "Sales events such as Black Friday put extra load on your store, so preparation and fast support matter most then.",
      },
      {
        statOrPoint: "Small Fixes",
        description:
          "Small, continuous improvements to speed and UX add up to meaningful conversion gains over a year.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Onboarding Audit",
        description:
          "We review your store's code, apps or plugins, hosting, security and performance, and fix any urgent issues first.",
      },
      {
        step: 2,
        title: "Monitoring Setup",
        description:
          "We set up staging, backups, uptime and checkout monitoring and alerting, so we have full visibility from the first day.",
      },
      {
        step: 3,
        title: "Monthly Maintenance",
        description:
          "Updates, security checks and performance reviews run on a fixed schedule, and all changes are tested before they go live.",
      },
      {
        step: 4,
        title: "Report & Improve",
        description:
          "Each month you get a report and an updated improvement backlog, and we use your development hours on the highest-impact items.",
      },
    ],
    deliverables: [
      "Scheduled updates with staging tests",
      "Daily off-site backups and restore testing",
      "Uptime, security and checkout monitoring",
      "Monthly block of development hours",
      "Priority support with agreed response times",
      "Monthly store health and performance report",
    ],
    idealFor: [
      "Stores without an in-house developer",
      "Brands preparing for seasonal sales peaks",
      "WooCommerce stores with many plugins to keep updated",
      "Shopify stores that need regular theme and app changes",
    ],
    tools: [
      "Shopify",
      "WooCommerce",
      "WP-CLI",
      "UptimeRobot",
      "Cloudflare",
      "PageSpeed Insights",
      "GitHub",
    ],
    faqs: [
      {
        question: "Does a Shopify store really need maintenance?",
        answer:
          "Shopify handles hosting and core security, but themes, apps, integrations and content still need attention. Most Shopify maintenance work involves checking app compatibility, controlling speed, making theme updates and making ongoing improvements.",
      },
      {
        question: "What happens if my store goes down?",
        answer:
          "Our monitoring alerts us automatically and we respond within the time agreed in your plan. Critical checkout issues are always handled first, and we restore from backup if needed.",
      },
      {
        question: "Do unused development hours roll over?",
        answer:
          "Plans include a fixed monthly block of hours. Depending on your plan, a portion of unused hours can roll over to the following month. We'll confirm the details when you sign up.",
      },
      {
        question: "Can you maintain a store that another agency built?",
        answer:
          "Yes. We start with an onboarding audit to understand the codebase and fix any risks, then take over maintenance without needing a rebuild.",
      },
    ],
    relatedServices: [
      "shopify-development",
      "woocommerce-development",
      "google-search-console",
    ],
    turnaround: "Ongoing monthly plan",
    engagementModel: "Monthly retainer",
  },
};
