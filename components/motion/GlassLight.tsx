"use client";

import { useEffect } from "react";

const GLASS =
  ".glass, .glass-deep, .glass-blue, .glass-red, .btn-primary, .btn-glass, .btn-red";

/**
 * One delegated listener that moves the specular highlight on whichever glass
 * surface the pointer is over (writes --mx / --my, read by the ::after layer in
 * globals.css). Fine pointers only; touch never pays for it.
 */
export default function GlassLight() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let frame = 0;
    let target: HTMLElement | null = null;
    let x = 0;
    let y = 0;

    const paint = () => {
      frame = 0;
      if (!target) return;
      const r = target.getBoundingClientRect();
      if (!r.width || !r.height) return;
      target.style.setProperty("--mx", ((x - r.left) / r.width).toFixed(3));
      target.style.setProperty("--my", ((y - r.top) / r.height).toFixed(3));
    };

    const onMove = (e: PointerEvent) => {
      const hit = (e.target as Element | null)?.closest?.(GLASS) as HTMLElement | null;
      if (!hit) return;
      target = hit;
      x = e.clientX;
      y = e.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
