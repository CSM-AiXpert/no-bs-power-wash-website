import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import ServiceIcon from "@/components/ui/ServiceIcon";
import HeroDeckFocus from "@/components/sections/HeroDeckFocus";
import { site } from "@/lib/data/site";
import { services } from "@/lib/data/services";

/*
  Act 1: the open, then the deal.

  A pinned scrollcraft act. At rest it is the hero: headline left, emblem
  right, the live wash streams behind. The first scroll splits them, the
  headline sliding off to the left and the emblem off to the right, and the
  six services are dealt up onto the slab one card at a time, landing in a
  grid the visitor can actually compare and click.

  The choreography is plain CSS reading the engine's --sc-p (see .hd-* in
  globals.css), so the server-rendered markup is the real page. Without JS,
  under reduced motion, or on short screens it is simply the hero followed
  by the services grid.
*/
export default function HeroDeck() {
  return (
    <section data-sc-act="pin" data-sc-span="2.9" className="hd-act relative" aria-labelledby="hero-title">
      <div data-sc-stage="" className="hd-stage">
        <div className="hd-hero relative isolate flex min-h-[100svh] items-center pt-16">
          <div aria-hidden="true" className="hd-scrim hero-scrim pointer-events-none absolute inset-0 -z-10" />
          <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 px-5 pb-24 pt-14 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:pb-28">
            <div className="hd-copy min-w-0">
              <p className="eyebrow on-slab mb-5 max-w-xl leading-relaxed">
                Pressure washing and soft washing in Bluffton, Hilton Head Island, and Beaufort, SC
              </p>
              <h1 id="hero-title" className="font-hero on-slab text-[clamp(4.1rem,13vw,9.75rem)] leading-[0.84] text-white">
                <span className="block text-signal">No Games.</span>
                <span className="block text-electric">Just Clean.</span>
              </h1>
              <p className="on-slab mt-7 max-w-xl text-lg leading-relaxed text-chrome sm:text-xl">
                Homes and businesses across the Lowcountry. The right method for every surface, and a straight price up front.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Link href="/contact" className="btn-primary">
                  Get a Free Quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a href={site.phoneHref} className="on-slab inline-flex min-h-11 items-center gap-2 text-base font-bold text-white transition-colors duration-200 hover:text-electric">
                  <Phone className="h-4 w-4 text-electric" aria-hidden="true" /> Call or text {site.phone}
                </a>
              </div>
            </div>
            <div className="hd-emblem relative hidden lg:block">
              <div data-sc-tilt="4">
                <Image
                  src="/brand/nobs-logo.webp"
                  alt="No BS Power Wash emblem: No Games. Just Clean."
                  width={1024}
                  height={1024}
                  priority
                  sizes="440px"
                  className="mx-auto w-full max-w-[27.5rem] drop-shadow-[0_28px_40px_rgba(2,6,12,0.75)]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="hd-deck">
          <div className="hd-deck-in mx-auto w-full max-w-7xl px-4 sm:px-6">
            <div className="hd-head">
              <h2 className="on-slab max-w-5xl font-display text-[clamp(1.6rem,4.2vw,3rem)] font-extrabold leading-[1.08] tracking-[-0.02em] text-white">
                Every exterior surface. One straight shooter.
              </h2>
            </div>
            <ul className="hd-grid mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-4 lg:grid-cols-4 lg:gap-5">
              {services.map((s, i) => (
                <li key={s.slug} className="hd-card" style={{ "--i": i, "--r": i % 2 ? 1 : -1 } as CSSProperties}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="glass lift group relative flex h-full cursor-pointer flex-col rounded-2xl p-1.5 sm:p-2"
                  >
                    <div className="hd-photo relative overflow-hidden rounded-[0.8rem] sm:rounded-xl">
                      <Image
                        src={`/results/${s.images[0]}`}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 50vw, 320px"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.045]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,7,10,0)_30%,rgba(5,7,10,0.82)_100%)] sm:bg-[linear-gradient(180deg,rgba(5,7,10,0)_50%,rgba(5,7,10,0.5)_100%)]"
                      />
                      <span className="chip chip-plain absolute left-2 top-2 z-[2] flex h-8 w-8 items-center justify-center rounded-lg p-0 sm:left-3 sm:top-3 sm:h-10 sm:w-10 sm:rounded-xl">
                        <ServiceIcon name={s.icon} className="relative z-[2] h-4 w-4 text-electric sm:h-5 sm:w-5" />
                      </span>
                    </div>
                    {/* phones: the title sits on the photo; larger screens: below it */}
                    <div className="absolute inset-x-1.5 bottom-1.5 z-[2] px-2.5 pb-2 sm:static sm:px-3 sm:pb-2.5 sm:pt-3.5">
                      <div className="flex items-end justify-between gap-2 sm:items-center">
                        <h3 className="font-hero on-slab text-[1.05rem] leading-[0.95] text-white sm:text-[1.5rem]">{s.shortName}</h3>
                        <ArrowRight className="mb-0.5 h-4 w-4 shrink-0 text-electric transition-transform duration-200 group-hover:translate-x-1 sm:mb-0" aria-hidden="true" />
                      </div>
                      {/* always two lines tall, so every title in a row sits on one baseline */}
                      <p className="hd-tag mt-1.5 hidden min-h-[2.75em] text-[0.9rem] leading-snug text-chrome lg:line-clamp-2">{s.tagline}</p>
                    </div>
                  </Link>
                </li>
              ))}
              {/* the last slot: for the visitor who does not know the name of the job */}
              <li className="hd-card" style={{ "--i": services.length, "--r": services.length % 2 ? 1 : -1 } as CSSProperties}>
                <Link
                  href="/contact"
                  className="glass-blue lift group flex h-full cursor-pointer flex-col justify-between gap-3 rounded-2xl p-3.5 sm:p-5"
                >
                  <div className="relative z-[2]">
                    <h3 className="font-hero text-[1.05rem] leading-[0.95] text-white sm:text-[1.5rem]">Not sure which one?</h3>
                    <p className="mt-2 hidden text-[0.9rem] leading-snug text-chrome sm:block">
                      Send a photo of the problem area. You get a straight answer on the method and the price.
                    </p>
                  </div>
                  <span className="relative z-[2] inline-flex items-center gap-1.5 text-sm font-extrabold text-white">
                    <span className="sm:hidden">Free quote</span>
                    <span className="hidden sm:inline">Get a free quote</span>
                    <ArrowRight className="h-4 w-4 text-electric transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <HeroDeckFocus />
    </section>
  );
}
