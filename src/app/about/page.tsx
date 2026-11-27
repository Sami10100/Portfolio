import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ExactSearchForge MediaFragment } from "@/components/exact-sitesbrand-fragments";
import { siteConfig, team } from "@/config/site";
import "./about.css";

export const metadata: Metadata = {
  title: "About SearchForge Media | Psychology, Design & Technology",
  description:
    "SearchForge Media grew out of 8+ years of professional writing and a background in psychology. This is how that work became an agency for search, AI visibility, automation, and conversion-focused websites.",
  alternates: {
    canonical: "/about",
  },
};

const storyCards = [
  {
    title: "The Writing Years",
    text: "More than 1,000 articles across healthcare, education, and technology taught us how people actually read online, and how quickly they leave when a page wastes their time.",
    icon: "01",
  },
  {
    title: "The Psychology",
    text: "Our founder is a psychologist. That training sits underneath the writing and the design work: why a visitor trusts one page, doubts another, and acts on a third.",
    icon: "02",
  },
  {
    title: "The Build",
    text: "We stopped advising from the sidelines and built a site of our own, end to end. Strategy, content, design, code, and search foundations, all ours. That build is written up as a case study.",
    icon: "03",
  },
] as const;

const whyCards = [
  {
    title: "Problem-First Strategy",
    text: "Every engagement starts with the business problem, the audience, and the action that counts as success. Services come after that, and only the ones the problem needs.",
    image: "/assets/service-ai-search.webp",
  },
  {
    title: "Evidence Before Claims",
    text: "We show the Search Console view, the PageSpeed result, and the date range behind a number. If the evidence is thin, we say so on the page.",
    image: "/assets/service-seo-content.webp",
  },
  {
    title: "Documented Execution",
    text: "The work is written down as it happens: what changed, why, and what we checked afterwards. You can follow any decision back to its reason.",
    image: "/assets/service-uiux.webp",
  },
  {
    title: "Honest Measurement",
    text: "Verified results stay separate from projections, and we do not guarantee rankings. Search systems and customer behaviour sit outside any agency's control, ours included.",
    image: "/assets/about-logo-platform.webp",
  },
] as const;

const services = [
  {
    title: "Search Growth & AI Visibility",
    text: "Technical SEO, content systems, and structured data, with AEO and GEO work that helps search engines and AI systems read your site accurately.",
    image: "/assets/service-ai-search.webp",
    badge: "Flagship",
  },
  {
    title: "AI Automation & Integrations",
    text: "Lead capture, CRM updates, follow-up, and reporting turned into documented workflows, with human review where judgement matters.",
    image: "/assets/service-ai-automation.webp",
    badge: "",
  },
  {
    title: "Conversion-Focused Web Design & Development",
    text: "Fast, accessible websites built around the customer's path from first visit to enquiry, with technical SEO and tracking set up at launch.",
    image: "/assets/service-web-dev.webp",
    badge: "",
  },
  {
    title: "Conversion & Growth Strategy",
    text: "Audits of visibility, messaging, user paths, and tracking, ending in a prioritised roadmap instead of a generic package.",
    image: "/assets/service-seo-content.webp",
    badge: "",
  },
] as const;

const values = [
  {
    title: "Mission",
    text: "Help businesses get found, get understood, and get enquiries, using the same methods we proved on our own site first.",
    icon: "M",
  },
  {
    title: "Vision",
    text: "An agency where a psychologist's understanding of people and an engineer's respect for evidence shape every page we ship.",
    icon: "V",
  },
  {
    title: "Values",
    text: "Say what the evidence supports. Write down what was done. Report what changed, including the parts that did not work.",
    icon: "C",
  },
] as const;

const principleRow = [
  ["Problem First", "We start with the business problem, not a package of services."],
  ["Evidence", "A claim without a source, a date, or a screenshot does not ship."],
  ["Documentation", "Ownership, dependencies, and checks are written down, not remembered."],
  ["Honest Numbers", "Results and projections are reported separately, with their limits stated."],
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
      isPartOf: {
        "@id": `${siteConfig.siteUrl}/#website`,
      },
      about: {
        "@id": `${siteConfig.siteUrl}/#organization`,
      },
      breadcrumb: {
        "@id": `${siteConfig.siteUrl}/about#breadcrumb`,
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteConfig.siteUrl}/about#breadcrumb`,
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
          name: "About SearchForge Media",
          item: `${siteConfig.siteUrl}/about`,
        },
      ],
    },
    {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#organization`,
      name: siteConfig.name,
      url: siteConfig.siteUrl,
      logo: `${siteConfig.siteUrl}/assets/sitesbrand-wordmark-transparent.webp`,
      email: siteConfig.email,
      telephone: siteConfig.phone,
      slogan: "Where Psychology Meets Design and Technology",
      description:
        "SearchForge Media is a digital growth agency founded by Hassam Shabbir, a psychologist, writer, and author with 8+ years of professional writing. It provides search growth and AI visibility, AI automation, conversion-focused web development, and growth strategy.",
      sameAs: [siteConfig.social.linkedin, siteConfig.social.facebook],
    },
    ...team.map(([name, role, profile]) => ({
      "@type": "Person",
      "@id": `${siteConfig.siteUrl}/about#${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`,
      name,
      jobTitle: role,
      url: `${siteConfig.siteUrl}/about`,
      sameAs: [profile],
      worksFor: {
        "@id": `${siteConfig.siteUrl}/#organization`,
      },
    })),
  ],
};

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="about-label">
      <span aria-hidden="true">+</span>
      {children}
    </p>
  );
}

