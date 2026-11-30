import type { ServiceDetail } from "@/types/service-details";

export const aiServiceDetails: Record<string, ServiceDetail> = {
  "ai-development": {
    slug: "ai-development",
    title: "AI Development",
    metaTitle: "AI Development Services | Nexvora Digital",
    metaDescription:
      "AI development services: chatbots, LLM features, smart search and document processing, integrated into your products and grounded in your own business data.",
    heroHeadline: "Add Practical AI to Your Products and Processes",
    heroSubheadline:
      "Chat assistants, smart search, content generation and document processing, built on leading AI models and connected to your own data.",
    intro: [
      "Large language models make it possible to add features that would have been out of reach a few years ago: assistants that answer questions accurately from your own documentation, search that understands what people mean, and tools that read, summarize and extract data from documents in seconds. The challenge is making these features accurate, safe and affordable to run.",
      "Our team builds AI features into your website, app or internal systems using models such as OpenAI GPT and Anthropic Claude. We use retrieval-augmented generation (RAG) to ground answers in your content, add guardrails and evaluation to keep quality high, and optimize prompts and model choice to control costs.",
    ],
    whatsIncluded: [
      {
        title: "AI Chat Assistants",
        description:
          "Website and in-app assistants that answer customer questions from your knowledge base and hand off to humans when needed.",
      },
      {
        title: "Retrieval-Augmented Generation",
        description:
          "Your documents, products and policies indexed in a vector database so AI answers are accurate and include sources.",
      },
      {
        title: "Document Processing",
        description:
          "Automatic extraction, classification and summarization of invoices, contracts, forms and emails.",
      },
      {
        title: "AI-Powered Search",
        description:
          "Semantic search that understands intent and synonyms, helping users find the right product or answer quickly.",
      },
      {
        title: "Model Integration & APIs",
        description:
          "Secure integration of OpenAI, Claude or open-source models into your existing applications and workflows.",
      },
      {
        title: "Evaluation & Guardrails",
        description:
          "Test sets, accuracy scoring, content filters and monitoring that keep AI output reliable over time.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "24/7 Answers",
        description:
          "AI assistants respond instantly at any hour, reducing wait times and support workload.",
      },
      {
        statOrPoint: "Minutes, Not Hours",
        description:
          "Document processing that used to take hours of manual reading can be done in moments.",
      },
      {
        statOrPoint: "Your Data, Your Edge",
        description:
          "AI grounded in your own knowledge creates a product experience competitors can't easily copy.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Use-Case Definition",
        description:
          "We define the task, users, data sources and the accuracy level needed for the feature to be valuable.",
      },
      {
        step: 2,
        title: "Data Preparation",
        description:
          "We collect, clean and structure your content so the AI has a reliable foundation to work from.",
      },
      {
        step: 3,
        title: "Build & Evaluate",
        description:
          "We build the feature, then test it against real examples and refine it until the quality targets are met.",
      },
      {
        step: 4,
        title: "Deploy & Monitor",
        description:
          "We launch with usage analytics, feedback collection and cost monitoring, then keep improving.",
      },
    ],
    deliverables: [
      "Production-ready AI feature or assistant",
      "Indexed knowledge base and data pipeline",
      "Evaluation test set and quality report",
      "Admin controls and usage analytics",
      "Technical documentation",
      "Optimization and support plan",
    ],
    idealFor: [
      "SaaS products adding AI features",
      "Support teams handling repetitive questions",
      "Businesses processing high volumes of documents",
      "Ecommerce stores wanting smarter product search",
    ],
    tools: ["OpenAI", "Anthropic Claude", "LangChain", "Pinecone", "Python", "Next.js"],
    faqs: [
      {
        question: "Which AI model should we use?",
        answer:
          "It depends on the task, accuracy needs, data sensitivity and budget. We often compare several models on your real examples and choose the best balance of quality, speed and cost.",
      },
      {
        question: "How do you stop AI from making things up?",
        answer:
          "We ground answers in your own content using retrieval, require sources, limit the assistant's scope, and test against evaluation sets. When the AI isn't confident, it says so or hands off to a person.",
      },
      {
        question: "What does it cost to run AI features?",
        answer:
          "Running costs depend on usage and model choice. We design for efficiency with caching, smaller models where suitable and prompt optimization, and we estimate monthly costs before launch.",
      },
      {
        question: "Can AI work with our private data securely?",
        answer:
          "Yes. We use enterprise APIs that don't train on your data, apply access controls, and can host components within your own cloud environment.",
      },
    ],
    relatedServices: ["ai-agents", "custom-ai-solutions", "web-app-development"],
    turnaround: "4-10 weeks",
    engagementModel: "Pilot, then fixed-scope build",
  },

  "ai-agents": {
    slug: "ai-agents",
    title: "AI Agents",
    metaTitle: "AI Agent Development Services | Nexvora Digital",
    metaDescription:
      "Custom AI agents that qualify leads, resolve support tickets and run multi-step workflows across your tools, with guardrails and human approval built in.",
    heroHeadline: "AI Agents That Get Work Done Across Your Tools",
    heroSubheadline:
      "Agents that research, decide and take action in your CRM, helpdesk, inbox and databases, with clear rules and human oversight.",
    intro: [
      "Where a chatbot answers questions, an AI agent completes tasks. It can read an incoming enquiry, look up the customer in your CRM, check stock or availability, draft a tailored reply, create a task for your team and update the record, all in seconds. That makes agents a powerful way to remove routine work from busy teams.",
      "We design agents for specific, valuable jobs and give them access only to the tools and data they need. Every agent has clear instructions, defined limits, approval steps for important actions, and a full activity log. You stay in control while the agent handles the repetitive parts of the work.",
    ],
    whatsIncluded: [
      {
        title: "Lead Qualification Agents",
        description:
          "Agents that respond to new enquiries instantly, ask qualifying questions, score leads and book meetings in your calendar.",
      },
      {
        title: "Customer Support Agents",
        description:
          "Agents that resolve common tickets, look up orders and accounts, and escalate complex issues with full context.",
      },
      {
        title: "Operations Agents",
        description:
          "Agents that process requests, update records, generate reports and coordinate tasks across systems.",
      },
      {
        title: "Tool & API Integrations",
        description:
          "Secure connections to your CRM, helpdesk, email, calendar, databases and internal APIs.",
      },
      {
        title: "Human-in-the-Loop Controls",
        description:
          "Approval steps, confidence thresholds and escalation rules for actions that need a person's judgement.",
      },
      {
        title: "Monitoring & Audit Logs",
        description:
          "Dashboards showing every action an agent takes, its success rate and the time it saves.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Speed to Lead",
        description:
          "Replying to enquiries within minutes greatly increases the chance of winning the customer, and agents never sleep.",
      },
      {
        statOrPoint: "Scale Without Hiring",
        description:
          "Agents absorb spikes in volume so your team can grow output without growing headcount at the same rate.",
      },
      {
        statOrPoint: "Consistent Quality",
        description:
          "Agents follow your process the same way every time, with every step logged and reviewable.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Task Mapping",
        description:
          "We break down the job into steps, decisions, tools and data, and define where human approval is required.",
      },
      {
        step: 2,
        title: "Agent Design",
        description:
          "We design instructions, tool access, memory and guardrails, and agree how success will be measured.",
      },
      {
        step: 3,
        title: "Supervised Pilot",
        description:
          "The agent runs alongside your team with approvals on, so we can measure accuracy and refine behaviour safely.",
      },
      {
        step: 4,
        title: "Scale & Optimize",
        description:
          "We expand autonomy where results are proven, add new tasks and keep tuning performance.",
      },
    ],
    deliverables: [
      "Deployed AI agent for your defined workflow",
      "Integrations with your business tools",
      "Guardrail and approval configuration",
      "Monitoring dashboard and audit logs",
      "Runbook and team training",
      "Monthly optimization option",
    ],
    idealFor: [
      "Sales teams losing leads to slow response times",
      "Support teams with high ticket volumes",
      "Operations teams handling repetitive requests",
      "Businesses scaling faster than they can hire",
    ],
    tools: ["OpenAI", "Anthropic Claude", "LangGraph", "n8n", "HubSpot", "Zendesk"],
    faqs: [
      {
        question: "What's the difference between a chatbot and an AI agent?",
        answer:
          "A chatbot mainly answers questions. An AI agent can also take actions: looking up data, updating systems, sending messages and completing multi-step tasks within the limits you set.",
      },
      {
        question: "Can an agent make mistakes?",
        answer:
          "Yes, which is why we add approval steps, confidence thresholds and full logging. Agents start supervised and gain autonomy only for tasks where they have proven reliable.",
      },
      {
        question: "Which tools can an AI agent connect to?",
        answer:
          "Most tools with an API, including CRMs, helpdesks, email, calendars, spreadsheets, ecommerce platforms and internal databases.",
      },
      {
        question: "How quickly can we launch an agent?",
        answer:
          "A focused agent pilot is usually live in 3-6 weeks, depending on the number of integrations and approval steps.",
      },
    ],
    relatedServices: ["business-automation", "ai-development", "custom-ai-solutions"],
    turnaround: "3-8 weeks",
    engagementModel: "Pilot, then monthly optimization",
  },

  "business-automation": {
    slug: "business-automation",
    title: "Business Automation",
    metaTitle: "Business Process Automation Services | Nexvora Digital",
    metaDescription:
      "Workflow automation that connects your apps and removes manual data entry: lead routing, invoicing, onboarding and reporting with n8n, Make, Zapier and code.",
    heroHeadline: "Stop Copying Data Between Apps",
    heroSubheadline:
      "We connect your tools and automate repetitive workflows, from lead routing and invoicing to onboarding and reporting.",
    intro: [
      "Every business has tasks that follow the same steps every time: copying a new lead into the CRM, sending a welcome email, creating an invoice, updating a spreadsheet, notifying a colleague. Each task takes only a few minutes, but across a team and a year they add up to weeks of lost time and a steady stream of small errors.",
      "We find these repetitive workflows and automate them with tools like n8n, Make and Zapier, or with custom code when reliability and scale matter. Where judgement is needed, we add AI steps that read, classify and draft. Every automation is documented, monitored and built to alert you if something fails.",
    ],
    whatsIncluded: [
      {
        title: "Automation Audit",
        description:
          "A review of your workflows to find the tasks that are most repetitive, error-prone and valuable to automate.",
      },
      {
        title: "Sales & Lead Automation",
        description:
          "Instant lead capture, enrichment, routing, follow-up emails and CRM updates from every channel.",
      },
      {
        title: "Finance & Admin Automation",
        description:
          "Invoices, payment reminders, expense processing and accounting syncs that run without manual input.",
      },
      {
        title: "Customer Onboarding Flows",
        description:
          "Welcome sequences, document collection, account setup and task creation triggered automatically.",
      },
      {
        title: "AI-Enhanced Steps",
        description:
          "AI that classifies emails, extracts data from documents and drafts responses within your workflows.",
      },
      {
        title: "Monitoring & Error Alerts",
        description:
          "Logging, retries and instant alerts so failed runs are caught and fixed before they cause problems.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Fewer Errors",
        description:
          "Automated data transfer removes typos, missed steps and duplicates caused by manual copying.",
      },
      {
        statOrPoint: "Faster Response",
        description:
          "Leads, customers and colleagues get what they need in seconds rather than when someone gets to it.",
      },
      {
        statOrPoint: "Quick Payback",
        description:
          "Many automations pay for themselves within months through time saved alone.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Workflow Audit",
        description:
          "We list your repetitive tasks, measure the time they take and rank them by value and ease of automation.",
      },
      {
        step: 2,
        title: "Design the Flows",
        description:
          "We map triggers, steps, data and exceptions for each workflow and agree on the platform to use.",
      },
      {
        step: 3,
        title: "Build & Test",
        description:
          "We build the automations and test them with real data, including edge cases and failure scenarios.",
      },
      {
        step: 4,
        title: "Launch & Maintain",
        description:
          "We switch the automations on, monitor them, document everything and refine them as your processes change.",
      },
    ],
    deliverables: [
      "Automation opportunity report",
      "Live, tested automated workflows",
      "Error handling and alerting",
      "Workflow documentation and diagrams",
      "Team walkthrough and training",
      "Optional monitoring retainer",
    ],
    idealFor: [
      "Teams spending hours on manual data entry",
      "Businesses using many disconnected SaaS tools",
      "Sales teams wanting faster lead follow-up",
      "Finance teams processing invoices manually",
    ],
    tools: ["n8n", "Make", "Zapier", "HubSpot", "Google Workspace", "OpenAI"],
    faqs: [
      {
        question: "Which processes are best to automate first?",
        answer:
          "Start with tasks that happen often, follow clear rules and involve moving data between systems, such as lead capture, invoicing or onboarding. Our audit ranks your options by time saved and effort.",
      },
      {
        question: "Do you use Zapier, Make or custom code?",
        answer:
          "We use whichever fits best. No-code tools are fast and easy to adjust, while custom code suits high-volume or complex workflows. Many solutions combine both.",
      },
      {
        question: "What happens if an automation breaks?",
        answer:
          "Every automation includes error handling, retries and alerts. If something fails, you're notified immediately and no data is silently lost.",
      },
      {
        question: "Can my team change automations later?",
        answer:
          "Yes. We document every workflow and can train your team to make simple changes themselves.",
      },
    ],
    relatedServices: ["ai-agents", "custom-software-development", "ai-development"],
    turnaround: "2-6 weeks",
    engagementModel: "Fixed-scope project",
  },

  "custom-ai-solutions": {
    slug: "custom-ai-solutions",
    title: "Custom AI Solutions",
    metaTitle: "Custom AI Solutions for Business | Nexvora Digital",
    metaDescription:
      "Bespoke AI solutions built around one high-value problem: forecasting, recommendations, classification and internal AI tools, designed for measurable ROI.",
    heroHeadline: "AI Built for Your Specific Business Problem",
    heroSubheadline:
      "When off-the-shelf AI isn't enough, we design and build tailored AI products around your data, workflows and goals.",
    intro: [
      "Generic AI tools are useful, but the biggest gains usually come from solving a problem that's specific to your business: predicting demand, recommending the right product, routing the right job to the right person, or turning years of internal knowledge into a tool your whole team can use.",
      "We combine data analysis, machine learning, language models and software engineering to build solutions that fit your operations. Each project starts with a clear business case and a measurable target, then moves through a proof of concept before full development, so you only invest further once the value is proven.",
    ],
    whatsIncluded: [
      {
        title: "AI Strategy & Business Case",
        description:
          "Assessment of your data and processes to define where AI can create value and how to measure it.",
      },
      {
        title: "Predictive Models",
        description:
          "Forecasting for demand, churn, sales or risk, using your historical data to support better decisions.",
      },
      {
        title: "Recommendation Engines",
        description:
          "Personalized product, content or next-best-action recommendations that increase engagement and order value.",
      },
      {
        title: "Classification & Routing",
        description:
          "Models that sort tickets, documents, leads or jobs automatically and send them to the right place.",
      },
      {
        title: "Internal Knowledge Tools",
        description:
          "Private AI tools that let staff search and query company knowledge, policies and records securely.",
      },
      {
        title: "MLOps & Maintenance",
        description:
          "Deployment, monitoring and retraining pipelines that keep models accurate as your data changes.",
      },
    ],
    whyItMatters: [
      {
        statOrPoint: "Competitive Edge",
        description:
          "AI trained on your own data and processes is difficult for competitors to replicate.",
      },
      {
        statOrPoint: "Better Decisions",
        description:
          "Forecasts and recommendations help teams act on evidence rather than gut feeling.",
      },
      {
        statOrPoint: "Proven Before Scaled",
        description:
          "A proof-of-concept stage limits risk and confirms value before larger investment.",
      },
    ],
    process: [
      {
        step: 1,
        title: "Assess & Define",
        description:
          "We review your data and goals, define the problem precisely and set measurable success criteria.",
      },
      {
        step: 2,
        title: "Proof of Concept",
        description:
          "We build a small working version on real data to prove feasibility and estimate impact.",
      },
      {
        step: 3,
        title: "Full Solution Build",
        description:
          "We engineer the production solution, user interface and integrations with your existing systems.",
      },
      {
        step: 4,
        title: "Deploy & Improve",
        description:
          "We launch with monitoring, measure results against targets and retrain or refine the solution over time.",
      },
    ],
    deliverables: [
      "AI opportunity assessment and business case",
      "Proof-of-concept results report",
      "Production AI solution and interface",
      "Integrations with existing systems",
      "Monitoring and retraining pipeline",
      "Documentation and handover",
    ],
    idealFor: [
      "Businesses with valuable historical data",
      "Retailers wanting better forecasting or recommendations",
      "Service firms routing high volumes of requests",
      "Organizations with large internal knowledge bases",
    ],
    tools: ["Python", "scikit-learn", "PyTorch", "OpenAI", "AWS SageMaker", "PostgreSQL"],
    faqs: [
      {
        question: "How much data do we need for a custom AI solution?",
        answer:
          "It depends on the problem. Some solutions work well with modest data, especially when they use pre-trained language models. We assess your data during the first stage and tell you honestly what's feasible.",
      },
      {
        question: "How long does a proof of concept take?",
        answer:
          "Most proofs of concept take 3-6 weeks and give you a clear view of accuracy, impact and the cost of a full build.",
      },
      {
        question: "Who owns the AI models and code?",
        answer:
          "You do. All code, trained models and documentation are transferred to you, and they can run in your own cloud account.",
      },
      {
        question: "What if the proof of concept doesn't work?",
        answer:
          "That's exactly why we run one. If results don't meet the agreed criteria, you'll have learned that cheaply and we'll recommend alternatives.",
      },
    ],
    relatedServices: ["ai-development", "ai-agents", "custom-software-development"],
    turnaround: "8-16 weeks",
    engagementModel: "Proof of concept, then phased build",
  },
};
