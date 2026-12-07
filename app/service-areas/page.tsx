import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CTABand from "@/components/layout/CTABand";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { ArrowRight, MapPin } from "lucide-react";
import { locations } from "@/lib/data/locations";
import { communities } from "@/lib/data/communities";
import { site } from "@/lib/data/site";
import { pageMeta, BUSINESS_ID, abs } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Service Areas: Bluffton, Hilton Head, Beaufort & More",
  description:
    "No BS Power Wash serves Bluffton, Hilton Head Island, Beaufort, Okatie, Hardeeville, and Ridgeland SC with house washing, roof cleaning, and concrete cleaning.",
  path: "/service-areas",
  image: "/og/page-service-areas.jpg",
});

const d = (ms: number) => ({ "--sc-d": `${ms}ms` }) as CSSProperties;

export default function ServiceAreasPage() {
  const towns = Array.from(new Set(communities.map((c) => c.town)));
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "No BS Power Wash service areas",
    itemListElement: locations.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: abs(`/service-areas/${l.slug}`),
      name: `${l.cityName}, SC`,
    })),
    about: { "@id": BUSINESS_ID },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
      <PageHero
        eyebrow="Service areas"
        title="Where"
        accent="we wash."
        lede={`${site.areasLine}. Not sure if you are in range? Call or text ${site.phone} and ask. If we cannot get to you, we will say so.`}
      >
        <Breadcrumbs className="mt-6" crumbs={[{ name: "Service Areas", path: "/service-areas" }]} />
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-6">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((l, i) => (
            <Link key={l.slug} href={`/service-areas/${l.slug}`} data-sc-in="" style={d(i * 60)} className="glass lift group flex h-full cursor-pointer flex-col rounded-2xl p-2">
              <div className="relative z-[2] aspect-[16/10] overflow-hidden rounded-xl">
                <Image src={`/results/${l.image}`} alt={l.imageAlt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover" />
              </div>
              <div className="relative z-[2] flex flex-1 flex-col px-4 pb-4 pt-5">
                <span className="flex items-center gap-2.5">
                  <MapPin className="h-5 w-5 text-signal-ink" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-extrabold text-white">{l.shortName}</h2>
                </span>
                <p className="mt-2 text-sm font-semibold text-mist">{l.county}</p>
                <p className="mt-3 font-display text-base font-bold text-electric">{l.headline}</p>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-chrome">{l.localIssues.map((x) => x.title).join(" · ")}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-electric">
                  Pressure washing in {l.shortName} <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="band glass-deep my-10 overflow-hidden">
        <div className="relative z-[2] mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-sc-in="">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">One climate. Six very different towns.</h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-chrome">
              <p>
                Every town we serve shares the same Lowcountry problem: humidity, shade, and spring pollen that feed algae and mildew on every surface. But the details change from town to town, and so does the work.
              </p>
              <p>
                Hilton Head adds salt air and vacation rentals. Beaufort has historic surfaces that cannot take pressure. Bluffton and Okatie have river humidity and deep oak shade. Hardeeville is mostly new construction, and Ridgeland has bigger wooded lots and more brick and block. Each town page covers what homes there are up against and when to book.
              </p>
              <p>
                We work in gated and HOA communities throughout the area. Share gate instructions and any rules on work hours when you book.
              </p>
            </div>
          </div>
          <div data-sc-in="" style={d(80)}>
            <h3 className="font-display text-xl font-extrabold text-white">Communities we work in</h3>
            <div className="mt-5 space-y-5">
              {towns.map((t) => {
                const loc = locations.find((l) => l.shortName === t);
                return (
                  <div key={t}>
                    <p className="text-sm font-bold uppercase tracking-[0.14em] text-mist">
                      {loc ? <Link href={`/service-areas/${loc.slug}`} className="hover:text-white">{t}</Link> : t}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {communities
                        .filter((c) => c.town === t)
                        .map((c) => (
                          <li key={c.name} className="chip px-3.5 py-2 text-[0.7rem]">{c.name}</li>
                        ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-6 sm:px-6">
        <div data-sc-in="" className="glass-blue rounded-2xl p-7">
          <p className="relative z-[2] text-lg leading-relaxed text-chrome">
            <strong className="text-white">Realtors and property managers:</strong> we handle pre-listing cleans and turnover work on a schedule that fits your photographer and your check-in dates, across every community we serve.{" "}
            <Link href="/commercial-hoa-property-management" className="font-semibold text-electric underline underline-offset-4">How we work with managers and agents</Link>.
          </p>
        </div>
      </section>
      <CTABand />
    </>
  );
}
