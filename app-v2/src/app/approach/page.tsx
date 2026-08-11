import type { Metadata } from "next";

import { CONSTANTS, STEPS } from "@/lib/content";
import { SpotlightCard } from "@/components/aceternity/spotlight-card";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs, Container, CtaBand, PageHeader, Section, SectionHead } from "@/components/shell/section";

export const metadata: Metadata = {
  title: "Approach",
  description:
    "How an idea becomes a product at addV Innovations: five stages from an observed problem to a live brand running in public.",
};

export default function ApproachPage() {
  return (
    <>
      <Breadcrumbs page="Approach" />
      <PageHeader
        eyebrow="Method"
        title="How an idea becomes a product."
        lede="Every addV product runs through the same five stages. The order does not change, and nothing skips ahead — the last stage is the one that decides whether the thing was worth building."
      />

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <Container>
          <div className="grid gap-4">
            {STEPS.map((s, i) => (
              // The first step lands in the initial viewport, so it must not
              // be opacity-gated — that was costing ~2s of LCP.
              <Reveal key={s.n} as="article" priority={i === 0}>
                <SpotlightCard
                  className="border-border bg-card grid gap-5 rounded-2xl border p-7 sm:grid-cols-[88px_1fr]
                             sm:gap-10 sm:p-9 transition-[translate,box-shadow,border-color] duration-500
                             hover:border-primary/40 motion-safe:hover:-translate-y-1 hover:shadow-lg"
                >
                  <p className="text-primary/50 font-mono text-[2.1rem] leading-none font-medium tracking-[-0.04em]">
                    {s.n}
                  </p>
                  <div>
                    <h2 className="text-[1.3rem] leading-snug">{s.title}</h2>
                    <p className="text-foreground-muted mt-3.5 leading-relaxed">{s.body}</p>
                    <p className="border-primary/50 bg-tint text-foreground-muted mt-4 rounded-r-lg border-l-2 px-4 py-3 text-[0.9rem]">
                      <b className="text-foreground font-bold">In practice:</b> {s.note}
                    </p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Section tint>
        <SectionHead eyebrow="What stays constant" title="Four products, one engineering standard." />
        <BentoGrid>
          {CONSTANTS.map((c) => (
            <BentoCard
              key={c.k}
              className="lg:col-span-2"
              eyebrow={c.k}
              title={c.title}
              description={c.body}
            />
          ))}
        </BentoGrid>
      </Section>

      <CtaBand
        eyebrow="Contact"
        title="Have a problem that looks like stage one?"
        body="If there is work in education, pharmaceuticals or commerce still being done by hand at your organisation, that is the conversation we are interested in."
        primary={{ href: "/contact", label: "Contact addV" }}
        secondary={{ href: "/products", label: "See the four products" }}
      />
    </>
  );
}
