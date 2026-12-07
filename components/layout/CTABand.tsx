import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/lib/data/site";

export default function CTABand({
  title = "Get Your Property Cleaned Without the Hassle.",
  sub = "Call, text, or send the form. You get a straight answer and a fair price. No games.",
  kinetic = false,
}: {
  title?: string;
  sub?: string;
  /** assemble the headline word by word as it scrolls in (home page close) */
  kinetic?: boolean;
}) {
  return (
    <section
      data-sc-in=""
      {...(kinetic ? { "data-sc-act": "flow" } : {})}
      className="band glass-deep my-16 overflow-hidden"
    >
      <div className="relative z-[2] mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 sm:py-20">
        <h2
          {...(kinetic ? { "data-sc-cue": "0.05", "data-sc-kinetic": "words" } : {})}
          className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white text-balance sm:text-5xl"
        >
          {title}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-chrome text-pretty">{sub}</p>
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary w-full sm:w-auto">
            Get a Free Quote
          </Link>
          <a href={site.phoneHref} className="btn-glass w-full sm:w-auto">
            <Phone className="h-4 w-4 text-signal-ink" aria-hidden="true" /> Call or text {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
