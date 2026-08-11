import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import { ThemeProvider } from "next-themes";

import "./globals.css";
import { SITE } from "@/lib/content";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { SiteNav } from "@/components/shell/site-nav";
import { SiteFooter } from "@/components/shell/site-footer";

/**
 * next/font downloads these at build time and serves them from our own origin
 * — no runtime request to Google, and no layout shift on first paint.
 */
const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s — ${SITE.name}`,
  },
  description:
    "addV Innovations is a technology company in Hyderabad, India, building AI-powered products across education, pharmaceuticals and commerce. Each one launches as its own brand.",
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description:
      "AI-powered products across education, pharmaceuticals and commerce. Built in Hyderabad, India.",
  },
  // No `icons` entry: src/app/icon.png is the official logo, resized, and Next
  // wires it up from the file convention.
};

export const viewport: Viewport = {
  themeColor: [
    // These must match --background in globals.css, or the browser chrome on
    // mobile paints a different colour from the page under it.
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${manrope.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SmoothScrollProvider>
            <a
              href="#main"
              className="bg-accent text-accent-foreground sr-only rounded-lg px-5 py-2.5 font-bold
                         focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4
                         focus-visible:left-4 focus-visible:z-100 focus-visible:outline-3
                         focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Skip to content
            </a>
            <SiteNav />
            <main id="main" className="flex-1 pt-18">
              {children}
            </main>
            <SiteFooter />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
