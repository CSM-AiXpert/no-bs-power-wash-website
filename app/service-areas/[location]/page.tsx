import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import CTABand from "@/components/layout/CTABand";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import RichText from "@/components/ui/RichText";
import { locations, getLocation } from "@/lib/data/locations";
import { services } from "@/lib/data/services";
import { posts } from "@/lib/data/blog";
import { site } from "@/lib/data/site";
import { pageMeta, faqSchema, BUSINESS_ID, abs } from "@/lib/seo";

export function generateStaticParams() {
  return locations.map((l) => ({ location: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }): Promise<Metadata> {
  const { location: slug } = await params;
  const l = getLocation(slug);
  if (!l) return {};
  return pageMeta({
    title: l.metaTitle,
    description: l.metaDescription,
    path: `/service-areas/${l.slug}`,
    image: `/og/area-${l.slug}.jpg`,
    imageAlt: `Pressure washing and soft washing in ${l.shortName}, SC`,
  });
}

const d = (ms: number) => ({ "--sc-d": `${ms}ms` }) as CSSProperties;

/** articles that mention this town by name or that cover the town's top services */
function townReading(slug: string, name: string, top: string[]) {
  const named = posts.filter((p) => p.body.some((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : "").includes(name)));
  const bySvc = posts.filter((p) => top.includes(p.serviceSlug));
  const seen = new Set<string>();
  return [...named, ...bySvc].filter((p) => (seen.has(p.slug) ? false : (seen.add(p.slug), true))).slice(0, 4);
}

export default async function LocationPage({ params }: { params: Promise<{ location: string }> }) {
  const { location: slug } = await params;
  const l = getLocation(slug);
  if (!l) notFound();
  const top = services.filter((s) => l.topServices.includes(s.slug));
  const rest = services.filter((s) => !l.topServices.includes(s.slug));
  const others = locations.filter((x) => x.slug !== l.slug);
  const reading = townReading(l.slug, l.shortName, l.topServices);

  const placeSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${abs(`/service-areas/${l.slug}`)}#webpage`,
    name: l.name,
    description: l.metaDescription,
    url: abs(`/service-areas/${l.slug}`),
    about: { "@type": "City", name: l.cityName, containedInPlace: { "@type": "AdministrativeArea", name: `${l.county}, South Carolina` } },
    mainEntity: {
      "@type": "Service",
      name: `Pressure washing and soft washing in ${l.cityName}, SC`,
      serviceType: "Exterior cleaning",
      provider: { "@id": BUSINESS_ID },
      areaServed: { "@type": "City", name: l.cityName, containedInPlace: { "@type": "State", name: "South Carolina" } },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `Services in ${l.cityName}`,
        itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.shortName, url: abs(`/services/${s.slug}`) } })),
      },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(l.faqs)) }} />

      <section className="relative isolate mx-auto max-w-6xl px-5 pb-14 pt-32 sm:px-6 sm:pt-36">
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 -z-10" />
        <Breadcrumbs crumbs={[{ name: "Service Areas", path: "/service-areas" }, { name: l.shortName, path: `/service-areas/${l.slug}` }]} />
        <h1 className="font-hero on-slab mt-3 text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.9] text-white text-balance">{l.name}</h1>
        <p className="on-slab mt-4 font-display text-xl font-bold text-signal-ink sm:text-2xl">{l.headline}</p>
        <p className="on-slab mt-5 max-w-3xl text-lg leading-relaxed text-chrome">{l.intro}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">Get a Free Quote</Link>
          <a href={site.phoneHref} className="btn-glass">Call or text {site.phone}</a>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-14 sm:px-6 lg:grid-cols-[1.35fr_1fr]">
        <div data-sc-in="" className="glass-deep rounded-2xl p-7 sm:p-9">
          <div className="relative z-[2] space-y-5 text-[1.05rem] leading-relaxed text-chrome">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white">Exterior cleaning in {l.shortName}, the right way</h2>
            {l.overview.map((para, i) => (
              <p key={i}>
                <RichText text={para} />
              </p>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div data-sc-in="" style={d(80)} className="glass rounded-2xl p-2">
            <div className="relative z-[2] aspect-[4/3] overflow-hidden rounded-xl">
              <Image src={`/results/${l.image}`} alt={l.imageAlt} fill sizes="(max-width: 1024px) 100vw, 420px" className="object-cover" />
            </div>
            <p className="relative z-[2] px-3 pb-2 pt-3 text-sm text-mist">A recent No BS Power Wash job in the Lowcountry. <Link href="/results" className="text-electric hover:underline">See more results</Link>.</p>
          </div>
          <div data-sc-in="" style={d(160)} className="glass-blue rounded-2xl p-7">
            <div className="relative z-[2]">
              <CalendarDays className="h-6 w-6 text-electric" aria-hidden="true" />
              <h2 className="mt-3 font-display text-xl font-extrabold text-white">When to book in {l.shortName}</h2>
              <p className="mt-3 text-base leading-relaxed text-chrome">{l.seasonal}</p>
              <Link href="/tools/exterior-cleaning-planner" className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-electric">
                Build a cleaning plan <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band glass-deep my-10 overflow-hidden">
        <div className="relative z-[2] mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <h2 data-sc-in="" className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white">
            What {l.shortName} properties are <span className="text-signal-ink">up against</span>
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {l.localIssues.map((i, n) => (
              <div key={i.title} data-sc-in="" style={d(n * 70)} className="glass h-full rounded-2xl p-6">
                <h3 className="relative z-[2] font-display text-lg font-extrabold text-white">{i.title}</h3>
                <p className="relative z-[2] mt-2 text-base leading-relaxed text-chrome">{i.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
        <h2 data-sc-in="" className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white">Top services in {l.shortName}</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {top.map((s, n) => (
            <Link key={s.slug} href={`/services/${s.slug}`} data-sc-in="" style={d(n * 70)} className="glass lift group flex h-full cursor-pointer flex-col rounded-2xl p-6">
              <span className="relative z-[2] flex items-center justify-between gap-4">
                <span className="font-display text-xl font-extrabold text-white">{s.shortName} in {l.shortName}</span>
                <ArrowRight className="h-5 w-5 shrink-0 text-electric transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
              </span>
              <span className="relative z-[2] mt-3 block text-base leading-relaxed text-chrome">{l.serviceNotes[s.slug] ?? s.tagline}</span>
            </Link>
          ))}
        </div>
        <p className="on-slab mt-6 text-base text-chrome">
          Also available in {l.shortName}:{" "}
          {rest.map((s, i) => (
            <span key={s.slug}>
              <Link href={`/services/${s.slug}`} className="font-semibold text-electric hover:underline">{s.shortName}</Link>
              {i < rest.length - 1 ? ", " : "."}
            </span>
          ))}
        </p>

        <h2 data-sc-in="" className="on-slab mt-14 font-display text-3xl font-extrabold tracking-[-0.02em] text-white">Communities we serve in {l.shortName}</h2>
        <p className="on-slab mt-3 max-w-3xl text-base leading-relaxed text-chrome">
          We work in gated and HOA communities across {l.shortName}. Share gate instructions and any rules on work hours when you book, and we will work within them.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2.5">
          {l.communities.map((c) => (
            <li key={c} className="chip chip-red px-4 py-2.5 text-[0.72rem]">{c}</li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-4xl px-5 pb-16 sm:px-6">
        <h2 data-sc-in="" className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">{l.shortName} questions</h2>
        <div className="mt-8 space-y-3">
          {l.faqs.map((f, i) => (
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

        {reading.length > 0 && (
          <>
            <h3 className="on-slab mt-14 font-display text-2xl font-extrabold text-white">Useful reading for {l.shortName} homeowners</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {reading.map((p, i) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} data-sc-in="" style={d(i * 70)} className="glass lift cursor-pointer rounded-2xl p-5">
                  <p className="relative z-[2] font-mono-hud text-[0.7rem] font-bold uppercase tracking-[0.16em] text-mist">{p.service}</p>
                  <p className="relative z-[2] mt-2 font-display text-lg font-extrabold leading-snug text-white">{p.title}</p>
                </Link>
              ))}
            </div>
          </>
        )}

        <p className="on-slab mt-12 flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-chrome">
          <MapPin className="h-4 w-4 text-signal-ink" aria-hidden="true" /> Also serving:{" "}
          {others.map((o, i) => (
            <span key={o.slug}>
              <Link href={`/service-areas/${o.slug}`} className="font-semibold text-electric hover:underline">{o.shortName}</Link>
              {i < others.length - 1 ? " · " : ""}
            </span>
          ))}
        </p>
      </section>

      <CTABand title={`Get your ${l.shortName} property cleaned without the hassle.`} />
    </>
  );
}
