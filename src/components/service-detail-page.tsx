import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

type DetailPair = {
  term: string;
  description: string;
};

type DetailItem = {
  title: string;
  text: string;
};

type ProcessStep = {
  title: string;
  text: string;
};

type TableRow = {
  signal: string;
  before: string;
  after: string;
};

type Faq = {
  question: string;
  answer: string;
};

export type ServiceDetailData = {
  slug: string;
  eyebrow: string;
  title: string;
  titleAccent: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: string;
  heroImageAlt: string;
  supportImage: string;
  supportImageAlt: string;
  ctaImage: string;
  ctaImageAlt: string;
  proof: string[];
  outcomes: DetailItem[];
  includes: DetailItem[];
  process: ProcessStep[];
  definitions: DetailPair[];
  comparison: TableRow[];
  faqs: Faq[];
  ctaTitle: string;
  ctaText: string;
};

export const serviceDetailPages = {
  "search-growth-ai-visibility": {
    slug: "search-growth-ai-visibility",
    eyebrow: "Search Growth & AI Visibility",
    title: "Search Growth & AI Visibility for",
    titleAccent: "Search and Answer Engines",
    description:
      "Build the technical SEO, content, and entity system that helps buyers find, understand, trust, and choose your brand in Google search, AI Overviews, ChatGPT, Gemini, and Perplexity.",
    metaTitle: "Search Growth & AI Visibility Service | SEO, AEO & GEO",
    metaDescription:
      "Search growth and AI visibility systems: technical SEO, content strategy, AEO, GEO, structured data, and entity clarity for Google and AI answer engines.",
    heroImage: "/assets/services/15.webp",
    heroImageAlt: "3D AI search dashboard with magnifier and search interface",
    supportImage: "/assets/services/cards/seo-content.webp",
    supportImageAlt: "3D SEO content dashboard with search and growth elements",
    ctaImage: "/assets/services/19.webp",
    ctaImageAlt: "3D rocket and growth dashboard for search growth",
    proof: [
      "Accessify recovery: 17.1K impressions and 428 clicks in the reported Search Console window",
      "ForensicPsychology.pro: 6.45K impressions in the first 21 days shown in Search Console",
      "Across the multi-brand programs we run: top-10 rankings for 50+ keywords",
      "Technical SEO, AEO, GEO, and AIO in one system",
    ],
    outcomes: [
      {
        title: "Cleaner crawl and index signals",
        text: "Search engines get clearer metadata, canonical, sitemap, linking, and technical quality signals.",
      },
      {
        title: "Content mapped to intent",
        text: "Pages and resources match what buyers are actually searching before they contact a provider.",
      },
      {
        title: "Stronger answer eligibility",
        text: "Pages are structured around concise answers, definitions, comparisons, FAQs, and proof signals that AI systems can quote and cite.",
      },
      {
        title: "Clearer brand entities",
        text: "Your services, proof, and expertise become easier for search and AI systems to connect to your name.",
      },
    ],
    includes: [
      { title: "Technical audit", text: "Crawl, indexability, metadata, redirects, sitemap, robots, and page health review." },
      { title: "Topical maps & intent strategy", text: "Keyword clusters and topical maps are built around service pages, resources, and buyer stages." },
      { title: "On-page SEO & SXO", text: "Titles, headings, internal links, copy depth, and answer modules are improved, then checked with our SXO Master content-analysis tool." },
      { title: "AEO / GEO / AIO strategy", text: "Buyer questions are mapped into answer-first content modules, and content and entity signals are shaped for generative discovery and AI summarization." },
      { title: "Structured data & entity clarity", text: "Service, FAQ, breadcrumb, and organization schema are planned and implemented so engines connect the content to your brand." },
      { title: "LLM visibility measurement", text: "AI visibility is tracked with Profound, Writesonic GEO, Ahrefs Brand Radar, and Search Console, alongside Semrush, Ahrefs, and Screaming Frog for the SEO foundation." },
    ],
    process: [
      { title: "Diagnose", text: "Find technical, content, entity, and authority blockers using crawl and Search Console evidence." },
      { title: "Prioritize", text: "Rank fixes by impact, effort, confidence, and connection to the pages that earn enquiries." },
      { title: "Build", text: "Improve existing pages, publish answer-ready assets, add structured data, and tighten internal links." },
      { title: "Improve", text: "Monitor discovery patterns and update pages as search and AI results change." },
    ],
    definitions: [
      {
        term: "AEO",
        description: "Answer Engine Optimization makes pages easier to quote, summarize, and select for direct answers.",
      },
      {
        term: "GEO",
        description: "Generative Engine Optimization improves how AI systems understand, explain, and cite your offer.",
      },
      {
        term: "Technical SEO",
        description: "The crawl, index, metadata, performance, and site-architecture work that helps search engines access pages.",
      },
    ],
    comparison: [
      {
        signal: "Technical health",
        before: "Pages compete, duplicate, or lack crawl clarity",
        after: "Canonical, sitemap, metadata, and link signals align",
      },
      {
        signal: "Answer format",
        before: "Long paragraphs only",
        after: "Definitions, FAQs, lists, tables, and concise summaries",
      },
      {
        signal: "Business impact",
        before: "Traffic reported without next steps",
        after: "SEO priorities tied to leads, calls, and qualified demand",
      },
    ],
    faqs: [
      {
        question: "How long does SEO take?",
        answer:
          "Technical improvements can help quickly, while meaningful organic growth usually compounds over several months depending on competition, site health, and content depth. We define baselines and review points so progress is measurable without a promised ranking date.",
      },
      {
        question: "Is AI Search Optimization different from SEO?",
        answer:
          "Yes. SEO is still the foundation, but AI visibility work adds entity clarity, answer formatting, structured data, and citation-ready proof. Google states the same core SEO practices remain relevant for AI Overviews and AI Mode, so we treat AEO and GEO as extensions of SEO, not replacements.",
      },
      {
        question: "Which platforms does this help with?",
        answer:
          "It supports visibility work for Google search, Google AI Overviews, ChatGPT, Gemini, and Perplexity.",
      },
      {
        question: "Do you guarantee rankings or AI citations?",
        answer:
          "No. Search systems, competition, demand, and customer behaviour sit outside any agency's control. We commit to evidence-based strategy, documented work, and clear reporting on what changed and what did not.",
      },
    ],
    ctaTitle: "Want search and AI visibility built on evidence?",
    ctaText: "We can audit your current visibility and turn the highest-impact fixes into a practical roadmap, with the source and window behind every number.",
  },
  "ai-automation-integrations": {
    slug: "ai-automation-integrations",
    eyebrow: "AI Automation & Integrations",
    title: "Automation Systems That",
    titleAccent: "Save Team Time",
    description:
      "Connect your forms, CRM, calendars, reports, and notifications so leads move faster, follow-up happens on time, and repetitive work gets handled cleanly, with human review where judgment matters.",
    metaTitle: "AI Automation & Integrations Service",
    metaDescription:
      "AI automation and integration systems for lead capture, CRM workflows, lead routing, follow-up, reporting dashboards, and tool integrations.",
    heroImage: "/assets/services/cards/ai-automation.webp",
    heroImageAlt: "3D automation dashboard with connected workflow elements",
    supportImage: "/assets/services/5.webp",
    supportImageAlt: "3D automation workflow interface",
    ctaImage: "/assets/services/20.webp",
    ctaImageAlt: "3D checklist and shield for automation quality control",
    proof: ["CRM workflows", "Lead routing", "AI-assisted handoff", "Reporting dashboards"],
    outcomes: [
      {
        title: "Faster lead response",
        text: "New inquiries can trigger the right notifications, CRM updates, and follow-up steps without delay.",
      },
      {
        title: "Cleaner operational visibility",
        text: "Dashboards and structured data make it easier to see what is stuck, what is moving, and what needs attention.",
      },
      {
        title: "Less repetitive admin work",
        text: "Manual copy-paste, status updates, reminders, and routine summaries are replaced with reliable workflows.",
      },
    ],
    includes: [
      { title: "Workflow audit", text: "Map the current lead, reporting, and internal handoff process before anything is automated." },
      { title: "CRM automation", text: "Route leads, update stages, assign owners, and trigger notifications." },
      { title: "Tool integrations", text: "Connect forms, calendars, WhatsApp, email, CRM, sheets, dashboards, and APIs, with n8n workflows where a dedicated automation layer fits." },
      { title: "AI qualification", text: "Use assistant-style flows for summaries, tagging, scoring, and handoff notes." },
      { title: "Lead capture", text: "Forms, CTAs, booking links, and chat handoff designed for qualified inquiries." },
      { title: "Reporting dashboards", text: "Turn scattered activity into practical pipeline and conversion views." },
    ],
    process: [
      { title: "Map", text: "Document the tools, handoffs, data fields, owners, and manual bottlenecks." },
      { title: "Design", text: "Define the workflow logic, triggers, fallbacks, human review points, and reporting outputs." },
      { title: "Connect", text: "Build the integrations and automations with clear testing checkpoints." },
      { title: "Monitor", text: "Review workflow performance, fix missed cases, and improve the system over time." },
    ],
    definitions: [
      {
        term: "Workflow automation",
        description: "Rules and integrations that move data, trigger actions, and reduce repetitive manual steps.",
      },
      {
        term: "Lead routing",
        description: "The logic that sends each inquiry to the right person, channel, CRM stage, or follow-up sequence.",
      },
      {
        term: "Operational dashboard",
        description: "A reporting view that turns activity from multiple tools into clearer decisions and priorities.",
      },
    ],
    comparison: [
      {
        signal: "Lead handling",
        before: "Manual checking and delayed replies",
        after: "Automated routing, alerts, ownership, and follow-up context",
      },
      {
        signal: "Data quality",
        before: "Scattered notes and inconsistent fields",
        after: "Structured records with cleaner stages and source visibility",
      },
      {
        signal: "Reporting",
        before: "Separate tools with unclear performance",
        after: "Dashboards showing pipeline, sources, actions, and blockers",
      },
    ],
    faqs: [
      {
        question: "What can you automate?",
        answer:
          "Common automations include lead capture, qualification, routing, CRM updates, follow-up, onboarding, reporting, notifications, data synchronization, and AI-assisted responses.",
      },
      {
        question: "Do we need to change our tools?",
        answer:
          "Not always. We first map your current stack and then recommend whether to connect, simplify, or replace specific tools.",
      },
      {
        question: "Can AI be included safely?",
        answer:
          "Yes. AI is used where it helps with summaries, routing, qualification, and reporting, with clear rules, safeguards, and human review where judgment or sensitive information is involved.",
      },
      {
        question: "Do you automate a process before mapping it?",
        answer:
          "No. We do not automate a broken process before mapping it. Each workflow includes ownership, error handling, and documentation.",
      },
    ],
    ctaTitle: "Want fewer manual tasks and faster lead handoff?",
    ctaText: "We can map your workflow and show which automations will save the most time without breaking your process.",
  },
  "web-design-development": {
    slug: "web-design-development",
    eyebrow: "Web Design & Development",
    title: "Websites Designed for",
    titleAccent: "Trust and Action",
    description:
      "Fast, accessible websites built around the customer's path from first visit to enquiry, with technical SEO, structured data, and tracking set up at launch instead of bolted on later.",
    metaTitle: "Conversion-Focused Web Design & Development Service",
    metaDescription:
      "Conversion-focused web design and development: fast websites, landing pages, UI/UX, technical SEO, performance, and tracking, built as one system.",
    heroImage: "/assets/services/hero-growth-system.webp",
    heroImageAlt: "3D digital growth system with connected website elements",
    supportImage: "/assets/services/cards/web-dev.webp",
    supportImageAlt: "3D web development interface for conversion-focused sites",
    ctaImage: "/assets/services/cards/uiux-brand.webp",
    ctaImageAlt: "3D UI UX card for brand and interface design",
    proof: [
      "ForensicPsychology.pro: planned, designed, written, and developed end to end by SearchForge Media",
      "Documented build performance: 99 mobile and 100 desktop PageSpeed Performance scores",
      "Technical SEO and tracking set up at launch",
    ],
    outcomes: [
      {
        title: "A website that explains fast",
        text: "Visitors understand the offer, proof, and next action without digging through clutter.",
      },
      {
        title: "Clearer user decisions",
        text: "Structure, hierarchy, and proof placement help visitors understand what you do, who it is for, and why they should trust you, faster.",
      },
      {
        title: "A measurable conversion path",
        text: "Core events show which pages, CTAs, and sources create qualified opportunities.",
      },
    ],
    includes: [
      { title: "Website builds & redesigns", text: "Modern service sites, landing pages, and resource pages with responsive UI, on WordPress, WooCommerce, Shopify, and Elementor, or custom builds and redesigns." },
      { title: "UI/UX design", text: "Clear hierarchy, wireframes, visual systems, and journeys built around buyer confidence." },
      { title: "Design system", text: "Define colors, type, spacing, buttons, components, and reusable patterns." },
      { title: "Lead capture", text: "Forms, CTAs, booking links, and chat handoff designed for qualified inquiries." },
      { title: "Performance", text: "Fast loading, stable layout, optimized images, and mobile-first implementation." },
      { title: "Technical SEO & analytics", text: "Clean markup, metadata, schema-ready sections, sitemap alignment, and conversion events." },
    ],
    process: [
      { title: "Map", text: "Document the offer, audience, lead journey, tool stack, and operational gaps." },
      { title: "Design", text: "Build a clean page system with strong CTAs, proof, and conversion structure." },
      { title: "Build", text: "Implement responsive sections, forms, media, SEO basics, and conversion tracking." },
      { title: "Optimize", text: "Improve speed, clarity, accessibility, event tracking, and CTA performance after launch." },
    ],
    definitions: [
      {
        term: "Conversion design",
        description: "Design choices that reduce doubt and make the next action feel clear and credible.",
      },
      {
        term: "Performance-ready build",
        description: "A site foundation optimized for fast loading, stable layout, responsive behavior, and easier indexing.",
      },
      {
        term: "Conversion tracking",
        description: "Events and analytics that show which pages and calls to action generate meaningful leads.",
      },
    ],
    comparison: [
      {
        signal: "Website role",
        before: "Static brochure with scattered CTAs",
        after: "Clear conversion path with analytics and lead capture",
      },
      {
        signal: "Page quality",
        before: "Slow sections and unclear responsive behavior",
        after: "Fast, stable layouts with readable mobile journeys",
      },
      {
        signal: "Measurement",
        before: "Little visibility into what works",
        after: "Tracked CTAs, forms, sources, and improvement priorities",
      },
    ],
    faqs: [
      {
        question: "Can you build landing pages and full websites?",
        answer:
          "Yes. This service covers full websites, service pages, campaign landing pages, and conversion-focused page systems.",
      },
      {
        question: "Will the site be SEO-ready?",
        answer:
          "Yes. We build with clean structure, metadata, internal links, schema-ready sections, performance, and indexable content in mind.",
      },
      {
        question: "Is this only for new websites?",
        answer:
          "No. Existing sites can be improved with better sections, page speed, CTAs, forms, analytics, and conversion-focused layouts.",
      },
      {
        question: "Can you redesign an existing page?",
        answer:
          "Yes. We audit the current page, keep what works, remove friction, and redesign the experience around clarity and conversion.",
      },
    ],
    ctaTitle: "Want a website that is easier to choose?",
    ctaText: "We can review your current pages and show which sections, CTAs, speed fixes, and tracking updates matter first.",
  },
  "conversion-growth-strategy": {
    slug: "conversion-growth-strategy",
    eyebrow: "Conversion & Growth Strategy",
    title: "Growth Strategy Built on",
    titleAccent: "Evidence, Not Guesswork",
    description:
      "Find the highest-impact gaps across visibility, messaging, user journeys, tracking, and sales before spending more on execution, and leave with a prioritised roadmap instead of a generic package.",
    metaTitle: "Conversion & Growth Strategy Service",
    metaDescription:
      "Conversion and growth strategy: website and funnel audits, messaging and positioning, conversion and analytics review, and a prioritised 90-day roadmap.",
    heroImage: "/assets/services/cards/conversion-growth-strategy-icon-170-v2.avif",
    heroImageAlt: "3D conversion and growth strategy dashboard",
    supportImage: "/assets/services/16.webp",
    supportImageAlt: "3D strategy and planning interface",
    ctaImage: "/assets/services/20.webp",
    ctaImageAlt: "3D trust shield and checklist for strategy quality control",
    proof: ["Website and funnel audits", "Evidence-ranked priorities", "90-day roadmap", "Measurement defined before execution"],
    outcomes: [
      {
        title: "Sharper priorities",
        text: "Opportunities are ranked by impact, evidence, effort, dependencies, and risk, so the first work is the work that matters.",
      },
      {
        title: "Less disconnected execution",
        text: "Visibility, messaging, journeys, and tracking are diagnosed together instead of as separate tasks.",
      },
      {
        title: "Clearer measurement",
        text: "Baselines, leading indicators, and conversion events are defined before execution, so progress can be judged honestly.",
      },
    ],
    includes: [
      { title: "Website and funnel audits", text: "Review visibility, messaging, user paths, and tracking across the full journey." },
      { title: "Messaging and positioning", text: "Check whether the offer is stated in the words buyers actually use." },
      { title: "Conversion review", text: "Find where qualified visitors drop off between first visit and enquiry." },
      { title: "Analytics review", text: "Check that events, sources, and reports in GA4 and Looker Studio measure meaningful actions, not activity." },
      { title: "Opportunity prioritization", text: "Separate evidence from assumptions and rank what to fix first." },
      { title: "90-day roadmap", text: "A written plan with ownership, dependencies, review points, and documentation." },
    ],
    process: [
      { title: "Discover", text: "Align on goals, current bottlenecks, website and workflow context, and any useful data." },
      { title: "Diagnose", text: "Audit visibility, messaging, journeys, tracking, and sales handoff for the gaps that cost enquiries." },
      { title: "Prioritize", text: "Rank opportunities by impact, evidence, effort, dependencies, and risk." },
      { title: "Roadmap", text: "Deliver the prioritised plan and the most practical next step, including when we are not the right fit." },
    ],
    definitions: [
      {
        term: "Conversion audit",
        description: "A structured review of where qualified visitors hesitate, drop off, or fail to act, and why.",
      },
      {
        term: "Prioritised roadmap",
        description: "A sequenced plan that ranks work by expected impact and evidence, with owners and review points.",
      },
      {
        term: "Measurement baseline",
        description: "The starting numbers and definitions that later results are honestly compared against.",
      },
    ],
    comparison: [
      {
        signal: "Starting point",
        before: "A generic package of services",
        after: "The business problem, diagnosed first",
      },
      {
        signal: "Priorities",
        before: "Activity chosen by habit or opinion",
        after: "Work ranked by impact, evidence, and effort",
      },
      {
        signal: "Reporting",
        before: "Activity counts without conclusions",
        after: "Measurement tied to leads, calls, and booked meetings",
      },
    ],
    faqs: [
      {
        question: "What does the strategy engagement cover?",
        answer:
          "Audits of visibility, messaging, user journeys, tracking, and sales handoff, ending in a prioritised roadmap. The strategy changes by market, risk, data access, sales cycle, and implementation capacity, so every engagement starts with discovery.",
      },
      {
        question: "How is pricing set?",
        answer:
          "Pricing depends on the problem, scope, technical complexity, number of pages or workflows, implementation responsibility, and level of ongoing support. We start with a free audit, define the highest-impact work, then provide a scoped recommendation. You should not pay for a generic package containing services your business does not need.",
      },
      {
        question: "Can you work with our existing team?",
        answer:
          "Yes. We can lead strategy and implementation, provide specialist support, or work alongside your developers, marketers, writers, designers, sales team, and leadership, with ownership and review points defined early.",
      },
    ],
    ctaTitle: "Need the gaps named before you spend more?",
    ctaText: "Start with a free audit. We will identify the likely problem, explain the most practical next step, and tell you when SearchForge Media is not the right fit.",
  },
} satisfies Record<string, ServiceDetailData>;

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="sb-detail-icon">
      <path d="M4 10h10.5M10.5 5.5 15 10l-4.5 4.5" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="sb-detail-check-icon">
      <path d="m4.5 10.4 3.3 3.2 7.7-8.1" />
    </svg>
  );
}

