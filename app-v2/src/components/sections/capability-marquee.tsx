import { PRODUCTS } from "@/lib/content";
import { ProductLogo } from "@/components/brand/product-logo";
import { Marquee } from "@/components/magicui/marquee";

/**
 * Two counter-scrolling rows.
 *
 * Deliberately NOT a customer-logo wall: addV has not given us any customer or
 * partner logos, and inventing them would be a lie on the homepage. Row one is
 * the four real product marks; row two is capability language lifted verbatim
 * from the product sites.
 */
const CAPABILITIES = [
  "Deep Search",
  "Investigator Intelligence",
  "Ask Lens",
  "Multi-model reports",
  "No screen",
  "One button",
  "7-day battery",
  "Motion · light · heart rate",
  "COD across India",
  "7-day exchange",
  "WhatsApp ordering",
  "Drug Master Files",
  "Regulatory dossiers",
  "Small language model",
];

export function CapabilityMarquee() {
  return (
    <div className="mask-edges flex flex-col gap-4">
      <Marquee duration="46s" gap="1.25rem">
        {PRODUCTS.map((p) => (
          <ProductLogo key={p.id} logo={p.logo} size="strip" />
        ))}
      </Marquee>

      <Marquee reverse duration="58s" gap="0.75rem">
        {CAPABILITIES.map((c) => (
          <span
            key={c}
            className="border-border/70 bg-tint text-foreground-muted shrink-0 rounded-full border px-4 py-2
                       font-mono text-[0.7rem] tracking-[0.04em] whitespace-nowrap"
          >
            {c}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
