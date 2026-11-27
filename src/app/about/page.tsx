import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { siteConfig } from "@/config/site";
import { caseStudies } from "@/content/case-studies";

export const metadata: Metadata = {
  title: "About SearchForge Media | Search, AI Visibility, Automation & Web Growth Agency",
  description:
    "SearchForge Media is a digital growth agency that treats search visibility, AI answers, automation, and conversion as one system, and attaches evidence to every claim it publishes.",
  alternates: {
    canonical: "/about",
  },
};

const services = [
  {
    title: "Search Growth & AI Visibility",
    text: "Technical SEO, content systems, and structured data, with AEO and GEO work that helps search engines and AI systems read your site accurately.",
    image: "/assets/service-ai-search.webp",
    href: "/services/search-growth-ai-visibility",
    badge: "Flagship",
  },
  {
    title: "AI Automation & Integrations",
    text: "Lead capture, CRM updates, follow-up, and reporting turned into documented workflows, with human review where judgement matters.",
    image: "/assets/service-ai-automation.webp",
    href: "/services/ai-automation-integrations",
    badge: "",
  },
  {
    title: "Conversion-Focused Web Design & Development",
    text: "Fast, accessible websites built around the customer's path from first visit to enquiry, with technical SEO and tracking set up at launch.",
    image: "/assets/service-web-dev.webp",
    href: "/services/web-design-development",
    badge: "",
  },
  {
    title: "Conversion & Growth Strategy",
    text: "Audits of visibility, messaging, user paths, and tracking, ending in a prioritised roadmap instead of a generic package.",
    image: "/assets/service-seo-content.webp",
    href: "/services/conversion-growth-strategy",
    badge: "",
  },
] as const;

const processSteps = [
  {
    title: "Discover",
    text: "We align on the business problem, the audience, the priority offers, and the actions that count as success.",
    receives: "You receive: the audit scope and the questions the work will answer.",
  },
  {
    title: "Diagnose & Prioritise",
    text: "We audit technical SEO, AEO and GEO readiness, entity signals, customer journeys, data, and workflows.",
    receives: "You receive: audit findings and a roadmap ranked by impact, evidence, effort, and risk.",
  },
  {
    title: "Build & Automate",
    text: "We create the pages, content systems, and workflows the roadmap calls for, and connect the tools around them.",
    receives: "You receive: documented implementation, written down as it happens, not reconstructed later.",
  },
  {
    title: "Verify & Improve",
    text: "We check the implementation, measure what changed, and report it with its limits attached.",
    receives: "You receive: measurement tied to enquiries, calls, and booked meetings, plus the next round of fixes.",
  },
] as const;

const principles = [
  {
    title: "Problem First",
    text: "We start with the business problem, not a package of services. Services come after the diagnosis, and only the ones the problem needs.",
  },
  {
    title: "Evidence Before Claims",
    text: "We show the Search Console view, the PageSpeed result, and the date range behind a number. A claim without a source, a date, or a screenshot does not ship.",
  },
  {
    title: "Documented Execution",
    text: "The work is written down as it happens: what changed, why, and what we checked afterwards. You can follow any decision back to its reason.",
  },
  {
    title: "Honest Measurement",
    text: "Verified results stay separate from projections, and we do not guarantee rankings. Search systems and customer behaviour sit outside any agency's control, ours included.",
  },
] as const;

