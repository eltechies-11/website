import { aiDevelopment } from "./ai-development";
import { customSoftwareDevelopment } from "./custom-software-development";
import { dedicatedDevelopmentTeam } from "./dedicated-development-team";
import { mobileAppDevelopment } from "./mobile-app-development";
import { mvpDevelopment } from "./mvp-development";
import { saasDevelopment } from "./saas-development";
import { webApplicationDevelopment } from "./web-application-development";
import { servicesHub } from "./hub";
import type { ServicePageContent, ServiceSlug } from "./types";

/**
 * First-release and later service pages register here as content modules ship.
 * generateStaticParams only emits slugs present in this registry.
 */
const serviceRegistry: Partial<Record<ServiceSlug, ServicePageContent>> = {
  "custom-software-development": customSoftwareDevelopment,
  "web-application-development": webApplicationDevelopment,
  "mobile-app-development": mobileAppDevelopment,
  "saas-development": saasDevelopment,
  "mvp-development": mvpDevelopment,
  "dedicated-development-team": dedicatedDevelopmentTeam,
  "ai-development": aiDevelopment,
};

export function getService(slug: string): ServicePageContent | undefined {
  return serviceRegistry[slug as ServiceSlug];
}

export function getServiceSlugs(): ServiceSlug[] {
  return Object.keys(serviceRegistry) as ServiceSlug[];
}

export function hasServicePage(slug: ServiceSlug): boolean {
  return Boolean(serviceRegistry[slug]);
}

export function getRelatedServices(
  slugs: ServiceSlug[],
): ServicePageContent[] {
  return slugs
    .map((slug) => getService(slug))
    .filter((service): service is ServicePageContent => Boolean(service));
}

export { servicesHub };

export type {
  ServicePageContent,
  ServiceSlug,
  ServiceFaqItem,
  ServicesHubContent,
} from "./types";
