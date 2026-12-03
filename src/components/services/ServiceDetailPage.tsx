import type { ServicePageContent } from "@/content/services/types";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { ServicePageHero } from "@/components/services/ServicePageHero";
import { ServiceSections } from "@/components/services/ServiceSections";
import { RelatedServices } from "@/components/services/RelatedServices";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import { ServiceCta } from "@/components/services/ServiceCta";

type ServiceDetailPageProps = {
  content: ServicePageContent;
};

export function ServiceDetailPage({ content }: ServiceDetailPageProps) {
  return (
    <ServicePageShell>
      <ServicePageHero
        eyebrow={content.eyebrow}
        h1={content.h1}
        intro={content.intro}
        ctaLabel={content.cta.buttonLabel}
        ctaHref={content.cta.buttonHref}
      />
      <ServiceSections content={content} />
      <RelatedServices slugs={content.relatedSlugs} />
      <ServiceFaq
        items={content.faqs}
        title={content.faqHeading?.title}
        description={content.faqHeading?.description}
      />
      <ServiceCta cta={content.cta} />
    </ServicePageShell>
  );
}
