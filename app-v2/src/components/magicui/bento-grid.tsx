import * as React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { SpotlightCard } from "@/components/aceternity/spotlight-card";

export function BentoGrid({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6", className)}>{children}</div>
  );
}

export function BentoCard({
  eyebrow,
  title,
  description,
  href,
  cta,
  className,
  children,
  accent = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  cta?: string;
  className?: string;
  children?: React.ReactNode;
  accent?: boolean;
}) {
  const body = (
    <SpotlightCard
      className={cn(
        "border-border flex h-full flex-col gap-3 rounded-2xl border p-7",
        "transition-[box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
        "shadow-xs",
        href && "group-hover/card:border-primary/40 group-hover/card:shadow-lg",
        accent
          ? "from-primary/[0.07] via-card to-card bg-linear-to-br"
          : "bg-card",
      )}
    >
      {eyebrow ? <p className="text-primary font-mono-label">{eyebrow}</p> : null}
      <h3 className="text-[1.18rem] leading-snug">{title}</h3>
      {description ? <p className="text-foreground-muted text-[0.95rem] leading-relaxed">{description}</p> : null}
      {children}
      {cta ? (
        <span className="text-primary mt-auto inline-flex items-center gap-2 pt-3 text-sm font-bold">
          {cta}
          <ArrowRight
            className="size-3.5 transition-transform duration-400 group-hover/card:translate-x-1"
            aria-hidden
          />
        </span>
      ) : null}
    </SpotlightCard>
  );

  if (!href) return <div className={cn("group/card", className)}>{body}</div>;

  return (
    // The lift sits on the link, not the card: this element owns the focus
    // outline, so moving only the child would leave the outline behind.
    <Link
      href={href}
      className={cn(
        "group/card rounded-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
        "motion-safe:hover:-translate-y-1 motion-safe:focus-visible:-translate-y-1",
        className,
      )}
    >
      {body}
    </Link>
  );
}
