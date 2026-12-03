import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getService } from "@/content/services";
import { servicesHub } from "@/content/services/hub";
import { ServicePageShell } from "@/components/services/ServicePageShell";
import { ServicePageHero } from "@/components/services/ServicePageHero";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import { ServiceCta } from "@/components/services/ServiceCta";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HashAwareLink } from "@/components/ui/HashAwareLink";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const cardClassName =
  "group flex h-full flex-col rounded-2xl border border-fg/10 bg-navy-elevated/70 p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan/30 hover:bg-navy-elevated hover:shadow-[0_18px_50px_rgba(0,0,0,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy sm:p-6";

export function ServicesHubContent() {
  const hub = servicesHub;

  return (
    <ServicePageShell>
      <ServicePageHero
        eyebrow={hub.eyebrow}
        h1={hub.h1}
        intro={hub.intro}
        ctaLabel={hub.cta.buttonLabel}
        ctaHref={hub.cta.buttonHref}
      />

      <section className="section-pad relative border-t border-fg/8">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={hub.services.eyebrow}
              title={hub.services.title}
              description={hub.services.description}
            />
          </Reveal>

          <div className="mt-8 grid gap-3.5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
            {hub.services.cards.map((card, index) => {
              const detailHref = `/services/${card.slug}`;
              const hasDetailPage = Boolean(getService(card.slug));
              const href = hasDetailPage ? detailHref : "/#contact";
              const ctaLabel = hasDetailPage
                ? "View this service →"
                : "Discuss this service →";
              const ariaLabel = hasDetailPage
                ? `View ${card.title} service page`
                : `Discuss ${card.title} with ELtechies`;

              const body = (
                <>
                  <h3 className="text-lg font-semibold tracking-tight text-fg">
                    {card.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-fg/60">
                    {card.description}
                  </p>
                  <p className="mt-4 text-sm font-medium text-cyan transition group-hover:text-cyan-soft">
                    {ctaLabel}
                  </p>
                </>
              );

              return (
                <Reveal key={card.slug} delayMs={index * 60} className="h-full">
                  {hasDetailPage ? (
                    <Link
                      href={href}
                      aria-label={ariaLabel}
                      className={cardClassName}
                    >
                      {body}
                    </Link>
                  ) : (
                    <HashAwareLink
                      href={href}
                      aria-label={ariaLabel}
                      className={cardClassName}
                    >
                      {body}
                    </HashAwareLink>
                  )}
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="section-pad relative border-t border-fg/8">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={hub.additionalCapabilities.eyebrow}
              title={hub.additionalCapabilities.title}
              description={hub.additionalCapabilities.description}
            />
          </Reveal>

          <div className="mt-8 grid gap-3.5 sm:mt-10 sm:grid-cols-2">
            {hub.additionalCapabilities.items.map((item, index) => (
              <Reveal key={item.title} delayMs={index * 60} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-fg/10 bg-navy-elevated/50 p-5 sm:p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-fg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/60">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad relative border-t border-fg/8">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={hub.remoteWork.eyebrow}
              title={hub.remoteWork.title}
              description={hub.remoteWork.description}
            />
          </Reveal>
          <ul className="mt-8 grid gap-3.5 sm:mt-10 sm:grid-cols-2">
            {hub.remoteWork.points.map((point, index) => (
              <Reveal key={point} delayMs={index * 50} className="h-full">
                <li className="h-full rounded-2xl border border-fg/10 bg-navy-elevated/50 p-5 text-sm leading-relaxed text-fg/70 sm:p-6">
                  {point}
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section className="section-pad relative border-t border-fg/8">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={hub.engagement.eyebrow}
              title={hub.engagement.title}
              description={hub.engagement.description}
            />
          </Reveal>
          <div className="mt-8 grid gap-3.5 sm:mt-10 sm:grid-cols-2">
            {hub.engagement.options.map((option, index) => (
              <Reveal key={option.title} delayMs={index * 60} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-fg/10 bg-navy-elevated/50 p-5 sm:p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-fg">
                    {option.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg/60">
                    {option.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-pad relative border-t border-fg/8">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeading
                eyebrow={hub.proof.eyebrow}
                title={hub.proof.title}
                description={hub.proof.description}
              />
              <Button href={hub.proof.portfolioHref} variant="secondary" size="lg">
                {hub.proof.portfolioLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <ServiceFaq
        items={hub.faqs}
        title={hub.faqHeading.title}
        description={hub.faqHeading.description}
      />

      <ServiceCta cta={hub.cta} />
    </ServicePageShell>
  );
}
