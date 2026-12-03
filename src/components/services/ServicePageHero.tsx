import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

type ServicePageHeroProps = {
  eyebrow?: string;
  h1: string;
  intro: string;
  ctaLabel: string;
  ctaHref?: string;
};

export function ServicePageHero({
  eyebrow,
  h1,
  intro,
  ctaLabel,
  ctaHref = "/#contact",
}: ServicePageHeroProps) {
  return (
    <section className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16">
      <Container>
        <Reveal>
          {eyebrow ? (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight text-fg sm:text-5xl">
            {h1}
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-fg/65 sm:text-lg">
            {intro}
          </p>
          <div className="mt-8">
            <Button href={ctaHref} size="lg">
              {ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
