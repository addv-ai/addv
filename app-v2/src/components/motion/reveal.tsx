"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "motion/react";

import { cn } from "@/lib/utils";

/**
 * Scroll reveal.
 *
 * A one-shot entrance, so it uses Framer Motion's `whileInView` rather than a
 * scroll-timeline library.
 *
 * `whileInView` also cannot strand content: the element is rendered, the
 * animation just plays late. The earlier hand-rolled IntersectionObserver
 * could leave a section at opacity 0 permanently when a fast scroll outran it.
 *
 * Never use this above the fold — hero content must be painted immediately or
 * it delays LCP.
 */

const EASE = [0.22, 0.61, 0.36, 1] as const;

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

export function Reveal({
  children,
  className,
  delay = 0,
  stagger,
  priority = false,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** When set, direct children animate in sequence instead of the wrapper. */
  stagger?: number;
  /**
   * For a block that may sit in the initial viewport.
   *
   * Falls back to the CSS `.rise` utility, which animates transform only. An
   * opacity-gated element is not "painted" until the animation runs, so a
   * reveal on the first block below a short page header pushes LCP roughly
   * two seconds past FCP — measured on /approach before this existed.
   */
  priority?: boolean;
  as?: "div" | "article" | "section" | "ul";
}) {
  const reduced = useReducedMotion();
  const Comp = motion[as];

  if (reduced || priority) {
    const Plain = as;
    return <Plain className={cn(!reduced && priority && "rise", className)}>{children}</Plain>;
  }

  if (stagger != null) {
    return (
      <Comp
        className={cn(className)}
        variants={{
          hidden: {},
          show: { transition: { delayChildren: delay + 0.06, staggerChildren: stagger } },
        }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        {React.Children.map(children, (child, i) => (
          <motion.div key={i} variants={item}>
            {child}
          </motion.div>
        ))}
      </Comp>
    );
  }

  return (
    <Comp
      className={cn(className)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}
