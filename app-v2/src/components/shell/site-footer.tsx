import Link from "next/link";

import { NAV, PRODUCTS, SITE } from "@/lib/content";
import { AddvLockup } from "@/components/brand/logo";

export function SiteFooter() {
  return (
    <footer className="bg-neutral-950 mt-auto text-[0.92rem] text-slate-400">
      <div className="mx-auto w-full max-w-[1200px] px-5 pt-16 sm:px-8 lg:px-12">
        <div className="grid gap-10 pb-11 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Link href="/" aria-label="addV Innovations — home" className="inline-flex rounded-lg">
              {/* The footer is near-black in both themes, so it pins the dark
                  rendition rather than following the root theme class. */}
              <AddvLockup nameClassName="text-white" ink="2rem" on="dark" />
            </Link>
            <p className="mt-5 max-w-[34ch] text-slate-400">{SITE.blurb}</p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-4 inline-block font-semibold text-sky-300 hover:text-white hover:underline"
            >
              {SITE.email}
            </a>
          </div>

          <div>
            <h2 className="mb-4 font-mono text-[0.62rem] font-medium tracking-[0.16em] text-slate-500 uppercase">
              Company
            </h2>
            <ul className="grid gap-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-slate-300 hover:text-white hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-mono text-[0.62rem] font-medium tracking-[0.16em] text-slate-500 uppercase">
              Products
            </h2>
            <ul className="grid gap-3">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link href={`/products#${p.id}`} className="text-slate-300 hover:text-white hover:underline">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-7 gap-y-2.5 border-t border-white/10 py-6 text-[0.86rem] text-slate-500">
          <p>© 2026 {SITE.name}. All rights reserved.</p>
          <p className="sm:ml-auto">
            {SITE.city} ·{" "}
            <a href={`mailto:${SITE.email}`} className="hover:text-white hover:underline">
              {SITE.email}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