export function buildServiceDetailSchemas(page: ServiceDetailData) {
  const url = `${siteConfig.siteUrl}/services/${page.slug}`;

  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `${page.title} ${page.titleAccent}`,
      description: page.description,
      url,
      image: `${siteConfig.siteUrl}${page.heroImage}`,
      serviceType: page.eyebrow,
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.siteUrl,
        email: siteConfig.email,
        telephone: siteConfig.phone,
      },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${page.eyebrow} deliverables`,
        itemListElement: page.includes.map((item) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: item.title,
            description: item.text,
          },
        })),
      },
      dateModified: "2026-06-25",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteConfig.siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Services",
          item: `${siteConfig.siteUrl}/services`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: page.eyebrow,
          item: url,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];
}

export function ServiceDetailPage({ page }: { page: ServiceDetailData }) {
  return (
    <main className="sb-detail-page">
      <section className="sb-detail-hero" aria-labelledby="service-detail-title">
        <div className="sb-detail-hero-copy">
          <nav className="sb-detail-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/services">Services</Link>
            <span>/</span>
            <span>{page.eyebrow}</span>
          </nav>
          <span className="sb-detail-pill">{page.eyebrow}</span>
          <h1 id="service-detail-title">
            {page.title} <span>{page.titleAccent}</span>
          </h1>
          <p>{page.description}</p>
          <div className="sb-detail-actions">
            <Link className="sb-detail-btn sb-detail-btn-primary" href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
              Book a Strategy Call
              <ArrowIcon />
            </Link>
            <Link className="sb-detail-btn sb-detail-btn-ghost" href="/free-audit">
              Get a Free Audit
            </Link>
          </div>
          <ul className="sb-detail-proof" aria-label={`${page.eyebrow} proof points`}>
            {page.proof.map((point) => (
              <li key={point}>
                <CheckIcon />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <div className="sb-detail-hero-visual">
          <Image src={page.heroImage} alt={page.heroImageAlt} width={1188} height={1188} preload sizes="(max-width: 900px) 92vw, 48vw" />
        </div>
      </section>

      <section className="sb-detail-outcomes" aria-labelledby="service-outcomes-title">
        <div className="sb-detail-section-head">
          <span className="sb-detail-kicker">Outcomes</span>
          <h2 id="service-outcomes-title">What this fixes first</h2>
          <p>Each priority is chosen for clarity, trust, and conversion impact.</p>
        </div>
        <div className="sb-detail-outcome-grid">
          {page.outcomes.map((item) => (
            <article className="sb-detail-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sb-detail-split" aria-labelledby="service-includes-title">
        <div className="sb-detail-split-visual">
          <Image src={page.supportImage} alt={page.supportImageAlt} width={720} height={620} sizes="(max-width: 900px) 92vw, 42vw" />
        </div>
        <div className="sb-detail-split-copy">
          <span className="sb-detail-kicker">Scope</span>
          <h2 id="service-includes-title">What is included</h2>
          <div className="sb-detail-include-grid">
            {page.includes.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="sb-detail-process" aria-labelledby="service-process-title">
        <div className="sb-detail-section-head">
          <span className="sb-detail-kicker">Process</span>
          <h2 id="service-process-title">How we move from audit to growth</h2>
        </div>
        <ol className="sb-detail-process-list">
          {page.process.map((step, index) => (
            <li key={step.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sb-detail-ai" aria-labelledby="service-ai-title">
        <div>
          <span className="sb-detail-kicker">AI-Friendly Structure</span>
          <h2 id="service-ai-title">Built for people, crawlers, and answer systems</h2>
          <p>
            Last refined on <time dateTime="2026-06-25">June 25, 2026</time>. The page structure uses definitions, comparisons, FAQs, service schema,
            and clear internal actions so the offer is easier to understand.
          </p>
          <dl className="sb-detail-definitions">
            {page.definitions.map((item) => (
              <div key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="sb-detail-table-wrap">
          <table className="sb-detail-table">
            <caption>Priority improvements for {page.eyebrow}</caption>
            <thead>
              <tr>
                <th scope="col">Signal</th>
                <th scope="col">Before</th>
                <th scope="col">After</th>
              </tr>
            </thead>
            <tbody>
              {page.comparison.map((row) => (
                <tr key={row.signal}>
                  <th scope="row">{row.signal}</th>
                  <td>{row.before}</td>
                  <td>{row.after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sb-detail-faq" aria-labelledby="service-faq-title">
        <div className="sb-detail-section-head">
          <span className="sb-detail-kicker">FAQ</span>
          <h2 id="service-faq-title">Common questions</h2>
        </div>
        <div className="sb-detail-faq-list">
          {page.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="sb-detail-cta" aria-labelledby="service-cta-title">
        <div className="sb-detail-cta-copy">
          <span className="sb-detail-kicker">Next Step</span>
          <h2 id="service-cta-title">{page.ctaTitle}</h2>
          <p>{page.ctaText}</p>
          <ul className="sb-detail-cta-points" aria-label="Free audit includes">
            <li>
              <CheckIcon />
              Priority fixes mapped by impact
            </li>
            <li>
              <CheckIcon />
              Clear page, CTA, and SEO recommendations
            </li>
            <li>
              <CheckIcon />
              Practical next-step roadmap
            </li>
          </ul>
          <div className="sb-detail-actions">
            <Link className="sb-detail-btn sb-detail-btn-primary" href="/free-audit">
              Start With a Free Audit
              <ArrowIcon />
            </Link>
            <Link className="sb-detail-btn sb-detail-btn-ghost" href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
              Message SearchForge Media
            </Link>
          </div>
        </div>
        <div className="sb-detail-cta-visual">
          <Image src={page.ctaImage} alt={page.ctaImageAlt} width={1188} height={1188} sizes="(max-width: 900px) 80vw, 32vw" />
          <div className="sb-detail-cta-metric" aria-label="Audit promise">
            <span>48h</span>
            <p>Initial action plan after the discovery call</p>
          </div>
        </div>
      </section>
    </main>
  );
}
