"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * A home link always lands at the very top of the home page, whether the
 * visitor is already on it (Next keeps the scroll position for same-page
 * links) or coming from another route. Reloads are handled earlier, by the
 * inline script in the root layout, so the browser never restores a
 * mid-page position on refresh.
 */
export default function ScrollToTop() {
  const pathname = usePathname();
  const pending = useRef(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || (a.target && a.target !== "_self")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== "/" || url.hash) return;
      if (location.pathname === "/") window.scrollTo({ top: 0, behavior: "instant" });
      else pending.current = true;
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (pathname !== "/" || !pending.current) return;
    pending.current = false;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
