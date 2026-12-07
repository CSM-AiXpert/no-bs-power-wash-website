import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import CTABand from "@/components/layout/CTABand";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import RichText from "@/components/ui/RichText";
import { faqGroups, allGeneralFaqs } from "@/lib/data/faq";
import { services } from "@/lib/data/services";
import { pageMeta, faqSchema } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Pressure Washing & Soft Washing FAQ",
  description:
    "Straight answers about pressure washing, soft washing, roof cleaning, pricing, scheduling, plants, HOAs, and rentals in Bluffton, Hilton Head, and Beaufort SC.",
  path: "/faq",
  image: "/og/page-faq.jpg",
});

const d = (ms: number) => ({ "--sc-d": `${ms}ms` }) as CSSProperties;
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Item({ q, a, i }: { q: string; a: string; i: number }) {
  return (
    <details data-sc-in="" style={d((i % 6) * 40)} className="glass group rounded-2xl">
      <summary className="relative z-[2] flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 font-display text-lg font-extrabold text-white marker:hidden [&::-webkit-details-marker]:hidden">
        {q}
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-electric/12 text-xl leading-none text-electric ring-1 ring-electric/35 transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
      </summary>
      <p className="relative z-[2] px-6 pb-6 text-base leading-relaxed text-chrome">
        <RichText text={a} />
      </p>
    </details>
  );
}

export default function FaqPage() {
  const serviceGroups = services.map((s) => ({ id: s.slug, title: s.shortName, items: s.faqs, href: `/services/${s.slug}` }));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema([...allGeneralFaqs, ...services.flatMap((s) => s.faqs)])) }} />
      <PageHero
        title="Questions,"
        accent="answered straight."
        lede="Everything Lowcountry homeowners ask us about pressure washing, soft washing, roofs, pricing, scheduling, and HOAs. If your question is not here, text Bob at 843-321-9345."
      >
        <Breadcrumbs className="mt-6" crumbs={[{ name: "FAQ", path: "/faq" }]} />
      </PageHero>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 sm:px-6 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="FAQ topics" className="h-fit lg:sticky lg:top-24">
          <p className="eyebrow on-slab">Topics</p>
          <ul className="mt-4 space-y-2 text-[0.95rem]">
            {faqGroups.map((g) => (
              <li key={g.id}>
                <a href={`#${g.id}`} className="on-slab text-chrome hover:text-white hover:underline">{g.title}</a>
              </li>
            ))}
            {serviceGroups.map((g) => (
              <li key={g.id}>
                <a href={`#${slug(g.title)}`} className="on-slab text-chrome hover:text-white hover:underline">{g.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-14">
          {faqGroups.map((g) => (
            <section key={g.id} id={g.id} aria-labelledby={`${g.id}-h`} className="scroll-mt-28">
              <h2 id={`${g.id}-h`} className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white">{g.title}</h2>
              <div className="mt-6 space-y-3">
                {g.items.map((f, i) => (
                  <Item key={f.q} q={f.q} a={f.a} i={i} />
                ))}
              </div>
            </section>
          ))}
          {serviceGroups.map((g) => (
            <section key={g.id} id={slug(g.title)} aria-labelledby={`${g.id}-h`} className="scroll-mt-28">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <h2 id={`${g.id}-h`} className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white">{g.title}</h2>
                <Link href={g.href} className="on-slab text-sm font-bold text-electric hover:underline">About {g.title.toLowerCase()}</Link>
              </div>
              <div className="mt-6 space-y-3">
                {g.items.map((f, i) => (
                  <Item key={f.q} q={f.q} a={f.a} i={i} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>

      <CTABand title="Still have a question?" sub="Call or text 843-321-9345. You will get a straight answer from the owner." />
    </>
  );
}