function ImageStage({
  src,
  alt,
  className = "",
  preload = false,
  quality = 72,
}: {
  src: string;
  alt: string;
  className?: string;
  preload?: boolean;
  quality?: 60 | 72;
}) {
  return (
    <div className={`about-image-stage ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={1254}
        height={1254}
        preload={preload}
        sizes="(max-width: 768px) 92vw, 48vw"
        className="about-stage-img"
        quality={quality}
      />
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="about-page">
      <ExactSearchForge MediaFragment part="nav" />
      <main>
        <section className="about-band about-dark about-hero">
          <div className="about-wrap about-split hero-split">
            <div className="about-copy hero-copy">
              <SectionLabel>About SearchForge Media</SectionLabel>
              <h1>
                Where Psychology Meets Design and Technology<span>.</span>
              </h1>
              <div className="about-rich-text">
                <p>
                  SearchForge Media grew out of a writing desk. For more than eight
                  years, our founder wrote professionally across healthcare, education,
                  and technology, over <strong>1,000 articles</strong> in all, while
                  training and working as a <strong>psychologist</strong>.
                </p>
                <p>
                  Writing that much, for that long, teaches you one thing: people do not
                  read pages the way businesses write them. This agency is what happened
                  when we started building for the reader instead, joining{" "}
                  <strong>psychology</strong>, <strong>design</strong>, and{" "}
                  <strong>technology</strong> in one place.
                </p>
              </div>
              <div className="about-actions-row">
                <Link className="about-btn about-btn-primary" href="/free-audit">
                  Get a Free Audit <span aria-hidden="true">-&gt;</span>
                </Link>
                <Link className="about-btn about-btn-secondary" href="#story">
                  See Our Story
                </Link>
              </div>
              <div className="about-proof-row" aria-label="SearchForge Media strengths">
                <span>8+ Years of Writing</span>
                <span>1,000+ Articles</span>
                <span>Psychology-Led</span>
              </div>
            </div>
            <ImageStage
              src="/assets/about-clean-1.webp"
              alt="SearchForge Media psychology, design, and technology orbit"
              preload
              className="hero-stage"
            />
          </div>
        </section>

        <section id="story" className="about-band about-light about-story">
          <div className="about-wrap about-split story-split">
            <div className="about-copy">
              <SectionLabel>Our Story</SectionLabel>
              <h2>
                A writer and a psychologist walk into web development<span>.</span>
              </h2>
              <div className="about-rich-text light-text">
                <p>
                  Hassam Shabbir spent years writing for other people's websites:
                  healthcare explainers, education guides, technology articles. The
                  pattern repeated. Clients wanted traffic, then wondered why the
                  traffic did nothing. The missing piece was rarely the keywords. It
                  was the page itself, written for a search engine and read by nobody.
                </p>
                <p>
                  His other work pointed the same way. Through Rise Above Minds, the
                  nonprofit initiative he founded, he shares mental health and
                  psychology education with children and communities. Teaching people
                  how attention and trust actually work changes how you write a
                  homepage.
                </p>
                <p>
                  So we built our own proof. ForensicPsychology.pro started as a blank
                  canvas: we planned it, designed it, wrote it, and developed it as a
                  custom Astro site, with SEO, AEO, and GEO foundations built in from
                  launch. In its first 21 days it earned 6.45K Google impressions and
                  34 organic clicks, small numbers, reported exactly as Search Console
                  showed them. After that came recovery work, including Accessify,
                  where our SEO, AEO, and GEO work is documented at 17.1K impressions
                  and 428 clicks in the supplied Search Console window.
                </p>
                <p>
                  The agency previously traded as SitesBrand. SearchForge Media is the
                  same work under a name that says what it does.
                </p>
              </div>
              <div className="story-card-grid">
                {storyCards.map((card) => (
                  <article key={card.title}>
                    <span>{card.icon}</span>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </article>
                ))}
              </div>
            </div>
            <ImageStage
              src="/assets/about-clean-2.webp"
              alt="SearchForge Media story system with psychology, design, and technology"
              className="light-stage"
            />
          </div>
        </section>

        <section className="about-band about-dark about-choice">
          <div className="about-wrap about-split">
            <div className="about-copy">
              <SectionLabel>Why Brands Choose Us</SectionLabel>
              <h2>
                Built around human behavior and business outcomes<span>.</span>
              </h2>
              <p className="about-section-lead">
                Clients come to us after the usual agency experience: reports full of
                activity, short on evidence. We work the other way round. The problem
                first, the evidence on the table, the work documented, and the results
                reported with their limits attached.
              </p>
              <div className="choice-card-grid">
                {whyCards.map((card) => (
                  <article key={card.title}>
                    <Image src={card.image} alt="" width={210} height={210} sizes="96px" />
                    <div>
                      <h3>{card.title}</h3>
                      <p>{card.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <ImageStage
              src="/assets/about-clean-3.webp"
              alt="SearchForge Media human insight, AI search, conversion design, and scalable systems orbit"
              className="choice-stage"
            />
          </div>
          <div className="about-wrap about-mini-row">
            <span>Strategy-Led</span>
            <span>AI-Driven</span>
            <span>Conversion-Focused</span>
          </div>
        </section>

        <section className="about-band about-dark about-services">
          <div className="about-wrap">
            <div className="services-head">
              <div>
                <SectionLabel>What We Bring</SectionLabel>
                <h2>
                  Four services, each one learned by doing the work<span>.</span>
                </h2>
              </div>
              <div className="services-orbit-stage" aria-hidden="true">
                <span />
                <span />
                <span />
                <Image
                  src="/assets/about-logo-platform.webp"
                  alt=""
                  width={420}
                  height={420}
                  sizes="(max-width: 920px) 0px, 300px"
                  className="services-head-img"
                />
              </div>
            </div>
            <div className="services-grid">
              {services.map((service) => (
                <article key={service.title} className={service.badge ? "featured" : undefined}>
                  <Image src={service.image} alt="" width={240} height={240} sizes="120px" />
                  <div>
                    {service.badge ? <span className="about-badge">{service.badge}</span> : null}
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="about-note">
              The numbers behind this work sit in our case studies, with their sources
              and date ranges attached<span>.</span>
            </p>
          </div>
        </section>

        <section className="about-band about-dark about-values">
          <div className="about-wrap about-split">
            <div className="about-copy">
              <SectionLabel>Mission, Vision &amp; Values</SectionLabel>
              <h2>
                The principles behind every growth system we build<span>.</span>
              </h2>
              <p className="about-section-lead">
                These are working rules, not wall decoration. They decide which projects
                we take, what we put on a page, and how we report a month that went
                badly as plainly as a month that went well.
              </p>
              <div className="values-grid">
                {values.map((value) => (
                  <article key={value.title}>
                    <span>{value.icon}</span>
                    <h3>{value.title}</h3>
                    <p>{value.text}</p>
                  </article>
                ))}
              </div>
            </div>
            <ImageStage
              src="/assets/about-clean-4.avif"
              alt="SearchForge Media mission, values, insight, and growth system"
              className="values-stage"
              quality={60}
            />
          </div>
          <div className="about-wrap principle-row">
            {principleRow.map(([title, text]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <ExactSearchForge MediaFragment part="team" />

        <section className="about-band about-light about-final">
          <div className="about-wrap final-card">
            <div>
              <h2>
                Ready to build smarter growth<span>?</span>
              </h2>
              <p>
                If your website needs the same treatment we gave our own, start with a
                free audit. We will look at the problem first, tell you what we find in
                plain language, and say honestly if we are not the right fit. Write to
                us at {siteConfig.email} or call {siteConfig.phone}.
              </p>
              <div className="about-actions-row">
                <Link className="about-btn about-btn-primary" href="/free-audit">
                  Get a Free Audit <span aria-hidden="true">-&gt;</span>
                </Link>
                <Link className="about-btn light-secondary" href="/free-audit">
                  Get a Free Audit
                </Link>
              </div>
            </div>
            <Image
              src="/assets/about-cta-dashboard.webp"
              alt="SearchForge Media growth engine dashboard"
              width={1448}
              height={1086}
              sizes="(max-width: 768px) 92vw, 46vw"
              className="final-img"
              quality={72}
            />
          </div>
        </section>
      </main>
      <ExactSearchForge MediaFragment part="footer" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema).replace(/</g, "\\u003c"),
        }}
      />
    </div>
  );
}
