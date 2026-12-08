import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, MessageSquare, Sparkles, MapPin } from "lucide-react";
import CTABand from "@/components/layout/CTABand";
import BeforeAfterSlider from "@/components/results/BeforeAfterSlider";
import LoopVideo from "@/components/ui/LoopVideo";
import DroneClip from "@/components/ui/DroneClip";
import DroneBand from "@/components/sections/DroneBand";
import WashReveal from "@/components/sections/WashReveal";
import HeroDeck from "@/components/sections/HeroDeck";
import HomeSeoSections from "@/components/sections/HomeSeoSections";
import { site } from "@/lib/data/site";
import { pairs } from "@/lib/data/results";
import { posts } from "@/lib/data/blog";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const problems = [
  {
    title: "Green siding",
    body: "That green film is algae feeding on your siding. Humidity here means it never stops on its own.",
    service: "house-washing",
    image: "vinyl-siding-with-heavy-green-algae-before-a-soft-wash.webp",
    alt: "Vinyl siding covered in green algae before washing",
  },
  {
    title: "Black roof streaks",
    body: "A living bacteria called gloeocapsa magma. High pressure voids warranties. Soft washing kills it.",
    service: "roof-cleaning",
    image: "metal-roof-with-grime-streaks-being-treated-during-a-roof-cleaning.webp",
    alt: "Metal roof with dark grime streaks before cleaning",
  },
  {
    title: "Dark, slick concrete",
    body: "Mildew in the pores of your driveway. It is ugly in photos and slippery when wet.",
    service: "driveway-concrete-cleaning",
    image: "pool-deck-concrete-with-dark-staining-before-cleaning.webp",
    alt: "Pool deck concrete with dark staining before cleaning",
  },
  {
    title: "Funky screened porch",
    body: "Pollen, mildew, and cobwebs pile up fast in a Lowcountry porch. Gentle rinse, done right.",
    service: "screened-porch-cleaning",
    image: "screened-patio-concrete-floor-stained-before-cleaning.webp",
    alt: "Screened patio concrete floor stained before cleaning",
  },
];

const why = [
  { icon: MessageSquare, title: "Straight answers", body: "You talk to Bob, the owner. You get a real price, a real schedule, and no upsell script." },
  { icon: ShieldCheck, title: "The right method for the surface", body: "Soft wash where pressure would damage, real pressure where the surface can take it. Not the other way around." },
  { icon: Sparkles, title: "100% satisfaction guarantee", body: "If something is not right, we come back and make it right. Simple as that." },
  { icon: MapPin, title: "Local, on purpose", body: "Bluffton, Hilton Head Island, and Beaufort. We know what Lowcountry humidity does to a home because we live in it too." },
];

const steps = [
  { t: "Reach out", b: "Call, text, or send the quote form. Tell us what you are looking at. Photos help but are not required." },
  { t: "Get a straight quote", b: "A real price based on your property and the right method for each surface. No pressure, no games." },
];

/** entrance stagger that never delays the hover response */
const stagger = (i: number, step = 70) => ({ "--sc-d": `${i * step}ms` }) as CSSProperties;

