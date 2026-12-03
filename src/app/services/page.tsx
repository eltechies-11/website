import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { servicesHub } from "@/content/services/hub";
import { ServicesHubContent } from "@/components/services/ServicesHubContent";

const path = "/services";
const absoluteUrl = `${siteConfig.url}${path}`;
const ogTitle = `${servicesHub.seoTitle} | ${siteConfig.name}`;

export const metadata: Metadata = {
  title: servicesHub.seoTitle,
  description: servicesHub.metaDescription,
  alternates: {
    canonical: path,
  },
  openGraph: {
    title: ogTitle,
    description: servicesHub.metaDescription,
    url: absoluteUrl,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: siteConfig.assets.ogImage,
        width: 1200,
        height: 630,
        alt: `${servicesHub.seoTitle} — ${siteConfig.name}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ogTitle,
    description: servicesHub.metaDescription,
    images: [siteConfig.assets.ogImage],
  },
};

export default function ServicesHubPage() {
  return <ServicesHubContent />;
}
