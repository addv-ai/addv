import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { SITE } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { AddvLogo } from "@/components/brand/logo";
import { Container } from "@/components/shell/section";

/**
 * Hero — presentational only.
 *
 * Nothing here is interactive except the two buttons. The previous version put
 * a hoverable, clickable portfolio graphic above the fold; this one shows the
 * logo and gets out of the way.
 *
 * The backdrop is a flat surface and one soft accent bloom — no grid, no
 * animated aurora, no particle field. Entrance is CSS transform only, so the
 * copy is painted at first paint and LCP is not gated on JavaScript.
 */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      {/*
       * Backdrop: the surface the logo dissolves into, plus one soft bloom.
       *
       * Both official logo renditions are opaque, so the surface has to equal
       * the ground of whichever one the theme renders — see --hero-surface.
       * The bloom stops short of the logo for the same reason. A hairline grid
       * used to sit here too; it is gone because a flat field reads better
       * behind centred content, not because of the artwork.
       */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-hero-surface absolute inset-0" />
        {/* The bloom is confined to the band above the logo. Any overlap tints
            the page around the artwork and outlines its opaque edge. */}
        <div className="hero-bloom absolute inset-x-0 top-0 h-[104px] sm:h-[120px]" />
      </div>

      <Container className="pt-14 pb-20 text-center sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
        {/* The artwork is trimmed to its ink, so these are true optical gaps —
            no longer discounted for margin baked into the file. */}
        <p className="rise text-foreground-subtle font-mono-label mb-7 sm:mb-8">{SITE.city}</p>

        {/* The official logo. Decorative — the h1 carries the name, so it is
            not announced twice. Sized by height: it is a portrait lockup. */}
        <div className="rise rise-1 flex justify-center">
          <AddvLogo alt="" priority ink="clamp(8.5rem,13vw,11rem)" sizes="(max-width: 640px) 240px, 320px" />
        </div>

        <h1 className="rise rise-2 mx-auto mt-10 max-w-[19ch] text-[clamp(1.9rem,4vw,3rem)] leading-[1.1] sm:mt-12">
          One company.{" "}
          <span className="text-foreground-muted font-normal">Multiple innovations.</span>
        </h1>

        {/* No text-balance here — balancing is for headings. On a five-line
            paragraph it produces uneven measures; the base rule's `pretty` is
            the right setting for body copy. */}
        <p className="text-foreground-muted rise rise-3 mx-auto mt-5 max-w-[54ch] text-[1.05rem] leading-relaxed">
          addV Innovations builds AI-powered products across education, pharmaceuticals and commerce.
          Each one launches as its own brand, with its own users and its own name above the door.
        </p>

        {/* Wider gap here than anywhere above it: the name, headline and lede
            are one block, and the actions are a separate one.

            Full-width and stacked on a phone — two centred pills of different
            widths read as ragged. */}
        <div className="rise rise-4 mx-auto mt-11 flex max-w-xs flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/products">
              See the products
              <ArrowRight aria-hidden />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full sm:w-auto">
            <Link href="/approach">How we build</Link>
          </Button>
        </div>

        <p className="text-foreground-subtle rise rise-4 mt-7 inline-flex items-center gap-2.5 font-mono text-[0.68rem] tracking-[0.12em] uppercase">
          <span aria-hidden className="size-1.5 rounded-full bg-emerald-500" />
          Three products live · one in development
        </p>
      </Container>

      {/* Fades into the next band rather than butting against it. */}
      <div aria-hidden className="hairline h-px" />
    </section>
  );
}
