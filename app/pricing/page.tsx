import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, X, Camera, Ruler, Layers, Sprout, ArrowUpFromLine, Package } from "lucide-react";
import CTABand from "@/components/layout/CTABand";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import RichText from "@/components/ui/RichText";
import { site } from "@/lib/data/site";
import { pageMeta, faqSchema } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Pressure Washing Prices: How Our Quotes Work",
  description:
    "What sets the price of pressure washing and soft washing in Bluffton, Hilton Head, and Beaufort SC, what is included, and how to get one firm quote fast.",
  path: "/pricing",
  image: "/og/page-pricing.jpg",
});

const d = (ms: number) => ({ "--sc-d": `${ms}ms` }) as CSSProperties;

const factors = [
  { icon: Ruler, title: "Size", body: "Square footage of siding, roof, and concrete, and the number of stories. A two-story home has more wall and needs more reach than a ranch with the same footprint." },
  { icon: Layers, title: "Surface", body: "Smooth vinyl rinses fast. Stucco, tabby, and textured surfaces take more dwell time. Pavers take more care than plain concrete. Shingle, metal, and tile roofs each get a different approach." },
  { icon: Sprout, title: "Growth level", body: "A house washed last year is a different job from a north wall that has been green for five. Heavy algae, moss, and rust stains take more product and time." },
  { icon: ArrowUpFromLine, title: "Access", body: "Steep roofs, tight side yards, screened enclosures, slopes, and dense landscaping that needs protecting all add setup time." },
  { icon: Package, title: "Bundling", body: "Setup, travel, and water hookup happen once. A house wash, driveway, and porch in one visit costs less than three separate trips." },
];

const included = [
  "A walkaround before any water moves, to flag problem spots and anything that needs extra care",
  "Pre-wetting, protecting, and rinsing landscaping on every soft wash",
  "The right method for each surface: soft wash, surface-cleaner pressure, or reduced pressure",
  "Detail work on edges, corners, entries, and trim",
  "A final walkthrough with you, or photos if you are not home",
  "Our 100% satisfaction guarantee: if something is not right, we come back and make it right",
];

const redFlags = [
  "A price that is far below every other quote. Someone is skipping the chemistry, the protection, or the rinse.",
  "An hourly rate with no total. You should know the full number before work starts.",
  "Anyone who offers to pressure wash a shingle roof.",
  "A quote given without asking what the surfaces are made of.",
  "Pressure to decide on the spot.",
];

const faqs = [
  {
    q: "Why don't you publish a price list?",
    a: "Because a flat list would be wrong for most homes. Two houses with the same square footage can differ by stories, siding, growth, and access. Instead of a list that misleads, you get one firm number for your property, usually fast if you text photos.",
  },
  {
    q: "How do I get a quote fastest?",
    a: "Text photos of each side of the house and every surface you want cleaned to 843-321-9345, along with your address. That is usually enough for a firm number without a site visit.",
  },
  {
    q: "Is there a minimum charge?",
    a: "Every job has setup and travel no matter how small, so very small jobs are priced to cover that. Ask, and we will tell you straight. Bundling small items into one visit is usually the better value.",
  },
  {
    q: "Do you offer discounts?",
    a: "Bundled visits cost less than separate ones, and our referral program gives you a $25 credit for each neighbor who books, or a $100 Visa card after four referrals.",
  },
  {
    q: "Why do quotes vary so much between companies?",
    a: "Method, equipment, and what is included. A blast-and-go pressure job is cheaper today and green again sooner. A proper soft wash with plant protection costs more to do right and lasts longer. Read [how much pressure washing costs](/blog/how-much-does-pressure-washing-cost-lowcountry).",
  },
];

