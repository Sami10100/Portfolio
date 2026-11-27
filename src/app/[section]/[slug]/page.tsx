import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TemporaryPage } from "@/components/temporary-page";
import { siteConfig } from "@/config/site";

type HoldingPageData = {
  eyebrow: string;
  title: string;
  description: string;
  index?: boolean;
  summary?: string;
  sections?: Array<{
    title: string;
    text: string;
    points?: string[];
  }>;
  faqs?: Array<{
    question: string;
    answer: string;
  }>;
};

const pages: Record<string, HoldingPageData> = {



  "resources/blog": {
    eyebrow: "Insights",
    title: "The SearchForge Media blog is taking shape",
    description: "Fresh thinking on SEO, AI search, automation, conversion, and digital growth is on the way.",
  },
  "resources/guides": {
    eyebrow: "Resources",
    title: "Practical growth guides are coming soon",
    description: "We are preparing concise playbooks and eBooks designed to help ambitious teams make smarter growth decisions.",
  },
  "resources/tools": {
    eyebrow: "Toolkit",
    title: "Useful tools are on the workbench",
    description: "Templates, checklists, and calculators are being prepared. In the meantime, we can build a tailored plan with you.",
  },
  "resources/news": {
    eyebrow: "Updates",
    title: "News and updates are coming soon",
    description: "This space will hold SearchForge Media announcements, launches, partnerships, and useful industry updates.",
  },
  "company/careers": {
    eyebrow: "Careers",
    title: "Build ambitious work with us",
    description: "We are always interested in thoughtful strategists, designers, developers, and growth operators. Send us an introduction.",
  },
  "company/pricing": {
    eyebrow: "Pricing",
    title: "Every growth system starts with the right scope",
    description: "Our engagements are tailored to your goals, current systems, and growth stage. A short strategy call is the fastest route to a useful estimate.",
  },
  "social/x": {
    eyebrow: "Social",
    title: "Our X profile is not live yet",
    description: "Follow SearchForge Media on LinkedIn for current insights and announcements, or contact us directly to start a conversation.",
  },
  "social/tiktok": {
    eyebrow: "Social",
    title: "Our TikTok profile is not live yet",
    description: "Follow SearchForge Media on LinkedIn for current insights and announcements, or contact us directly to start a conversation.",
  },
};

type HoldingPageProps = {
  params: Promise<{ section: string; slug: string }>;
};

export async function generateMetadata({ params }: HoldingPageProps): Promise<Metadata> {
  const { section, slug } = await params;
  const page = pages[`${section}/${slug}`];
  if (!page) notFound();

  return {
    title: page.index ? page.title : page.eyebrow,
    description: page.description,
    alternates: {
      canonical: `/${section}/${slug}`,
    },
    openGraph: page.index
      ? {
          title: `${page.title} | SearchForge Media`,
          description: page.description,
          url: `/${section}/${slug}`,
          type: "website",
        }
      : undefined,
    robots: {
      index: page.index ?? false,
      follow: true,
    },
  };
}

export default async function HoldingPage({ params }: HoldingPageProps) {
  const { section, slug } = await params;
  const page = pages[`${section}/${slug}`];
  if (!page) notFound();
  const serviceSchema = page.index
    ? {
        "@context": "https://schema.org",
        "@type": "Service",
        name: page.title,
        description: page.summary ?? page.description,
        url: `${siteConfig.siteUrl}/${section}/${slug}`,
        provider: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.siteUrl,
          email: siteConfig.email,
          telephone: siteConfig.phone,
        },
        areaServed: "Worldwide",
      }
    : null;

  return (
    <>
      <TemporaryPage {...page} />
      {serviceSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
    </>
  );
}
