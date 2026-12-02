import type { ServicePageContent, ServiceSection } from "@/content/services/types";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function SectionBody({ section }: { section: ServiceSection }) {
  return (
    <div className="mt-5 max-w-3xl space-y-4">
      {section.intro ? (
        <p className="text-pretty text-base leading-relaxed text-fg/65 sm:text-[0.9375rem]">
          {section.intro}
        </p>
      ) : null}
      {section.blocks.map((block, index) => {
        if (block.type === "paragraph") {
          return (
            <p
              key={`${section.id}-p-${index}`}
              className="text-pretty text-base leading-relaxed text-fg/65 sm:text-[0.9375rem]"
            >
              {block.text}
            </p>
          );
        }

        return (
          <ul
            key={`${section.id}-list-${index}`}
            className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-fg/65 sm:text-[0.9375rem]"
          >
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        );
      })}
    </div>
  );
}

function ItemListSection({
  heading,
  items,
}: {
  heading: string;
  items: string[];
}) {
  if (items.length === 0) return null;

  return (
    <section className="section-pad relative border-t border-fg/8">
      <Container>
        <Reveal>
          <SectionHeading title={heading} />
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {items.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-fg/10 bg-navy-elevated/60 px-5 py-4 text-sm leading-relaxed text-fg/70"
              >
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

type ServiceSectionsProps = {
  content: ServicePageContent;
};

export function ServiceSections({ content }: ServiceSectionsProps) {
  return (
    <>
      {content.problems ? (
        <ItemListSection
          heading={content.problems.heading}
          items={content.problems.items}
        />
      ) : null}

      {content.capabilities ? (
        <ItemListSection
          heading={content.capabilities.heading}
          items={content.capabilities.items}
        />
      ) : null}

      {content.deliverables ? (
        <ItemListSection
          heading={content.deliverables.heading}
          items={content.deliverables.items}
        />
      ) : null}

      {content.sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="section-pad relative scroll-mt-24 border-t border-fg/8"
        >
          <Container>
            <Reveal>
              <SectionHeading title={section.heading} />
              <SectionBody section={section} />
            </Reveal>
          </Container>
        </section>
      ))}

      {content.technologies ? (
        <section className="section-pad relative border-t border-fg/8">
          <Container>
            <Reveal>
              <SectionHeading
                title={content.technologies.heading}
                description={content.technologies.intro}
              />
              {content.technologies.items.length > 0 ? (
                <ul className="mt-6 flex flex-wrap gap-2">
                  {content.technologies.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-fg/10 bg-navy-elevated/60 px-3 py-1.5 text-sm text-fg/70"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              ) : null}
            </Reveal>
          </Container>
        </section>
      ) : null}

      <section className="section-pad relative border-t border-fg/8">
        <Container>
          <Reveal>
            <SectionHeading title={content.engagementNotes.heading} />
            <div className="mt-5 max-w-3xl space-y-4">
              {content.engagementNotes.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-pretty text-base leading-relaxed text-fg/65 sm:text-[0.9375rem]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
