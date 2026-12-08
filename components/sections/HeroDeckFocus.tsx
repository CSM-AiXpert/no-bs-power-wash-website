"use client";

import { useEffect, useRef } from "react";

/*
  Keyboard users must never tab onto a card that has not been dealt yet, or
  onto hero links that have slid off screen. When focus lands inside the
  hero act, scroll to the point where that element is in place.
  Timing mirrors .hd-card in globals.css: card i lands at 0.16 + i * 0.08 + 0.18.
*/
const CARD_START = 0.16;
const CARD_STEP = 0.08;
const CARD_DUR = 0.18;

export default function HeroDeckFocus() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const act = ref.current?.closest<HTMLElement>(".hd-act");
    if (!act) return;
    const choreo = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 600px)");

    const onFocus = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (!choreo.matches || !act.classList.contains("sc-act--pinned") || !el.matches(":focus-visible")) return;
      const travel = act.offsetHeight - window.innerHeight;
      if (travel <= 0) return;
      const top = act.getBoundingClientRect().top + window.scrollY;
      const p = (window.scrollY - top) / travel;
      let want: number | null = null;
      const card = el.closest<HTMLElement>(".hd-card");
      if (card) {
        const i = Number(card.style.getPropertyValue("--i")) || 0;
        const settle = CARD_START + i * CARD_STEP + CARD_DUR;
        if (p < settle) want = Math.min(1, settle + 0.01);
      } else if (el.closest(".hd-copy") && p > 0.02) {
        want = 0;
      }
      if (want !== null) window.scrollTo({ top: top + want * travel, behavior: "instant" });
    };

    act.addEventListener("focusin", onFocus);
    return () => act.removeEventListener("focusin", onFocus);
  }, []);

  return <span ref={ref} hidden />;
}
