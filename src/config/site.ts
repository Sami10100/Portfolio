export const siteConfig = {
  name: "SearchForge Media",
  siteUrl: "https://searchforgemedia.com",
  email: "info@searchforgemedia.com",
  phone: "+92 317 870 2551",
  calendlyUrl: "https://calendly.com/hassamshabbir/30min",
  whatsappUrl: "https://wa.me/923178702551",
  indexNowKey: "sitesbrand-indexnow-2026-06-25",
  social: {
    linkedin: "https://www.linkedin.com/company/sitesbrand",
    facebook: "https://www.facebook.com/profile.php?id=61583673055619&ref=1",
  },
  nav: [
    { label: "Case Studies", href: "/case-studies" },
    { label: "About", href: "/about" },
  ],
  servicesMenu: [
    { label: "Search Growth & AI Visibility", href: "/services/search-growth-ai-visibility", badge: "FLAGSHIP" },
    { label: "AI Automation & Integrations", href: "/services/ai-automation-integrations" },
    { label: "Web Design & Development", href: "/services/web-design-development" },
    { label: "Conversion & Growth Strategy", href: "/services/conversion-growth-strategy" },
  ],
  resourcesMenu: [
    { label: "FAQs", href: "/#faq" },
    { label: "Blog", href: "/resources/blog" },
    { label: "Guides & eBooks", href: "/resources/guides" },
    { label: "Tools & Templates", href: "/resources/tools" },
  ],
  mobileNav: [
    { label: "Services", href: "/services" },
    { label: "Our Process", href: "/#process" },
    { label: "Case Studies", href: "/case-studies" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQs", href: "/#faq" },
  ],
  footer: {
    services: [
      { label: "Search Growth & AI Visibility", href: "/services/search-growth-ai-visibility" },
      { label: "AI Automation & Integrations", href: "/services/ai-automation-integrations" },
      { label: "Web Design & Development", href: "/services/web-design-development" },
      { label: "Conversion & Growth Strategy", href: "/services/conversion-growth-strategy" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Our Process", href: "/#process" },
      { label: "Contact Us", href: "/contact" },
    ],
    resources: [
      { label: "Blog", href: "/resources/blog" },
      { label: "Guides & eBooks", href: "/resources/guides" },
      { label: "Tools & Templates", href: "/resources/tools" },
      { label: "FAQs", href: "/#faq" },
    ],
  },
};

export const servicesBuilt = [
  {
    title: "SEO Strategy",
    description: "Increase visibility. Attract qualified traffic. Grow with intent.",
    features: [
      "Technical SEO & Site Audits",
      "Keyword Strategy & Content Planning",
      "On-Page & Off-Page Optimization",
      "Authority Building & Link Strategy",
    ],
    metricLabel: "Organic Traffic Growth",
    metric: "+87%",
  },
  {
    title: "AI Automation",
    description: "Automate tasks. Save time. Scale operations effortlessly.",
    features: [
      "Workflow Automation & Integrations",
      "AI Chatbots & Lead Qualification",
      "CRM & Marketing Automation",
      "Reporting & Process Optimization",
    ],
    metricLabel: "Time Saved Monthly",
    metric: "124+ hrs",
  },
  {
    title: "Web Development",
    description: "Fast, modern websites built for performance and growth.",
    features: [
      "Custom Websites & Landing Pages",
      "Conversion-Focused UI/UX Design",
      "Lightning-Fast & Mobile-First",
      "Scalable & Future-Ready Code",
    ],
    metricLabel: "Performance Score",
    metric: "98+",
  },
];

export const processSteps = [
  ["01", "Discover", "We learn your business, audience, priority offers, and the actions that count as success."],
  ["02", "Diagnose & Prioritise", "We audit technical SEO, AI readiness, journeys, and data, then rank opportunities by impact and evidence."],
  ["03", "Build & Automate", "We create the pages, content systems, and workflows the plan calls for, with documentation as we go."],
  ["04", "Verify & Improve", "We check the implementation, measure what changed, and improve the next round."],
] as const;



export const faqs = [
  [
    "What exactly does SearchForge Media do?",
    "SearchForge Media is a digital growth agency. We run four connected services: Search Growth and AI Visibility, AI Automation and Integrations, Conversion-Focused Web Design and Development, and Conversion and Growth Strategy. We diagnose the business problem first, then combine only the services it needs, so visibility, customer journeys, and follow-up work as one system instead of disconnected activity.",
  ],
  [
    "How is AI Search Optimization (AEO/GEO) different from traditional SEO?",
    "Traditional SEO helps you rank in classic Google results. AI Search Optimization - also called AEO and GEO - makes your brand the answer inside Google AI Overviews, ChatGPT, Gemini, and Perplexity. We structure your content, schema, and authority so AI engines understand, trust, and recommend you.",
  ],
  [
    "How soon will I see results?",
    "It depends on the work, but you won't be left guessing. Conversion and automation wins often show up within the first 30 days. SEO and AI-search momentum typically compounds over 3-6 months.",
  ],
  [
    "Do you work with my industry or business size?",
    "Our approach is designed for SaaS, fintech, healthcare, ecommerce, logistics, and professional-services teams. We confirm fit, compliance needs, and scope during the initial audit before recommending an engagement.",
  ],
  [
    "What does working with you actually look like?",
    "We follow four steps: Discover, Diagnose & Prioritise, Build & Automate, then Verify & Improve. You get one point of contact, documented work, regular check-ins, and measurement tied to meaningful actions such as qualified leads, calls, and booked meetings.",
  ],
  [
    "How do we get started?",
    "Two easy ways. Book a free strategy call and we'll map your biggest growth opportunities together - or grab a free audit and we'll show you exactly what's holding your results back.",
  ],
] as const;