export default function HomePage() {
  const featured = pairs.slice(0, 3);
  const [lead, ...more] = posts.slice(0, 3);
  return (
    <>
      {/* 1 RECOGNITION, then the deal: the hero splits apart on the first
          scroll and the six services are dealt up onto the slab. */}
      <HeroDeck />

      {/* 3 TENSION: the headline assembles, real before photos wipe in */}
      <section data-sc-act="flow" className="band glass-deep my-10 overflow-hidden">
        <div className="relative z-[2] mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
          <h2 className="max-w-4xl font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.02em] text-white sm:text-6xl">
            <span data-sc-cue="0.04" data-sc-kinetic="words" className="block">Lowcountry grime is not dirt.</span>
            <span data-sc-cue="0.1" data-sc-kinetic="words" className="block text-signal-ink">It is alive, and it is winning.</span>
          </h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((p, i) => (
              <Link
                key={p.title}
                href={`/services/${p.service}`}
                data-sc-reveal="up"
                data-sc-reveal-at={`${0.1 + i * 0.05} ${0.32 + i * 0.05}`}
                className="glass lift group flex h-full cursor-pointer flex-col rounded-2xl p-2"
              >
                <div className="relative z-[2] aspect-[4/3] overflow-hidden rounded-xl bg-ink/40">
                  <Image
                    src={`/results/${p.image}`}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                    className="object-cover"
                  />
                  <span className="chip chip-red absolute left-2.5 top-2.5">Before</span>
                </div>
                <div className="relative z-[2] flex flex-1 flex-col px-3 pb-3 pt-4">
                  <h3 className="font-display text-lg font-extrabold text-white">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-chrome">{p.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-electric">
                    How we fix it <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4 PEAK: the reader's scroll washes the wall */}
      <WashReveal />

      {/* 5 BREATH: the same kind of job from the air, slowed down */}
      <DroneBand />

      {/* 6 RELIEF: why No BS, an editorial list rather than another card grid */}
      <section className="band glass-deep my-10 overflow-hidden">
        <div className="relative z-[2] mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.85fr_1.15fr]">
          <div data-sc-in="">
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
              We don&rsquo;t cut corners. <span className="text-electric">We clean them.</span>
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-chrome">
              From the first call to the final walk-through, here is what dealing with the owner gets you.
            </p>
            <Link href="/contact" className="btn-glass mt-8">
              Ask about the referral program
            </Link>
            {/* the rig that does it: real footage, half speed */}
            <div className="relative mt-10 hidden aspect-[16/10] overflow-hidden rounded-2xl ring-1 ring-white/10 lg:block">
              <DroneClip name="rig-glide" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {why.map((w, i) => (
              <li key={w.title} data-sc-in="" style={stagger(i, 80)} className="flex gap-5 py-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-electric/12 ring-1 ring-electric/35">
                  <w.icon className="h-5 w-5 text-electric" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-extrabold text-white">{w.title}</h3>
                  <p className="mt-1.5 text-base leading-relaxed text-chrome">{w.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7 PROOF IN HAND: drag the line yourself */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
        <div data-sc-in="" className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow on-slab">Proof, not promises</p>
            <h2 className="on-slab mt-3 font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
              Now you drag the line.
            </h2>
          </div>
          <Link href="/results" className="btn-glass btn-sm">
            See all results <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <BeforeAfterSlider key={p.id} before={p.before} after={p.after} beforeAlt={p.beforeAlt} afterAlt={p.afterAlt} title={p.title} />
          ))}
        </div>
      </section>

      {/* 8 MOMENTUM: how it works, travelled sideways */}
      {/* overflow-x-clip: the rail is clipped from first paint, before the engine
          styles the stage, so phones never lay out at the rail's full width */}
      <section data-sc-act="pan" data-sc-span="2.3" aria-labelledby="process-title" className="relative overflow-x-clip">
        <div data-sc-stage="" className="flex items-center">
          <div
            data-sc-pan="0"
            className="w-max shrink-0 items-center gap-5 pl-[max(1.25rem,calc((100vw-80rem)/2+1.5rem))] pr-[max(1.25rem,calc((100vw-80rem)/2+1.5rem))]"
          >
            <div className="w-[min(84vw,26rem)] shrink-0 pr-4">
              <h2 id="process-title" className="on-slab font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-6xl">
                Three steps. <span className="text-electric">Zero hassle.</span>
              </h2>
              <p className="on-slab mt-5 text-lg leading-relaxed text-chrome">
                Here is the whole thing, start to finish.
              </p>
            </div>
            {steps.map((s, i) => (
              <article key={s.t} className="glass w-[min(84vw,24rem)] shrink-0 rounded-2xl p-7 sm:p-8">
                <p className="font-mono-hud text-xs font-bold uppercase tracking-[0.2em] text-signal-ink">Step {i + 1}</p>
                <h3 className="mt-4 font-display text-3xl font-extrabold text-white">{s.t}</h3>
                <p className="mt-3 text-base leading-relaxed text-chrome">{s.b}</p>
              </article>
            ))}
            <article className="glass flex w-[min(84vw,44rem)] shrink-0 flex-col gap-6 rounded-2xl p-3 sm:flex-row sm:items-center sm:p-4">
              <div className="relative z-[2] mx-auto aspect-[9/16] h-[min(52svh,30rem)] shrink-0 overflow-hidden rounded-xl bg-ink/50 sm:mx-0">
                <LoopVideo
                  src="/media/nobs-wash-loop.mp4"
                  poster="/media/nobs-wash-loop-poster.webp"
                  label="No BS Power Wash washing vinyl siding with an extension wand"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative z-[2] px-4 pb-4 sm:px-2 sm:pb-0">
                <p className="font-mono-hud text-xs font-bold uppercase tracking-[0.2em] text-signal-ink">Step 3</p>
                <h3 className="mt-4 font-display text-3xl font-extrabold text-white">Watch it come clean</h3>
                <p className="mt-3 text-base leading-relaxed text-chrome">
                  We show up when we said we would, do the work right, and walk it with you when we are done. That is real footage from a real job.
                </p>
              </div>
            </article>
            <div className="glass-blue w-[min(84vw,22rem)] shrink-0 rounded-2xl p-7 sm:p-8">
              <h3 className="relative z-[2] font-display text-3xl font-extrabold text-white">Ready when you are.</h3>
              <p className="relative z-[2] mt-3 text-base leading-relaxed text-chrome">Call, text, or send the form. You get a straight answer.</p>
              <Link href="/contact" className="btn-primary mt-6 w-full">
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9 READ MORE: one lead story, two short ones */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
        <div data-sc-in="" className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="on-slab font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
            Useful answers. <span className="text-signal-ink">No fluff.</span>
          </h2>
          <Link href="/blog" className="btn-glass btn-sm">
            All articles <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {lead && (
            <Link href={`/blog/${lead.slug}`} data-sc-in="" className="glass lift group flex cursor-pointer flex-col rounded-2xl p-2">
              <div className="relative z-[2] aspect-[16/9] overflow-hidden rounded-xl">
                <Image src={`/results/${lead.image}`} alt={lead.imageAlt} fill sizes="(max-width: 1024px) 100vw, 680px" className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]" />
              </div>
              <div className="relative z-[2] flex flex-1 flex-col px-4 pb-4 pt-5">
                <p className="font-mono-hud text-[0.7rem] font-bold uppercase tracking-[0.16em] text-mist">{lead.service} &middot; {lead.dateLabel}</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold leading-snug text-white">{lead.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-chrome">{lead.excerpt}</p>
              </div>
            </Link>
          )}
          <div className="grid gap-5">
            {more.map((p, i) => (
              <Link key={p.slug} href={`/blog/${p.slug}`} data-sc-in="" style={stagger(i + 1, 90)} className="glass lift group grid cursor-pointer grid-cols-[8.5rem_1fr] gap-4 rounded-2xl p-2 sm:grid-cols-[11rem_1fr]">
                <div className="relative z-[2] overflow-hidden rounded-xl">
                  <Image src={`/results/${p.image}`} alt={p.imageAlt} fill sizes="176px" className="object-cover" />
                </div>
                <div className="relative z-[2] py-3 pr-3">
                  <p className="font-mono-hud text-[0.7rem] font-bold uppercase tracking-[0.16em] text-mist">{p.service}</p>
                  <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-white">{p.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-chrome">{p.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9 COMMITMENT */}
      <HomeSeoSections />

      <CTABand kinetic clip="overhead-tech" title="Get your property cleaned without the hassle." />
    </>
  );
}
