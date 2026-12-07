"use client";

import { useEffect, useRef } from "react";
import { createPowerWashEngine, type PointerInput, type PowerWashEngine, type Tier, type Variant } from "@/components/webgl/powerwash/engine";

/**
 * Global kinetic background: the page is a concrete slab being pressure
 * washed in real time. Jets sweep across it, cut clean wet strips, and the
 * whole scene sits at a parallax depth under the scrolling content.
 *
 * - Deferred init after first paint / idle, shaders compiled in parallel
 * - 60 fps on capable desktops (drops to 30 if it can't keep up), 30 fps elsewhere
 * - DPR and pixel budget capped; loop stops while the tab is hidden
 * - prefers-reduced-motion / Save-Data: renders one settled still frame
 * - CSS fallback (.pw-fallback) underneath if WebGL2 is unavailable
 */
const PARALLAX = 0.45;
const WARMUP_STEPS = 72;
const STEPS_PER_TICK = 18;

export default function PowerWashBackground({ variant }: { variant: Variant }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<PowerWashEngine | null>(null);
  const variantRef = useRef(variant);

  useEffect(() => {
    variantRef.current = variant;
    engineRef.current?.setVariant(variant);
  }, [variant]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    const still = reduceMotion || saveData;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const tier: Tier = finePointer && window.innerWidth >= 1024 ? "high" : "low";

    let cancelled = false;
    let raf = 0;
    let idleId = 0;
    let timeoutId = 0;
    let resizeTimer = 0;
    let engine: PowerWashEngine | null = null;
    let ro: ResizeObserver | null = null;
    const cleanups: Array<() => void> = [];

    let cssH = window.innerHeight;
    let lastScrollY = window.scrollY;
    let last = 0;
    let interval = 1000 / (tier === "high" ? 60 : 30) - 1.5;
    let slow = 0;

    const pointer = { x: 0, y: 0, px: 0, py: 0, has: false, moved: false };

    const sizeCanvas = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w < 1 || h < 1) return false;
      cssH = h;
      let dpr = Math.min(window.devicePixelRatio || 1, tier === "high" ? 1.25 : 1);
      const budget = tier === "high" ? 2.4e6 : 1.0e6;
      if (w * h * dpr * dpr > budget) dpr = Math.sqrt(budget / (w * h));
      const bw = Math.max(1, Math.round(w * dpr));
      const bh = Math.max(1, Math.round(h * dpr));
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      return true;
    };

    const scrollOffset = () => (window.scrollY * PARALLAX) / cssH;

    const readShift = () => {
      const y = window.scrollY;
      let d = y - lastScrollY;
      lastScrollY = y;
      // Route changes and anchor jumps teleport; don't smear the field.
      if (Math.abs(d) > cssH * 0.8) d = 0;
      return (d * PARALLAX) / cssH;
    };

    const reveal = () => {
      canvas.style.opacity = "1";
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!engine || document.hidden) return;
      const elapsed = now - last;
      if (elapsed < interval) return;
      last = now;
      const dt = Math.min(Math.max(elapsed / 1000, 1 / 120), 1 / 24);

      let input: PointerInput | null = null;
      if (pointer.moved) {
        input = { x: pointer.x, y: pointer.y, px: pointer.px, py: pointer.py };
        pointer.px = pointer.x;
        pointer.py = pointer.y;
        pointer.moved = false;
      }
      engine.step(dt, readShift(), input);
      engine.render(scrollOffset());

      // Can't hold 60? Settle at 30 rather than stutter.
      if (interval < 20) {
        slow = elapsed > 26 ? slow + 1 : Math.max(0, slow - 1);
        if (slow > 45) interval = 1000 / 30 - 1.5;
      }
    };

    const warmup = (remaining: number, done: () => void) => {
      if (cancelled || !engine) return;
      const n = Math.min(STEPS_PER_TICK, remaining);
      for (let i = 0; i < n; i++) engine.step(1 / 60, 0, null);
      if (remaining - n > 0) {
        raf = requestAnimationFrame(() => warmup(remaining - n, done));
      } else {
        done();
      }
    };

    const start = async () => {
      if (cancelled || !sizeCanvas()) return;
      engine = createPowerWashEngine(canvas, variantRef.current, tier);
      if (!engine) return;
      engineRef.current = engine;
      const ok = await engine.ready;
      if (cancelled || !ok) {
        engine?.destroy();
        engine = null;
        engineRef.current = null;
        return;
      }
      engine.setVariant(variantRef.current);
      engine.resize(canvas.clientWidth, canvas.clientHeight);

      const onLost = (e: Event) => {
        e.preventDefault();
        cancelAnimationFrame(raf);
        raf = 0;
        engine = null;
        canvas.style.opacity = "0";
      };
      canvas.addEventListener("webglcontextlost", onLost);
      cleanups.push(() => canvas.removeEventListener("webglcontextlost", onLost));

      ro = new ResizeObserver(() => {
        if (!sizeCanvas()) return;
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          if (!engine) return;
          engine.resize(canvas.clientWidth, canvas.clientHeight);
          if (still) engine.render(scrollOffset());
        }, 140);
        if (engine && still) engine.render(scrollOffset());
      });
      ro.observe(canvas);

      if (still) {
        warmup(WARMUP_STEPS * 2, () => {
          engine?.render(scrollOffset());
          reveal();
        });
        const onScroll = () => engine?.render(scrollOffset());
        window.addEventListener("scroll", onScroll, { passive: true });
        cleanups.push(() => window.removeEventListener("scroll", onScroll));
        return;
      }

      if (finePointer) {
        const onMove = (e: PointerEvent) => {
          if (e.pointerType !== "mouse") return;
          const x = e.clientX / canvas.clientWidth;
          const y = 1 - e.clientY / cssH;
          if (!pointer.has) {
            pointer.px = x;
            pointer.py = y;
            pointer.has = true;
          }
          pointer.x = x;
          pointer.y = y;
          pointer.moved = true;
        };
        const onLeave = () => {
          pointer.has = false;
          pointer.moved = false;
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        document.documentElement.addEventListener("pointerleave", onLeave);
        cleanups.push(() => {
          window.removeEventListener("pointermove", onMove);
          document.documentElement.removeEventListener("pointerleave", onLeave);
        });
      }

      const onVisibility = () => {
        if (document.hidden) {
          cancelAnimationFrame(raf);
          raf = 0;
        } else if (!raf && engine) {
          last = performance.now();
          lastScrollY = window.scrollY;
          raf = requestAnimationFrame(frame);
        }
      };
      document.addEventListener("visibilitychange", onVisibility);
      cleanups.push(() => document.removeEventListener("visibilitychange", onVisibility));

      warmup(WARMUP_STEPS, () => {
        if (!engine) return;
        engine.render(scrollOffset());
        reveal();
        last = performance.now();
        lastScrollY = window.scrollY;
        raf = requestAnimationFrame(frame);
      });
    };

    const ric = window.requestIdleCallback?.bind(window);
    if (ric) {
      idleId = ric(() => void start(), { timeout: 900 });
    } else {
      timeoutId = window.setTimeout(() => void start(), 250);
    }

    return () => {
      cancelled = true;
      if (idleId && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
      window.clearTimeout(timeoutId);
      window.clearTimeout(resizeTimer);
      cancelAnimationFrame(raf);
      ro?.disconnect();
      cleanups.forEach((fn) => fn());
      engine?.destroy();
      engineRef.current = null;
    };
  }, []);

  return (
    <div className="pw-stage" aria-hidden="true">
      <div className="pw-fallback absolute inset-0" />
      <canvas ref={canvasRef} className="pw-canvas" />
    </div>
  );
}
