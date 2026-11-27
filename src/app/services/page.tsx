import type { Metadata } from "next";
import { ExactSearchForge MediaFragment } from "@/components/exact-sitesbrand-fragments";
import { ServicesPage } from "@/components/services-page";
import { siteConfig } from "@/config/site";
import "./services.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore SearchForge Media services for AI Search Optimization, GEO, AEO, SEO, automation, web development, UI/UX design, and lead generation.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "SearchForge Media Services | AI Search, SEO, Automation & Web Growth",
    description:
      "Digital growth systems built for search visibility, AI discovery, conversion, automation, and scalable business outcomes.",
    url: "/services",
    type: "website",
    images: [
      {
        url: "/assets/services/1.webp",
        width: 1188,
        height: 1188,
        alt: "SearchForge Media services growth system",
      },
    ],
  },
};

const services = [
  ["Search Growth and AI Visibility", "/services/seo-growth-engine"],
  ["AI Automation and Integrations", "/services/data-automation"],
  ["Conversion-Focused Web Design and Development", "/services/web-automation-system"],
  ["Conversion and Growth Strategy", "/free-audit"],
] as const;

const servicesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteConfig.siteUrl}/services#webpage`,
      name: "SearchForge Media Services",
      url: `${siteConfig.siteUrl}/services`,
      description: metadata.description,
      isPartOf: { "@id": `${siteConfig.siteUrl}/#website` },
      about: { "@id": `${siteConfig.siteUrl}/#organization` },
      breadcrumb: { "@id": `${siteConfig.siteUrl}/services#breadcrumb` },
      mainEntity: { "@id": `${siteConfig.siteUrl}/services#service-list` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteConfig.siteUrl}/services#breadcrumb`,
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
      ],
    },
    {
      "@type": "ItemList",
      "@id": `${siteConfig.siteUrl}/services#service-list`,
      name: "SearchForge Media Services",
      url: `${siteConfig.siteUrl}/services`,
      itemListElement: services.map(([name, href], index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          "@id": `${siteConfig.siteUrl}${href}#service`,
          name,
          url: `${siteConfig.siteUrl}${href}`,
          provider: {
            "@id": `${siteConfig.siteUrl}/#organization`,
          },
          areaServed: "Worldwide",
        },
      })),
    },
  ],
};

export default function ServicesRoute() {
  return (
    <>
      <ExactSearchForge MediaFragment part="nav" />
      <ServicesPage />
      <ExactSearchForge MediaFragment part="footer" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
