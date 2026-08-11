import { BentoCard, BentoGrid } from "@/components/magicui/bento-grid";
import { Reveal } from "@/components/motion/reveal";
import { Hero } from "@/components/sections/hero";
import { StatsRow } from "@/components/sections/stats";
import { CapabilityMarquee } from "@/components/sections/capability-marquee";
import { CtaBand, Section, SectionHead } from "@/components/shell/section";

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* --------------------------------------------------------- stats -- */}
      <Section className="pt-14 pb-14 sm:pt-16 sm:pb-16 lg:pt-20 lg:pb-20">
        <StatsRow />
      </Section>

      {/* ------------------------------------------------------- marquee -- */}
      <section className="border-border/70 overflow-hidden border-y py-11">
        <Reveal>
          <p className="text-foreground-subtle font-mono-label mb-7 text-center">
            Four products · three domains · one engineering standard
          </p>
          <CapabilityMarquee />
        </Reveal>
      </section>

      {/* --------------------------------------------------------- bento -- */}
      <Section>
        <SectionHead
          eyebrow="The parent company"
          title="A studio structure, with real brands on the other end."
          lede="addV Innovations is the company behind each product. The engineering, design and infrastructure are shared. The brands are not — every product gets its own name, its own site and its own audience."
        />

        <BentoGrid>
          <BentoCard
            className="lg:col-span-4"
            accent
            eyebrow="Structure"
            title="One company. Multiple innovations."
            description="Rather than bundling everything under a single umbrella product, addV runs each idea as a standalone brand. Rawen sells to students, 483 Lens sells to regulatory teams, Stylezion sells to shoppers — three different audiences that would never share a homepage."
          >
            <ul className="mt-1 grid gap-2.5">
              {[
                "Shared engineering, design system and infrastructure.",
                "Independent brand, domain and go-to-market per product.",
                "Internal tools built for the same standard as shipped ones.",
              ].map((item) => (
                <li key={item} className="text-foreground-muted flex gap-2.5 text-[0.93rem]">
                  <span aria-hidden className="bg-accent/50 mt-2.5 size-1 shrink-0 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </BentoCard>

          <BentoCard
            className="lg:col-span-2"
            eyebrow="Base"
            title="Hyderabad, India"
            description="Designed and built in Hyderabad. Rawen ships from here; 483 Lens serves regulatory teams working with US FDA data."
            href="/contact"
            cta="Get in touch"
          />

          <BentoCard
            className="lg:col-span-2"
            eyebrow="Domain 01"
            title="Education"
            description="Hardware and software that make a study habit measurable instead of self-reported."
            href="/focus#education"
            cta="Rawen"
          />
          <BentoCard
            className="lg:col-span-2"
            eyebrow="Domain 02"
            title="Pharmaceuticals"
            description="Regulatory intelligence and document drafting, grounded in the public enforcement record."
            href="/focus#pharma"
            cta="483 Lens · DMFs and Dossiers"
          />
          <BentoCard
            className="lg:col-span-2"
            eyebrow="Domain 03"
            title="Commerce"
            description="Storefronts for independent Indian retailers, built to sell over the channels they already use."
            href="/focus#commerce"
            cta="Stylezion"
          />

          <BentoCard
            className="lg:col-span-3"
            eyebrow="Method"
            title="How an idea becomes a product"
            description="Five stages, from the first observed problem through to running the thing in public under its own name."
            href="/approach"
            cta="Read the approach"
          />
          <BentoCard
            className="lg:col-span-3"
            eyebrow="Portfolio"
            title="Four products, in detail"
            description="What each product does, who it is for, and where it currently stands — filtered by domain."
            href="/products"
            cta="Open the portfolio"
          />
        </BentoGrid>
      </Section>

      <CtaBand
        eyebrow="Contact"
        title="Building something in education, pharma or commerce?"
        body="Whether it is a product partnership, a pilot of 483 Lens, or early access to Rawen — one email reaches us."
        primary={{ href: "/contact", label: "Contact addV" }}
        secondary={{ href: "/products", label: "Browse the products" }}
      />
    </>
  );
}
