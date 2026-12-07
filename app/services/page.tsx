import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import CTABand from "@/components/layout/CTABand";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import ServiceIcon from "@/components/ui/ServiceIcon";
import RichText from "@/components/ui/RichText";
import { services } from "@/lib/data/services";
import { pageMeta, faqSchema, BUSINESS_ID, abs } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Exterior Cleaning Services in Bluffton & Hilton Head",
  description:
    "House washing, soft washing, roof cleaning, driveway and concrete cleaning, fence and deck cleaning, and screened porch cleaning across the SC Lowcountry.",
  path: "/services",
  image: "/og/page-services.jpg",
});

const d = (ms: number) => ({ "--sc-d": `${ms}ms` }) as CSSProperties;

const problems: [string, string, string][] = [
  ["Green or black film on the siding", "house-washing", "Soft wash that kills algae and mildew at the root"],
  ["Black streaks running down the roof", "roof-cleaning", "Low-pressure roof treatment, never a pressure washer"],
  ["Dark, slick driveway, walkway, or pool deck", "driveway-concrete-cleaning", "Pre-treat plus a rotary surface cleaner for an even finish"],
  ["Stucco, tabby, or painted wood looking dingy", "soft-washing", "Soft wash that protects the finish"],
  ["Pollen and mildew all over the screened porch", "screened-porch-cleaning", "Low-pressure wash of screens, frames, ceiling, and floor"],
  ["Gray or green fence and deck boards", "fence-deck-cleaning", "Pre-treat plus reduced pressure along the grain"],
  ["Heavy grime on brick, block, or commercial concrete", "pressure-power-washing", "Pre-treat plus controlled pressure"],
];

const faqs = [
  {
    q: "Which service do I need?",
    a: "Start with the surface. Siding, roofs, screens, and stucco need a soft wash. Concrete, pavers, brick, and block can take pressure. Wood gets reduced pressure. If you are not sure, the [exterior cleaning planner](/tools/exterior-cleaning-planner) sorts it out, or text photos to 843-321-9345.",
  },
  {
    q: "Can I book more than one service in a visit?",
    a: "Yes, and it is usually cheaper. Setup and travel happen once, so a house wash, driveway, and porch together cost less than three separate visits.",
  },
  {
    q: "Do you clean gutters or windows?",
    a: "A house wash rinses the outside face of the gutters and the windows as part of the job. It is not a gutter clean-out or a streak-free window cleaning, and we will tell you that up front.",
  },
  {
    q: "Do you work on commercial properties?",
    a: "Yes, light commercial: storefront walks, entries, building fronts, and HOA common areas. See [HOAs, realtors, and property managers](/commercial-hoa-property-management).",
  },
];

export default function ServicesPage() {
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Exterior cleaning services",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: { "@type": "Service", name: s.shortName, url: abs(`/services/${s.slug}`), description: s.answer, provider: { "@id": BUSINESS_ID } },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <PageHero
        eyebrow="Services"
        title="The right clean for"
        accent="every surface."
        lede="Pressure washing, power washing, and soft washing are not interchangeable. Each service below explains what we clean, how we clean it, what it costs to do right, and why the method matters."
      >
        <Breadcrumbs className="mt-6" crumbs={[{ name: "Services", path: "/services" }]} />
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Link key={s.slug} href={`/services/${s.slug}`} data-sc-in="" style={d(i * 60)} className="glass lift group flex h-full cursor-pointer flex-col rounded-2xl p-2">
              <div className="relative z-[2] aspect-[16/10] overflow-hidden rounded-xl">
                <Image src={`/results/${s.images[0]}`} alt={`${s.shortName} result`} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
              </div>
              <div className="relative z-[2] flex flex-1 flex-col px-4 pb-4 pt-5">
                <span className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-electric/12 ring-1 ring-electric/35">
                    <ServiceIcon name={s.icon} className="h-5 w-5 text-electric" />
                  </span>
                  <h2 className="font-display text-2xl font-extrabold text-white">{s.shortName}</h2>
                </span>
                <p className="mt-3 font-display text-base font-bold text-electric">{s.tagline}</p>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-chrome">{s.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-electric">
                  Details, pricing factors, and FAQs <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
          <Link href="/commercial-hoa-property-management" data-sc-in="" className="glass-blue lift group flex h-full cursor-pointer flex-col justify-center rounded-2xl p-7">
            <h2 className="relative z-[2] font-display text-2xl font-extrabold text-white">HOAs, realtors, rentals, and storefronts</h2>
            <p className="relative z-[2] mt-3 text-[0.95rem] leading-relaxed text-chrome">Scheduled backward from your photo date, check-in, or compliance deadline, with one number per property.</p>
            <span className="relative z-[2] mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-electric">
              For managers and agents <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      <section className="band glass-deep my-10 overflow-hidden">
        <div className="relative z-[2] mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <h2 data-sc-in="" className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            Start with the problem. <span className="text-electric">We will match the method.</span>
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border-2 border-white/10">
            <table className="data-table min-w-[40rem]">
              <caption>What you are seeing, and what fixes it</caption>
              <thead>
                <tr>
                  <th scope="col">What you see</th>
                  <th scope="col">Service</th>
                  <th scope="col">Method</th>
                </tr>
              </thead>
              <tbody>
                {problems.map(([p, slug, m]) => {
                  const s = services.find((x) => x.slug === slug)!;
                  return (
                    <tr key={p}>
                      <th scope="row">{p}</th>
                      <td>
                        <Link href={`/services/${slug}`} className="font-semibold text-electric hover:underline">{s.shortName}</Link>
                      </td>
                      <td>{m}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <div data-sc-in="" className="glass rounded-2xl p-6">
              <h3 className="relative z-[2] font-display text-xl font-extrabold text-white">Not sure what you need?</h3>
              <p className="relative z-[2] mt-2 text-[0.95rem] leading-relaxed text-chrome">
                The planner shows the method, frequency, and best months for every surface on your property, and texts the list to Bob.
              </p>
              <Link href="/tools/exterior-cleaning-planner" className="btn-primary btn-sm relative z-[2] mt-5">Build my plan</Link>
            </div>
            <div data-sc-in="" style={d(80)} className="glass rounded-2xl p-6">
              <h3 className="relative z-[2] font-display text-xl font-extrabold text-white">Bundle and save the trip</h3>
              <p className="relative z-[2] mt-2 text-[0.95rem] leading-relaxed text-chrome">
                House, driveway, and porch in one visit costs less than three separate visits. See <Link href="/pricing" className="font-semibold text-electric underline underline-offset-4">how our pricing works</Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-6">
        <h2 data-sc-in="" className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">Service questions</h2>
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
      <CTABand />
    </>
  );
}
