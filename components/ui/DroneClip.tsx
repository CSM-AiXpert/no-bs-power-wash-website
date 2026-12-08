"use client";

import { useEffect, useRef } from "react";

/**
 * Real drone footage from No BS jobs, cut into short seamless loops
 * (public/media/drone, encoded from the 4K originals; the 60 fps shots run at
 * half speed). Each loop ships as 720p VP9 WebM plus a 720p H.264 fallback,
 * with a WebP poster of its first frame. Full-bleed clips listed in HAS_1080
 * also get a 1080p WebM for large screens.
 *
 * Nothing downloads until the clip is near the viewport, it pauses offscreen
 * and in background tabs, and under reduced motion or Save-Data only the
 * poster shows.
 */
export const DRONE = {
  "aerial-property": "Overhead drone view of a Lowcountry home with the No BS Power Wash truck and trailer in the driveway",
  "gable-rise": "Drone rising behind a No BS technician soft washing the gable of a two-story home",
  "crew-walk": "Following a No BS technician in a branded shirt as he runs a surface cleaner down a front walk",
  "clean-line": "Overhead view of a surface cleaner leaving a clean stripe down a concrete walkway",
  "softwash-arc": "Soft wash spray arcing across the siding of a blue two-story home",
  "gable-sky": "Soft wash spray reaching the peak of a gable against a summer sky",
  "driveway-wand": "Close view of a pressure washing wand cutting a clean edge across a driveway",
  "porch-steps": "A No BS technician pressure washing the front steps beside a red front door",
  "rig-glide": "The No BS Power Wash trailer rig with its pump, tanks, and hose reels",
  "overhead-tech": "Top-down drone view of a technician spraying a house from the lawn",
} as const;

export type DroneName = keyof typeof DRONE;

/** clips encoded at 1080p as well; everything else stays 720p even when wide */
const HAS_1080: ReadonlySet<DroneName> = new Set<DroneName>(["aerial-property"]);

export default function DroneClip({
  name,
  wide = false,
  decorative = false,
  className = "",
}: {
  name: DroneName;
  /** full-bleed placement: uses the 1080p cut on large screens when one exists */
  wide?: boolean;
  /** background use: hidden from assistive tech */
  decorative?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    if (reduce || saveData) return;

    /* Chosen on first attach, not at mount: while a phone is still loading,
       its layout viewport can report far wider than the screen. */
    const pick = () => {
      const webm = v.canPlayType('video/webm; codecs="vp9"') !== "";
      const width = Math.min(window.innerWidth, window.screen.width);
      const big = wide && webm && HAS_1080.has(name) && width >= 1024;
      return `/media/drone/${name}-${big ? "1080" : "720"}.${webm ? "webm" : "mp4"}`;
    };

    let visible = false;
    const sync = () => {
      if (visible && !document.hidden) {
        if (!v.getAttribute("src")) v.setAttribute("src", pick());
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        sync();
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(v);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [name, wide]);

  return (
    <video
      ref={ref}
      poster={`/media/drone/${name}.webp`}
      muted
      loop
      playsInline
      preload="none"
      disablePictureInPicture
      {...(decorative ? { "aria-hidden": true, tabIndex: -1 } : { "aria-label": DRONE[name] })}
      className={className}
    />
  );
}
