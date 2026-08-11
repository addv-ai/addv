"use client";

import * as React from "react";

const subscribe = () => () => {};

/**
 * `false` while server-rendering and during the hydration pass, `true` after.
 *
 * Used to gate anything whose correct output depends on browser-only state
 * (motion preference, resolved theme). Branching on that state during the
 * first client render would make the markup disagree with the server's and
 * trip a hydration error.
 *
 * `useSyncExternalStore` rather than the `useState` + `useEffect` idiom: it
 * expresses "server snapshot vs client snapshot" directly, and avoids the
 * cascading extra render that setting state inside an effect causes.
 */
export function useHydrated() {
  return React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
