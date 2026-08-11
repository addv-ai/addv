"use client";

import * as React from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";

import { cn } from "@/lib/utils";

// useLayoutEffect warns during SSR; fall back to useEffect on the server.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/**
 * Magic UI number ticker.
 *
 * The final value is what gets server-rendered, so the markup is correct
 * without JavaScript and hydration has nothing to disagree about. The zeroing
 * happens in a layout effect — before the browser paints — so there is no
 * flash of the real number first, and it is skipped entirely under reduced
 * motion, where the number just stands still.
 */
export function NumberTicker({
  value,
  pad = 2,
  suffix = "",
  className,
  delay = 0,
}: {
  value: number;
  pad?: number;
  suffix?: string;
  className?: string;
  delay?: number;
}) {
  const ref = React.useRef<HTMLSpanElement | null>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });

  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 34, stiffness: 110 });

  const format = React.useCallback(
    (n: number) => String(Math.round(n)).padStart(pad, "0") + suffix,
    [pad, suffix],
  );

  useIsomorphicLayoutEffect(() => {
    if (reduced) return;
    if (ref.current) ref.current.textContent = format(0);
  }, [reduced, format]);

  React.useEffect(() => {
    if (reduced || !inView) return;
    const t = window.setTimeout(() => motionValue.set(value), delay);
    return () => window.clearTimeout(t);
  }, [inView, value, delay, motionValue, reduced]);

  React.useEffect(() => {
    if (reduced) return;
    return spring.on("change", (latest) => {
      if (ref.current) ref.current.textContent = format(latest);
    });
  }, [spring, format, reduced]);

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      {format(value)}
    </span>
  );
}
