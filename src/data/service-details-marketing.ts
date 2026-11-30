import type { ServiceDetail } from "@/types/service-details";

export const marketingServiceDetails: Record<string, ServiceDetail> = {
  "digital-marketing": {
    slug: "digital-marketing",
    title: "Digital Marketing Strategy",
    metaTitle: "Digital Marketing Strategy Services | Nexvora Digital",
    metaDescription:
      "Full-funnel digital marketing strategy that connects SEO, paid ads, social, email and analytics into one plan focused on leads, sales and lifetime value.",
    heroHeadline: "One Marketing Plan, Every Channel Working Together",
    heroSubheadline:
      "We build and run full-funnel strategies that connect search, social, ads, email and your website around clear revenue goals.",
    intro: [
      "Many businesses do a bit of everything online: some posts, some ads, an occasional email. But without a joined-up plan, budgets get spread thin, messages conflict and nobody can say which activity actually produces customers. Strategy brings order to that by deciding who you're targeting, what you're saying and where your money will work hardest.",
      "We start with your goals, margins and customer journey, then design a full-funnel plan that covers awareness, consideration, conversion and retention. Every channel gets a clear role and target, tracking is set up properly from day one, and we manage and optimize the plan with you month by month.",
    ],
    whatsIncluded: [
      {
        title: "Audience & Market Research",
        description:
          "Customer personas, competitor analysis and buying-journey mapping based on real data and interviews.",
      },
      {
        title: "Positioning & Messaging",
        description:
          "Clear value propositions and key messages that explain why customers should choose you.",
      },
      {
        title: "Channel Strategy & Budget",
        description:
          "The right mix of SEO, paid media, social and email, with budgets allocated by expected return.",
      },
      {
        title: "Funnel & Landing Pages",
        description:
          "Conversion-focused landing pages, lead magnets and offers that turn visitors into leads.",
      },
      {
        title: "Email & Marketing Automation",
        description:
          "Nurture sequences, abandoned-cart flows and retention campaigns that grow lifetime value.",
      },
      {
        title: "Analytics & Attribution",
        description:
          "GA4, tag management and dashboards that show which channels truly drive revenue.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Less Waste",
        description:
          "A clear plan stops budget leaking into channels and tactics that don't produce customers.",
      },
      {
        statOrPoint: "Consistent Message",
        description:
          "Customers see a coherent story across every touchpoint, which builds trust faster.",
      },
      {
        statOrPoint: "Measurable Growth",
        description:
          "Proper tracking turns marketing from a cost centre into an investment with a visible return.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discovery & Audit",
        description:
          "We review your current marketing, analytics, competitors and customer data.",
      },
      {
        step: 2,
        title: "Strategy & Plan",
        description:
          "We produce a channel plan, messaging framework, budget split and 90-day action plan.",
      },
      {
        step: 3,
        title: "Execute",
        description:
          "Our specialists launch campaigns, content and automations across the chosen channels.",
      },
      {
        step: 4,
        title: "Review & Improve",
        description:
          "Monthly reviews compare results with targets and move budget toward what works best.",
      },
    ],
    deliverables: [
      "Marketing audit and competitor analysis",
      "Personas and messaging framework",
      "Channel plan and budget allocation",
      "Tracking setup and live dashboard",
      "Campaign calendar",
      "Monthly performance review",
    ],
    idealFor: [
      "Businesses with scattered, unmeasured marketing",
      "Companies launching a new product or market",
      "Founders who need a marketing team without hiring one",
      "Brands ready to scale proven channels",
    ],
    tools: ["GA4", "Google Tag Manager", "HubSpot", "Klaviyo", "Looker Studio", "Semrush"],
    faqs: [
      {
        question: "Do I need a strategy before running ads?",
        answer:
          "You can run ads without one, but a clear strategy usually lowers cost per customer because targeting, messaging and landing pages are aligned from the start.",
      },
      {
        question: "Can you work with our in-house marketing team?",
        answer:
          "Yes. We can provide the strategy and specialists your team lacks, or take ownership of specific channels while your team handles others.",
      },
      {
        question: "Which channels will you recommend?",
        answer:
          "That depends on your audience, product and budget. B2B companies often prioritize search and LinkedIn, while consumer brands lean on social and email. Our recommendation is based on research, not habit.",
      },
      {
        question: "How do you report results?",
        answer:
          "You get a live dashboard and a monthly review covering leads, sales, cost per acquisition and return, with clear next steps.",
      },
    ],
    relatedServices: ["digital-advertising", "social-media-marketing", "seo"],
    turnaround: "Strategy in 2-3 weeks, then ongoing",
    engagementModel: "Monthly retainer",
  },

  "social-media-marketing": {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    metaTitle: "Social Media Marketing Services | Nexvora Digital",
    metaDescription:
      "Social media marketing on Instagram, Facebook, TikTok and LinkedIn: strategy, scroll-stopping content, paid social and influencer campaigns that drive sales.",
    heroHeadline: "Social Media That Builds Demand, Not Just Likes",
    heroSubheadline:
      "Strategy, content and paid social campaigns on Instagram, TikTok, Facebook and LinkedIn that grow your audience and drive sales.",
    intro: [
      "Social media is where many customers discover new brands, check reviews and decide who to trust. But posting without a plan rarely turns followers into customers. The brands that win on social know exactly who they're talking to, have a recognizable voice and create content made for each platform.",
      "We build social strategies around your goals, then create and run campaigns that combine organic content with targeted paid promotion. From short-form video and carousels to influencer partnerships and retargeting, every activity is designed to move people from discovery to purchase.",
    ],
    whatsIncluded: [
      {
        title: "Social Strategy",
        description:
          "Platform selection, audience targeting, content pillars and a clear plan tied to your business goals.",
      },
      {
        title: "Content Creation",
        description:
          "Reels, TikToks, carousels, graphics and captions designed for each platform's format and audience.",
      },
      {
        title: "Paid Social Campaigns",
        description:
          "Targeted Meta, TikTok and LinkedIn ads for awareness, lead generation and sales.",
      },
      {
        title: "Influencer & Creator Partnerships",
        description:
          "Finding and managing creators whose audiences match your customers, with clear briefs and tracking.",
      },
      {
        title: "Retargeting Funnels",
        description:
          "Ads that re-engage people who visited your site or interacted with your content.",
      },
      {
        title: "Social Analytics",
        description:
          "Reporting on reach, engagement, clicks, leads and sales attributed to social activity.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Discovery",
        description:
          "Social platforms are a major place where people discover new products and brands.",
      },
      {
        statOrPoint: "Social Proof",
        description:
          "An active, engaging presence reassures customers that your business is credible and current.",
      },
      {
        statOrPoint: "Precise Targeting",
        description:
          "Paid social reaches specific audiences by interests, behaviours and lookalikes of your best customers.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Audit & Research",
        description:
          "We review your current channels, competitors and audience to find the biggest opportunities.",
      },
      {
        step: 2,
        title: "Strategy & Creative Plan",
        description:
          "We define platforms, content pillars, campaign ideas and targets.",
      },
      {
        step: 3,
        title: "Create & Launch",
        description:
          "We produce content and launch organic and paid campaigns with tracking in place.",
      },
      {
        step: 4,
        title: "Optimize & Grow",
        description:
          "We test formats and audiences and scale the content and ads that perform best.",
      },
    ],
    deliverables: [
      "Social media strategy document",
      "Monthly content calendar",
      "Designed posts, reels and ad creative",
      "Paid social campaign management",
      "Influencer shortlist and briefs",
      "Monthly social performance report",
    ],
    idealFor: [
      "Consumer brands and ecommerce stores",
      "Businesses launching new products",
      "Brands targeting younger audiences",
      "B2B firms building authority on LinkedIn",
    ],
    tools: ["Meta Business Suite", "TikTok Ads Manager", "LinkedIn Campaign Manager", "Canva", "CapCut", "Later"],
    faqs: [
      {
        question: "Which social platforms should my business be on?",
        answer:
          "Choose the platforms your customers use most and where your content can stand out. Most businesses perform better by focusing on two or three platforms rather than trying to be everywhere.",
      },
      {
        question: "Do you create video content?",
        answer:
          "Yes. We plan, script and edit short-form video for Reels, TikTok and Shorts, using footage you provide or content we produce.",
      },
      {
        question: "How quickly will social media generate sales?",
        answer:
          "Paid social can generate results within weeks. Organic growth takes longer but builds a lasting audience that makes paid campaigns more effective.",
      },
      {
        question: "Do you work with influencers?",
        answer:
          "Yes. We identify suitable creators, negotiate partnerships, manage briefs and track the results of each collaboration.",
      },
    ],
    relatedServices: ["social-media-management", "digital-advertising", "creative-design"],
    turnaround: "Launch in 2-3 weeks, then ongoing",
    engagementModel: "Monthly retainer",
  },

  "social-media-management": {
    slug: "social-media-management",
    title: "Social Media Management",
    metaTitle: "Social Media Management Services | Nexvora Digital",
    metaDescription:
      "Done-for-you social media management: content calendars, design, scheduling, community management and monthly reporting, so your brand stays active every week.",
    heroHeadline: "Your Social Channels, Professionally Run",
    heroSubheadline:
      "We plan, create, publish and manage your social media every week, keeping your brand consistent, active and responsive.",
    intro: [
      "Consistency is the hardest part of social media. Busy business owners start with good intentions, but posting becomes irregular, messages go unanswered and accounts start to look abandoned, which can put potential customers off. A professionally managed presence shows that your business is active, trustworthy and easy to reach.",
      "Our social media management service takes the whole job off your plate. We create a monthly content calendar, design on-brand posts, write captions, schedule everything at the best times, and respond to comments and messages. You approve the content in advance and receive a clear report each month.",
    ],
    whatsIncluded: [
      {
        title: "Monthly Content Calendar",
        description:
          "A planned mix of educational, promotional, behind-the-scenes and engagement posts for the month ahead.",
      },
      {
        title: "Post Design & Copywriting",
        description:
          "On-brand graphics, carousels, short videos and captions with relevant hashtags.",
      },
      {
        title: "Scheduling & Publishing",
        description:
          "Posts published at optimal times across your chosen platforms, every week.",
      },
      {
        title: "Community Management",
        description:
          "Timely replies to comments and messages in your brand voice, with escalation for sales or complaints.",
      },
      {
        title: "Profile Optimization",
        description:
          "Bios, highlights, links and cover images that clearly explain what you offer and how to contact you.",
      },
      {
        title: "Monthly Reporting",
        description:
          "Growth, reach and engagement metrics, top-performing posts and recommendations for next month.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "First Impressions",
        description:
          "Customers often check your social profiles before contacting you, so an active presence builds confidence.",
      },
      {
        statOrPoint: "Time Saved",
        description:
          "Handing over day-to-day social management frees hours every week for running your business.",
      },
      {
        statOrPoint: "Responsiveness",
        description:
          "Quick replies to comments and messages turn conversations into enquiries.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Onboarding",
        description:
          "We learn your brand, audience, tone of voice and goals, and gather assets and account access.",
      },
      {
        step: 2,
        title: "Plan & Approve",
        description:
          "We send the monthly calendar and designs for approval before anything is published.",
      },
      {
        step: 3,
        title: "Publish & Engage",
        description:
          "We schedule posts and manage comments and messages throughout the month.",
      },
      {
        step: 4,
        title: "Report & Refine",
        description:
          "We review performance monthly and adjust content themes based on what resonates.",
      },
    ],
    deliverables: [
      "Monthly content calendar",
      "Designed posts and captions",
      "Scheduled publishing across platforms",
      "Community and inbox management",
      "Optimized social profiles",
      "Monthly performance report",
    ],
    idealFor: [
      "Small businesses without a social media manager",
      "Clinics, restaurants and local services",
      "Brands that post irregularly",
      "Companies wanting a consistent professional image",
    ],
    tools: ["Meta Business Suite", "Later", "Canva", "Adobe Express", "Hootsuite", "CapCut"],
    faqs: [
      {
        question: "How many posts will you publish each month?",
        answer:
          "Plans typically range from 8 to 20 posts per month per platform, depending on your goals and budget. We'll recommend a sustainable frequency.",
      },
      {
        question: "Will I approve content before it goes live?",
        answer:
          "Yes. You review and approve the monthly calendar and designs in advance, and can request changes before anything is published.",
      },
      {
        question: "Do you reply to comments and messages?",
        answer:
          "Yes. Community management is included, with agreed response times and clear escalation for sales enquiries or complaints.",
      },
      {
        question: "Can you include paid ads?",
        answer:
          "Yes. Management can be combined with paid social campaigns through our social media marketing service.",
      },
    ],
    relatedServices: ["social-media-marketing", "graphic-design", "gbp-optimization"],
    turnaround: "Start within 2 weeks",
    engagementModel: "Monthly retainer",
  },

  "digital-advertising": {
    slug: "digital-advertising",
    title: "Digital Advertising",
    metaTitle: "PPC & Paid Advertising Management | Nexvora Digital",
    metaDescription:
      "Google Ads, Meta Ads and LinkedIn Ads management focused on ROAS and cost per lead: campaign setup, creative, conversion tracking and constant optimization.",
    heroHeadline: "Paid Ads Managed for Profit, Not Just Clicks",
    heroSubheadline:
      "Google, Meta, LinkedIn and TikTok campaigns built on accurate tracking and continuously optimized for leads, sales and return on ad spend.",
    intro: [
      "Paid advertising can grow a business quickly, or burn through budget just as fast. The difference is usually in the details: accurate conversion tracking, tight targeting, strong creative, relevant landing pages and someone who checks performance closely and acts on what they find.",
      "We manage search, shopping, social and display campaigns with a focus on profitable growth. That means setting clear targets for cost per lead or ROAS, structuring campaigns for control, testing ads continuously and reporting honestly on what your spend is producing.",
    ],
    whatsIncluded: [
      {
        title: "Google Search & Shopping Ads",
        description:
          "Keyword-targeted search campaigns and Shopping or Performance Max campaigns for ecommerce products.",
      },
      {
        title: "Meta & TikTok Ads",
        description:
          "Prospecting and retargeting campaigns on Facebook, Instagram and TikTok with platform-native creative.",
      },
      {
        title: "LinkedIn Ads",
        description:
          "B2B campaigns targeting decision-makers by job title, industry and company size.",
      },
      {
        title: "Conversion Tracking",
        description:
          "Pixels, Conversions API, enhanced conversions and GA4 events so every lead and sale is measured accurately.",
      },
      {
        title: "Ad Creative & Copy",
        description:
          "Headlines, descriptions, static and video ads written and designed to test different angles.",
      },
      {
        title: "Landing Page Optimization",
        description:
          "Recommendations and A/B tests on landing pages to increase conversion rates from paid traffic.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Immediate Visibility",
        description:
          "Ads put you in front of customers from day one, while SEO and organic channels build over time.",
      },
      {
        statOrPoint: "Full Control",
        description:
          "Budgets, audiences and messages can be adjusted daily based on performance.",
      },
      {
        statOrPoint: "Measurable ROI",
        description:
          "With proper tracking you can see exactly what each pound or dollar of ad spend returns.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Audit & Targets",
        description:
          "We review existing accounts and tracking, and agree on targets for cost per lead or ROAS.",
      },
      {
        step: 2,
        title: "Build Campaigns",
        description:
          "We set up tracking, audiences, campaign structure, ads and landing page recommendations.",
      },
      {
        step: 3,
        title: "Launch & Test",
        description:
          "Campaigns launch with multiple creative and audience tests to find the winners quickly.",
      },
      {
        step: 4,
        title: "Optimize Weekly",
        description:
          "We adjust bids, budgets, keywords and creative every week and report monthly.",
      },
    ],
    deliverables: [
      "Ad account audit",
      "Conversion tracking setup",
      "Campaign structure and launch",
      "Ad creative and copy variations",
      "Weekly optimization",
      "Monthly ROI report",
    ],
    idealFor: [
      "Ecommerce stores scaling sales",
      "Service businesses needing a steady lead flow",
      "B2B companies targeting decision-makers",
      "Businesses with ad spend but unclear results",
    ],
    tools: ["Google Ads", "Meta Ads Manager", "LinkedIn Campaign Manager", "TikTok Ads", "Google Tag Manager", "GA4"],
    faqs: [
      {
        question: "What's a good starting budget for ads?",
        answer:
          "It varies by industry and competition. We recommend a test budget large enough to gather meaningful data within 4-6 weeks, then scale based on results.",
      },
      {
        question: "How do you charge for ad management?",
        answer:
          "We charge a transparent monthly management fee based on the number of platforms and campaign complexity. Your ad spend is paid directly to the platforms.",
      },
      {
        question: "Can you take over my existing ad accounts?",
        answer:
          "Yes. We start with an audit of your accounts and tracking, fix the most important issues and keep the history and learnings in your accounts.",
      },
      {
        question: "Do I own the ad accounts?",
        answer:
          "Yes. Accounts are always owned by your business. We work as managers with access you control.",
      },
    ],
    relatedServices: ["digital-marketing", "social-media-marketing", "shopify-development"],
    turnaround: "Launch in 1-2 weeks",
    engagementModel: "Monthly management",
  },
};
