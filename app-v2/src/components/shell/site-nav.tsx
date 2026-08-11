"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { ArrowRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "next-themes";

import { NAV } from "@/lib/content";
import { cn } from "@/lib/utils";
import { useHydrated } from "@/lib/use-hydrated";
import { Button } from "@/components/ui/button";
import { AddvLockup } from "@/components/brand/logo";

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const hydrated = useHydrated();

  const isDark = resolvedTheme === "dark";

  return (
    <Button
      variant="outline"
      size="icon"
      type="button"
      // Before hydration we don't know the resolved theme; keep the control
      // labelled generically rather than announcing the wrong direction.
      aria-label={!hydrated ? "Toggle theme" : isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={hydrated ? isDark : undefined}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="border-border/80"
    >
      <Sun className="size-4 scale-100 rotate-0 transition-transform duration-500 dark:scale-0 dark:-rotate-90" aria-hidden />
      <Moon className="absolute size-4 scale-0 rotate-90 transition-transform duration-500 dark:scale-100 dark:rotate-0" aria-hidden />
    </Button>
  );
}

export function SiteNav() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setScrolled(v > 0.002);
  });

  // The drawer closes from its own links' onClick rather than by watching
  // `pathname` in an effect — the click is the actual event, and reacting to
  // the derived route change costs an extra render.
  const closeDrawer = React.useCallback(() => setOpen(false), []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500",
        scrolled
          ? "glass border-border/70 border-b shadow-sm"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-18 w-full max-w-[1200px] items-center gap-5 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          aria-label="addV Innovations — home"
          className="mr-auto rounded-lg"
        >
          <AddvLockup priority />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const current = isCurrent(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "relative rounded-lg px-3.5 py-2 text-[0.92rem] font-semibold transition-colors duration-200",
                  current ? "text-foreground" : "text-foreground-muted hover:text-foreground",
                )}
              >
                {item.label}
                {current ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="bg-primary absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : (
                  <span className="bg-primary absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full transition-transform duration-300 hover:scale-x-100" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <Link href="/contact">
              Get in touch
              <ArrowRight aria-hidden />
            </Link>
          </Button>

          {/* Mobile drawer */}
          <Dialog.Root open={open} onOpenChange={setOpen}>
            <Dialog.Trigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu className="size-4" aria-hidden />
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              {/* Solid scrim, no backdrop-filter — glass is reserved for the
                  nav bar itself; stacking a second blurred layer over it costs
                  paint and muddies contrast. */}
              <Dialog.Overlay className="fixed inset-0 z-50 bg-neutral-950/60 data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in" />
              <Dialog.Content
                className="bg-background fixed inset-y-0 right-0 z-50 flex w-[min(21rem,88vw)] flex-col gap-2 p-6
                           shadow-2xl data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right
                           data-[state=open]:animate-in data-[state=open]:slide-in-from-right duration-400"
              >
                <div className="mb-4 flex items-center justify-between">
                  <Dialog.Title className="font-mono-label text-foreground-subtle">Menu</Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Site navigation for addV Innovations
                  </Dialog.Description>
                  <Dialog.Close asChild>
                    <Button variant="outline" size="icon" aria-label="Close menu">
                      <X className="size-4" aria-hidden />
                    </Button>
                  </Dialog.Close>
                </div>

                {NAV.map((item) => {
                  const current = isCurrent(pathname, item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeDrawer}
                      aria-current={current ? "page" : undefined}
                      className={cn(
                        "border-border/70 border-b py-3.5 text-lg font-semibold transition-colors",
                        current ? "text-primary" : "text-foreground-muted hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                <Button asChild className="mt-6 w-full">
                  <Link href="/contact" onClick={closeDrawer}>
                    Get in touch
                    <ArrowRight aria-hidden />
                  </Link>
                </Button>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>

      {/* Scroll-progress rail */}
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="from-primary/70 via-primary to-primary/60 absolute inset-x-0 bottom-0 h-0.5 origin-left bg-linear-to-r"
      />
    </header>
  );
}
