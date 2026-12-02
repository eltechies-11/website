import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/content/site";
import { getService, getServiceSlugs } from "@/content/services";
import { ServiceDetailPage } from "@/components/services/ServiceDetailPage";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getServiceSlugs().map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {
      title: "Service not found",
      robots: { index: false, follow: false },
    };
  }

  const path = `/services/${service.slug}`;
  const absoluteUrl = `${siteConfig.url}${path}`;
  const ogTitle = `${service.seoTitle} | ${siteConfig.name}`;

  return {
    title: service.seoTitle,
    description: service.metaDescription,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: ogTitle,
      description: service.metaDescription,
      url: absoluteUrl,
      siteName: siteConfig.name,
      type: "website",
      images: [
        {
          url: siteConfig.assets.ogImage,
          width: 1200,
          height: 630,
          alt: `${service.title} — ${siteConfig.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: service.metaDescription,
      images: [siteConfig.assets.ogImage],
    },
  };
}

export default async function ServiceSlugPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailPage content={service} />;
}
