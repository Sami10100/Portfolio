export type CaseStudyMetric = {
  value: string;
  label: string;
  context?: string;
};

export type CaseStudyEvidence = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type CaseStudy = {
  slug: string;
  name: string;
  url: string;
  market: string;
  industry: string;
  serviceLine: string;
  eyebrow: string;
  headline: string;
  summary: string;
  challenge: string;
  approach: string;
  work: readonly string[];
  outcome: string;
  period: string;
  accent: string;
  featured?: boolean;
  metrics: readonly CaseStudyMetric[];
  evidence: readonly CaseStudyEvidence[];
  evidenceNote: string;
};

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "forensic-psychology",
    name: "Forensic Psychology",
    url: "https://forensicpsychology.pro/",
    market: "Global",
    industry: "Education & Professional Knowledge",
    serviceLine: "Strategy, Content, Design & Custom Astro Development",
    eyebrow: "Featured launch story",
    headline: "From a blank canvas to search and AI visibility in 21 days.",
    summary:
      "SearchForge Media planned, designed, wrote, and developed ForensicPsychology.pro as a custom Astro website—then built its SEO, AEO, and GEO foundations into the launch instead of treating discoverability as an afterthought.",
    challenge:
      "The project needed more than a polished publishing site. It needed a fast, technically clean knowledge platform that could explain a specialist subject clearly, earn early search visibility, and remain easy for search and generative systems to interpret.",
    approach:
      "We treated content, information architecture, design, performance, and search visibility as one system. The result was a custom build rather than a WordPress theme, with every page and technical decision shaped around clarity, speed, and discoverability.",
    work: [
      "Defined the site strategy, information architecture, and publishing structure.",
      "Created the visual direction, responsive experience, and original website copy.",
      "Built the site as a custom Astro implementation rather than a theme or WordPress installation.",
      "Implemented technical SEO, structured content, and AEO/GEO foundations from launch.",
      "Optimized the experience for mobile performance, accessibility, best practices, and SEO.",
    ],
    outcome:
      "Within the first 21 days shown in Search Console, the new site generated measurable search demand and a clear upward visibility trend. It also began appearing in Google's generative AI reporting while maintaining near-perfect PageSpeed scores on mobile and desktop.",
    period: "First 21 days shown: 9–30 August 2026",
    accent: "#2563eb",
    featured: true,
    metrics: [
      { value: "6.45K", label: "Google impressions", context: "early launch window" },
      { value: "34", label: "Organic clicks", context: "early launch window" },
      { value: "293", label: "Generative AI impressions", context: "Google Search reporting" },
      { value: "99 / 100", label: "Mobile / desktop performance", context: "PageSpeed test" },
    ],
    evidence: [
      {
        src: "/assets/case-studies/forensic-gsc-performance.webp",
        alt: "Google Search Console performance for ForensicPsychology.pro showing 34 clicks and 6.45 thousand impressions",
        caption: "Google Search Console: 34 clicks and 6.45K impressions during the early launch window.",
        width: 2132,
        height: 1256,
      },
      {
        src: "/assets/case-studies/forensic-generative-ai.webp",
        alt: "Google generative AI search report for ForensicPsychology.pro showing 293 impressions",
        caption: "Google generative AI reporting: 293 impressions with a visible late-period rise.",
        width: 2140,
        height: 956,
      },
      {
        src: "/assets/case-studies/forensic-pagespeed-mobile.webp",
        alt: "Mobile PageSpeed results for ForensicPsychology.pro showing 99 performance, 96 accessibility, 100 best practices, and 100 SEO",
        caption: "Mobile PageSpeed: 99 Performance, 96 Accessibility, 100 Best Practices, and 100 SEO.",
        width: 1520,
        height: 1280,
      },
      {
        src: "/assets/case-studies/forensic-pagespeed-desktop.webp",
        alt: "Desktop PageSpeed results for ForensicPsychology.pro showing perfect performance, best practices, and SEO scores",
        caption: "Desktop PageSpeed: 100 Performance, 96 Accessibility, 100 Best Practices, and 100 SEO.",
        width: 1492,
        height: 1280,
      },
    ],
    evidenceNote:
      "Search Console had a 28-day filter selected, while the visible plotted activity spans approximately 9–30 August 2026. We therefore describe the result as a 21-day visible launch window rather than claiming a full 28 days of active performance.",
  },
  {
    slug: "accessify",
    name: "Accessify",
    url: "https://accessify.app/",
    market: "Global",
    industry: "Accessibility Technology",
    serviceLine: "SEO, AEO & GEO Recovery",
    eyebrow: "Algorithm recovery story",
    headline: "Restoring search momentum after an algorithm hit.",
    summary:
      "Accessify had lost search momentum after a Google update. SearchForge Media combined SEO, AEO, and GEO work to rebuild the site's discoverability across traditional and generative search surfaces.",
    challenge:
      "The site was no longer earning the visibility it needed. The work had to go beyond chasing a single keyword or update: Accessify needed clearer search foundations, stronger content signals, and a structure that modern discovery systems could interpret.",
    approach:
      "We connected conventional SEO recovery with answer-engine and generative-search readiness, so the site could rebuild Google visibility while becoming easier for AI-driven discovery systems to understand.",
    work: [
      "Reviewed the post-update search performance and visibility pattern.",
      "Strengthened technical and on-page SEO foundations.",
      "Improved content structure and answer-focused clarity for AEO.",
      "Developed entity and retrieval signals to support GEO visibility.",
    ],
    outcome:
      "The supplied Search Console evidence shows renewed activity and a rising impression trend, with 17.1K impressions and 428 clicks in the reported performance window. Google's generative AI report recorded a further 730 impressions.",
    period: "Search Console windows supplied through 28 August 2026",
    accent: "#6240bd",
    metrics: [
      { value: "17.1K", label: "Google impressions", context: "reported GSC window" },
      { value: "428", label: "Organic clicks", context: "reported GSC window" },
      { value: "2.5%", label: "Average CTR", context: "reported GSC window" },
      { value: "730", label: "Generative AI impressions", context: "separate GSC report" },
    ],
    evidence: [
      {
        src: "/assets/case-studies/accessify-gsc-performance.webp",
        alt: "Google Search Console performance for Accessify showing 428 clicks and 17.1 thousand impressions",
        caption: "GSC performance: 428 clicks, 17.1K impressions, 2.5% CTR, and 18.3 average position.",
        width: 1600,
        height: 647,
      },
      {
        src: "/assets/case-studies/accessify-generative-ai.webp",
        alt: "Google generative AI search impressions report for Accessify showing 730 impressions",
        caption: "Google generative AI reporting: 730 impressions with recurring visibility and a late-period peak.",
        width: 1600,
        height: 626,
      },
    ],
    evidenceNote:
      "The screenshots verify search and generative-AI visibility, but they do not independently verify leads or revenue. This case study therefore avoids unsubstantiated business-growth claims.",
  },
] as const;

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
