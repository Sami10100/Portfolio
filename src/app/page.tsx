import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { siteConfig } from "@/config/site";
import { blogPosts } from "@/content/blog-posts";
import { caseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "SEO, AI Search, Automation & Web Growth Agency",
  description:
    "SearchForge Media helps businesses grow through technical SEO, AI search optimization, workflow automation, conversion-focused websites, and practical growth strategy.",
  alternates: {
    canonical: "/",
  },
};

const organizationId = `${siteConfig.siteUrl}/#organization`;
const websiteId = `${siteConfig.siteUrl}/#website`;
const webpageId = `${siteConfig.siteUrl}/#webpage`;
const faqId = `${siteConfig.siteUrl}/#faq`;

const organizationSchema = {
  "@type": "Organization",
  "@id": organizationId,
  name: siteConfig.name,
  alternateName: "SearchForge Media",
  legalName: "SearchForge Media",
  url: siteConfig.siteUrl,
  logo: {
    "@type": "ImageObject",
    "@id": `${siteConfig.siteUrl}/#logo`,
    url: `${siteConfig.siteUrl}/assets/sitesbrand-icon-transparent.webp`,
    contentUrl: `${siteConfig.siteUrl}/assets/sitesbrand-icon-transparent.webp`,
    width: 118,
    height: 142,
    caption: "SearchForge Media",
  },
  image: {
    "@id": `${siteConfig.siteUrl}/#logo`,
  },
  email: siteConfig.email,
  telephone: siteConfig.phone,
  slogan: "Where Psychology Meets Design and Technology",
  description:
    "SearchForge Media is a digital growth agency specializing in search visibility, AI search optimization, workflow automation, conversion-focused websites, and practical growth strategy.",
  areaServed: "Worldwide",
  knowsAbout: [
    "AI Search Optimization",
    "Answer Engine Optimization",
    "Generative Engine Optimization",
    "Search Engine Optimization",
    "AI Automation",
    "Web Development",
    "Conversion Optimization",
    "Digital Growth Strategy",
  ],
  sameAs: [siteConfig.social.linkedin, siteConfig.social.facebook],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: siteConfig.email,
    telephone: siteConfig.phone,
    availableLanguage: ["English", "Urdu"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "SearchForge Media Growth Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${siteConfig.siteUrl}/services/search-growth-ai-visibility#service`,
          name: "Search Growth and AI Visibility",
          url: `${siteConfig.siteUrl}/services/search-growth-ai-visibility`,
          provider: { "@id": organizationId },
          areaServed: "Worldwide",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${siteConfig.siteUrl}/services/ai-automation-integrations#service`,
          name: "AI Automation and Integrations",
          url: `${siteConfig.siteUrl}/services/ai-automation-integrations`,
          provider: { "@id": organizationId },
          areaServed: "Worldwide",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${siteConfig.siteUrl}/services/web-design-development#service`,
          name: "Conversion-Focused Web Design and Development",
          url: `${siteConfig.siteUrl}/services/web-design-development`,
          provider: { "@id": organizationId },
          areaServed: "Worldwide",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          "@id": `${siteConfig.siteUrl}/services/conversion-growth-strategy#service`,
          name: "Conversion and Growth Strategy",
          url: `${siteConfig.siteUrl}/services/conversion-growth-strategy`,
          provider: { "@id": organizationId },
          areaServed: "Worldwide",
        },
      },
    ],
  },
};

