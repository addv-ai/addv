"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Magic UI marquee.
 *
 * Renders `repeat` copies of the children so the loop is seamless, and pauses
 * on hover. `aria-hidden` on the duplicate copies keeps screen readers from
 * hearing the same list four times; the first copy stays in the a11y tree.
 */
export function Marquee({
  children,
  className,
  reverse = false,
  pauseOnHover = true,
  repeat = 4,
  duration = "42s",
  gap = "2.5rem",
}: {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  pauseOnHover?: boolean;
  repeat?: number;
  duration?: string;
  gap?: string;
}) {
  return (
    <div
      className={cn("group flex w-full flex-row overflow-hidden", className)}
      style={
        {
          "--marquee-duration": duration,
          "--marquee-gap": gap,
          gap,
        } as React.CSSProperties
      }
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0 || undefined}
          className={cn(
            "flex shrink-0 flex-row items-center justify-around [gap:var(--marquee-gap)]",
            reverse ? "motion-safe:animate-marquee-reverse" : "motion-safe:animate-marquee",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  );
}
