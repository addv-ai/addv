import Image from "next/image";

import { cn } from "@/lib/utils";

/**
 * The official addV Innovations logo, used exactly as supplied.
 *
 * Two renditions ship in `public/branding/`, and NEITHER has transparency —
 * both are fully opaque, so each one only disappears against a background that
 * matches its own ground:
 *
 *   addv-logo.jpeg  1024x1024, ground rgb(252,252,254)  → the light theme
 *   addv-logo.png    293x375,  ground rgb(0,0,0)        → the dark theme
 *
 * So the theme picks the rendition. That keeps both files untouched and means
 * no plate, no matched page surface and no edge showing in either theme.
 *
 * They are framed differently too: the PNG is trimmed to its ink, the JPEG
 * carries about 42% of its height as margin. Callers therefore ask for an INK
 * height via `ink`, and each rendition converts that to its own box height —
 * otherwise the mark would jump size when the theme changed.
 */

const LIGHT = { src: "/branding/addv-logo.jpeg", w: 1024, h: 1024 };
const DARK = { src: "/branding/addv-logo.png", w: 293, h: 375 };

/*
 * Measured from the files themselves.
 *
 * The PNG is trimmed to its ink, so it defines the lockup's true aspect. The
 * JPEG frames the same lockup inside a square with blank margin: its ink runs
 * from y=160 to y=752 of 1024, i.e. 57.8% of the height starting 15.6% down.
 */
const INK_ASPECT = DARK.w / DARK.h; // 0.7813
const JPEG_INK_H = 592 / 1024; // 0.5781
const JPEG_INK_TOP = 160 / 1024; // 0.1563

export function AddvLogo({
  ink = "2.5rem",
  className,
  sizes = "160px",
  priority = false,
  alt = "addV Innovations",
  on = "theme",
}: {
  /** Height of the visible mark, any CSS length. Both renditions match it. */
  ink?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Pass "" when an ancestor already names the link, to avoid a double read. */
  alt?: string;
  /**
   * Which ground the logo will sit on. `theme` follows the active theme;
   * `dark` pins the dark rendition for a surface that is dark in both themes,
   * such as the footer — `dark:` keys off the root class, not the local
   * background, so that case has to be stated.
   */
  on?: "theme" | "light" | "dark";
}) {
  const showLight = on === "theme" ? "block dark:hidden" : on === "light" ? "block" : "hidden";
  const showDark = on === "theme" ? "hidden dark:block" : on === "dark" ? "block" : "hidden";

  /*
   * The box is the INK box in both themes, so the surrounding layout does not
   * move when the theme changes. The JPEG is bigger than its own ink, so it is
   * positioned by the offsets below and the overflow is clipped. Nothing is
   * scaled or recoloured — the clipped area is the file's own blank margin,
   * and it is the same framing the PNG rendition ships with.
   */
  return (
    <span
      className={cn("relative block shrink-0 overflow-hidden", className)}
      style={{
        ["--logo-ink" as string]: ink,
        height: "var(--logo-ink)",
        width: `calc(var(--logo-ink) * ${INK_ASPECT})`,
      }}
    >
      <Image
        src={LIGHT.src}
        alt={alt}
        width={LIGHT.w}
        height={LIGHT.h}
        sizes={sizes}
        priority={priority}
        className={cn("absolute left-1/2 max-w-none -translate-x-1/2", showLight)}
        style={{
          height: `calc(var(--logo-ink) / ${JPEG_INK_H})`,
          width: "auto",
          top: `calc(var(--logo-ink) * ${-JPEG_INK_TOP / JPEG_INK_H})`,
        }}
      />
      <Image
        src={DARK.src}
        alt={alt}
        width={DARK.w}
        height={DARK.h}
        sizes={sizes}
        priority={priority}
        className={cn("absolute inset-0 h-full w-full", showDark)}
      />
    </span>
  );
}

/**
 * Header and footer lockup.
 *
 * The supplied artwork is a stacked lockup, so at any size a 72px bar allows,
 * its own wordmark is a few pixels tall — unreadable. It therefore functions as
 * a mark here, and the company name is set beside it as ordinary interface
 * type: one weight, one colour, the site font. That is a text label, not a
 * second wordmark, and it is what makes the header legible. A supplied
 * horizontal lockup would replace both.
 */
export function AddvLockup({
  className,
  nameClassName,
  ink = "1.85rem",
  priority = false,
  on = "theme",
}: {
  className?: string;
  nameClassName?: string;
  ink?: string;
  priority?: boolean;
  on?: "theme" | "light" | "dark";
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <AddvLogo alt="" ink={ink} priority={priority} sizes="64px" on={on} />
      <span className={cn("text-[0.97rem] leading-none font-bold tracking-[-0.025em]", nameClassName)}>
        addV Innovations
      </span>
    </span>
  );
}