const websiteSchema = {
  "@type": "WebSite",
  "@id": websiteId,
  url: siteConfig.siteUrl,
  name: siteConfig.name,
  alternateName: "SearchForge Media",
  inLanguage: "en",
  publisher: {
    "@id": organizationId,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteConfig.siteUrl}/search?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

const webpageSchema = {
  "@type": "WebPage",
  "@id": webpageId,
  url: siteConfig.siteUrl,
  name: "SearchForge Media | SEO, AI Search, Automation & Web Growth Agency",
  description:
    "SearchForge Media helps businesses grow through technical SEO, AI search optimization, workflow automation, conversion-focused websites, and practical growth strategy.",
  isPartOf: {
    "@id": websiteId,
  },
  about: {
    "@id": organizationId,
  },
  publisher: {
    "@id": organizationId,
  },
  inLanguage: "en",
  dateModified: "2026-11-28",
  speakable: {
    "@type": "SpeakableSpecification",
    cssSelector: ["#homepage-heading", ".home-hero-copy"],
  },
  hasPart: {
    "@id": faqId,
  },
};

const homepageFaqs = [
  [
    "What exactly does SearchForge Media do?",
    "SearchForge Media is a digital growth agency focused on four connected services: Search Growth and AI Visibility, AI Automation and Integrations, Conversion-Focused Web Design and Development, and Conversion and Growth Strategy. We diagnose the business problem first, then combine only the services needed to improve qualified visibility, customer journeys, operational efficiency, and measurement.",
  ],
  [
    "How is AI Search Optimization (AEO/GEO) different from traditional SEO?",
    "Traditional SEO improves crawlability, relevance, authority, and visibility in search results. AEO and GEO focus on making accurate brand information easier to retrieve and reference in direct answers and generative experiences. The foundations overlap heavily. Strong technical SEO, people-first content, entity clarity, structured data, and credible third-party signals support both.",
  ],
  [
    "Can AI Search Optimization replace SEO?",
    "No. Google states that the same core SEO practices remain relevant for AI Overviews and AI Mode, with no special markup required. AI search work should build on an indexable, technically sound website and useful content. We treat AEO and GEO as extensions of SEO, not replacements or shortcuts.",
  ],
  [
    "How soon will I see results?",
    "Timing depends on site condition, competition, authority, implementation speed, and the work selected. Automation and conversion fixes may show operational changes sooner, while meaningful SEO and AI visibility usually compound over several months. We define baselines, leading indicators, conversion events, and review points so progress is measurable without promising a fixed ranking date.",
  ],
  [
    "What kinds of business processes can you automate?",
    "We automate repeatable processes such as lead capture, qualification, routing, CRM updates, follow-up, onboarding, reporting, notifications, data synchronization, and AI-assisted responses. Each workflow includes ownership, error handling, safeguards, and human review where judgment or sensitive information is involved. We do not automate a broken process before mapping it.",
  ],
  [
    "Can SearchForge Media work with our existing team?",
    "Yes. SearchForge Media can lead strategy and implementation, provide specialist support, or work alongside your developers, marketers, writers, designers, sales team, and leadership. We define ownership, dependencies, review points, and documentation early so the engagement strengthens your existing team instead of creating a parallel workflow.",
  ],
  [
    "What does working with you actually look like?",
    "Every engagement follows four steps: Discover, Diagnose and Prioritise, Build and Automate, then Verify and Improve. You receive a prioritized roadmap, clear ownership, documented work, regular check-ins, and measurement tied to meaningful actions such as qualified leads, calls, booked meetings, or completed workflows.",
  ],
  [
    "Do you guarantee SEO rankings, AI citations, or revenue?",
    "No credible agency can guarantee rankings, AI citations, conversions, or revenue because search systems, competition, demand, implementation, and customer behavior remain outside one provider's control. We commit to evidence-based strategy, professional execution, transparent measurement, documented assumptions, and clear reporting on what changed, what did not, and what should happen next.",
  ],
  [
    "How much do SearchForge Media services cost?",
    "Pricing depends on the problem, scope, technical complexity, number of pages or workflows, implementation responsibility, and level of ongoing support. We start with a strategy call or audit, define the highest-impact work, then provide a scoped recommendation. You should not pay for a generic package containing services your business does not need.",
  ],
  [
    "How do we get started?",
    "Book a strategy call or request a free audit. Share your goals, current bottlenecks, website or workflow context, and any useful data. We will identify the likely problem, explain the most practical next step, and tell you when SearchForge Media is not the right fit. There is no obligation to buy every service.",
  ],
] as const;

const faqSchema = {
  "@type": "FAQPage",
  "@id": faqId,
  url: `${siteConfig.siteUrl}/#faq`,
  name: "SearchForge Media Frequently Asked Questions",
  isPartOf: {
    "@id": webpageId,
  },
  inLanguage: "en",
  mainEntity: homepageFaqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  })),
};

const growthStats = [
  { value: "152.4K", label: "Total Sessions", note: "↑ 48.7% vs last 90 days" },
  { value: "+87%", label: "Organic Traffic", note: "Growth in organic sessions" },
  { value: "124 hrs", label: "Automation Saved", note: "Saved this month" },
  { value: "+65%", label: "Conversions", note: "Increase in total conversions" },
] as const;

const performanceCards = [
  { value: "+36%", label: "Avg. Conversion Lift" },
  { value: "2.6x", label: "Better Decision Velocity" },
  { value: "+42%", label: "Engagement Increase" },
  { value: "−53%", label: "Bounce Rate Reduction" },
] as const;

const heroPills = [
  "AI Visibility",
  "Technical SEO",
  "Content Systems",
  "Automation",
  "Web Design",
  "Growth Strategy",
] as const;

const processSteps = [
  {
    title: "Discover",
    text: "We learn your business, audience, priority offers, and the actions that count as success.",
    receives: "Audit scope and the questions the work will answer.",
  },
  {
    title: "Diagnose & Prioritise",
    text: "We audit technical SEO, AI readiness, journeys, and data, then rank opportunities by impact and evidence.",
    receives: "Findings and a roadmap ranked by impact, effort, and risk.",
  },
  {
    title: "Build & Automate",
    text: "We create the pages, content systems, and workflows the plan calls for, with documentation as we go.",
    receives: "Documented implementation you can follow decision by decision.",
  },
  {
    title: "Verify & Improve",
    text: "We check the implementation, measure what changed, and improve the next round.",
    receives: "Measurement tied to enquiries, calls, and booked meetings.",
  },
] as const;

const values = [
  {
    title: "Problem First",
    text: "We start with the business problem, not a package of services. Services come after the diagnosis.",
  },
  {
    title: "Evidence Before Claims",
    text: "A claim without a source, a date, or a screenshot does not ship. We show the view behind the number.",
  },
  {
    title: "Documented Execution",
    text: "The work is written down as it happens, so any decision can be followed back to its reason.",
  },
  {
    title: "Honest Measurement",
    text: "Verified results stay separate from projections, and the parts that did not work get reported too.",
  },
  {
    title: "Human Review Where Judgement Matters",
    text: "Automation handles the repeatable work. People keep the decisions that need judgement.",
  },
  {
    title: "No Guaranteed Rankings",
    text: "Search systems sit outside any agency's control. We commit to the work and the reporting, not to promises nobody can keep.",
  },
] as const;

