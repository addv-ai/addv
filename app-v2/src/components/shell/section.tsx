import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12", className)}>{children}</div>
  );
}

export function Section({
  className,
  tint,
  children,
  id,
}: {
  className?: string;
  tint?: boolean;
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-20 sm:py-24 lg:py-28", tint && "bg-tint", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({
  className,
  children,
  tone = "default",
}: {
  className?: string;
  children: React.ReactNode;
  /** `onDark` lifts the accent for the near-black CTA band. */
  tone?: "default" | "onDark";
}) {
  return (
    <p
      className={cn(
        "font-mono-label mb-4 flex items-center gap-2.5",
        tone === "onDark" ? "text-sky-300" : "text-primary",
        className,
      )}
    >
      <span aria-hidden className="bg-current inline-block h-px w-6 opacity-60" />
      {children}
    </p>
  );
}

export function SectionHead({
  eyebrow,
  title,
  lede,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={cn("mb-12 max-w-[64ch] lg:mb-16", className)}>
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <h2 className="text-[clamp(1.95rem,3.6vw,2.85rem)] leading-[1.08]">{title}</h2>
      {lede ? <p className="text-foreground-muted mt-5 text-[1.05rem] leading-relaxed">{lede}</p> : null}
    </Reveal>
  );
}

export function Breadcrumbs({ page }: { page: string }) {
  return (
    <nav aria-label="Breadcrumb" className="pt-6">
      <Container>
        <ol className="text-foreground-subtle flex flex-wrap items-center gap-2.5 font-mono text-[0.66rem] tracking-[0.1em] uppercase">
          <li>
            <Link href="/" className="hover:text-primary hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden className="text-border">
            /
          </li>
          <li>
            <span aria-current="page" className="text-foreground-muted">
              {page}
            </span>
          </li>
        </ol>
      </Container>
    </nav>
  );
}

export function PageHeader({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede: React.ReactNode;
}) {
  return (
    // Above the fold on every inner page, so it uses the CSS-only entrance
    // rather than a scroll reveal — the h1 is usually the LCP element and must
    // not wait for JavaScript to become visible.
    <div className="pt-10 pb-14 sm:pt-12 lg:pb-16">
      <Container>
        <div className="max-w-[68ch]">
          <Eyebrow className="rise">{eyebrow}</Eyebrow>
          <h1 className="rise rise-1 text-[clamp(2.2rem,4.8vw,3.4rem)] leading-[1.05]">{title}</h1>
          <p className="text-foreground-muted rise rise-2 mt-6 text-[1.06rem] leading-relaxed">{lede}</p>
        </div>
      </Container>
    </div>
  );
}

export function CtaBand({
  eyebrow,
  title,
  body,
  primary,
  secondary,
}: {
  eyebrow: string;
  title: React.ReactNode;
  body: React.ReactNode;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
}) {
  return (
    <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
      <div aria-hidden className="cta-band absolute inset-0 -z-10" />
      <Container>
        <Reveal className="max-w-[58ch]">
          <Eyebrow tone="onDark">{eyebrow}</Eyebrow>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.7rem)] leading-[1.08] text-white">{title}</h2>
          <p className="mt-5 text-[1.02rem] leading-relaxed text-slate-300">{body}</p>
          <div className="mt-9 flex flex-wrap gap-3.5">
            <Button asChild variant="light">
              <Link href={primary.href}>
                {primary.label}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="onDark">
              <Link href={secondary.href}>{secondary.label}</Link>
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
