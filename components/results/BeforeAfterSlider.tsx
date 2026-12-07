"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";

export default function BeforeAfterSlider({
  before,
  after,
  beforeAlt,
  afterAlt,
  title,
}: {
  before: string;
  after: string;
  beforeAlt: string;
  afterAlt: string;
  title: string;
}) {
  const [pos, setPos] = useState(50);
  const trackRef = useRef<HTMLDivElement>(null);

  const setFromClientX = useCallback((clientX: number) => {
    const el = trackRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const pct = ((clientX - r.left) / r.width) * 100;
    setPos(Math.min(100, Math.max(0, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
    const move = (ev: PointerEvent) => setFromClientX(ev.clientX);
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  };

  return (
    <figure className="glass group rounded-2xl p-2">
      <div
        ref={trackRef}
        role="slider"
        aria-label={`Before and after comparison: ${title}`}
        aria-valuenow={Math.round(pos)}
        aria-valuetext={`${Math.round(pos)}% before`}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onDragStart={(e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setPos((p) => Math.max(0, p - 4));
          if (e.key === "ArrowRight") setPos((p) => Math.min(100, p + 4));
          if (e.key === "Home") setPos(0);
          if (e.key === "End") setPos(100);
        }}
        className="relative z-[2] aspect-[4/3] w-full cursor-ew-resize touch-none select-none overflow-hidden rounded-xl bg-ink/40"
      >
        <Image draggable={false} src={`/results/${after}`} alt={afterAlt} fill sizes="(max-width: 768px) calc(100vw - 48px), (max-width: 1280px) 45vw, 400px" quality={62} className="pointer-events-none object-cover" />
        {/* Before sits on top, clipped (not resized) so both frames stay registered */}
        <div className="pointer-events-none absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image draggable={false} src={`/results/${before}`} alt={beforeAlt} fill sizes="(max-width: 768px) calc(100vw - 48px), (max-width: 1280px) 45vw, 400px" quality={62} className="pointer-events-none object-cover" />
        </div>
        {/* divider + glass knob */}
        <div className="pointer-events-none absolute inset-y-0 z-10" style={{ left: `${pos}%` }} aria-hidden="true">
          <div className="absolute inset-y-0 -left-px w-0.5 bg-white/90 shadow-[0_0_0_1px_rgba(5,7,10,0.35)]" />
          <div className="chip chip-plain absolute top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 justify-center rounded-full p-0 text-sm tracking-normal">
            <span>&#8596;</span>
          </div>
        </div>
        <span className="chip chip-red absolute left-3 top-3">Before</span>
        <span className="chip absolute right-3 top-3">After</span>
      </div>
      <figcaption className="relative z-[2] px-2 pb-1.5 pt-3 text-sm font-semibold text-white">{title}</figcaption>
    </figure>
  );
}
