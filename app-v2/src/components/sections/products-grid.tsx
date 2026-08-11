"use client";

import * as React from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";

import { DOMAIN_FILTERS, PRODUCTS } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/sections/product-card";

type FilterId = (typeof DOMAIN_FILTERS)[number]["id"];

export function ProductsGrid() {
  const [filter, setFilter] = React.useState<FilterId>("all");
  const reduced = useReducedMotion();

  const shown = React.useMemo(
    () => (filter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.domain === filter)),
    [filter],
  );

  // A deep link (/products/#dmf) must win over the filter, or the anchor
  // scrolls to a card that has been filtered out.
  React.useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product) return;
    // No setFilter here: this runs once on mount, when the filter is already
    // "all", so every card is present for the anchor to land on.
    const t = window.setTimeout(() => {
      const el = document.getElementById(id);
      el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      el?.focus({ preventScroll: true });
    }, 120);
    return () => window.clearTimeout(t);
  }, [reduced]);

  const label = filter === "all" ? "all domains" : filter;

  return (
    <>
      <div className="border-border/70 mb-8 flex flex-wrap items-center gap-2.5 border-b pb-6">
        <span id="filter-label" className="text-foreground-subtle font-mono-label mr-1.5">
          Filter by domain
        </span>

        <LayoutGroup id="product-filter">
          {DOMAIN_FILTERS.map((f) => {
            const isOn = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={isOn}
                aria-describedby="filter-label"
                onClick={() => setFilter(f.id)}
                className={cn(
                  "relative rounded-full border px-4 py-2 text-[0.88rem] font-semibold",
                  "transition-colors duration-300",
                  isOn
                    ? "border-primary text-primary-foreground"
                    : "border-border text-foreground-muted hover:border-primary/50 hover:text-primary",
                )}
              >
                {isOn ? (
                  <motion.span
                    layoutId="filter-pill"
                    className="bg-primary absolute inset-0 -z-10 rounded-full"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                ) : null}
                {f.label}
              </button>
            );
          })}
        </LayoutGroup>

        <span className="text-foreground-subtle ml-auto font-mono text-[0.66rem] tracking-[0.1em] uppercase">
          {shown.length} {shown.length === 1 ? "product" : "products"}
        </span>
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {shown.length} {shown.length === 1 ? "product" : "products"} in {label}.
      </p>

      <motion.div layout className="grid gap-5 lg:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((product, i) => (
            <motion.div
              key={product.id}
              layout
              className="h-full"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: reduced ? 0 : 0.32, ease: [0.22, 0.61, 0.36, 1] }}
            >
              <ProductCard product={product} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
