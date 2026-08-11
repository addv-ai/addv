import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { CONTACTS, SITE } from "@/lib/content";
import { SpotlightCard } from "@/components/aceternity/spotlight-card";
import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs, Container, CtaBand, Eyebrow, PageHeader, Section, SectionHead } from "@/components/shell/section";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact addV Innovations in Hyderabad, India. One address for the company, plus the direct destination for each product.",
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs page="Contact" />
      <PageHeader
        eyebrow="Get in touch"
        title="One company. One inbox that reaches it."
        lede={
          <>
            <a href={`mailto:${SITE.email}`} className="text-primary font-semibold hover:underline">
              {SITE.email}
            </a>{" "}
            reaches addV Innovations for anything — partnerships, pilots, press or product questions.
            Where a product has its own destination, it is listed below.
          </>
        }
      />

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <Container>
          <div className="grid items-start gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
            <Reveal>
              <SpotlightCard className="border-border from-primary/[0.07] via-card to-card rounded-2xl border bg-linear-to-br p-8 sm:p-10">
                <Eyebrow>The company</Eyebrow>
                <h2 className="text-[1.6rem] leading-tight">{SITE.name}</h2>
                <p className="text-foreground-muted mt-4 leading-relaxed">
                  A technology company building AI-powered products across education, pharmaceuticals
                  and commerce. Each product launches as its own brand; addV is the company behind
                  them.
                </p>

                <address className="border-border mt-7 grid gap-5 border-t pt-6 not-italic">
                  <div>
                    <p className="text-foreground-subtle font-mono-label mb-1.5">General enquiries</p>
                    <p className="font-semibold">
                      <a href={`mailto:${SITE.email}`} className="text-primary hover:underline">
                        {SITE.email}
                      </a>
                    </p>
                  </div>
                  <div>
                    <p className="text-foreground-subtle font-mono-label mb-1.5">Based in</p>
                    <p className="font-semibold">{SITE.city}</p>
                  </div>
                  <div>
                    <p className="text-foreground-subtle font-mono-label mb-1.5">Website</p>
                    <p className="font-semibold">
                      <Link href="/" className="text-primary hover:underline">
                        addv.ai
                      </Link>
                    </p>
                  </div>
                </address>
              </SpotlightCard>
            </Reveal>

            <div>
              <Eyebrow>By product</Eyebrow>
              <Reveal stagger={0.07} className="grid gap-3">
                {CONTACTS.map((c) => {
                  const Icon = c.external ? ArrowUpRight : ArrowRight;
                  return (
                    <a
                      key={c.id}
                      href={c.href}
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group/contact rounded-2xl transition-transform duration-500
                                 ease-[cubic-bezier(0.22,0.61,0.36,1)]
                                 motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1"
                      style={{ ["--brand" as string]: c.brand }}
                    >
                      <SpotlightCard
                        spotlightColor={c.brand}
                        className="border-border bg-card grid grid-cols-[1fr_auto] items-center gap-4 rounded-2xl
                                   border p-5 transition-[box-shadow,border-color] duration-500
                                   group-hover/contact:border-(--brand)/50 group-hover/contact:shadow-lg"
                      >
                        <span className="min-w-0">
                          <span className="text-foreground-subtle font-mono-label block">{c.k}</span>
                          <span className="mt-1.5 block text-[1.05rem] font-bold tracking-[-0.02em] break-words">
                            {c.v}
                          </span>
                          <span className="text-foreground-muted mt-1.5 block text-[0.89rem] leading-relaxed">
                            {c.d}
                          </span>
                        </span>
                        <span
                          aria-hidden
                          className="bg-tint text-primary grid size-10 shrink-0 place-items-center rounded-full
                                     transition-[transform,background-color,color] duration-400
                                     group-hover/contact:translate-x-1
                                     group-hover/contact:bg-(--brand) group-hover/contact:text-white"
                        >
                          <Icon className="size-4" />
                        </span>
                      </SpotlightCard>
                    </a>
                  );
                })}
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <Section tint>
        <SectionHead eyebrow="Before you write" title="Two things worth knowing." />
        <BentoGrid>
          <BentoCard
            className="lg:col-span-3"
            eyebrow="Products"
            title="The four products, in detail"
            description="What each one does, who it is for and where it currently stands — before you decide which conversation you want."
            href="/products"
            cta="Open the portfolio"
          />
          <BentoCard
            className="lg:col-span-3"
            eyebrow="Fit"
            title="How we take on work"
            description="Five stages, starting from a task somebody is doing by hand today. If that describes your problem, it is the right conversation."
            href="/approach"
            cta="Read the approach"
          />
        </BentoGrid>
      </Section>

      <CtaBand
        eyebrow={SITE.name}
        title={SITE.tagline}
        body={`${SITE.city}. Building across education, pharmaceuticals and commerce.`}
        primary={{ href: `mailto:${SITE.email}`, label: SITE.email }}
        secondary={{ href: "/", label: "Back to home" }}
      />
    </>
  );
}
