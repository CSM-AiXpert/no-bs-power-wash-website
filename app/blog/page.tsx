import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import CTABand from "@/components/layout/CTABand";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { posts } from "@/lib/data/blog";
import { services } from "@/lib/data/services";
import { pageMeta, abs, BUSINESS_ID } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Insights: Pressure Washing Answers for Lowcountry Homes",
  description:
    "Straight answers on pressure washing, soft washing, roof streaks, algae, pricing, HOA letters, rentals, and listing prep for Bluffton, Hilton Head, and Beaufort SC.",
  path: "/blog",
  image: "/og/page-blog.jpg",
});

const meta = "font-mono-hud text-[0.7rem] font-bold uppercase tracking-[0.16em] text-mist";

const startHere = [
  "how-much-does-pressure-washing-cost-lowcountry",
  "soft-wash-vs-pressure-wash",
  "how-to-choose-pressure-washing-company",
  "lowcountry-exterior-cleaning-calendar",
];

export default function BlogPage() {
  const [featured, ...rest] = posts;
  const starters = startHere.map((slug) => posts.find((p) => p.slug === slug)).filter((p): p is (typeof posts)[number] => Boolean(p));
  const topics = services
    .map((s) => ({ s, items: rest.filter((p) => p.serviceSlug === s.slug) }))
    .filter((t) => t.items.length > 0);
  const topicSlugs = new Set(topics.map((t) => t.s.slug));
  const other = rest.filter((p) => !topicSlugs.has(p.serviceSlug));

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    url: abs("/blog"),
    name: "No BS Power Wash Insights",
    publisher: { "@id": BUSINESS_ID },
    blogPost: posts.slice(0, 20).map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: abs(`/blog/${p.slug}`),
      datePublished: p.date,
      dateModified: p.updated ?? p.date,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />
      <PageHero
        eyebrow="Insights"
        title="Clean answers for"
        accent="dirty problems."
        lede="Real questions Lowcountry homeowners, HOAs, and property managers ask us, answered straight: what it costs, which method each surface needs, how often to clean here, and how to tell a good contractor from a bad one."
      >
        <Breadcrumbs className="mt-6" crumbs={[{ name: "Insights", path: "/blog" }]} />
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pb-14 sm:px-6">
        <Link href={`/blog/${featured.slug}`} data-sc-in="" className="glass lift group grid cursor-pointer gap-2 rounded-2xl p-2 lg:grid-cols-2">
          <div className="relative z-[2] aspect-[16/9] overflow-hidden rounded-xl lg:aspect-auto lg:min-h-[340px]">
            <Image
              src={`/results/${featured.image}`}
              alt={featured.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
            />
            <span className="chip absolute left-3 top-3">Latest</span>
          </div>
          <div className="relative z-[2] flex flex-col justify-center p-6 lg:p-10">
            <p className={meta}>{featured.service} &middot; {featured.dateLabel}</p>
            <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight text-white lg:text-4xl">{featured.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-chrome">{featured.excerpt}</p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-electric">
              Read the article <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </div>
        </Link>

        {starters.length > 0 && (
          <div data-sc-in="" className="glass-deep mt-6 rounded-2xl p-6 sm:p-8">
            <div className="relative z-[2]">
              <h2 className="font-display text-2xl font-extrabold text-white">New here? Start with these.</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {starters.map((p) => (
                  <li key={p.slug}>
                    <Link href={`/blog/${p.slug}`} className="group flex items-start justify-between gap-3 rounded-xl border-2 border-white/10 p-4 transition-colors hover:border-electric/50">
                      <span className="font-display text-lg font-extrabold leading-snug text-white">{p.title}</span>
                      <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-electric transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.95rem] text-chrome">
                Or skip the reading: the <Link href="/tools/exterior-cleaning-planner" className="font-semibold text-electric underline underline-offset-4">exterior cleaning planner</Link> builds a schedule for your property in a minute.
              </p>
            </div>
          </div>
        )}

        <nav aria-label="Browse by topic" className="mt-8 flex flex-wrap gap-2">
          {topics.map((t) => (
            <a key={t.s.slug} href={`#topic-${t.s.slug}`} className="chip px-4 py-2.5">
              {t.s.shortName} ({t.items.length})
            </a>
          ))}
        </nav>
      </section>

      {[...topics.map((t) => ({ id: t.s.slug, name: t.s.shortName, href: `/services/${t.s.slug}`, items: t.items })), ...(other.length ? [{ id: "other", name: "More answers", href: "", items: other }] : [])].map((t) => (
        <section key={t.id} id={`topic-${t.id}`} className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-14 sm:px-6">
          <div data-sc-in="" className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white">{t.name}</h2>
            {t.href && (
              <Link href={t.href} className="text-sm font-bold text-electric hover:underline">
                About our {t.name.toLowerCase()} service
              </Link>
            )}
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {t.items.map((p, i) => (
              <Link
                key={p.slug}
                href={`/blog/${p.slug}`}
                data-sc-in=""
                style={{ "--sc-d": `${(i % 3) * 70}ms` } as CSSProperties}
                className="glass lift group flex h-full cursor-pointer flex-col rounded-2xl p-2"
              >
                <div className="relative z-[2] aspect-[16/9] overflow-hidden rounded-xl">
                  <Image
                    src={`/results/${p.image}`}
                    alt={p.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
                  />
                </div>
                <div className="relative z-[2] flex flex-1 flex-col px-4 pb-4 pt-5">
                  <p className={meta}>{p.dateLabel}</p>
                  <h3 className="mt-2 font-display text-lg font-extrabold leading-snug text-white">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-chrome">{p.excerpt}</p>
                  <span className="mt-4 text-xs font-bold text-mist">{p.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}
      <CTABand />
    </>
  );
}
