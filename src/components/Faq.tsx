import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq() {
  const { faq } = siteConfig;

  return (
    <section id="faq" className="section-pad relative scroll-mt-24" aria-label="Frequently asked questions">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow={faq.eyebrow}
            title={faq.title}
            description={faq.description}
          />
        </Reveal>

        <div className="mt-8 space-y-3 sm:mt-10">
          {faq.items.map((item, index) => (
            <Reveal key={item.question} delayMs={index * 50}>
              <details className="group rounded-2xl border border-fg/10 bg-navy-elevated/60 p-5 open:border-cyan/25 open:bg-navy-elevated sm:p-6">
                <summary className="cursor-pointer list-none text-left text-base font-semibold tracking-tight text-fg marker:content-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-navy [&::-webkit-details-marker]:hidden">
                  <span className="flex items-start justify-between gap-4">
                    <span>{item.question}</span>
                    <span
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-fg/15 text-sm text-fg/55 transition group-open:border-cyan/30 group-open:text-cyan"
                      aria-hidden="true"
                    >
                      <span className="group-open:hidden">+</span>
                      <span className="hidden group-open:inline">−</span>
                    </span>
                  </span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-fg/65 sm:text-[0.9375rem]">
                  {item.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
