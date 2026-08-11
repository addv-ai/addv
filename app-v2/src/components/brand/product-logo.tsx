import Image from "next/image";

import type { Product } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * A product's logo, on its plate.
 *
 * Two of the four products ship a real logo file; the other two are set as type
 * because no mark exists for them, and inventing one would put a fake logo on
 * the site. Rawen's mark is white on navy, so it keeps a navy plate in both
 * themes while the dark-ink marks keep the light one.
 *
 * That branching used to be written out twice — once for the product cards and
 * once for the homepage strip — which meant the plate tokens had to be changed
 * in two places to stay in step.
 */

const SIZE = {
  /** Product cards: fluid height, a little larger from the sm breakpoint up. */
  card: {
    plate: "min-h-20 w-44 max-w-full sm:min-h-21 sm:w-49",
    typePad: "gap-1 px-4 py-3.5",
    imagePad: "px-3.5 py-2.5",
    title: "text-[1.16rem]",
    sub: "text-[0.53rem] tracking-[0.19em]",
    sizes: "196px",
  },
  /** Homepage marquee: fixed height, so the scrolling row cannot jitter. */
  strip: {
    plate: "h-20 w-44 shrink-0",
    typePad: "gap-0.5 px-4 py-3",
    imagePad: "px-4 py-3",
    title: "text-[0.95rem]",
    sub: "text-[0.48rem] tracking-[0.18em]",
    sizes: "176px",
  },
} as const;

export function ProductLogo({
  logo,
  size = "card",
  className,
}: {
  logo: Product["logo"];
  size?: keyof typeof SIZE;
  className?: string;
}) {
  const s = SIZE[size];

  if (logo.kind === "type") {
    return (
      <span
        className={cn(
          "bg-plate border-plate-border grid place-items-center rounded-xl border text-center",
          s.plate,
          s.typePad,
          className,
        )}
      >
        <b className={cn("text-plate-ink leading-none font-extrabold tracking-[-0.04em]", s.title)}>
          {logo.title}
        </b>
        <span className={cn("text-plate-ink-sub font-mono uppercase", s.sub)}>{logo.sub}</span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "grid place-items-center rounded-xl border",
        s.plate,
        s.imagePad,
        logo.plate === "navy" ? "border-plate-navy bg-plate-navy" : "bg-plate border-plate-border",
        className,
      )}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className="h-auto w-full"
        sizes={s.sizes}
      />
    </span>
  );
}
