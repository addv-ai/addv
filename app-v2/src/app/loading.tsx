import { AddvLogo } from "@/components/brand/logo";

/**
 * Route loading state.
 *
 * The official logo, held still. This previously played a Lottie animation of
 * the mark, which was a hand-authored recreation of the artwork; the logo is
 * not something we animate or rebuild.
 */
export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[60vh] place-items-center">
      <AddvLogo alt="" ink="6rem" sizes="180px" />
      <span className="sr-only">Loading page</span>
    </div>
  );
}
