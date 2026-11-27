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
    title: "AEO / GEO / AIO — AI Visibility (Flagship)",
    text: "Our core specialization. Entity clarity, answer-first content, structured data, and LLM visibility tracking that help ChatGPT, AI Overviews, Gemini, and Perplexity read, rank, and cite your content.",
    href: "/services/search-growth-ai-visibility",
  },
  {
    title: "Technical SEO & Site Health",
    text: "Crawl, index, metadata, canonical, sitemap, and performance fixes that give every other service a clean foundation.",
    href: "/services/search-growth-ai-visibility",
  },
  {
    title: "Content Systems & Topical Authority",
    text: "Intent-mapped service pages, guides, and resources planned as one system instead of disconnected posts.",
    href: "/services/search-growth-ai-visibility",
  },
  {
    title: "AI Automation & Workflow Integrations",
    text: "Lead capture, CRM updates, follow-up, and reporting connected into documented workflows with human review points.",
    href: "/services/ai-automation-integrations",
  },
  {
    title: "Conversion-Focused Web Design & Development",
    text: "Fast, accessible websites built around the path from first visit to enquiry, with SEO and tracking set up at launch.",
    href: "/services/web-design-development",
  },
  {
    title: "Conversion Audits & Growth Roadmaps",
    text: "Audits of visibility, messaging, journeys, and tracking that end in a prioritised 90-day roadmap.",
    href: "/services/conversion-growth-strategy",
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
    <div className="min-h-screen bg-[var(--lsurface)] text-[var(--ltext)]">
      <Header />
      <main>
        <section className="px-7 pb-16 pt-20">
          <div className="sb-container grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
            <div className="home-hero-copy">
              <span className="eyebrow text-[#B45309]">✦ Flagship: AEO · GEO · AIO — AI Search Optimization</span>
              <h1 id="homepage-heading" className="font-display mt-5 text-[clamp(38px,5.6vw,62px)] font-extrabold leading-[1.05] tracking-[-.03em]">
                Get your content found, ranked, and cited inside ChatGPT and AI answers<span className="text-[#1E3FE0]">.</span>
              </h1>
              <p className="mt-6 max-w-[560px] text-[16.5px] leading-8 text-[var(--lmuted)]">
                That is our flagship specialization: AI search optimization (AEO, GEO, AIO) that helps search engines
                and AI answer engines read, rank, and cite your content. Around it we run technical SEO, automation,
                and conversion-focused websites as one system, and we attach evidence to every claim we publish.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a className="btn-cyan" href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
                  Book a Free Strategy Call →
                </a>
                <Link
                  className="rounded-[12px] border border-[var(--lborder)] px-[18px] py-[11px] text-[14px] font-semibold text-[var(--ltext)] no-underline"
                  href="/free-audit"
                >
                  Get a Free Audit
                </Link>
              </div>
              <p className="mt-5 text-[13px] text-[var(--lmuted)]">
                Every engagement starts with a free audit call. No generic packages, no guaranteed rankings.
              </p>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--lborder)] pt-5 text-[13px] font-medium">
                <li>Serving clients in the USA, UK &amp; Canada</li>
                <li>Evidence attached to every published claim</li>
                <li>Written updates on a schedule</li>
                <li>No guaranteed rankings, ever</li>
              </ul>
            </div>
            <div className="overflow-hidden rounded-[24px] border border-[var(--lborder)] shadow-[var(--lshadow)]">
              <Image
                src="/assets/services/hero-growth-system.webp"
                alt="SearchForge Media growth system connecting search, AI, automation, and web"
                width={1188}
                height={1188}
                sizes="(max-width: 1000px) 92vw, 46vw"
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
          <div className="sb-container mt-14">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {growthStats.map((stat) => (
                <article key={stat.label} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lcard)] p-6 shadow-[var(--lshadow)]">
                  <strong className="font-display block text-[34px] font-extrabold">{stat.value}</strong>
                  <span className="mt-1 block text-[14px] font-semibold">{stat.label}</span>
                  <span className="mt-1 block text-[12.5px] text-[var(--lmuted)]">{stat.note}</span>
                </article>
              ))}
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {performanceCards.map((card) => (
                <article key={card.label} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lcard)] p-6">
                  <strong className="font-display block text-[26px] font-extrabold text-[#1E3FE0]">{card.value}</strong>
                  <span className="mt-1 block text-[13.5px] font-medium text-[var(--lmuted)]">{card.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--lborder)] bg-[var(--lcard)] px-7 py-16">
          <div className="sb-container">
            <p className="font-display max-w-[940px] text-[clamp(24px,3.4vw,36px)] font-bold leading-[1.3]">
              Buyers now ask ChatGPT, AI Overviews, and Perplexity before they ever visit a website. Our flagship
              work makes sure your content is the answer they get. Around it, the same discipline applies: start
              with the problem, put the evidence on the table, document the work, and report what changed, including
              the parts that did not work.
            </p>
          </div>
        </section>

        <section className="px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#B45309]">✦ Our Process</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              Four steps, each with a deliverable<span className="text-[#1E3FE0]">.</span>
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {processSteps.map((step, index) => (
                <article key={step.title} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lcard)] p-7 shadow-[var(--lshadow)]">
                  <span className="font-display text-[34px] font-extrabold text-[#1E3FE0]">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-display mt-3 text-[19px] font-bold">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-7 text-[var(--lmuted)]">{step.text}</p>
                  <p className="mt-3 text-[13.5px] font-medium leading-6">You receive: {step.receives}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--lborder)] bg-[var(--lcard)] px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#B45309]">✦ Our Values</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              Working rules, not wall decoration<span className="text-[#1E3FE0]">.</span>
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {values.map((value) => (
                <article key={value.title} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lsurface)] p-7">
                  <h3 className="font-display text-[18px] font-bold">{value.title}</h3>
                  <p className="mt-2 text-[14px] leading-7 text-[var(--lmuted)]">{value.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-7 py-20">
          <div className="sb-container grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <span className="eyebrow text-[#B45309]">✦ How Working With Us Feels</span>
              <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,44px)] font-extrabold leading-[1.12] tracking-[-.02em]">
                One point of contact. The whole system behind them<span className="text-[#1E3FE0]">.</span>
              </h2>
              <p className="mt-5 max-w-[540px] text-[15.5px] leading-8 text-[var(--lmuted)]">
                You are not handed between departments. One point of contact knows your account, your roadmap, and
                your numbers, and brings in the search, automation, and web work as one plan. Updates arrive on a
                schedule, in writing, with the evidence attached.
              </p>
            </div>
            <div className="grid gap-4">
              {[
                ["A named roadmap", "Priorities ranked by impact and evidence, reviewed with you on a schedule."],
                ["Written updates", "What changed, why, and what we checked afterwards. Nothing important lives only in a call."],
                ["Direct answers", "If we are not the right fit, or a tactic will not work, we say so plainly and early."],
              ].map(([title, text]) => (
                <article key={title} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lcard)] p-6 shadow-[var(--lshadow)]">
                  <h3 className="font-display text-[17px] font-bold">{title}</h3>
                  <p className="mt-1.5 text-[14px] leading-7 text-[var(--lmuted)]">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--lborder)] bg-[var(--lcard)] px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#B45309]">✦ What We Offer</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              Six offers, four services, one system<span className="text-[#1E3FE0]">.</span>
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {offerBlocks.map((block, index) => (
                <article key={block.title} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lsurface)] p-7">
                  <span className="font-display text-[15px] font-extrabold text-[#1E3FE0]">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-display mt-2 text-[20px] font-bold">{block.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-7 text-[var(--lmuted)]">{block.text}</p>
                  <Link className="mt-4 inline-block text-[14px] font-semibold text-[#1E3FE0] no-underline" href={block.href}>
                    See the service →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#B45309]">✦ Case Studies</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              Documented work, with the evidence attached<span className="text-[#1E3FE0]">.</span>
            </h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              {caseStudies.map((study) => (
                <article key={study.slug} className="overflow-hidden rounded-[20px] border border-[var(--lborder)] bg-[var(--lcard)] shadow-[var(--lshadow)]">
                  <Image src={study.evidence[0].src} alt={study.evidence[0].alt} width={study.evidence[0].width} height={study.evidence[0].height} sizes="(max-width: 900px) 92vw, 46vw" className="h-auto w-full" />
                  <div className="p-7">
                    <p className="text-[12px] font-bold uppercase tracking-wide text-[#1E3FE0]">{study.serviceLine}</p>
                    <h3 className="font-display mt-2 text-[22px] font-bold">{study.headline}</h3>
                    <div className="mt-5 grid grid-cols-2 gap-4">
                      {study.metrics.slice(0, 4).map((metric) => (
                        <div key={metric.label}>
                          <strong className="font-display block text-[24px] font-extrabold">{metric.value}</strong>
                          <span className="text-[12.5px] text-[var(--lmuted)]">
                            {metric.label} · {metric.context}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-4 text-[13px] text-[var(--lmuted)]">{study.period}</p>
                    <Link className="mt-4 inline-block text-[14px] font-semibold text-[#1E3FE0] no-underline" href={`/case-studies/${study.slug}`}>
                      Read the {study.name} case study →
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-[20px] border border-[var(--lborder)] bg-[var(--lcard)] p-7">
              <h3 className="font-display text-[19px] font-bold">The evidence behind these pages</h3>
              <p className="mt-2 max-w-[720px] text-[14px] leading-7 text-[var(--lmuted)]">
                We do not publish a reviews wall we cannot verify. Instead, here is the documented evidence, with its
                source and window. The full screenshots sit inside each case study.
              </p>
              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
                {evidenceTiles.map((tile) => (
                  <div key={tile.label} className="rounded-[16px] border border-[var(--lborder)] bg-[var(--lsurface)] p-5">
                    <strong className="font-display block text-[26px] font-extrabold">{tile.value}</strong>
                    <span className="mt-1 block text-[13.5px] font-semibold">{tile.label}</span>
                    <span className="mt-1 block text-[12.5px] leading-6 text-[var(--lmuted)]">{tile.note}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--lborder)] bg-[var(--lcard)] px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#B45309]">✦ The Experience Behind the Work</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              Multi-brand programs, run every month<span className="text-[#1E3FE0]">.</span>
            </h2>
            <p className="mt-4 max-w-[760px] text-[15.5px] leading-8 text-[var(--lmuted)]">
              SearchForge Media's operators run SEO, AEO, and GEO programs across many live client sites, with a
              monthly rhythm of new pages, blogs, and technical SEO work. The sectors covered include healthcare,
              law firms, home services, real estate, insurance, e-commerce, B2B, and technology. Across those
              programs, our work has produced:
            </p>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {[
                ["35%+", "Organic growth across client sites"],
                ["50+", "Keywords ranked in top-10 positions"],
                ["1,000+", "Articles planned, written, and published"],
                ["45%", "Lift in time on page"],
                ["25%", "Lead growth across programs"],
                ["100/100", "PageSpeed score on a client site, with a 3/3 LLM optimization score"],
                ["400+", "Professionals trained in search and AI visibility"],
              ].map(([value, label]) => (
                <article key={label} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lsurface)] p-6">
                  <strong className="font-display block text-[28px] font-extrabold">{value}</strong>
                  <span className="mt-1 block text-[13.5px] leading-6 text-[var(--lmuted)]">{label}</span>
                </article>
              ))}
              <article className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lsurface)] p-6">
                <strong className="font-display block text-[17px] font-extrabold leading-snug">Measured with the tools the industry trusts</strong>
                <span className="mt-1 block text-[13.5px] leading-6 text-[var(--lmuted)]">
                  Semrush, Ahrefs, Search Console, GA4, Screaming Frog, Looker Studio, Surfer, Clearscope, Profound,
                  Writesonic GEO, and Ahrefs Brand Radar.
                </span>
              </article>
            </div>
          </div>
        </section>

        {PRICING_SECTION_ENABLED ? (
        <section className="px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#B45309]">✦ Pricing</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              Monthly engagements, scoped on the audit call<span className="text-[#1E3FE0]">.</span>
            </h2>
            <p className="mt-4 max-w-[680px] text-[15.5px] leading-8 text-[var(--lmuted)]">
              Every engagement starts with a free audit call. We scope the work to the problem in front of us, then
              set the monthly figure. No generic package with services your business does not need.
            </p>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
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

        <section id="faq" className="px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#B45309]">✦ FAQ</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              Straight answers<span className="text-[#1E3FE0]">.</span>
            </h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              {homepageFaqs.map(([question, answer]) => (
                <details key={question} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lcard)] p-6">
                  <summary className="font-display cursor-pointer text-[16.5px] font-bold">{question}</summary>
                  <p className="mt-3 text-[14px] leading-7 text-[var(--lmuted)]">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--lborder)] bg-[var(--lcard)] px-7 py-20">
          <div className="sb-container">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="eyebrow text-[#B45309]">✦ Insights</span>
                <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,44px)] font-extrabold tracking-[-.02em]">
                  Latest from the blog<span className="text-[#1E3FE0]">.</span>
                </h2>
              </div>
              <Link className="text-[14px] font-semibold text-[#1E3FE0] no-underline" href="/resources/blog">
                All articles →
              </Link>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {latestBlogPosts.map((post) => (
                <article key={post.slug} className="overflow-hidden rounded-[20px] border border-[var(--lborder)] bg-[var(--lsurface)]">
                  <Image src={post.image} alt={post.imageAlt} width={1200} height={675} sizes="(max-width: 900px) 92vw, 30vw" className="h-auto w-full" />
                  <div className="p-6">
                    <p className="text-[12px] font-bold uppercase tracking-wide text-[#1E3FE0]">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="font-display mt-2 text-[18px] font-bold leading-snug">{post.title}</h3>
                    <p className="mt-2 text-[13.5px] leading-6 text-[var(--lmuted)]">{post.description}</p>
                    <Link className="mt-4 inline-block text-[14px] font-semibold text-[#1E3FE0] no-underline" href={`/resources/blog/${post.slug}`}>
                      Read article →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-7 py-20">
          <div className="sb-container rounded-[28px] border border-[var(--lborder)] bg-[var(--lcard)] px-8 py-14 text-center shadow-[var(--lshadow)]">
            <h2 className="font-display mx-auto max-w-[680px] text-[clamp(30px,4.5vw,44px)] font-extrabold tracking-[-.02em]">
              Start with a free strategy call<span className="text-[#1E3FE0]">.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[620px] text-[15.5px] leading-8 text-[var(--lmuted)]">
              Tell us where growth feels unclear. We will look at the problem first, show you the evidence, and map
              the first practical move across search, AI visibility, automation, and your website. After the call,
              you receive a written gap report: what we found, what it means, and the first moves we recommend,
              whether you hire us or not.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a className="btn-cyan" href={siteConfig.calendlyUrl} target="_blank" rel="noopener noreferrer">
                Book a Free Strategy Call →
              </a>
              <Link
                className="rounded-[12px] border border-[var(--lborder)] px-[18px] py-[11px] text-[14px] font-semibold text-[var(--ltext)] no-underline"
                href="/free-audit"
              >
                Get a Free Audit
              </Link>
            </div>
            <p className="mt-5 text-[13px] text-[var(--lmuted)]">
              Prefer email? Write to {siteConfig.email} or call {siteConfig.phone}.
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
