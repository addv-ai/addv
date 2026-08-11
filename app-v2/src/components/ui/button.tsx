import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden",
    "rounded-full text-sm font-bold whitespace-nowrap",
    "transition-[transform,box-shadow,background-color,border-color,color] duration-300",
    "ease-[cubic-bezier(0.22,0.61,0.36,1)]",
    // No `outline-none` + ring here. High Contrast Mode drops box-shadow, and a
    // ring is a box-shadow, so that combination leaves keyboard users with no
    // focus indicator at all. The real outline from globals.css applies instead.
    "disabled:pointer-events-none disabled:opacity-50",
    "motion-safe:hover:-translate-y-0.5 active:translate-y-0",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ],
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-xs hover:shadow-accent",
        outline:
          "border border-border bg-background/60 text-foreground hover:border-accent/60 hover:bg-accent-subtle hover:text-accent",
        ghost: "text-foreground hover:bg-muted",
        onDark:
          "border border-white/25 text-white/90 hover:border-white/50 hover:bg-white/10 hover:text-white",
        light: "bg-white text-neutral-950 hover:shadow-[0_12px_30px_-10px_rgba(0,0,0,0.55)]",
      },
      size: {
        default: "h-11 px-6 has-[>svg]:pl-6 has-[>svg]:pr-5",
        sm: "h-9 gap-1.5 px-4 text-[0.82rem]",
        lg: "h-12 px-7 text-[0.95rem]",
        icon: "size-10 rounded-full",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
);

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
