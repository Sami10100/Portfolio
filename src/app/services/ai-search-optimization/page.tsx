import type { Metadata } from "next";
import { ExactSearchForge MediaFragment } from "@/components/exact-sitesbrand-fragments";
import { buildServiceDetailSchemas, ServiceDetailPage, serviceDetailPages } from "@/components/service-detail-page";
import "../service-detail.css";

const page = serviceDetailPages["ai-search-optimization"];

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: {
    canonical: `/services/${page.slug}`,
  },
  openGraph: {
    title: `${page.title} ${page.titleAccent} | SearchForge Media`,
    description: page.description,
    url: `/services/${page.slug}`,
    type: "website",
    images: [
      {
        url: page.heroImage,
        width: 1188,
        height: 1188,
        alt: page.heroImageAlt,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function AiSearchOptimizationRoute() {
  const schemas = buildServiceDetailSchemas(page);

  return (
    <>
      <ExactSearchForge MediaFragment part="nav" />
      <ServiceDetailPage page={page} />
      <ExactSearchForge MediaFragment part="footer" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemas).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
