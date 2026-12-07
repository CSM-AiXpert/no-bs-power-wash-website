import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { Building2, Camera, KeyRound, Store, Check, ArrowRight } from "lucide-react";
import CTABand from "@/components/layout/CTABand";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import RichText from "@/components/ui/RichText";
import { site } from "@/lib/data/site";
import { pageMeta, faqSchema, BUSINESS_ID, abs } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "HOA, Realtor & Property Manager Pressure Washing",
  description:
    "Exterior cleaning for HOAs, realtors, vacation rental and property managers, and light commercial properties in Bluffton, Hilton Head, and Beaufort SC.",
  path: "/commercial-hoa-property-management",
  image: "/og/page-commercial-hoa-property-management.jpg",
});

const d = (ms: number) => ({ "--sc-d": `${ms}ms` }) as CSSProperties;

const audiences = [
  {
    id: "hoa",
    icon: Building2,
    title: "HOAs and community managers",
    body: "Common-area walkways, entry monuments, amenity centers, pool decks, mailbox kiosks, and fences. Plus a straight answer for residents who get an appearance letter and need it handled before the deadline.",
    points: [
      "Work scheduled around resident traffic, amenity hours, and community rules",
      "One point of contact: the owner, not a call center",
      "Residents with violation letters can text the deadline and get a real date",
    ],
  },
  {
    id: "realtors",
    icon: Camera,
    title: "Realtors and sellers",
    body: "The listing photo is the first showing. Siding, roof streaks, driveway, and entry cleaned and dry before the photographer arrives.",
    points: [
      "Scheduled backward from your photo date",
      "Roof streaks removed so they are not the first thing buyers and inspectors notice",
      "Vacant listings handled with gate codes and photo confirmation",
    ],
  },
  {
    id: "rentals",
    icon: KeyRound,
    title: "Vacation rental and property managers",
    body: "Salt film, pool decks, lanais, and guest-facing entries on Hilton Head and across the Lowcountry, cleaned around checkout and check-in.",
    points: [
      "Work fit between turnovers, with surfaces dry before arrival",
      "Photos of the finished job on request, for owners who are out of town",
      "Multiple properties can be scheduled on the same route",
    ],
  },
  {
    id: "commercial",
    icon: Store,
    title: "Light commercial",
    body: "Storefront walks, entries, building fronts, and dumpster pads for local businesses and offices.",
    points: [
      "Scheduled around your business hours so customers are not walking through wet work",
      "Pressure on concrete and block, soft wash on painted and stucco fronts",
      "Straight pricing per property, quoted before work starts",
    ],
  },
];

const faqs = [
  {
    q: "Can you clean HOA common areas on a schedule?",
    a: "Yes. Tell us which areas, how often, and any rules on hours or noise, and we will propose a schedule and a straight price per visit.",
  },
  {
    q: "How fast can you handle a resident's HOA violation?",
    a: "Have the resident call or text 843-321-9345 with the deadline. We give a real date, not a vague window, and most appearance violations are a one-visit fix. See [got an HOA letter](/blog/hoa-letter-exterior-cleaning).",
  },
  {
    q: "Can you clean a listing before the photographer?",
    a: "Yes. Give us the shoot date and the address. We schedule the wash a few days before so everything is dry and settled. More in [exterior cleaning before listing](/blog/exterior-cleaning-before-listing-your-home).",
  },
  {
    q: "Do you work on vacant or out-of-town properties?",
    a: "Yes. With gate codes and access to an outdoor spigot, we can clean without anyone on site, and we can send photos of the finished job if you ask.",
  },
  {
    q: "Do you handle large commercial buildings?",
    a: "We focus on homes and light commercial work: storefronts, entries, walks, and smaller buildings. For anything bigger, call and ask. If it is not a fit, we will say so.",
  },
];

export default function CommercialPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Exterior cleaning for HOAs, property managers, realtors, and light commercial properties",
    serviceType: "Commercial pressure washing and soft washing",
    url: abs("/commercial-hoa-property-management"),
    provider: { "@id": BUSINESS_ID },
    audience: audiences.map((a) => ({ "@type": "BusinessAudience", name: a.title })),
    areaServed: ["Bluffton", "Hilton Head Island", "Beaufort", "Okatie", "Hardeeville", "Ridgeland"].map((name) => ({ "@type": "City", name })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }} />
      <PageHero
        title="HOAs, realtors, rentals, and storefronts."
        accent="On your schedule."
        lede="You have deadlines: a photo date, a check-in, a board meeting, a compliance letter. We schedule backward from yours, use the right method on every surface, and quote one straight number per property."
      >
        <Breadcrumbs className="mt-6" crumbs={[{ name: "HOAs, Realtors & Property Managers", path: "/commercial-hoa-property-management" }]} />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href={site.phoneHref} className="btn-primary">Call or text {site.phone}</a>
          <Link href="/contact" className="btn-glass">Send the details</Link>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          {audiences.map((a, i) => (
            <article key={a.id} id={a.id} data-sc-in="" style={d(i * 70)} className="glass-deep scroll-mt-28 rounded-2xl p-7 sm:p-9">
              <div className="relative z-[2]">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-electric/12 ring-1 ring-electric/35">
                  <a.icon className="h-6 w-6 text-electric" aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-extrabold text-white">{a.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-chrome">{a.body}</p>
                <ul className="mt-5 space-y-2.5">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[0.95rem] leading-relaxed text-chrome">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="band glass-deep my-10 overflow-hidden">
        <div className="relative z-[2] mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div data-sc-in="">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">How working with us goes</h2>
            <ol className="mt-6 space-y-4 text-base leading-relaxed text-chrome">
              <li><strong className="text-white">1. Send the property and the deadline.</strong> Address, what needs cleaning, and the date that matters: photos, check-in, inspection, or compliance.</li>
              <li><strong className="text-white">2. Get one number per property.</strong> The method for each surface is spelled out, so there are no surprises for owners or boards.</li>
              <li><strong className="text-white">3. We schedule backward from your date.</strong> Wet surfaces are dry before guests, photographers, or residents need them.</li>
              <li><strong className="text-white">4. Walkthrough or photos.</strong> On site with you, or photos on request when nobody is there. If anything is not right, we come back and make it right.</li>
            </ol>
          </div>
          <div data-sc-in="" style={d(90)} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image src="/results/pressure-washing-rig-set-up-at-a-large-home-driveway-project.webp" alt="No BS Power Wash trailer rig set up in front of a large stucco home" fill sizes="(max-width: 1024px) 100vw, 520px" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-6">
        <h2 data-sc-in="" className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">Questions from managers and agents</h2>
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
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {[
            { href: "/blog/hilton-head-vacation-rental-exterior-cleaning", t: "The vacation rental exterior checklist" },
            { href: "/blog/hoa-letter-exterior-cleaning", t: "Got an HOA letter? Here is what to do" },
            { href: "/blog/exterior-cleaning-before-listing-your-home", t: "Why exterior cleaning comes before the photographer" },
            { href: "/blog/how-to-choose-pressure-washing-company", t: "How to choose a pressure washing company" },
          ].map((r, i) => (
            <Link key={r.href} href={r.href} data-sc-in="" style={d(i * 60)} className="glass lift group flex cursor-pointer items-center justify-between gap-3 rounded-2xl p-5">
              <span className="relative z-[2] font-display text-lg font-extrabold leading-snug text-white">{r.t}</span>
              <ArrowRight className="relative z-[2] h-5 w-5 shrink-0 text-electric transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <CTABand title="Send the property. Get the date." sub="Call or text 843-321-9345 with the address and your deadline." />
    </>
  );
}