const offerBlocks = [
  {
    category: "Search Growth & AI Visibility",
    title: "AEO / GEO / AIO — AI Visibility (Flagship)",
    text: "Our core specialization. Entity clarity, answer-first content, structured data, and LLM visibility tracking that help ChatGPT, AI Overviews, Gemini, and Perplexity read, rank, and cite your content.",
    href: "/services/search-growth-ai-visibility",
    metric: "4 AI surfaces",
    metricCaption: "ChatGPT, AI Overviews, Gemini and Perplexity, tracked as one visibility programme.",
    groups: [
      {
        heading: "AEO / GEO / AIO",
        items: ["Answer-first content", "Entity and brand signals", "Structured data and llms.txt"],
      },
      {
        heading: "Visibility measurement",
        items: ["LLM visibility tracking", "Citation and mention checks", "Search Console reporting"],
      },
    ],
    chips: ["Profound", "Writesonic GEO", "Ahrefs Brand Radar"],
  },
  {
    category: "Search Growth & AI Visibility",
    title: "Technical SEO & Site Health",
    text: "Crawl, index, metadata, canonical, sitemap, and performance fixes that give every other service a clean foundation.",
    href: "/services/search-growth-ai-visibility",
    metric: "Full-site audit",
    metricCaption: "Every crawl, index and performance issue found, ranked and fixed in priority order.",
    groups: [
      {
        heading: "Crawl and index",
        items: ["Crawl budget and indexation", "Canonicals and sitemaps", "Internal linking structure"],
      },
      {
        heading: "Performance",
        items: ["Core Web Vitals fixes", "Metadata and headings", "Schema and structured data"],
      },
    ],
    chips: ["Screaming Frog", "Search Console", "GA4"],
  },
  {
    category: "Search Growth & AI Visibility",
    title: "Content Systems & Topical Authority",
    text: "Intent-mapped service pages, guides, and resources planned as one system instead of disconnected posts.",
    href: "/services/search-growth-ai-visibility",
    metric: "1 topical map",
    metricCaption: "Every page and guide planned against search intent, not published at random.",
    groups: [
      {
        heading: "Planning",
        items: ["Intent mapping", "Topical maps and briefs", "Content gap analysis"],
      },
      {
        heading: "Production",
        items: ["Service pages and guides", "Resource libraries", "Internal linking passes"],
      },
    ],
    chips: ["Surfer SEO", "Clearscope", "SXO Master"],
  },
  {
    category: "AI Automation & Integrations",
    title: "AI Automation & Workflow Integrations",
    text: "Lead capture, CRM updates, follow-up, and reporting connected into documented workflows with human review points.",
    href: "/services/ai-automation-integrations",
    metric: "n8n workflows",
    metricCaption: "Documented automations with owners, error handling and human review where it matters.",
    groups: [
      {
        heading: "Lead flow",
        items: ["Lead capture and routing", "Qualification steps", "CRM updates"],
      },
      {
        heading: "Follow-up and reporting",
        items: ["Notifications and follow-up", "Scheduled reports", "Human review points"],
      },
    ],
    chips: ["n8n", "CRM sync", "Looker Studio"],
  },
  {
    category: "Web Design & Development",
    title: "Conversion-Focused Web Design & Development",
    text: "Fast, accessible websites built around the path from first visit to enquiry, with SEO and tracking set up at launch.",
    href: "/services/web-design-development",
    metric: "Built to convert",
    metricCaption: "WordPress, WooCommerce, Shopify and custom builds, designed around the enquiry path.",
    groups: [
      {
        heading: "Build",
        items: ["New websites from scratch", "Full redesigns", "WooCommerce and Shopify"],
      },
      {
        heading: "Launch",
        items: ["Speed and accessibility", "SEO set up at launch", "Tracking and analytics wired in"],
      },
    ],
    chips: ["WordPress", "Shopify", "Elementor"],
  },
  {
    category: "Conversion & Growth Strategy",
    title: "Conversion Audits & Growth Roadmaps",
    text: "Audits of visibility, messaging, journeys, and tracking that end in a prioritised 90-day roadmap.",
    href: "/services/conversion-growth-strategy",
    metric: "90-day roadmap",
    metricCaption: "Priorities ranked by impact, effort and risk, with the evidence attached to each one.",
    groups: [
      {
        heading: "Audit",
        items: ["Visibility and messaging", "Journeys and conversion paths", "Tracking and data quality"],
      },
      {
        heading: "Output",
        items: ["Prioritised 90-day roadmap", "Written gap report", "Decision-ready next steps"],
      },
    ],
    chips: ["Free audit call", "GA4", "Looker Studio"],
  },
] as const;

// TODO (pricing): amounts are placeholders. Replace "Pricing on audit call"
// with the real monthly figures for each tier before launch. Do not publish invented amounts.
// NOTE (2026-11-28): pricing section is NOT rendered on the homepage for now
// (Hassam's order). Data and render block kept intact; to restore the section,
// set PRICING_SECTION_ENABLED to true below.
const PRICING_SECTION_ENABLED = false;
const pricingTiers = [
  {
    name: "Launch",
    tagline: "For businesses fixing the foundations first.",
    features: [
      "Technical SEO audit and priority fixes",
      "Core service pages structured for search and AI answers",
      "Structured data and entity basics",
      "Monthly evidence report with sources and windows",
    ],
    featured: false,
  },
  {
    name: "Growth",
    tagline: "For businesses ready to compound visibility.",
    features: [
      "Everything in Launch",
      "AEO / GEO content system and topical authority plan",
      "Conversion-focused page improvements",
      "Lead capture and CRM workflow automation",
      "Monthly roadmap review and next-step priorities",
    ],
    featured: true,
  },
  {
    name: "Scale",
    tagline: "For businesses running growth as one system.",
    features: [
      "Everything in Growth",
      "Full website rebuild or expansion sprints",
      "Advanced automation and reporting dashboards",
      "Quarterly strategy and prioritisation sessions",
      "Priority implementation support",
    ],
    featured: false,
  },
] as const;

