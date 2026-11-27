import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailPage, serviceDetailPages } from "@/components/service-detail-page";

const service = serviceDetailPages["ai-automation-integrations"];

export const metadata: Metadata = service
  ? {
      title: service.metaTitle,
      description: service.metaDescription,
      alternates: { canonical: `/services/${service.slug}` },
      openGraph: {
        title: service.metaTitle,
        description: service.metaDescription,
        url: `/services/${service.slug}`,
        images: [{ url: service.heroImage, alt: service.heroImageAlt }],
      },
    }
  : {};

export default function Page() {
  if (!service) notFound();
  return <ServiceDetailPage page={service} />;
}
