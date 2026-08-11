"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/**
 * Lenis smooth scrolling.
 *
 * Nothing needs to be synced to it: scroll reveals use Framer Motion's
 * `whileInView`, which reads the native scroll position directly.
 *
 * Lenis eases the scroll but never changes how far a wheel tick travels, so
 * it stays on the right side of the no-scroll-jacking rule. It is disabled
 * outright under `prefers-reduced-motion`.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const lenisRef = React.useRef<Lenis | null>(null);

  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      // Native momentum on touch is already good; intercepting it is the main
      // way smooth-scroll libraries end up feeling broken on a phone.
      syncTouch: false,
    });
    lenisRef.current = lenis;

    let raf = 0;
    const frame = (time: number) => {
      lenis.raf(time);
      raf = window.requestAnimationFrame(frame);
    };
    raf = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  React.useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return <>{children}</>;
}