const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${siteConfig.siteUrl}/about#about-page`,
      url: `${siteConfig.siteUrl}/about`,
      name: "About SearchForge Media",
      description: metadata.description,
      isPartOf: { "@id": `${siteConfig.siteUrl}/#website` },
      about: { "@id": `${siteConfig.siteUrl}/#organization` },
      breadcrumb: { "@id": `${siteConfig.siteUrl}/about#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteConfig.siteUrl}/about#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
        { "@type": "ListItem", position: 2, name: "About SearchForge Media", item: `${siteConfig.siteUrl}/about` },
      ],
    },
    {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.name,
      url: siteConfig.siteUrl,
      logo: `${siteConfig.siteUrl}/assets/sitesbrand-icon-transparent.webp`,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      slogan: "Where Psychology Meets Design and Technology",
      description:
        "SearchForge Media is a digital growth agency providing search growth and AI visibility, AI automation and integrations, conversion-focused web design and development, and conversion and growth strategy.",
      sameAs: [siteConfig.social.linkedin, siteConfig.social.facebook],
    },
  ],
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--lsurface)] text-[var(--ltext)]">
      <Header />
      <main>
        <section className="px-7 pb-20 pt-24">
          <div className="sb-container">
            <span className="eyebrow text-[#b94435]">✦ About SearchForge Media</span>
            <h1 className="font-display mt-5 max-w-[900px] text-[clamp(38px,6vw,64px)] font-extrabold leading-[1.05] tracking-[-.03em]">
              A growth agency that treats search, AI answers, automation, and conversion as one system<span className="text-[#00bcd4]">.</span>
            </h1>
            <p className="mt-6 max-w-[720px] text-[16.5px] leading-8 text-[var(--lmuted)]">
              SearchForge Media is a digital growth agency. We plan, write, build, and automate websites that search
              engines and AI systems can read accurately, and that visitors can act on without friction. Every figure
              we publish carries its source and its date window, including the small ones.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link className="btn-cyan" href="/free-audit">
                Get a Free Audit →
              </Link>
              <Link
                className="rounded-[12px] border border-[var(--lborder)] px-[18px] py-[11px] text-[14px] font-semibold text-[var(--ltext)] no-underline"
                href="/case-studies"
              >
                See the Case Studies
              </Link>
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--lborder)] bg-[var(--lcard)] px-7 py-16">
          <div className="sb-container">
            <p className="font-display max-w-[920px] text-[clamp(24px,3.4vw,36px)] font-bold leading-[1.3]">
              Reports full of activity are easy to produce. We work the other way round: the problem first, the
              evidence on the table, the work documented, and the results reported with their limits attached.
            </p>
          </div>
        </section>

        <section className="px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#b94435]">✦ What We Do</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              Four services, run as one system<span className="text-[#00bcd4]">.</span>
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {services.map((service) => (
                <article key={service.title} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lcard)] p-7 shadow-[var(--lshadow)]">
                  <Image src={service.image} alt="" width={240} height={240} sizes="120px" className="h-[72px] w-[72px] object-contain" />
                  {service.badge ? (
                    <span className="mt-4 inline-block rounded-full bg-[rgba(0,229,255,.12)] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-[#00798c]">
                      {service.badge}
                    </span>
                  ) : null}
                  <h3 className="font-display mt-3 text-[21px] font-bold">{service.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-7 text-[var(--lmuted)]">{service.text}</p>
                  <Link className="mt-4 inline-block text-[14px] font-semibold text-[#00798c] no-underline" href={service.href}>
                    Full service page →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--lborder)] bg-[var(--lcard)] px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#b94435]">✦ How We Work</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              Four steps, each with a deliverable<span className="text-[#00bcd4]">.</span>
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {processSteps.map((step, index) => (
                <article key={step.title} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lsurface)] p-7">
                  <span className="font-display text-[34px] font-extrabold text-[#00bcd4]">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-display mt-3 text-[19px] font-bold">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-7 text-[var(--lmuted)]">{step.text}</p>
                  <p className="mt-3 text-[13.5px] font-medium leading-6 text-[var(--ltext)]">{step.receives}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#b94435]">✦ Proof</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              The work, with its evidence attached<span className="text-[#00bcd4]">.</span>
            </h2>
            <p className="mt-4 max-w-[680px] text-[15.5px] leading-8 text-[var(--lmuted)]">
              Two documented projects stand behind this company: a site we built end to end, and a search recovery.
              Both are written up with their Search Console and PageSpeed evidence, and with the limits of that
              evidence stated on the page. Behind them sits a wider operating record: multi-brand SEO, AEO, and GEO
              programs across live client sites in healthcare, law firms, home services, real estate, insurance,
              e-commerce, B2B, and technology, with 1,000+ articles published and 400+ professionals trained along
              the way.
            </p>
            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              {caseStudies.map((study) => (
                <article key={study.slug} className="overflow-hidden rounded-[20px] border border-[var(--lborder)] bg-[var(--lcard)] shadow-[var(--lshadow)]">
                  <Image src={study.evidence[0].src} alt={study.evidence[0].alt} width={study.evidence[0].width} height={study.evidence[0].height} sizes="(max-width: 900px) 92vw, 46vw" className="h-auto w-full" />
                  <div className="p-7">
                    <p className="text-[12px] font-bold uppercase tracking-wide text-[#00798c]">{study.serviceLine}</p>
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
                    <Link className="mt-4 inline-block text-[14px] font-semibold text-[#00798c] no-underline" href={`/case-studies/${study.slug}`}>
                      Read the {study.name} case study →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-[var(--lborder)] bg-[var(--lcard)] px-7 py-20">
          <div className="sb-container">
            <span className="eyebrow text-[#b94435]">✦ Principles</span>
            <h2 className="font-display mt-4 text-[clamp(30px,4.5vw,46px)] font-extrabold tracking-[-.02em]">
              Working rules, not wall decoration<span className="text-[#00bcd4]">.</span>
            </h2>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {principles.map((principle) => (
                <article key={principle.title} className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lsurface)] p-7">
                  <h3 className="font-display text-[19px] font-bold">{principle.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-7 text-[var(--lmuted)]">{principle.text}</p>
                </article>
              ))}
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <article className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lsurface)] p-7">
                <h3 className="font-display text-[19px] font-bold">Mission</h3>
                <p className="mt-2 text-[14.5px] leading-7 text-[var(--lmuted)]">
                  Help businesses get found, get understood, and get enquiries, using methods we have documented on
                  real projects first.
                </p>
              </article>
              <article className="rounded-[20px] border border-[var(--lborder)] bg-[var(--lsurface)] p-7">
                <h3 className="font-display text-[19px] font-bold">Values</h3>
                <p className="mt-2 text-[14.5px] leading-7 text-[var(--lmuted)]">
                  Say what the evidence supports. Write down what was done. Report what changed, including the parts
                  that did not work.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="px-7 py-20">
          <div className="sb-container rounded-[28px] border border-[var(--lborder)] bg-[var(--lcard)] px-8 py-14 text-center shadow-[var(--lshadow)]">
            <h2 className="font-display mx-auto max-w-[640px] text-[clamp(30px,4.5vw,44px)] font-extrabold tracking-[-.02em]">
              Start with the audit<span className="text-[#00bcd4]">.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-[600px] text-[15.5px] leading-8 text-[var(--lmuted)]">
              We will look at the problem first, tell you what we find in plain language, and say honestly if we are
              not the right fit. Write to us at {siteConfig.email} or call {siteConfig.phone}.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link className="btn-cyan" href="/free-audit">
                Get a Free Audit →
              </Link>
              <a
                className="rounded-[12px] border border-[var(--lborder)] px-[18px] py-[11px] text-[14px] font-semibold text-[var(--ltext)] no-underline"
                href={siteConfig.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a Strategy Call
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
