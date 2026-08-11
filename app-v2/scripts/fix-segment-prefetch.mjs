/**
 * Post-build fix for Next 16 segment prefetching under `output: "export"`.
 *
 * The router prefetches a route's leaf segment at a FLAT path:
 *     /products/__next.products.__PAGE__.txt
 *
 * but the exporter writes that payload into a NESTED directory:
 *     out/products/__next.products/__PAGE__.txt
 *
 * On any plain static host the prefetch therefore 404s. Navigation still
 * works — the router falls back to a full document fetch — but every hover
 * over a nav link logs a failed request, and the prefetch buys nothing.
 *
 * This mirrors each nested payload to the flat name the router actually asks
 * for. It copies rather than moves, so whichever path Next settles on in a
 * future release keeps working.
 */
import { copyFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(fileURLToPath(new URL(".", import.meta.url)), "..", "out");

let mirrored = 0;

function walk(dir) {
  let entries;
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }

  for (const entry of entries) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;

    if (entry.name.startsWith("__next.")) {
      // Flatten every payload in this directory up into the parent.
      for (const child of readdirSync(full, { withFileTypes: true })) {
        if (!child.isFile()) continue;
        const flat = join(dir, `${entry.name}.${child.name}`);
        try {
          if (statSync(flat, { throwIfNoEntry: false })) continue;
        } catch {
          /* fall through and write it */
        }
        copyFileSync(join(full, child.name), flat);
        mirrored++;
      }
    }

    walk(full);
  }
}

walk(OUT);
console.log(`  ✓ mirrored ${mirrored} segment-prefetch payload(s) to their flat paths`);
