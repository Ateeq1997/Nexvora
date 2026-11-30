import type { ServiceDetail } from "@/types/service-details";

export const developmentServiceDetails: Record<string, ServiceDetail> = {
  "mobile-app-development": {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    metaTitle: "Mobile App Development Company | Nexvora Digital",
    metaDescription:
      "iOS and Android app development with Flutter, React Native, Swift and Kotlin. Intuitive design, secure backends and app store launch, all handled for you.",
    heroHeadline: "Mobile Apps Your Customers Will Actually Keep",
    heroSubheadline:
      "We plan, design and build iOS and Android apps that feel fast and familiar, then launch them on the App Store and Google Play.",
    intro: [
      "People decide in the first few sessions whether an app earns a permanent place on their phone. If onboarding is confusing, screens load slowly or the app crashes, they uninstall it and rarely come back. That's why we treat performance, clarity and stability as core features from the very first sprint.",
      "We build cross-platform apps with Flutter or React Native when one codebase makes sense, and fully native apps in Swift and Kotlin when performance or device features demand it. Our team handles UX design, backend APIs, push notifications, payments, analytics and the store submission process, so you get one accountable partner from idea to launch.",
    ],
    whatsIncluded: [
      {
        title: "Mobile UX & UI Design",
        description:
          "User journeys, wireframes and polished interfaces that follow iOS and Android conventions, so your app feels familiar from the first tap.",
      },
      {
        title: "Cross-Platform or Native Builds",
        description:
          "Flutter or React Native for speed and cost efficiency, or Swift and Kotlin for maximum performance. We'll recommend the right choice for your product.",
      },
      {
        title: "Secure Backend & APIs",
        description:
          "User accounts, data storage, admin panels and integrations, built on scalable cloud infrastructure with encryption and role-based access.",
      },
      {
        title: "Payments & Subscriptions",
        description:
          "In-app purchases, subscriptions and card payments through Apple, Google and Stripe, set up to comply with store rules.",
      },
      {
        title: "Push Notifications & Analytics",
        description:
          "Targeted notifications, event tracking and crash reporting so you can engage users and understand how they use the app.",
      },
      {
        title: "Store Launch & Updates",
        description:
          "App Store and Google Play listings, screenshots, privacy forms and review handling, plus ongoing OS updates after launch.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Retention",
        description:
          "is where apps win or lose. Smooth onboarding and quick load times keep users coming back after day one.",
      },
      {
        statOrPoint: "Direct Channel",
        description:
          "An app puts your brand on the customer's home screen, with notifications that reach them without paying for ads.",
      },
      {
        statOrPoint: "Shared Code",
        description:
          "Cross-platform frameworks can share most of their code between iOS and Android, reducing build and maintenance costs.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Product Discovery",
        description:
          "We define your users, core features, monetization and success metrics, then shape a lean first release.",
      },
      {
        step: 2,
        title: "Prototype & Design",
        description:
          "Clickable prototypes let you test the experience on a real phone before any development budget is spent.",
      },
      {
        step: 3,
        title: "Build & Test",
        description:
          "Sprint-based development with builds you can install every two weeks, tested on real iOS and Android devices.",
      },
      {
        step: 4,
        title: "Launch & Grow",
        description:
          "We publish to both stores, monitor crashes and reviews, and plan the next features based on real usage data.",
      },
    ],
    deliverables: [
      "Published iOS and/or Android app",
      "Figma designs and interactive prototype",
      "Backend, APIs and admin panel",
      "Analytics, crash reporting and push notifications",
      "Full source code in your repository",
      "30-day post-launch support",
    ],
    idealFor: [
      "Startups launching a new app-based product",
      "Businesses adding a mobile channel for loyal customers",
      "Companies replacing an outdated or poorly rated app",
      "Teams digitizing field work, bookings or ordering",
    ],
    tools: ["Flutter", "React Native", "Swift", "Kotlin", "Firebase", "Node.js"],
    faqs: [
      {
        question: "Should I choose Flutter, React Native or native development?",
        answer:
          "Flutter and React Native are excellent for most business apps and cover iOS and Android from one codebase. Native Swift and Kotlin are better for apps with heavy graphics, complex device features or demanding performance. We recommend an approach after reviewing your requirements.",
      },
      {
        question: "How much does a mobile app cost to build?",
        answer:
          "Costs depend on the number of screens, features, integrations and platforms. We usually recommend starting with a focused first version and provide a fixed quote after discovery.",
      },
      {
        question: "How long until my app is on the App Store?",
        answer:
          "A typical first release takes 10-16 weeks including design, development, testing and store review. Simpler apps can launch sooner.",
      },
      {
        question: "Do you maintain apps after launch?",
        answer:
          "Yes. Our support plans cover OS compatibility updates, bug fixes, performance monitoring and new features as your app grows.",
      },
    ],
    relatedServices: ["web-app-development", "ui-ux-design", "ai-development"],
    turnaround: "10-16 weeks",
    engagementModel: "Fixed-scope project",
  },

  "web-app-development": {
    slug: "web-app-development",
    title: "Web App Development",
    metaTitle: "Web Application Development Services | Nexvora Digital",
    metaDescription:
      "Custom web application development with Next.js, React and Node.js: customer portals, SaaS platforms and dashboards that are fast, secure and scalable.",
    heroHeadline: "Web Applications That Feel Fast and Run Reliably",
    heroSubheadline:
      "Customer portals, SaaS products, booking systems and dashboards, built with modern frameworks and engineered to scale.",
    intro: [
      "A web application lives or dies by how it feels to use every day. Slow screens, confusing forms and frequent errors erode trust quickly, whether your users are paying customers or your own staff. We build web apps with clean interfaces, fast responses and thoughtful details that make complex tasks feel simple.",
      "Behind the interface, we build on a solid technical foundation: TypeScript, React and Next.js on the front end, robust APIs and databases on the back end, and secure cloud hosting with automated testing and deployments. That foundation makes your app easier to extend, cheaper to maintain and ready for growth in users and data.",
    ],
    whatsIncluded: [
      {
        title: "Product & UX Design",
        description:
          "User flows, wireframes and responsive interface design that make complex tasks quick and intuitive.",
      },
      {
        title: "Front-End Development",
        description:
          "Fast, accessible interfaces built with React and Next.js, optimized for every screen size and browser.",
      },
      {
        title: "Back-End & Database",
        description:
          "Secure APIs, business logic and well-structured databases designed for performance and data integrity.",
      },
      {
        title: "Authentication & Roles",
        description:
          "Secure login, single sign-on, user roles and permissions so each user sees only what they should.",
      },
      {
        title: "Third-Party Integrations",
        description:
          "Payments, CRMs, email, maps, accounting and other services connected through reliable APIs and webhooks.",
      },
      {
        title: "Cloud Deployment & DevOps",
        description:
          "Automated testing, CI/CD pipelines, monitoring and backups on AWS or Vercel, so releases are safe and routine.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Instant Access",
        description:
          "Web apps run in any browser on any device, with no installation, so adoption is easier for customers and staff.",
      },
      {
        statOrPoint: "Speed Wins",
        description:
          "Fast, responsive apps keep users engaged and reduce support requests and drop-offs at important steps.",
      },
      {
        statOrPoint: "Room to Grow",
        description:
          "A well-designed architecture lets you add features and users without slowdowns or costly rewrites.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Requirements & Scope",
        description:
          "We document users, features, integrations and data, then plan a phased roadmap with clear milestones.",
      },
      {
        step: 2,
        title: "Architecture & Design",
        description:
          "We design the interface and the system architecture together, so the user experience and the engineering fit.",
      },
      {
        step: 3,
        title: "Iterative Development",
        description:
          "Features are delivered in sprints to a staging environment where you can test real functionality as it's built.",
      },
      {
        step: 4,
        title: "Go-Live & Support",
        description:
          "We handle deployment, data migration and monitoring, then continue improving the app based on feedback.",
      },
    ],
    deliverables: [
      "Production web application",
      "Responsive UI designs in Figma",
      "API documentation and technical guide",
      "Automated tests and CI/CD pipeline",
      "Cloud hosting and monitoring setup",
      "Source code ownership and handover",
    ],
    idealFor: [
      "SaaS founders building or scaling a product",
      "Businesses offering customers a self-service portal",
      "Teams replacing spreadsheets with a central system",
      "Companies modernizing a legacy web application",
    ],
    tools: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "AWS"],
    faqs: [
      {
        question: "What's the difference between a website and a web app?",
        answer:
          "A website mainly presents information. A web app lets users log in, manage data and complete tasks, such as booking, ordering, reporting or collaborating. Web apps need more complex logic, security and infrastructure.",
      },
      {
        question: "Can you build a SaaS MVP?",
        answer:
          "Yes. We help founders define the smallest valuable product, build it with subscriptions, onboarding and analytics, and set it up to scale once it gains traction.",
      },
      {
        question: "How do you keep web apps secure?",
        answer:
          "We follow OWASP best practices, including secure authentication, input validation, encryption, least-privilege access, dependency scanning and regular backups.",
      },
      {
        question: "How long does web app development take?",
        answer:
          "A focused MVP usually takes 8-12 weeks. Larger platforms are delivered in phases, with the first usable release typically within three months.",
      },
    ],
    relatedServices: [
      "custom-software-development",
      "mobile-app-development",
      "ui-ux-design",
    ],
    turnaround: "8-16 weeks",
    engagementModel: "Fixed-scope project or dedicated team",
  },

  "custom-software-development": {
    slug: "custom-software-development",
    title: "Custom Software Development",
    metaTitle: "Custom Software Development Services | Nexvora Digital",
    metaDescription:
      "Bespoke business software that replaces spreadsheets and manual processes: CRMs, ERPs, internal tools and integrations designed around how your team works.",
    heroHeadline: "Software Designed Around Your Business, Not the Other Way Round",
    heroSubheadline:
      "Internal tools, CRMs, operations platforms and integrations that remove manual work and give you one reliable source of truth.",
    intro: [
      "Many growing businesses run on a patchwork of spreadsheets, email threads and off-the-shelf tools that don't talk to each other. Data gets typed in twice, mistakes creep in, and nobody has a clear view of what's happening. Custom software brings everything into one system that works exactly the way your team does.",
      "We start by mapping your real processes with the people who use them every day. Then we design and build a system that automates the repetitive steps, connects your existing tools and gives managers live reporting. Because it's built for you, there are no per-seat licence fees for features you don't need, and it can evolve as your business changes.",
    ],
    whatsIncluded: [
      {
        title: "Process Mapping",
        description:
          "Workshops with your team to document current workflows, pain points and opportunities to automate.",
      },
      {
        title: "Custom CRM & ERP Systems",
        description:
          "Software to manage customers, orders, inventory, jobs or projects, designed around your exact workflow.",
      },
      {
        title: "Internal Tools & Dashboards",
        description:
          "Admin panels, approval flows and live reporting dashboards that give every team the information they need.",
      },
      {
        title: "System Integrations",
        description:
          "Connections to accounting, ecommerce, payroll, email and other tools so data flows automatically.",
      },
      {
        title: "Data Migration",
        description:
          "Careful transfer and cleanup of data from spreadsheets and legacy systems, with validation at every step.",
      },
      {
        title: "Training & Documentation",
        description:
          "User guides, admin documentation and training sessions so your team adopts the new system with confidence.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Hours Back",
        description:
          "Automating repetitive admin frees your team to focus on customers and growth instead of copying data between tools.",
      },
      {
        statOrPoint: "One Source of Truth",
        description:
          "Centralized data means fewer errors, faster decisions and reports you can actually trust.",
      },
      {
        statOrPoint: "No Licence Creep",
        description:
          "You own the software outright, so costs don't rise every time you add a user.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Discover & Map",
        description:
          "We shadow your workflows, interview users and define exactly what the system needs to do.",
      },
      {
        step: 2,
        title: "Design the System",
        description:
          "We create screen designs, data models and an integration plan, and agree on a phased delivery roadmap.",
      },
      {
        step: 3,
        title: "Build in Phases",
        description:
          "The highest-impact modules are built first, so your team starts benefiting while later phases are developed.",
      },
      {
        step: 4,
        title: "Roll Out & Support",
        description:
          "We migrate data, train users, support the rollout and keep improving the system after launch.",
      },
    ],
    deliverables: [
      "Custom business application",
      "Process maps and system documentation",
      "Integrations with your existing tools",
      "Migrated and validated data",
      "User training and admin guides",
      "Ongoing support and improvement plan",
    ],
    idealFor: [
      "Businesses outgrowing spreadsheets",
      "Operations teams with complex, unique workflows",
      "Companies paying for several tools that don't integrate",
      "Firms needing reporting across departments",
    ],
    tools: ["TypeScript", "Node.js", "Python", "PostgreSQL", "Docker", "AWS"],
    faqs: [
      {
        question: "When is custom software better than an off-the-shelf tool?",
        answer:
          "Custom software makes sense when your processes are a competitive advantage, when you're forcing several tools to work together, or when licence costs keep rising as you grow. If a standard tool fits well, we'll tell you.",
      },
      {
        question: "Can you integrate with the tools we already use?",
        answer:
          "Yes. We regularly integrate with accounting, CRM, ecommerce, payroll and communication tools through APIs, webhooks or secure data syncs.",
      },
      {
        question: "How do you make sure our team will use it?",
        answer:
          "We involve real users from discovery onwards, test designs with them, roll out in phases and provide training, so the system fits their daily work.",
      },
      {
        question: "What does custom software cost to maintain?",
        answer:
          "Maintenance is usually a modest monthly plan covering hosting, security updates, monitoring and small improvements. We give you a clear estimate before the build begins.",
      },
    ],
    relatedServices: [
      "business-automation",
      "web-app-development",
      "custom-ai-solutions",
    ],
    turnaround: "10-20 weeks (phased)",
    engagementModel: "Phased fixed-scope project",
  },
};
