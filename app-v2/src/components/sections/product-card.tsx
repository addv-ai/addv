"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import type { Product } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ProductLogo } from "@/components/brand/product-logo";
import { SpotlightCard } from "@/components/aceternity/spotlight-card";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { proof } = product;

  const inner = (
    <SpotlightCard
      spotlightColor={product.brand}
      className={cn(
        "border-border bg-card flex h-full flex-col rounded-2xl border p-6 sm:p-8",
        "transition-[box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
        "shadow-xs group-hover/pc:shadow-lg",
      )}
    >
      {/* Brand rail — the only brand colour visible at rest is none at all. */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500
                   group-hover/pc:scale-x-100 group-focus-visible/pc:scale-x-100
                   [@media(hover:none)]:scale-x-100"
        style={{ background: product.brand }}
      />

      {/* flex-wrap, or the fixed-width plate plus the badge overflows a 390px card */}
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <ProductLogo logo={product.logo} />
        <Badge tone={product.statusTone}>{product.status}</Badge>
      </div>

      <p
        className="text-foreground-subtle font-mono-label transition-colors duration-400
                   group-hover/pc:text-(--brand) [@media(hover:none)]:text-(--brand)"
      >
        {product.domainLabel}
      </p>

      <h2 className="mt-2.5 text-[1.6rem] leading-tight">{product.name}</h2>
      <p className="text-foreground-muted mt-1.5 text-[1rem] font-semibold">{product.tagline}</p>
      <p className="text-foreground-muted mt-3.5 text-[0.96rem] leading-relaxed">{product.blurb}</p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {product.facts.map((f) => (
          <li
            key={f}
            className="border-border/70 bg-tint text-foreground-muted rounded-full border px-2.5 py-1 font-mono text-[0.62rem]"
          >
            {f}
          </li>
        ))}
      </ul>

      {/* Proof: the number is always visible; the supporting detail expands on
          hover and on keyboard focus, and is open by default on touch. */}
      <div className="border-border/70 mt-6 border-t pt-5">
        <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span
            className={cn(
              "text-foreground font-extrabold tabular-nums transition-colors duration-400",
              "group-hover/pc:text-(--brand) group-focus-visible/pc:text-(--brand)",
              proof.isWord ? "text-[1.35rem] tracking-[-0.03em]" : "text-[2.1rem] tracking-[-0.045em]",
            )}
          >
            {proof.value}
          </span>
          <span className="text-foreground-subtle font-mono-label">{proof.label}</span>
        </p>

        <div
          className="grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,margin] duration-500
                     group-hover/pc:mt-3 group-hover/pc:grid-rows-[1fr] group-hover/pc:opacity-100
                     group-focus-visible/pc:mt-3 group-focus-visible/pc:grid-rows-[1fr]
                     group-focus-visible/pc:opacity-100
                     [@media(hover:none)]:mt-3 [@media(hover:none)]:grid-rows-[1fr]
                     [@media(hover:none)]:opacity-100"
        >
          <div className="overflow-hidden">
            <p className="text-foreground-muted text-[0.91rem] leading-relaxed">{proof.detail}</p>
          </div>
        </div>
      </div>

      <span className="border-border/70 mt-auto flex items-center gap-2 border-t pt-4.5 text-sm font-bold">
        <span
          className="text-primary transition-colors duration-400
                     group-hover/pc:text-(--brand) group-focus-visible/pc:text-(--brand)"
        >
          {product.ctaLabel}
        </span>
        {product.external ? (
          <ArrowUpRight
            aria-hidden
            className="text-primary size-3.5 transition-transform duration-400 group-hover/pc:translate-x-1
                       group-hover/pc:-translate-y-0.5 group-hover/pc:text-(--brand)"
          />
        ) : (
          <ArrowRight
            aria-hidden
            className="text-primary size-3.5 transition-transform duration-400
                       group-hover/pc:translate-x-1 group-hover/pc:text-(--brand)"
          />
        )}
        <span className="text-foreground-subtle ml-auto font-mono text-[0.58rem] tracking-[0.1em] uppercase">
          {product.ctaMeta}
        </span>
      </span>
    </SpotlightCard>
  );

  const shared = {
    id: product.id,
    // h-full so cards in a row match height regardless of copy length.
    //
    // The hover/focus lift lives here rather than on the card inside, because
    // the focus outline is painted on this element: if only the child moved,
    // the outline would sit six pixels below the card it is meant to ring.
    className: cn(
      "group/pc block h-full scroll-mt-32 rounded-2xl",
      "transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
      "motion-safe:hover:-translate-y-1.5 motion-safe:focus-visible:-translate-y-1.5",
    ),
    style: { ["--brand" as string]: product.brand },
    "data-domain": product.domain,
    "data-index": index,
  };

  // The whole card is one link.
  return product.external ? (
    <a
      {...shared}
      href={product.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${product.name} — ${product.tagline} Opens ${new URL(product.href).hostname} in a new tab.`}
    >
      {inner}
    </a>
  ) : (
    <Link
      {...shared}
      href={product.href}
      aria-label={`${product.name} — ${product.tagline} Opens the contact page.`}
    >
      {inner}
    </Link>
  );
}
