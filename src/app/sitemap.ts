import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

/**
 * Public indexable routes. Extend this list when service/blog pages ship.
 *
 * lastModified is omitted until we can supply genuine page-content modification
 * dates. Do not substitute the build timestamp.
 */
const publicRoutes: Array<{
  path: string;
}> = [
  { path: "/" },
  { path: "/services" },
  { path: "/services/custom-software-development" },
  { path: "/portfolio" },
  { path: "/careers" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map(({ path }) => ({
    url: path === "/" ? `${siteConfig.url}/` : `${siteConfig.url}${path}`,
  }));
}
