"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Aceternity-style pointer spotlight.
 *
 * Tracks the pointer into two CSS custom properties and paints a radial
 * highlight from them. Writing to CSS vars rather than React state keeps the
 * whole interaction off the render path — no re-render per mousemove.
 *
 * The glow is opacity-0 until hover, so it costs nothing at rest, and it is
 * skipped entirely on coarse pointers where there is no hover to track.
 */
export function SpotlightCard({
  children,
  className,
  // `--accent`, not `--primary`: the latter is declared inside `@theme` for
  // class generation only, so `var(--primary)` resolves to nothing, which makes
  // `--spot-color` invalid and drops the gradient that reads it entirely.
  spotlightColor = "var(--accent)",
  spotlightSize = 340,
  as: Tag = "div",
  style,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  spotlightSize?: number;
  as?: React.ElementType;
}) {
  const ref = React.useRef<HTMLElement | null>(null);

  const onPointerMove = React.useCallback((e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || e.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <Tag
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn("group/spot relative overflow-hidden", className)}
      // `style` is pulled out of `props` and merged rather than spread, or a
      // caller passing any style at all replaces these two declarations and the
      // spotlight stops painting. That is exactly what the product cards did.
      style={
        {
          "--spot-color": spotlightColor,
          "--spot-size": `${spotlightSize}px`,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500
                   group-hover/spot:opacity-100 group-focus-visible/spot:opacity-100
                   motion-reduce:transition-none"
        style={{
          background:
            "radial-gradient(var(--spot-size) circle at var(--spot-x, 50%) var(--spot-y, 0px), color-mix(in oklab, var(--spot-color) 16%, transparent), transparent 68%)",
        }}
      />
      {children}
    </Tag>
  );
}