const evidenceTiles = [
  {
    value: "17.1K",
    label: "Accessify impressions",
    note: "Search Console, reported window through 28 Aug 2026, with 428 clicks at 2.5% CTR.",
  },
  {
    value: "6.45K",
    label: "ForensicPsychology.pro impressions",
    note: "First 21 days shown in Search Console, 9 to 30 Aug 2026, plus 293 Generative AI impressions.",
  },
  {
    value: "99 / 100",
    label: "PageSpeed Performance",
    note: "ForensicPsychology.pro build: 99 mobile and 100 desktop Performance scores in the documented run.",
  },
  {
    value: "730",
    label: "Accessify Generative AI impressions",
    note: "AI-surface visibility recorded in the same Search Console evidence set.",
  },
] as const;

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, websiteSchema, webpageSchema, faqSchema],
  };
  const latestBlogPosts = blogPosts
    .map((post, sourceIndex) => ({ post, sourceIndex }))
    .sort(
      (first, second) =>
        Date.parse(second.post.published) - Date.parse(first.post.published) ||
        first.sourceIndex - second.sourceIndex,
    )
    .slice(0, 3)
    .map(({ post }) => post);

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[var(--ltext)]">
      <Header />
      <main>
{/* HERO — sample composition: giant two-tone headline on cream, skyline photo pulled up under it, stats overlaid inside the photo */}
        <section className="bg-[#F7F6F2] px-7 pb-16 pt-12 lg:pt-16">
          <div className="sb-container">
            <span className="home-eyebrow">Flagship: AEO · GEO · AIO — AI Search Optimization</span>
            <h1
              id="homepage-heading"
              className="font-display relative z-0 mt-5 text-[clamp(46px,7.6vw,118px)] font-extrabold leading-[0.98] tracking-[-0.03em]"
              style={{
                backgroundImage: "linear-gradient(to bottom, #1E3FE0 0%, #1E3FE0 54%, #0A1633 54%, #0A1633 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Get your content found, ranked, and cited inside ChatGPT and AI answers.
            </h1>

            <div className="relative z-10 -mt-[2.2vw] overflow-hidden rounded-[28px] shadow-[0_30px_60px_rgba(10,22,51,.25)]">
              <Image
                src="/assets/hero-skyline-dusk.svg"
                alt="City skyline at dusk, the markets SearchForge Media serves across the USA, UK and Canada"
                width={2736}
                height={912}
                sizes="94vw"
                className="h-[420px] w-full object-cover lg:h-[520px]"
                priority
              />
              <div className="absolute inset-x-0 top-0 grid gap-6 p-7 text-white sm:grid-cols-2 lg:grid-cols-4 lg:p-9">
                {growthStats.map((stat) => (
                  <div key={stat.label} className="[text-shadow:0_1px_12px_rgba(0,0,0,.45)]">
                    <strong className="font-display block text-[34px] font-extrabold leading-none lg:text-[40px]">{stat.value}</strong>
                    <span className="mt-2 block text-[13.5px] font-semibold">{stat.label}</span>
                    <span className="mt-0.5 block text-[12px] text-[rgba(255,255,255,.82)]">{stat.note}</span>
                  </div>
                ))}
              </div>
              <p className="font-display absolute bottom-0 left-0 max-w-[560px] p-7 text-[clamp(19px,2.2vw,26px)] font-bold leading-snug text-white [text-shadow:0_1px_14px_rgba(0,0,0,.5)] lg:p-9">
                AI search optimization is our flagship: your content, read, ranked, and cited by the answer engines.
              </p>
            </div>

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.15fr_.85fr]">
              <p className="max-w-[620px] text-[16.5px] leading-8 text-[var(--lmuted)]">
                That is the work we lead with: AI search optimization (AEO, GEO, AIO) that helps search engines and AI
                answer engines read, rank, and cite your content. Around it we run technical SEO, automation, and
                conversion-focused websites as one system, and we attach evidence to every claim we publish.
              </p>
              <div className="lg:justify-self-end">
                <div className="flex flex-wrap gap-3 lg:justify-end">
                  <a className="btn-cyan" href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
                    Book a Free Strategy Call →
                  </a>
                  <Link
                    className="rounded-full bg-[#0A1633] px-[22px] py-[13px] text-[14px] font-semibold text-white no-underline"
                    href="/free-audit"
                  >
                    Get a Free Audit
                  </Link>
                </div>
                <p className="mt-4 text-[13px] text-[var(--lmuted)] lg:text-right">
                  Every engagement starts with a free audit call. No generic packages, no guaranteed rankings.
                </p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {heroPills.map((pill) => (
                <span key={pill} className="rounded-full border border-[rgba(10,22,51,.16)] bg-white px-[13px] py-[6px] text-[12.5px] font-semibold">
                  {pill}
                </span>
              ))}
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-2 border-t border-[rgba(10,22,51,.12)] pt-6 text-[13px] font-medium text-[var(--lmuted)]">
              <li>Serving clients in the USA, UK &amp; Canada</li>
              <li>Evidence attached to every published claim</li>
              <li>Written updates on a schedule</li>
              <li>No guaranteed rankings, ever</li>
            </ul>
          </div>
        </section>

        {/* Performance strip — figures unchanged, editorial rule rows on cream */}
        <section className="bg-[#F7F6F2] px-7 pb-4 pt-2">
          <div className="sb-container grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {performanceCards.map((card) => (
              <div key={card.label} className="border-l-2 border-[#1E3FE0] pl-5">
                <strong className="font-display block text-[28px] font-extrabold text-[#1E3FE0]">{card.value}</strong>
                <span className="mt-1 block text-[13.5px] font-medium text-[var(--lmuted)]">{card.label}</span>
              </div>
            ))}
          </div>
        </section>

                {/* STATEMENT — oversized type, italic accent, no box */}
        <section className="bg-[#F7F6F2] px-7 py-24 lg:py-28">
          <div className="sb-container">
            <p className="font-display max-w-[1020px] text-[clamp(26px,3.9vw,44px)] font-bold leading-[1.28] tracking-[-.015em]">
              Buyers now ask ChatGPT, AI Overviews, and Perplexity before they ever visit a website. Our flagship
              work makes sure <em className="text-[#1E3FE0]">your content is the answer they get.</em> Around it, the
              same discipline applies: start with the problem, put the evidence on the table, document the work, and
              report what changed, including the parts that did not work.
            </p>
          </div>
        </section>

