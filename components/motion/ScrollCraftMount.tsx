"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

type ScrollCraftApi = { destroy(): void; layout(): void };

declare global {
  interface Window {
    ScrollCraft?: {
      mount(root?: Document | Element | string, opts?: Record<string, unknown>): ScrollCraftApi;
      instances: ScrollCraftApi[];
    };
  }
}

/**
 * Mounts the scrollcraft engine (lib/scrollcraft) once per route. The engine
 * reads data-sc-* attributes off the server-rendered markup and drives them
 * from one scroll value; it never generates DOM. destroy() on route change
 * removes its listeners, rAF loops and observers so instances never stack.
 */
export default function ScrollCraftMount() {
  const pathname = usePathname();

  useEffect(() => {
    let api: ScrollCraftApi | null = null;
    let cancelled = false;
    import("@/lib/scrollcraft/scrollcraft.js").then(() => {
      if (cancelled || !window.ScrollCraft) return;
      api = window.ScrollCraft.mount(document);
    });
    return () => {
      cancelled = true;
      api?.destroy();
    };
  }, [pathname]);

  return null;
}
