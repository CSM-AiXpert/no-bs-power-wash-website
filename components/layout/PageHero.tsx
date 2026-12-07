import type { ReactNode } from "react";

/**
 * Inner-page opener. The h1 is the LCP, so nothing here animates in. Type sits
 * straight on the live wash slab with an offset shadow and a scrim only behind
 * the copy.
 */
export default function PageHero({
  eyebrow,
  title,
  accent,
  lede,
  children,
  className = "",
}: {
  eyebrow?: string;
  title: ReactNode;
  /** second half of the headline, set in brand blue */
  accent?: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={`relative isolate mx-auto max-w-7xl px-5 pb-14 pt-32 sm:px-6 sm:pt-36 ${className}`}>
      <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 -z-10" />
      {eyebrow && <p className="eyebrow on-slab">{eyebrow}</p>}
      <h1 className="font-hero on-slab mt-3 max-w-4xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.9] text-white text-balance">
        {title}
        {accent && (
          <>
            {" "}
            <span className="text-electric">{accent}</span>
          </>
        )}
      </h1>
      {lede && <p className="on-slab mt-6 max-w-2xl text-lg leading-relaxed text-chrome sm:text-xl">{lede}</p>}
      {children}
    </section>
  );
}