export default function PricingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <PageHero
        title="One firm number."
        accent="Before any work starts."
        lede="No bait prices, no hourly meter, no surprise add-ons. Here is exactly what sets the price of pressure washing and soft washing in the Lowcountry, what you get for it, and how to get your number fast."
      >
        <Breadcrumbs className="mt-6" crumbs={[{ name: "Pricing", path: "/pricing" }]} />
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-6">
        <div data-sc-in="" className="glass-blue rounded-2xl p-7 sm:p-9">
          <div className="relative z-[2] grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="font-mono-hud text-xs font-bold uppercase tracking-[0.2em] text-electric">The short answer</p>
              <p className="mt-3 text-lg leading-relaxed text-white">
                The price of an exterior cleaning in Bluffton, Hilton Head, or Beaufort is set by five things: the size of the property, the surface materials, how heavy the growth is, how hard it is to reach, and whether you bundle services. No BS Power Wash gives one firm, written number before work starts, usually from photos you text to 843-321-9345.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a href={site.smsHref} className="btn-primary">
                <Camera className="h-4 w-4" aria-hidden="true" /> Text photos for a quote
              </a>
              <Link href="/contact" className="btn-glass">Use the quote form</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-6">
        <h2 data-sc-in="" className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">What sets the price</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {factors.map((f, i) => (
            <div key={f.title} data-sc-in="" style={d(i * 60)} className="glass h-full rounded-2xl p-6">
              <f.icon className="relative z-[2] h-6 w-6 text-electric" aria-hidden="true" />
              <h3 className="relative z-[2] mt-4 font-display text-xl font-extrabold text-white">{f.title}</h3>
              <p className="relative z-[2] mt-2 text-[0.95rem] leading-relaxed text-chrome">{f.body}</p>
            </div>
          ))}
        </div>
        <figure className="glass mt-8 rounded-2xl p-2">
          <Image
            src="/insights/what-sets-the-price.webp"
            alt="Infographic of the five factors that set an exterior cleaning quote: size, surface, growth level, access, and bundling"
            width={1600}
            height={900}
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="relative z-[2] h-auto w-full rounded-xl"
          />
        </figure>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-16 sm:px-6 lg:grid-cols-2">
        <div data-sc-in="" className="glass-deep rounded-2xl p-7 sm:p-9">
          <div className="relative z-[2]">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white">What every quote includes</h2>
            <ul className="mt-6 space-y-3.5">
              {included.map((x) => (
                <li key={x} className="flex gap-3 text-base leading-relaxed text-chrome">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div data-sc-in="" style={d(80)} className="glass-deep rounded-2xl p-7 sm:p-9">
          <div className="relative z-[2]">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white">Quote red flags</h2>
            <p className="mt-3 text-base text-chrome">Whoever you hire, walk away from these.</p>
            <ul className="mt-6 space-y-3.5">
              {redFlags.map((x) => (
                <li key={x} className="flex gap-3 text-base leading-relaxed text-chrome">
                  <X className="mt-0.5 h-5 w-5 shrink-0 text-signal-ink" aria-hidden="true" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base text-chrome">
              More in <Link href="/blog/how-to-choose-pressure-washing-company" className="font-semibold text-electric underline underline-offset-4">how to choose a pressure washing company</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-16 sm:px-6">
        <h2 data-sc-in="" className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">How to get your number fast</h2>
        <ol className="mt-8 space-y-4">
          {[
            "Text photos of each side of the house, the roof if you can see it from the yard, and every surface you want cleaned to 843-321-9345.",
            "Add your address and anything urgent: an HOA deadline, a listing date, or guests arriving.",
            "Get one firm number back, with the method for each surface spelled out.",
            "Pick a date. We text when we are on the way and walk the job with you at the end.",
          ].map((step, i) => (
            <li key={i} data-sc-in="" style={d(i * 60)} className="glass flex gap-5 rounded-2xl p-5">
              <span className="relative z-[2] font-mono-hud text-sm font-bold text-signal-ink">0{i + 1}</span>
              <span className="relative z-[2] text-base leading-relaxed text-chrome">{step}</span>
            </li>
          ))}
        </ol>
        <p className="on-slab mt-6 text-base text-chrome">
          Not sure what to ask for? The <Link href="/tools/exterior-cleaning-planner" className="font-semibold text-electric underline underline-offset-4">exterior cleaning planner</Link> builds a list you can text straight to Bob.
        </p>

        <h2 data-sc-in="" className="on-slab mt-16 font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">Pricing questions</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} data-sc-in="" style={d(i * 50)} className="glass group rounded-2xl">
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
      </section>

      <CTABand title="Get your one firm number." sub="Text photos to 843-321-9345 or send the quote form. Straight answer, no games." />
    </>
  );
}
