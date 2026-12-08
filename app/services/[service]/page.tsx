import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Check, ArrowRight, AlertTriangle, ClipboardList, Clock, Tag } from "lucide-react";
import CTABand from "@/components/layout/CTABand";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import BeforeAfterSlider from "@/components/results/BeforeAfterSlider";
import RichText from "@/components/ui/RichText";
import ServiceMedia from "@/components/ui/ServiceMedia";
import { services, getService } from "@/lib/data/services";
import { pairs } from "@/lib/data/results";
import { posts } from "@/lib/data/blog";
import { locations } from "@/lib/data/locations";
import { site } from "@/lib/data/site";
import { pageMeta, faqSchema, BUSINESS_ID, abs } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ service: string }> }): Promise<Metadata> {
  const { service: slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({
    title: s.metaTitle,
    description: s.metaDescription,
    path: `/services/${s.slug}`,
    image: `/og/service-${s.slug}.jpg`,
    imageAlt: `${s.shortName} by No BS Power Wash in the South Carolina Lowcountry`,
  });
}

const d = (ms: number) => ({ "--sc-d": `${ms}ms` }) as CSSProperties;

export default async function ServicePage({ params }: { params: Promise<{ service: string }> }) {
  const { service: slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const servicePairs = pairs.filter((p) => s.pairs.includes(p.id)).slice(0, 2);
  const related = s.relatedBlogSlugs
    .map((rs) => posts.find((p) => p.slug === rs))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, 4);
  const towns = locations.filter((l) => l.topServices.includes(s.slug));
  const otherServices = services.filter((x) => x.slug !== s.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${abs(`/services/${s.slug}`)}#service`,
    name: s.shortName,
    serviceType: s.shortName,
    description: s.answer,
    url: abs(`/services/${s.slug}`),
    image: abs(`/results/${s.images[0]}`),
    provider: { "@id": BUSINESS_ID },
    areaServed: locations.map((l) => ({ "@type": "City", name: l.cityName, containedInPlace: { "@type": "State", name: "South Carolina" } })),
    audience: { "@type": "Audience", audienceType: "Homeowners, HOAs, realtors, and property managers" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(s.faqs)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />

      <section className="relative isolate mx-auto max-w-6xl px-5 pb-14 pt-32 sm:px-6 sm:pt-36">
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 -z-10" />
        <Breadcrumbs crumbs={[{ name: "Services", path: "/services" }, { name: s.shortName, path: `/services/${s.slug}` }]} />
        <h1 className="font-hero on-slab mt-3 text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.9] text-white text-balance">{s.name}</h1>
        <p className="on-slab mt-4 font-display text-xl font-bold text-electric sm:text-2xl">{s.tagline}</p>
        <p className="on-slab mt-5 max-w-3xl text-lg leading-relaxed text-chrome">{s.description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="btn-primary">Get a Free Quote</Link>
          <a href={site.phoneHref} className="btn-glass">Call or text {site.phone}</a>
        </div>
      </section>

      {/* quotable answer + long-form overview */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 pb-16 sm:px-6 lg:grid-cols-[1fr_1.35fr]">
        <div data-sc-in="" className="glass-blue h-fit rounded-2xl p-7 sm:p-8 lg:sticky lg:top-24">
          <div className="relative z-[2]">
            <p className="font-mono-hud text-xs font-bold uppercase tracking-[0.2em] text-electric">In plain English</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-white">What is {s.shortName.toLowerCase()}?</h2>
            <p className="mt-4 text-base leading-relaxed text-chrome">{s.answer}</p>
            <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-xl">
              <ServiceMedia slug={s.slug} src={`/results/${s.images[0]}`} alt={`${s.shortName} result from a No BS Power Wash job`} sizes="(max-width: 1024px) 100vw, 440px" />
            </div>
          </div>
        </div>
        <div data-sc-in="" style={d(80)} className="glass-deep rounded-2xl p-7 sm:p-9">
          <div className="relative z-[2] space-y-5 text-[1.05rem] leading-relaxed text-chrome">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white">How we approach it</h2>
            {s.overview.map((para, i) => (
              <p key={i}>
                <RichText text={para} />
              </p>
            ))}
            <h3 className="pt-3 font-display text-xl font-extrabold text-white">Signs it is time</h3>
            <ul className="space-y-3">
              {s.signs.map((x) => (
                <li key={x} className="flex gap-3">
                  <AlertTriangle className="mt-1 h-4 w-4 shrink-0 text-signal-ink" aria-hidden="true" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-16 sm:px-6 lg:grid-cols-2">
        <div data-sc-in="" className="glass-deep rounded-2xl p-7 sm:p-9">
          <div className="relative z-[2]">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white">What this solves</h2>
            <ul className="mt-6 space-y-3.5">
              {s.solves.map((x) => (
                <li key={x} className="flex gap-3 text-base leading-relaxed text-chrome">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-electric" aria-hidden="true" />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 font-display text-lg font-extrabold text-white">Surfaces we handle</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {s.surfaces.map((x) => (
                <span key={x} className="chip px-3.5 py-2 text-[0.7rem]">{x}</span>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div data-sc-in="" style={d(80)} className="glass-blue rounded-2xl p-7 sm:p-9">
            <div className="relative z-[2]">
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white">Why method matters</h2>
              <p className="mt-4 text-base leading-relaxed text-chrome">{s.methodNote}</p>
            </div>
          </div>
          <ol data-sc-in="" style={d(160)} className="glass rounded-2xl p-7 sm:p-9">
            {s.process.map((p, i) => (
              <li key={p.title} className={`relative z-[2] flex gap-4 ${i > 0 ? "mt-5 border-t border-white/10 pt-5" : ""}`}>
                <span className="font-mono-hud mt-0.5 text-xs font-bold uppercase tracking-[0.2em] text-signal-ink">Step {i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-white">{p.title}</h3>
                  <p className="mt-1 text-base leading-relaxed text-chrome">{p.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* the questions every buyer has before they call: price, time, prep */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-6">
        <h2 data-sc-in="" className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
          Price, timing, and prep. <span className="text-electric">Straight.</span>
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          <div data-sc-in="" className="glass rounded-2xl p-7">
            <div className="relative z-[2]">
              <Tag className="h-6 w-6 text-electric" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-extrabold text-white">What sets the price</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.95rem] leading-relaxed text-chrome">
                {s.pricingFactors.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-chrome">
                You get one firm number before any work starts. More in <Link href="/pricing" className="font-semibold text-electric underline underline-offset-4">how our pricing works</Link>.
              </p>
            </div>
          </div>
          <div data-sc-in="" style={d(80)} className="glass rounded-2xl p-7">
            <div className="relative z-[2]">
              <Clock className="h-6 w-6 text-electric" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-extrabold text-white">How long it takes</h3>
              <p className="mt-4 text-[0.95rem] leading-relaxed text-chrome">
                <RichText text={s.timing} />
              </p>
            </div>
          </div>
          <div data-sc-in="" style={d(160)} className="glass rounded-2xl p-7">
            <div className="relative z-[2]">
              <ClipboardList className="h-6 w-6 text-electric" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-extrabold text-white">Before we arrive</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-[0.95rem] leading-relaxed text-chrome">
                {s.prep.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {servicePairs.length > 0 && (
        <section className="band glass-deep my-10 overflow-hidden">
          <div className="relative z-[2] mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
            <div data-sc-in="" className="flex flex-wrap items-end justify-between gap-5">
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                Real {s.shortName.toLowerCase()} <span className="text-electric">results</span>
              </h2>
              <Link href="/results" className="btn-glass btn-sm">
                Full results gallery <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {servicePairs.map((p) => (
                <BeforeAfterSlider key={p.id} before={p.before} after={p.after} beforeAlt={p.beforeAlt} afterAlt={p.afterAlt} title={p.title} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-4xl px-5 py-16 sm:px-6">
        <h2 data-sc-in="" className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">{s.shortName} questions</h2>
        <div className="mt-8 space-y-3">
          {s.faqs.map((f, i) => (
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
        <p className="on-slab mt-6 text-base text-chrome">
          More answers on the <Link href="/faq" className="font-semibold text-electric underline underline-offset-4">full FAQ page</Link>.
        </p>

        {related.length > 0 && (
          <>
            <h3 className="on-slab mt-14 font-display text-2xl font-extrabold text-white">Read before you book</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {related.map((p, i) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} data-sc-in="" style={d(i * 70)} className="glass lift cursor-pointer rounded-2xl p-5">
                  <p className="relative z-[2] font-mono-hud text-[0.7rem] font-bold uppercase tracking-[0.16em] text-mist">{p.readTime}</p>
                  <p className="relative z-[2] mt-2 font-display text-lg font-extrabold leading-snug text-white">{p.title}</p>
                </Link>
              ))}
            </div>
          </>
        )}

        <h3 className="on-slab mt-14 font-display text-2xl font-extrabold text-white">{s.shortName} near you</h3>
        <p className="on-slab mt-3 text-base leading-relaxed text-chrome">
          We offer {s.shortName.toLowerCase()} across the Lowcountry, including{" "}
          {(towns.length ? towns : locations).map((l, i, arr) => (
            <span key={l.slug}>
              <Link href={`/service-areas/${l.slug}`} className="font-semibold text-electric hover:underline">{l.shortName}</Link>
              {i < arr.length - 2 ? ", " : i === arr.length - 2 ? ", and " : ""}
            </span>
          ))}
          . Not sure you are in range? <a href={site.smsHref} className="font-semibold text-electric hover:underline">Text {site.phone}</a> and ask.
        </p>

        <h3 className="on-slab mt-12 font-display text-2xl font-extrabold text-white">Other services</h3>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {otherServices.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="chip px-4 py-2.5 text-[0.72rem] hover:text-white">
              {o.shortName}
            </Link>
          ))}
        </div>
      </section>

      <CTABand title={`Get a straight quote on ${s.shortName.toLowerCase()}.`} />
    </>
  );
}
