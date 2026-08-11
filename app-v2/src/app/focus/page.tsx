import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { DOMAINS } from "@/lib/content";
import { Reveal } from "@/components/motion/reveal";
import { Breadcrumbs, Container, CtaBand, Eyebrow, PageHeader } from "@/components/shell/section";

export const metadata: Metadata = {
  title: "Focus domains",
  description:
    "The three domains addV Innovations builds in: education, pharmaceuticals and commerce — and which product serves each.",
};

export default function FocusPage() {
  return (
    <>
      <Breadcrumbs page="Focus" />
      <PageHeader
        eyebrow="Where we build"
        title="Three domains, chosen for the same reason."
        lede="In each one, the work that matters is still being done by hand — a student estimating their study hours, an analyst reading inspection reports one at a time, a shop owner taking orders over WhatsApp. That gap is the brief."
      />

      <section className="pb-20 sm:pb-24 lg:pb-28">
        <Container>
          {DOMAINS.map((d, i) => (
            <Reveal
              key={d.id}
              as="article"
              priority={i === 0}
              // No scroll-mt here: the anchor target is the inner div that
              // carries the id, and that is where the offset has to land.
              className={`grid gap-8 py-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16 lg:py-16 ${
                i > 0 ? "border-border/70 border-t" : "pt-0"
              }`}
            >
              <div id={d.id} className="scroll-mt-32">
                <Eyebrow>Domain {d.index}</Eyebrow>
                <h2 className="text-[clamp(1.6rem,2.8vw,2.15rem)] leading-tight">{d.title}</h2>
                <p className="text-foreground-muted mt-4 text-[1.02rem] leading-relaxed">{d.lede}</p>

                <dl className="border-border mt-7 grid overflow-hidden rounded-xl border">
                  {d.kv.map((row, j) => (
                    <div
                      key={row.k}
                      className={`bg-card flex flex-wrap gap-x-4 gap-y-1.5 px-4 py-3.5 text-[0.92rem] ${
                        j > 0 ? "border-border/70 border-t" : ""
                      }`}
                    >
                      <dt className="text-foreground-subtle min-w-30 shrink-0 self-center font-mono text-[0.62rem] tracking-[0.13em] uppercase">
                        {row.k}
                      </dt>
                      <dd className="font-semibold">
                        {"href" in row && row.href ? (
                          <a
                            href={row.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline"
                          >
                            {row.v}
                          </a>
                        ) : (
                          row.v
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                {d.body.map((para) => (
                  <p key={para.slice(0, 40)} className="text-foreground-muted mt-4 leading-relaxed first:mt-0">
                    {para}
                  </p>
                ))}
                <div className="mt-6 grid gap-2">
                  {d.links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="text-primary group inline-flex w-fit items-center gap-2 font-semibold hover:underline"
                    >
                      {l.label}
                      <ArrowRight
                        aria-hidden
                        className="size-3.5 transition-transform group-hover:translate-x-1"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>

      <CtaBand
        eyebrow="Method"
        title="Different domains. One way of working."
        body="A wristband and a regulatory search engine have almost nothing in common — except how they got built. Five stages, same order, every time."
        primary={{ href: "/approach", label: "Read the approach" }}
        secondary={{ href: "/products", label: "See all four products" }}
      />
    </>
  );
}
