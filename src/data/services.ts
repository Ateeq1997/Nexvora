import type { ServiceCategory } from "@/types/services";

export const serviceCategories: ServiceCategory[] = [
  {
    slug: "development",
    title: "Web & App Development",
    tagline: "Custom Software Built Around How You Work",
    description:
      "Websites, web apps, mobile apps and custom platforms, engineered to be fast, secure and easy to grow.",
    icon: "Code2",
    heroHeadline: "Web & Mobile Apps Engineered for Growth",
    heroSubheadline:
      "From customer-facing apps to internal platforms, we plan, design and engineer software that's fast, reliable and ready to grow with you.",
    overview: [
      "Great software feels simple to use, but that simplicity comes from careful planning. Before we write any code, we map your users, workflows and data, so the product we build solves the real problem rather than the one described in a two-line brief. The result is software your customers enjoy using and your team can rely on.",
      "We build modern web applications, iOS and Android apps, and custom business systems using proven technologies such as Next.js, React, Node.js and Flutter. Every project includes automated testing, secure cloud deployment and documentation, so you own a well-built product rather than a fragile prototype.",
    ],
    subServices: [
      {
        slug: "mobile-app-development",
        title: "Mobile App Development",
        shortDescription:
          "iOS and Android apps that are fast, intuitive and ready for the app stores.",
        icon: "Smartphone",
      },
      {
        slug: "web-app-development",
        title: "Web App Development",
        shortDescription:
          "Secure, scalable web applications and portals that run in any browser.",
        icon: "Globe",
      },
      {
        slug: "custom-software-development",
        title: "Custom Software Development",
        shortDescription:
          "Bespoke business systems that replace spreadsheets and manual work.",
        icon: "Terminal",
      },
    ],
    benefits: [
      {
        title: "Product Thinking",
        description:
          "We question features, simplify flows and prioritize what users really need, so you launch sooner and spend less.",
      },
      {
        title: "Clean, Documented Code",
        description:
          "Readable code, automated tests and full documentation mean any developer can pick it up, including your own team.",
      },
      {
        title: "Security by Default",
        description:
          "Authentication, data protection and secure infrastructure are built in from the first sprint, not added at the end.",
      },
      {
        title: "You Own Everything",
        description:
          "Source code, designs and accounts are yours. There is no lock-in and there are no hidden licence fees.",
      },
    ],
    processSteps: [
      {
        title: "Product Discovery",
        description:
          "Workshops to define users, core features, integrations and success metrics, resulting in a prioritized product roadmap.",
      },
      {
        title: "UX & Technical Design",
        description:
          "Clickable prototypes for user flows, plus the architecture, data model and tech stack needed to support them.",
      },
      {
        title: "Agile Development",
        description:
          "Two-week sprints with working demos, automated testing and a shared board, so you see progress continuously.",
      },
      {
        title: "Launch & Evolve",
        description:
          "Secure deployment, monitoring and app store releases, followed by a roadmap of improvements based on real usage.",
      },
    ],
    toolsUsed: [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "Flutter",
      "React Native",
      "PostgreSQL",
      "AWS",
    ],
    faqs: [
      {
        question: "How much does it cost to build an app?",
        answer:
          "It depends on features, platforms and integrations. A focused MVP costs a fraction of a full multi-platform product. After a discovery session we provide a fixed-price proposal, and we often suggest a phased plan so you can launch sooner and invest as you grow.",
      },
      {
        question: "Which technology stack do you use?",
        answer:
          "We mostly use TypeScript, React and Next.js for the web, Node.js for backends, and Flutter or React Native for mobile, hosted on AWS or Vercel. We choose based on your requirements and team, not on habit.",
      },
      {
        question: "Can you take over an existing app from another developer?",
        answer:
          "Yes. We start with a code and infrastructure audit, fix critical risks, then continue development. We'll tell you honestly whether it's better to improve what exists or rebuild specific parts.",
      },
      {
        question: "Will I own the source code?",
        answer:
          "Yes. You own all source code, designs and accounts from the start. Repositories are set up under your organization, or transferred to you at handover.",
      },
    ],
  },
  {
    slug: "ecommerce",
    title: "Ecommerce Development",
    tagline: "Online Stores Built to Sell More",
    description:
      "Shopify, WordPress and WooCommerce stores designed for conversion, engineered for speed and supported long after launch.",
    icon: "ShoppingCart",
    heroHeadline: "Ecommerce Stores That Turn Visitors Into Customers",
    heroSubheadline:
      "We design, build, migrate and maintain Shopify, WordPress and WooCommerce stores that load fast, rank well and convert on every device.",
    overview: [
      "A good-looking store isn't enough on its own. Online stores win on speed, trust and how easily a shopper gets from product page to paid order. We build ecommerce experiences around that journey: clear product information, fast mobile pages, simple checkouts, and the integrations your team needs to fulfil orders without manual work.",
      "We're platform specialists, not platform salespeople. Shopify suits brands that want a fully hosted platform built to scale. WordPress and WooCommerce suit businesses that want full ownership and deep flexibility. We build on both, migrate stores between platforms without losing rankings, and keep them secure and improving with ongoing maintenance.",
    ],
    subServices: [
      {
        slug: "shopify-development",
        title: "Shopify Development",
        shortDescription:
          "Custom Shopify and Shopify Plus stores built for speed and conversion.",
        icon: "ShoppingBag",
      },
      {
        slug: "wordpress-development",
        title: "WordPress Development",
        shortDescription:
          "Fast, secure custom WordPress websites your team can easily manage.",
        icon: "PanelsTopLeft",
      },
      {
        slug: "woocommerce-development",
        title: "WooCommerce Development",
        shortDescription:
          "Flexible WooCommerce stores on WordPress that you fully own and control.",
        icon: "Store",
      },
      {
        slug: "ecommerce-store-migration",
        title: "Store Migration",
        shortDescription:
          "Move to Shopify or WooCommerce without losing data, rankings or sales.",
        icon: "ArrowLeftRight",
      },
      {
        slug: "ecommerce-maintenance-support",
        title: "Store Maintenance & Support",
        shortDescription:
          "Monthly care plans that keep your store fast, secure and improving.",
        icon: "ShieldCheck",
      },
    ],
    benefits: [
      {
        title: "Conversion-First Design",
        description:
          "Product pages, carts and checkouts are designed around how people really buy, so more of your existing traffic turns into orders.",
      },
      {
        title: "Shopify & WordPress Experts",
        description:
          "We build on both platforms and recommend the one that fits your catalogue, budget and team, not the one that's easiest for us.",
      },
      {
        title: "Fast & Search-Ready",
        description:
          "Every store is built to pass Core Web Vitals and ships with product schema, clean URLs and technical SEO from the first day.",
      },
      {
        title: "Integrated Operations",
        description:
          "Payments, shipping, inventory, ERP and email tools are connected so orders flow automatically from checkout to fulfilment.",
      },
    ],
    processSteps: [
      {
        title: "Discovery & Platform Fit",
        description:
          "We review your products, customers, integrations and growth plans, then recommend Shopify, WooCommerce or WordPress based on that fit.",
      },
      {
        title: "Store UX & Design",
        description:
          "We design the shopping journey from homepage to checkout for mobile first, and you approve it before development starts.",
      },
      {
        title: "Build & Integrate",
        description:
          "We develop the store, import your catalogue, connect payments and third-party systems, and test every purchase path.",
      },
      {
        title: "Launch & Grow",
        description:
          "We launch with tracking and redirects in place, then keep improving speed, conversion and features through ongoing support.",
      },
    ],
    toolsUsed: [
      "Shopify",
      "Shopify Plus",
      "WordPress",
      "WooCommerce",
      "Liquid",
      "PHP",
      "Stripe",
      "Klaviyo",
    ],
    faqs: [
      {
        question: "Should I build my store on Shopify or WooCommerce?",
        answer:
          "Shopify suits brands that want a hosted, low-maintenance platform that scales easily. WooCommerce suits businesses that want full ownership, deep customization and no platform transaction fees. We build on both and recommend based on your catalogue, budget and team.",
      },
      {
        question: "How much does an ecommerce website cost?",
        answer:
          "It depends on your catalogue size, design and integrations. A customized theme costs far less than a fully bespoke store with ERP integrations. We provide a fixed quote after a short discovery call, so you know the full cost upfront.",
      },
      {
        question: "Can you migrate my existing store without losing SEO?",
        answer:
          "Yes. Every migration includes a full URL redirect map, transfer of product, customer and order data, test runs on staging, and Search Console monitoring after launch to protect your rankings.",
      },
      {
        question: "Do you provide support after the store launches?",
        answer:
          "Yes. Our monthly maintenance plans cover updates, security, backups, speed monitoring and a block of development hours for new features and improvements.",
      },
    ],
  },
  {
    slug: "ai-solutions",
    title: "AI Solutions",
    tagline: "Practical AI That Saves Time and Grows Revenue",
    description:
      "AI assistants, agents and automations connected to your data and tools, built to handle real work reliably.",
    icon: "Sparkles",
    heroHeadline: "AI Systems That Do Real Work for Your Team",
    heroSubheadline:
      "We design, build and deploy AI assistants, agents and automations that answer customers, process data and run workflows, safely and measurably.",
    overview: [
      "AI is most valuable when it removes a real bottleneck: hundreds of repetitive support questions, hours of manual data entry, or leads that wait too long for a reply. We start by finding the tasks in your business where AI can save the most time or create the most revenue, then build a solution around your own data, tools and rules.",
      "Our team builds chat assistants trained on your knowledge base, AI agents that complete multi-step tasks across your apps, document processing pipelines and workflow automations. Everything ships with guardrails, human review where it matters, and analytics, so you know exactly what the AI is doing and the value it creates.",
    ],
    subServices: [
      {
        slug: "ai-development",
        title: "AI Development",
        shortDescription:
          "LLM-powered features and integrations built into your products and systems.",
        icon: "BrainCircuit",
      },
      {
        slug: "ai-agents",
        title: "AI Agents",
        shortDescription:
          "Agents that research, decide and act across your tools, with human oversight.",
        icon: "Bot",
      },
      {
        slug: "business-automation",
        title: "Business Automation",
        shortDescription:
          "Connected workflows that remove copy-paste work between your apps.",
        icon: "Workflow",
      },
      {
        slug: "custom-ai-solutions",
        title: "Custom AI Solutions",
        shortDescription:
          "Tailor-made AI products designed around one high-value business problem.",
        icon: "Cpu",
      },
    ],
    benefits: [
      {
        title: "ROI Before Hype",
        description:
          "We prioritize use cases by hours saved and revenue gained, and we tell you plainly when AI isn't the right tool.",
      },
      {
        title: "Grounded in Your Data",
        description:
          "Assistants and agents answer from your own documents, products and systems, with sources you can check.",
      },
      {
        title: "Safe and Controlled",
        description:
          "Guardrails, permissions, human approval steps and logging keep AI behaviour predictable and auditable.",
      },
      {
        title: "Fast Pilots",
        description:
          "Most projects start with a focused pilot in a few weeks, so you can prove value before scaling up.",
      },
    ],
    processSteps: [
      {
        title: "Opportunity Workshop",
        description:
          "We review your workflows and data to shortlist AI use cases ranked by impact, effort and risk.",
      },
      {
        title: "Prototype & Validate",
        description:
          "We build a working prototype on real examples from your business and measure accuracy before going further.",
      },
      {
        title: "Production Build",
        description:
          "We integrate with your tools, add guardrails and monitoring, and harden the solution for everyday use.",
      },
      {
        title: "Measure & Improve",
        description:
          "We track usage, quality and time saved, then refine prompts, data and workflows over time.",
      },
    ],
    toolsUsed: [
      "OpenAI",
      "Anthropic Claude",
      "LangChain",
      "Python",
      "n8n",
      "Make",
      "Pinecone",
      "AWS",
    ],
    faqs: [
      {
        question: "Where should my business start with AI?",
        answer:
          "Start with a repetitive, high-volume task that has clear rules and measurable output, such as answering common customer questions, qualifying leads or extracting data from documents. Our opportunity workshop identifies the best first project for you.",
      },
      {
        question: "Is our data safe when using AI?",
        answer:
          "Yes. We use enterprise AI APIs that don't train on your data, restrict access by role, and can keep sensitive data inside your own cloud environment. We document exactly where your data goes.",
      },
      {
        question: "Will AI replace my staff?",
        answer:
          "In most cases AI takes over the repetitive parts of a role so your team can focus on higher-value work such as complex customer issues, sales conversations and strategy.",
      },
      {
        question: "How long does an AI project take?",
        answer:
          "A focused pilot typically takes 3-6 weeks. A full production rollout with integrations usually takes 6-12 weeks, depending on how many systems are involved.",
      },
    ],
  },
  {
    slug: "seo-search",
    title: "SEO & Search",
    tagline: "Be the Answer Customers Find First",
    description:
      "Technical SEO, local search and AI search visibility that bring a steady flow of qualified visitors.",
    icon: "Search",
    heroHeadline: "Search Visibility That Brings in Customers",
    heroSubheadline:
      "Technical SEO, content strategy, local search and AI search optimization that help the right customers find you on Google, Maps and AI assistants.",
    overview: [
      "People now search in many places: Google, Google Maps, voice assistants, and AI tools like ChatGPT and Google's AI Overviews. Ranking well across all of them starts with the same foundation: a fast, crawlable website, content that genuinely answers your customers' questions, and strong signals of trust and authority.",
      "We combine technical SEO, on-page optimization, local search and the newer disciplines of Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO) into one roadmap. You get clear priorities, hands-on implementation and monthly reports that connect rankings to enquiries and sales.",
    ],
    subServices: [
      {
        slug: "seo",
        title: "SEO",
        shortDescription:
          "Technical, on-page and content SEO that grows qualified organic traffic.",
        icon: "TrendingUp",
      },
      {
        slug: "gbp-optimization",
        title: "GBP Optimization",
        shortDescription:
          "Google Business Profile management to win the local map pack.",
        icon: "MapPin",
      },
      {
        slug: "google-search-console",
        title: "Google Search Console",
        shortDescription:
          "Setup, monitoring and fixes for the issues Google reports about your site.",
        icon: "Gauge",
      },
      {
        slug: "website-indexing",
        title: "Website Indexing",
        shortDescription:
          "Get your important pages crawled, indexed and showing in search.",
        icon: "ListChecks",
      },
      {
        slug: "aeo",
        title: "AEO",
        shortDescription:
          "Answer Engine Optimization for featured snippets and voice search.",
        icon: "MessageCircleQuestion",
      },
      {
        slug: "geo",
        title: "GEO",
        shortDescription:
          "Generative Engine Optimization so AI assistants recommend your brand.",
        icon: "Radar",
      },
    ],
    benefits: [
      {
        title: "Traffic That Converts",
        description:
          "We target keywords with buying intent, so growth in visitors becomes growth in enquiries and sales.",
      },
      {
        title: "Technical Depth",
        description:
          "Crawlability, Core Web Vitals, structured data and site architecture are fixed properly at the source.",
      },
      {
        title: "Ready for AI Search",
        description:
          "Content and entities are structured so AI Overviews, ChatGPT and Perplexity can understand and cite you.",
      },
      {
        title: "Honest Reporting",
        description:
          "Monthly reports show rankings, traffic, leads and revenue, with a plain-language summary of next steps.",
      },
    ],
    processSteps: [
      {
        title: "SEO Audit",
        description:
          "A full technical, content, backlink and competitor audit that shows exactly what's holding your visibility back.",
      },
      {
        title: "Keyword & Content Plan",
        description:
          "Keyword research mapped to pages and topics by intent, giving you a prioritized 90-day action plan.",
      },
      {
        title: "Optimize & Build",
        description:
          "We fix technical issues, optimize existing pages, create new content and build local and authority signals.",
      },
      {
        title: "Track & Refine",
        description:
          "We monitor rankings, Search Console data and conversions every month and adjust priorities based on results.",
      },
    ],
    toolsUsed: [
      "Google Search Console",
      "GA4",
      "Semrush",
      "Ahrefs",
      "Screaming Frog",
      "PageSpeed Insights",
      "Google Business Profile",
    ],
    faqs: [
      {
        question: "How soon will I see SEO results?",
        answer:
          "Technical fixes and quick wins often show movement within 6-10 weeks. Meaningful growth in traffic and leads usually builds over 3-6 months and keeps compounding with consistent work.",
      },
      {
        question: "Can you get my business to the top of the Google Maps results?",
        answer:
          "We can't guarantee positions, because no honest agency can, but a well-optimized Google Business Profile with consistent citations, reviews and local content greatly improves your chances of appearing in the local map pack.",
      },
      {
        question: "What are AEO and GEO?",
        answer:
          "AEO (Answer Engine Optimization) structures your content to win featured snippets and voice answers. GEO (Generative Engine Optimization) helps AI tools like ChatGPT, Gemini and Google AI Overviews understand, trust and mention your brand.",
      },
      {
        question: "Do you write content as part of SEO?",
        answer:
          "Yes. Our plans can include keyword-led content such as service pages, location pages, guides and FAQs, written by specialists and reviewed for accuracy and brand voice.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    tagline: "Marketing That Pays for Itself",
    description:
      "Paid ads, social media and campaign strategy that turn your budget into measurable leads and sales.",
    icon: "Megaphone",
    heroHeadline: "Campaigns Built for Measurable Growth",
    heroSubheadline:
      "Strategy, paid advertising and social media management that reach the right people, tell a compelling story and prove their return.",
    overview: [
      "Good marketing starts with knowing who your best customers are and what makes them buy. We combine audience research, sharp creative and careful tracking to build campaigns that reach people at the right moment, on the platforms they actually use, with a message that moves them to act.",
      "From Google and Meta ads to always-on social content and community management, we run every channel against clear goals such as cost per lead, return on ad spend and customer lifetime value. You get transparent reporting, regular testing and a team that keeps shifting budget toward what works.",
    ],
    subServices: [
      {
        slug: "digital-marketing",
        title: "Digital Marketing Strategy",
        shortDescription:
          "Full-funnel plans that connect every channel to your revenue goals.",
        icon: "LineChart",
      },
      {
        slug: "social-media-marketing",
        title: "Social Media Marketing",
        shortDescription:
          "Paid and organic social campaigns that build demand and drive sales.",
        icon: "Share2",
      },
      {
        slug: "social-media-management",
        title: "Social Media Management",
        shortDescription:
          "Content calendars, posting and community care, done for you.",
        icon: "CalendarCheck",
      },
      {
        slug: "digital-advertising",
        title: "Digital Advertising",
        shortDescription:
          "Google, Meta and LinkedIn ads managed for return on ad spend.",
        icon: "Target",
      },
    ],
    benefits: [
      {
        title: "Tracked to Revenue",
        description:
          "Conversion tracking and attribution are set up first, so every decision is based on real leads and sales.",
      },
      {
        title: "Scroll-Stopping Creative",
        description:
          "Designers and copywriters produce ads and posts made for each platform, not resized from a single template.",
      },
      {
        title: "Always Testing",
        description:
          "We test audiences, offers and creative continuously and move budget quickly toward the winners.",
      },
      {
        title: "No Long Contracts",
        description:
          "Flexible monthly plans mean we keep your business by getting results, not by tying you into long contracts.",
      },
    ],
    processSteps: [
      {
        title: "Research & Goals",
        description:
          "We study your customers, competitors and past data, then agree on targets such as cost per lead or ROAS.",
      },
      {
        title: "Tracking & Setup",
        description:
          "We set up pixels, conversion events, audiences and campaign structures so results can be measured accurately.",
      },
      {
        title: "Launch & Test",
        description:
          "Campaigns go live with multiple creative and audience variations to find what resonates fastest.",
      },
      {
        title: "Optimize & Scale",
        description:
          "We cut what doesn't work, scale what does, and report on progress in a clear monthly review.",
      },
    ],
    toolsUsed: [
      "Google Ads",
      "Meta Ads",
      "LinkedIn Ads",
      "TikTok Ads",
      "GA4",
      "Google Tag Manager",
      "Klaviyo",
    ],
    faqs: [
      {
        question: "Which advertising platform is best for my business?",
        answer:
          "It depends on how your customers buy. Google Search captures existing demand, Meta and TikTok create demand through discovery, and LinkedIn suits B2B targeting. We recommend a channel mix based on your audience, offer and budget.",
      },
      {
        question: "How much should I spend on ads?",
        answer:
          "We'll recommend a starting budget large enough to gather reliable data in your market, often a modest test budget for the first 4-6 weeks, then scale once we know your cost per lead or sale.",
      },
      {
        question: "Do you create the ad creative and social content?",
        answer:
          "Yes. Our team writes the copy and designs the graphics, carousels and short-form videos, all tailored to each platform's format and audience.",
      },
      {
        question: "How will I know if marketing is working?",
        answer:
          "You get a live dashboard and a monthly report showing spend, leads, sales and cost per result, plus our analysis of what's working and what we'll change next.",
      },
    ],
  },
  {
    slug: "design-creative",
    title: "Design & Creative",
    tagline: "Design That Builds Trust at First Glance",
    description:
      "Brand identities, UI/UX and marketing creative that make your business look as good as it is.",
    icon: "Palette",
    heroHeadline: "Brands and Interfaces People Remember",
    heroSubheadline:
      "Logo design, brand identity, UI/UX and campaign creative that make your business look credible, consistent and easy to choose.",
    overview: [
      "Customers decide whether to trust a business within seconds, often before reading a single word. Professional, consistent design signals quality, makes your marketing more effective and helps you charge what you're worth. We design with that purpose in mind: every visual choice should make your business easier to understand and easier to choose.",
      "Our designers create logos and complete brand identities, user-friendly interfaces for websites and apps, and creative assets for social media, ads and print. Everything is delivered with clear guidelines and organized source files, so your brand stays consistent wherever it appears.",
    ],
    subServices: [
      {
        slug: "logo-design",
        title: "Logo Design",
        shortDescription:
          "Memorable, versatile logos that work from favicon to billboard.",
        icon: "PenTool",
      },
      {
        slug: "graphic-design",
        title: "Graphic Design",
        shortDescription:
          "Social, ad, presentation and print graphics that stay on-brand.",
        icon: "Image",
      },
      {
        slug: "ui-ux-design",
        title: "UI/UX Design",
        shortDescription:
          "Research-led interfaces for websites and apps that convert.",
        icon: "LayoutTemplate",
      },
      {
        slug: "creative-design",
        title: "Creative Design",
        shortDescription:
          "Campaign concepts and visual storytelling for launches and promotions.",
        icon: "Wand2",
      },
    ],
    benefits: [
      {
        title: "Strategy-Led Design",
        description:
          "Every design starts with your audience, positioning and competitors, so it looks good and is aligned with your strategy.",
      },
      {
        title: "Built for Conversion",
        description:
          "Interfaces follow proven UX patterns and are tested with real users to remove friction.",
      },
      {
        title: "Consistent Everywhere",
        description:
          "Brand guidelines and component libraries keep your look identical across web, social and print.",
      },
      {
        title: "Production-Ready Files",
        description:
          "You receive organized, editable source files and every export format you need.",
      },
    ],
    processSteps: [
      {
        title: "Brief & Research",
        description:
          "We explore your brand, audience, competitors and goals to define what the design needs to achieve.",
      },
      {
        title: "Concepts",
        description:
          "We present distinct creative directions with the reasoning behind each, so you can choose with confidence.",
      },
      {
        title: "Refine",
        description:
          "We develop the chosen direction through structured feedback rounds until every detail is right.",
      },
      {
        title: "Handover",
        description:
          "Final files, guidelines and templates are delivered, ready for your team, printers and developers.",
      },
    ],
    toolsUsed: [
      "Figma",
      "Adobe Illustrator",
      "Adobe Photoshop",
      "Adobe InDesign",
      "After Effects",
      "Canva",
    ],
    faqs: [
      {
        question: "What's the difference between a logo and a brand identity?",
        answer:
          "A logo is a single mark. A brand identity is the full visual system around it, including colours, typography, imagery style, icons and usage rules, which keeps your business recognizable everywhere.",
      },
      {
        question: "How many design concepts will I see?",
        answer:
          "Most logo and brand projects include two to three distinct initial concepts, followed by structured revision rounds on your chosen direction. The exact number is agreed in your proposal.",
      },
      {
        question: "Can you design screens for our developers to build?",
        answer:
          "Yes. We deliver responsive Figma designs with components, states and specifications that developers can build accurately, and our own development team can build them too.",
      },
      {
        question: "Do I own the final designs?",
        answer:
          "Yes. Once the project is complete, full ownership and editable source files are transferred to you.",
      },
    ],
  },
];

export function getServiceCategory(categorySlug: string) {
  return serviceCategories.find((category) => category.slug === categorySlug);
}

export function getSubService(categorySlug: string, subServiceSlug: string) {
  const category = getServiceCategory(categorySlug);
  return category?.subServices.find(
    (subService) => subService.slug === subServiceSlug
  );
}

export function findServiceLocation(subServiceSlug: string) {
  for (const category of serviceCategories) {
    const subService = category.subServices.find(
      (candidate) => candidate.slug === subServiceSlug
    );
    if (subService) {
      return { category, subService };
    }
  }
  return undefined;
}
