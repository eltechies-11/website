import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";
import { getServiceSlugs } from "@/content/services";

/**
 * Public indexable routes. Service detail paths come from the live registry
 * so the sitemap only lists pages that actually exist.
 *
 * lastModified is omitted until we can supply genuine page-content modification
 * dates. Do not substitute the build timestamp.
 */
const staticPublicRoutes: Array<{
  path: string;
}> = [
  { path: "/" },
  { path: "/services" },
  { path: "/portfolio" },
  { path: "/careers" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const serviceRoutes = getServiceSlugs().map((slug) => ({
    path: `/services/${slug}`,
  }));

  return [...staticPublicRoutes, ...serviceRoutes].map(({ path }) => ({
    url: path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${path}`,
  }));
}
