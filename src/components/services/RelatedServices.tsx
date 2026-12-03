import Link from "next/link";
import { getRelatedServices } from "@/content/services";
import type { ServiceSlug } from "@/content/services/types";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HashAwareLink } from "@/components/ui/HashAwareLink";

type RelatedServicesProps = {
  slugs: ServiceSlug[];
};

export function RelatedServices({ slugs }: RelatedServicesProps) {
  const related = getRelatedServices(slugs);

  return (
    <section className="section-pad relative border-t border-fg/8">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Related"
            title="Continue exploring"
            description="Review related services when they are published, browse live work, or talk through your project with us."
          />
        </Reveal>

        <div className="mt-8 grid gap-3.5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((service, index) => (
            <Reveal key={service.slug} delayMs={index * 60} className="h-full">
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-fg/10 bg-navy-elevated/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan/30 hover:bg-navy-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:p-6"
              >
                <h3 className="text-lg font-semibold tracking-tight text-fg">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-fg/60">
                  {service.intro}
                </p>
                <p className="mt-4 text-sm font-medium text-cyan transition group-hover:text-cyan-soft">
                  View service →
                </p>
              </Link>
            </Reveal>
          ))}

          <Reveal delayMs={related.length * 60} className="h-full">
            <Link
              href="/portfolio"
              className="group flex h-full flex-col rounded-2xl border border-fg/10 bg-navy-elevated/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan/30 hover:bg-navy-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:p-6"
            >
              <h3 className="text-lg font-semibold tracking-tight text-fg">
                Portfolio
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fg/60">
                Browse live products and websites we have designed and shipped.
              </p>
              <p className="mt-4 text-sm font-medium text-cyan transition group-hover:text-cyan-soft">
                View portfolio →
              </p>
            </Link>
          </Reveal>

          <Reveal delayMs={(related.length + 1) * 60} className="h-full">
            <HashAwareLink
              href="/#contact"
              className="group flex h-full flex-col rounded-2xl border border-fg/10 bg-navy-elevated/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan/30 hover:bg-navy-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:p-6"
            >
              <h3 className="text-lg font-semibold tracking-tight text-fg">
                Contact
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-fg/60">
                Share your goals and constraints—we’ll help you decide the right next step.
              </p>
              <p className="mt-4 text-sm font-medium text-cyan transition group-hover:text-cyan-soft">
                Discuss your project →
              </p>
            </HashAwareLink>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
