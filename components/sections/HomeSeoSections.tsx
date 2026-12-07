import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight, FileWarning, Camera, KeyRound, HardHat, MapPin, Tag, WandSparkles } from "lucide-react";
import RichText from "@/components/ui/RichText";
import { featuredFaqs } from "@/lib/data/faq";
import { locations } from "@/lib/data/locations";
import { site } from "@/lib/data/site";
import { faqSchema } from "@/lib/seo";

const d = (ms: number) => ({ "--sc-d": `${ms}ms` }) as CSSProperties;

const routes = [
  {
    icon: FileWarning,
    title: "Got an HOA letter?",
    body: "Most exterior appearance notices are a one-visit fix. Text us the deadline and we will tell you straight when we can get it done.",
    href: "/blog/hoa-letter-exterior-cleaning",
    cta: "What to do first",
  },
  {
    icon: Camera,
    title: "Listing soon?",
    body: "Clean siding, roof, and concrete before the photographer, not after. We schedule around your shoot date.",
    href: "/commercial-hoa-property-management",
    cta: "For realtors and sellers",
  },
  {
    icon: KeyRound,
    title: "Managing a rental?",
    body: "Salt film, pool decks, and lanais, handled around checkout and check-in so guests never notice.",
    href: "/blog/hilton-head-vacation-rental-exterior-cleaning",
    cta: "The rental checklist",
  },
  {
    icon: HardHat,
    title: "New home?",
    body: "Construction dust and first-year algae show up fast. A gentle first clean protects new siding and young concrete.",
    href: "/blog/new-construction-first-exterior-cleaning",
    cta: "Your first exterior clean",
  },
];

/**
 * Home page search sections: who-we-help router, pricing explainer, service
 * area, and featured FAQs with FAQPage schema. Self-contained so the home page
 * layout can place it as one block.
 */
export default function HomeSeoSections() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(featuredFaqs)) }} />

      {/* WHO WE HELP: route each visitor to the page built for their situation */}
      <section aria-labelledby="who-title" className="mx-auto max-w-7xl px-5 py-24 sm:px-6">
        <div data-sc-in="">
          <p className="eyebrow on-slab">Who we help</p>
          <h2 id="who-title" className="on-slab mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
            Whatever brought you here, <span className="text-electric">start here.</span>
          </h2>
          <p className="on-slab mt-5 max-w-2xl text-lg leading-relaxed text-chrome">
            Pressure washing and soft washing for homeowners, HOAs, realtors, and rental managers across Bluffton, Hilton Head Island, Beaufort, Okatie, Hardeeville, and Ridgeland.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {routes.map((r, i) => (
            <Link key={r.title} href={r.href} data-sc-in="" style={d(i * 70)} className="glass lift group flex h-full cursor-pointer flex-col rounded-2xl p-6">
              <span className="relative z-[2] flex h-11 w-11 items-center justify-center rounded-xl bg-electric/12 ring-1 ring-electric/35">
                <r.icon className="h-5 w-5 text-electric" aria-hidden="true" />
              </span>
              <h3 className="relative z-[2] mt-5 font-display text-xl font-extrabold text-white">{r.title}</h3>
              <p className="relative z-[2] mt-2 flex-1 text-[0.95rem] leading-relaxed text-chrome">{r.body}</p>
              <span className="relative z-[2] mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-electric">
                {r.cta} <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* PRICE + PLAN: answer the two questions everyone has before calling */}
      <section className="band glass-deep my-10 overflow-hidden">
        <div className="relative z-[2] mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 lg:grid-cols-2">
          <div data-sc-in="">
            <Tag className="h-7 w-7 text-electric" aria-hidden="true" />
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">What will it cost?</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-chrome">
              The size of the property, the surfaces, how heavy the growth is, and access set the price. You get one firm number before any work starts, and bundling a house, driveway, and porch into one visit usually costs less than booking them separately.
            </p>
            <Link href="/pricing" className="btn-glass btn-sm mt-7">
              How our pricing works <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div data-sc-in="" style={d(90)}>
            <WandSparkles className="h-7 w-7 text-signal-ink" aria-hidden="true" />
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">What does my home need?</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-chrome">
              Pick your surfaces and tell us about shade, water, and trees. The planner shows the right method for each surface, how often to clean it here, and the best months to book.
            </p>
            <Link href="/tools/exterior-cleaning-planner" className="btn-primary mt-7">
              Build my cleaning plan <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* WHERE: town links for local relevance */}
      <section aria-labelledby="area-title" className="mx-auto max-w-7xl px-5 py-20 sm:px-6">
        <div data-sc-in="" className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow on-slab">Service area</p>
            <h2 id="area-title" className="on-slab mt-3 font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
              Local to the Lowcountry. <span className="text-signal-ink">On purpose.</span>
            </h2>
          </div>
          <Link href="/service-areas" className="btn-glass btn-sm">
            All service areas <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((l, i) => (
            <Link key={l.slug} href={`/service-areas/${l.slug}`} data-sc-in="" style={d(i * 50)} className="glass lift group flex cursor-pointer items-start gap-4 rounded-2xl p-5">
              <MapPin className="relative z-[2] mt-1 h-5 w-5 shrink-0 text-signal-ink" aria-hidden="true" />
              <span className="relative z-[2]">
                <span className="block font-display text-lg font-extrabold text-white">Pressure washing in {l.shortName}</span>
                <span className="mt-1 block text-sm leading-relaxed text-chrome">{l.headline}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="home-faq-title" className="mx-auto max-w-4xl px-5 py-20 sm:px-6">
        <h2 id="home-faq-title" data-sc-in="" className="on-slab font-display text-4xl font-extrabold tracking-[-0.02em] text-white sm:text-5xl">
          Straight answers.
        </h2>
        <div className="mt-8 space-y-3">
          {featuredFaqs.map((f, i) => (
            <details key={f.q} data-sc-in="" style={d(i * 40)} className="glass group rounded-2xl">
              <summary className="relative z-[2] flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-display text-lg font-extrabold text-white marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-electric/12 text-xl leading-none text-electric ring-1 ring-electric/35 transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="relative z-[2] px-6 pb-6 text-base leading-relaxed text-chrome">
                <RichText text={f.a} />
              </p>
            </details>
          ))}
        </div>
        <p className="on-slab mt-6 text-base text-chrome">
          More on the <Link href="/faq" className="font-semibold text-electric underline underline-offset-4">full FAQ page</Link>, or{" "}
          <a href={site.smsHref} className="font-semibold text-electric underline underline-offset-4">text Bob at {site.phone}</a>.
        </p>
      </section>
    </>
  );
}