{/* PROCESS — staggered tall duotone photo cards, giant white numbers (sample composition) */}
        <section className="bg-[#F7F6F2] px-7 py-24 lg:py-28">
          <div className="sb-container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="font-display text-[clamp(40px,6vw,84px)] font-extrabold leading-[0.98] tracking-[-0.025em]">
                Our<br />Process<span className="text-[#1E3FE0]">.</span>
              </h2>
              <p className="max-w-[380px] text-[15px] leading-7 text-[var(--lmuted)] lg:pb-2 lg:text-right">
                A four-step framework that takes you from the first audit call to a search and AI visibility system
                that compounds. Nothing bolted on, nothing left undocumented.
              </p>
            </div>
            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {processSteps.map((step, index) => {
                const images = [
                  "/assets/service-ai-search.webp",
                  "/assets/service-seo-content.webp",
                  "/assets/service-web-dev.webp",
                  "/assets/service-ai-automation.webp",
                ];
                const offsets = ["xl:mt-0", "xl:mt-9", "xl:mt-[72px]", "xl:mt-[108px]"];
                return (
                  <article
                    key={step.title}
                    className={`relative flex min-h-[480px] flex-col overflow-hidden rounded-[24px] bg-[#0221DB] text-white shadow-[0_24px_44px_rgba(2,33,219,.22)] ${offsets[index]}`}
                  >
                    <Image
                      src={images[index]}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 92vw, 23vw"
                      className="object-cover opacity-60 mix-blend-luminosity"
                    />
                    <div className="absolute inset-0 bg-[rgba(2,33,219,.38)]" />
                    <span className="font-display relative p-7 text-[76px] font-extrabold leading-none">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="relative mt-auto p-7 pt-16">
                      <h3 className="font-display text-[24px] font-bold">{step.title}</h3>
                      <p className="mt-2 text-[13.5px] leading-6 text-[rgba(255,255,255,.88)]">{step.text}</p>
                      <p className="mt-3 text-[12.5px] font-medium leading-6 text-[rgba(255,255,255,.75)]">
                        <span className="font-bold text-white">You receive:</span> {step.receives}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* VALUES — photo left, checklist rows right (sample composition) */}
        <section className="bg-[#F7F6F2] px-7 py-24 lg:py-28">
          <div className="sb-container grid items-start gap-12 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[24px] lg:sticky lg:top-28">
              <Image
                src="/assets/ambitious-teams-portraits.webp"
                alt="The people behind SearchForge Media's search, AI visibility and web work"
                width={1188}
                height={1188}
                sizes="(max-width: 1000px) 92vw, 46vw"
                className="h-full max-h-[640px] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-display max-w-[420px] text-[22px] font-bold leading-snug text-white [text-shadow:0_1px_14px_rgba(0,0,0,.55)]">
                  Working rules, not wall decoration.
                </p>
              </div>
            </div>
            <div>
              <span className="home-eyebrow">Our Values</span>
              <h2 className="font-display mt-5 text-[clamp(32px,4.6vw,50px)] font-extrabold leading-[1.08] tracking-[-.02em]">
                The rules every engagement runs on<span className="text-[#1E3FE0]">.</span>
              </h2>
              <p className="mt-4 max-w-[520px] text-[15.5px] leading-8 text-[var(--lmuted)]">
                How the work stays honest when the numbers are slow and useful when they are not.
              </p>
              <div className="mt-8">
                {values.map((value) => (
                  <article key={value.title} className="flex gap-4 border-t border-[rgba(10,22,51,.12)] py-6 first:border-t-0">
                    <span aria-hidden="true" className="font-display flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E3FE0] text-[15px] font-extrabold text-white">✓</span>
                    <div>
                      <h3 className="font-display text-[19px] font-bold">{value.title}</h3>
                      <p className="mt-1 max-w-[520px] text-[14.5px] leading-7 text-[var(--lmuted)]">{value.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ACCOUNT MANAGER — black circle with a giant "1", one point of contact (sample composition) */}
        <section className="bg-[#F7F6F2] px-7 py-24 lg:py-28">
          <div className="sb-container">
            <div className="flex flex-wrap items-center gap-8 lg:gap-12">
              <span aria-hidden="true" className="font-display flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-[#0A0A0A] text-[72px] font-extrabold leading-none text-white lg:h-40 lg:w-40 lg:text-[88px]">1</span>
              <div className="min-w-[280px] flex-1">
                <span className="home-eyebrow">How Working With Us Feels</span>
                <h2 className="font-display mt-4 max-w-[760px] text-[clamp(34px,5.2vw,58px)] font-extrabold leading-[1.05] tracking-[-.02em]">
                  One dedicated account manager. One point of contact<span className="text-[#1E3FE0]">.</span>
                </h2>
              </div>
            </div>
            <p className="mt-8 max-w-[760px] text-[16px] leading-8 text-[var(--lmuted)]">
              You are not handed between departments. One point of contact knows your account, your roadmap, and
              your numbers, and brings in the search, automation, and web work as one plan. Updates arrive on a
              schedule, in writing, with the evidence attached.
            </p>
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {[
                ["A named roadmap", "Priorities ranked by impact and evidence, reviewed with you on a schedule."],
                ["Written updates", "What changed, why, and what we checked afterwards. Nothing important lives only in a call."],
                ["Direct answers", "If we are not the right fit, or a tactic will not work, we say so plainly and early."],
              ].map(([title, text]) => (
                <article key={title} className="border-t-[3px] border-[#1E3FE0] pt-6">
                  <h3 className="font-display text-[19px] font-bold">{title}</h3>
                  <p className="mt-2 text-[14.5px] leading-7 text-[var(--lmuted)]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* WHAT WE OFFER — sample rows: huge titles, blue pill + black pill on the right */}
        <section className="bg-[#F7F6F2] px-7 py-24 lg:py-28">
          <div className="sb-container">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <span className="home-eyebrow">What We Offer</span>
                <h2 className="font-display mt-5 text-[clamp(36px,5vw,64px)] font-extrabold leading-[1.02] tracking-[-.02em]">
                  Six offers, one system<span className="text-[#1E3FE0]">.</span>
                </h2>
              </div>
              <Link className="text-[14.5px] font-semibold text-[#1E3FE0] no-underline" href="/services">
                See all services →
              </Link>
            </div>

            <div className="mt-8">
              {offerBlocks.map((block, index) => (
                <article key={block.title} className="grid items-start gap-5 border-t border-[rgba(10,22,51,.14)] py-10 lg:grid-cols-[64px_1fr_auto]">
                  <span aria-hidden="true" className="font-display pt-3 text-[15px] font-extrabold tracking-[.1em] text-[#B45309]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[12px] font-bold uppercase tracking-[.14em] text-[var(--lmuted)]">{block.category}</p>
                    <h3 className={`font-display mt-1.5 text-[clamp(28px,4.2vw,52px)] font-extrabold leading-[1.05] tracking-[-.02em] ${index === 1 || index === 4 ? "text-[#1E3FE0]" : ""}`}>{block.title}</h3>
                    <p className="mt-3 max-w-[620px] text-[15px] leading-8 text-[var(--lmuted)]">{block.text}</p>
                    <p className="mt-2 text-[13.5px] font-semibold">{block.metric} <span className="font-medium text-[var(--lmuted)]">— {block.metricCaption}</span></p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {block.chips.map((chip) => (
                        <span key={chip} className="home-chip">{chip}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-2.5 lg:pt-3">
                    <Link className="rounded-full bg-[#1E3FE0] px-5 py-2.5 text-[13.5px] font-semibold text-white no-underline" href={block.href}>
                      View service →
                    </Link>
                    <Link className="rounded-full bg-[#0A0A0A] px-5 py-2.5 text-[13.5px] font-semibold text-white no-underline" href={block.href}>
                      + Explore
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

                {/* CASE STUDIES — photo-forward cards with tag chips, figures unchanged */}
        <section className="bg-[#F7F6F2] px-7 py-24 lg:py-28">
          <div className="sb-container">
            <div className="text-center">
              <span className="home-eyebrow">Case Studies</span>
              <h2 className="font-display mt-5 text-[clamp(38px,6vw,76px)] font-extrabold leading-[1.0] tracking-[-.025em]">
                Work That Delivers Results
              </h2>
              <p className="mx-auto mt-4 max-w-[560px] text-[15.5px] leading-7 text-[var(--lmuted)]">
                Documented case studies, with the Search Console evidence attached and the figures exactly as recorded.
              </p>
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-2">
              {caseStudies.map((study) => (
                <article key={study.slug} className="overflow-hidden rounded-[24px] border border-[var(--lborder)] bg-[var(--lcard)] shadow-[var(--lshadow)]">
                  <Image src={study.evidence[0].src} alt={study.evidence[0].alt} width={study.evidence[0].width} height={study.evidence[0].height} sizes="(max-width: 900px) 92vw, 46vw" className="h-auto w-full" />
                  <div className="p-8">
                    <p className="text-[12px] font-bold uppercase tracking-wide text-[#1E3FE0]">{study.serviceLine}</p>
                    <h3 className="font-display mt-2 text-[24px] font-bold leading-snug">{study.headline}</h3>
                    <div className="mt-6 grid grid-cols-2 gap-5">
                      {study.metrics.slice(0, 4).map((metric) => (
                        <div key={metric.label}>
                          <strong className="font-display block text-[26px] font-extrabold">{metric.value}</strong>
                          <span className="text-[12.5px] text-[var(--lmuted)]">
                            {metric.label} · {metric.context}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-5 text-[13px] text-[var(--lmuted)]">{study.period}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {study.serviceLine.split(",").map((tag) => (
                        <span key={tag} className="home-chip">{tag.trim()}</span>
                      ))}
                    </div>
                    <Link className="mt-6 inline-block text-[14.5px] font-semibold text-[#1E3FE0] no-underline" href={`/case-studies/${study.slug}`}>
                      Read the {study.name} case study →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

{/* TRUSTED / EVIDENCE — full black section, surface pill rows on top, wide dark evidence cards (no invented reviews) */}
        <section className="bg-[#050505] px-7 py-24 text-white lg:py-28">
          <div className="sb-container">
            <span className="inline-block rounded-full border border-[rgba(255,255,255,.22)] px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[.14em] text-[#FFB020]">Trusted by the evidence</span>
            <h2 className="font-display mt-6 max-w-[860px] text-[clamp(36px,5.4vw,64px)] font-extrabold leading-[1.04] tracking-[-.02em]">
              Proof on the page, not promises<span className="text-[#FFB020]">.</span>
            </h2>
            <p className="mt-5 max-w-[760px] text-[15.5px] leading-8 text-[rgba(255,255,255,.72)]">
              We do not publish a reviews wall we cannot verify. Visibility is tracked across the surfaces buyers
              actually ask, and the documented results below carry their source and window.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["ChatGPT", "AI Overviews", "Gemini", "Perplexity", "Google Search", "Bing"].map((surface) => (
                <span key={surface} className="rounded-full border border-[rgba(255,255,255,.22)] bg-[rgba(255,255,255,.06)] px-4 py-2 text-[13px] font-semibold text-white">
                  {surface}
                </span>
              ))}
            </div>
            <div className="mt-12 grid gap-5">
              {evidenceTiles.map((tile) => (
                <article key={tile.label} className="grid items-center gap-6 rounded-[24px] border border-[rgba(255,255,255,.12)] bg-[#111111] p-8 lg:grid-cols-[1.2fr_.8fr] lg:p-10">
                  <div>
                    <strong className="font-display block text-[clamp(38px,4.6vw,56px)] font-extrabold leading-none tracking-[-.02em]">{tile.value}</strong>
                    <span className="mt-3 block text-[16.5px] font-bold">{tile.label}</span>
                    <span className="mt-1.5 block max-w-[520px] text-[13.5px] leading-6 text-[rgba(255,255,255,.66)]">{tile.note}</span>
                  </div>
                  <p className="font-display text-[clamp(26px,3.4vw,42px)] font-extrabold leading-[1.08] tracking-[-.015em] lg:text-right">
                    Evidence,<br /><span className="text-[#FFB020]">attached.</span>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

                {/* EXPERIENCE — tint background, tiles unchanged */}
        <section className="bg-[#F7F6F2] px-7 py-24 lg:py-28">
          <div className="sb-container">
            <span className="home-eyebrow">The Experience Behind the Work</span>
            <h2 className="font-display mt-5 text-[clamp(32px,4.6vw,50px)] font-extrabold tracking-[-.02em]">
              Multi-brand programs, run every month<span className="text-[#1E3FE0]">.</span>
            </h2>
            <p className="mt-5 max-w-[760px] text-[15.5px] leading-8 text-[var(--lmuted)]">
              SearchForge Media's operators run SEO, AEO, and GEO programs across many live client sites, with a
              monthly rhythm of new pages, blogs, and technical SEO work. The sectors covered include healthcare,
              law firms, home services, real estate, insurance, e-commerce, B2B, and technology. Across those
              programs, our work has produced:
            </p>
            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {[
                ["35%+", "Organic growth across client sites"],
                ["50+", "Keywords ranked in top-10 positions"],
                ["1,000+", "Articles planned, written, and published"],
                ["45%", "Lift in time on page"],
                ["25%", "Lead growth across programs"],
                ["100/100", "PageSpeed score on a client site, with a 3/3 LLM optimization score"],
                ["400+", "Professionals trained in search and AI visibility"],
              ].map(([value, label]) => (
                <article key={label} className="rounded-[24px] border border-[var(--lborder)] bg-[var(--lcard)] p-7">
                  <strong className="font-display block text-[30px] font-extrabold">{value}</strong>
                  <span className="mt-1.5 block text-[13.5px] leading-6 text-[var(--lmuted)]">{label}</span>
                </article>
              ))}
              <article className="rounded-[24px] border border-[var(--lborder)] bg-[var(--lcard)] p-7">
                <strong className="font-display block text-[17px] font-extrabold leading-snug">Measured with the tools the industry trusts</strong>
                <span className="mt-1.5 block text-[13.5px] leading-6 text-[var(--lmuted)]">
                  Semrush, Ahrefs, Search Console, GA4, Screaming Frog, Looker Studio, Surfer, Clearscope, Profound,
                  Writesonic GEO, and Ahrefs Brand Radar.
                </span>
              </article>
            </div>
          </div>
        </section>

        {PRICING_SECTION_ENABLED ? (
        <section className="px-7 py-24 lg:py-28">
          <div className="sb-container">
            <span className="home-eyebrow">Pricing</span>
            <h2 className="font-display mt-5 text-[clamp(32px,4.6vw,50px)] font-extrabold tracking-[-.02em]">
              Monthly engagements, scoped on the audit call<span className="text-[#1E3FE0]">.</span>
            </h2>
            <p className="mt-5 max-w-[680px] text-[15.5px] leading-8 text-[var(--lmuted)]">
              Every engagement starts with a free audit call. We scope the work to the problem in front of us, then
              set the monthly figure. No generic package with services your business does not need.
            </p>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {pricingTiers.map((tier) => (
                <article
                  key={tier.name}
                  className={`rounded-[24px] border p-8 ${tier.featured ? "border-[#1E3FE0] bg-[var(--lcard)] shadow-[var(--lshadow)]" : "border-[var(--lborder)] bg-[var(--lcard)]"}`}
                >
                  {tier.featured ? (
                    <span className="mb-4 inline-block rounded-full bg-[rgba(30,63,224,.10)] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#1E3FE0]">
                      Most engagements start here
                    </span>
                  ) : null}
                  <h3 className="font-display text-[24px] font-extrabold">{tier.name}</h3>
                  <p className="mt-2 text-[14px] leading-7 text-[var(--lmuted)]">{tier.tagline}</p>
                  <p className="font-display mt-6 text-[20px] font-bold">
                    Pricing on audit call
                    <span className="block text-[13px] font-medium text-[var(--lmuted)]">per month, scoped to your roadmap</span>
                  </p>
                  <ul className="mt-6 grid gap-3 text-[14px] leading-6">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex gap-2">
                        <span aria-hidden="true" className="text-[#1E3FE0]">✓</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link className="btn-cyan mt-8 inline-block" href="/free-audit">
                    Start with a Free Audit →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
        ) : null}

        {/* FAQ — single-column accordion rows with hairline dividers */}
        <section id="faq" className="bg-[#F7F6F2] px-7 py-24 lg:py-28">
          <div className="sb-container">
            <div className="mx-auto max-w-[880px]">
              <span className="home-eyebrow">FAQ</span>
              <h2 className="font-display mt-5 text-[clamp(32px,4.6vw,50px)] font-extrabold tracking-[-.02em]">
                Straight answers<span className="text-[#1E3FE0]">.</span>
              </h2>
              <div className="mt-10">
                {homepageFaqs.map(([question, answer]) => (
                  <details key={question} className="group border-b border-[var(--lborder)]">
                    <summary className="font-display flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] font-bold [&::-webkit-details-marker]:hidden">
                      <span>{question}</span>
                      <span aria-hidden="true" className="text-[22px] font-extrabold leading-none text-[#1E3FE0] transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="max-w-[760px] pb-7 text-[14.5px] leading-7 text-[var(--lmuted)]">{answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* INSIGHTS */}
        <section className="bg-[#F7F6F2] px-7 py-24 lg:py-28">
          <div className="sb-container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="home-eyebrow">Insights</span>
                <h2 className="font-display mt-5 text-[clamp(32px,4.6vw,48px)] font-extrabold tracking-[-.02em]">
                  Latest from the blog<span className="text-[#1E3FE0]">.</span>
                </h2>
              </div>
              <Link className="text-[14.5px] font-semibold text-[#1E3FE0] no-underline" href="/resources/blog">
                All articles →
              </Link>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {latestBlogPosts.map((post) => (
                <article key={post.slug} className="overflow-hidden rounded-[24px] border border-[var(--lborder)] bg-[var(--lsurface)]">
                  <Image src={post.image} alt={post.imageAlt} width={1200} height={675} sizes="(max-width: 900px) 92vw, 30vw" className="h-auto w-full" />
                  <div className="p-7">
                    <p className="text-[12px] font-bold uppercase tracking-wide text-[#1E3FE0]">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="font-display mt-2 text-[19px] font-bold leading-snug">{post.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-6 text-[var(--lmuted)]">{post.description}</p>
                    <Link className="mt-4 inline-block text-[14.5px] font-semibold text-[#1E3FE0] no-underline" href={`/resources/blog/${post.slug}`}>
                      Read article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

{/* FINAL CTA — cream, centred, circular 'S' mark above the heading (sample composition) */}
        <section className="bg-[#F7F6F2] px-7 py-24 lg:py-32">
          <div className="sb-container text-center">
            <span className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-[#0A0A0A]">
              <Image src="/assets/sitesbrand-icon-transparent.webp" alt="" width={118} height={142} className="h-14 w-auto brightness-0 invert" />
            </span>
            <h2 className="font-display mx-auto mt-9 max-w-[820px] text-[clamp(38px,6vw,72px)] font-extrabold leading-[1.02] tracking-[-.025em]">
              Ready to grow<span className="text-[#1E3FE0]">?</span>
            </h2>
            <p className="mx-auto mt-6 max-w-[620px] text-[16px] leading-8 text-[var(--lmuted)]">
              Book a free 30-minute strategy call. You will leave with a written gap report showing exactly where
              your visibility is leaking and which part of the system fixes it first, whether you hire us or not.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <a className="btn-cyan" href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book a Free Strategy Call →
              </a>
              <a
                className="rounded-full border-[1.5px] border-[#0A1633] px-[22px] py-[13px] text-[14px] font-semibold text-[#0A1633] no-underline"
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
              >
                Call {siteConfig.phone}
              </a>
            </div>
            <p className="mt-7 text-[13.5px] text-[var(--lmuted)]">
              Prefer email? Write to {siteConfig.email}.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
