import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import CTABand from "@/components/layout/CTABand";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import RichText from "@/components/ui/RichText";
import { posts, getPost, type BlogBlock } from "@/lib/data/blog";
import { getService } from "@/lib/data/services";
import { site } from "@/lib/data/site";
import { pageMeta, faqSchema, BUSINESS_ID, abs } from "@/lib/seo";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const fmt = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMeta({
    title: p.metaTitle,
    description: p.metaDescription,
    path: `/blog/${p.slug}`,
    image: `/og/blog-${p.slug}.jpg`,
    imageAlt: p.imageAlt,
    type: "article",
    publishedTime: p.date,
    modifiedTime: p.updated ?? p.date,
  });
}

function Block({ b }: { b: BlogBlock }) {
  switch (b.type) {
    case "h2":
      return <h2 id={slugify(b.text)}>{b.text}</h2>;
    case "h3":
      return <h3>{b.text}</h3>;
    case "ul":
      return (
        <ul>
          {b.items.map((x, j) => (
            <li key={j}>
              <RichText text={x} />
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol>
          {b.items.map((x, j) => (
            <li key={j}>
              <RichText text={x} />
            </li>
          ))}
        </ol>
      );
    case "answer":
      return (
        <div className="answer-box">
          <p className="answer-label">The short answer</p>
          <p>
            <RichText text={b.text} />
          </p>
        </div>
      );
    case "callout":
      return (
        <aside className="callout-box">
          <p className="callout-title">{b.title}</p>
          <p>
            <RichText text={b.text} />
          </p>
        </aside>
      );
    case "table":
      return (
        <div className="table-wrap" role="region" aria-label={b.caption} tabIndex={0}>
          <table>
            <caption>{b.caption}</caption>
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) =>
                    j === 0 ? (
                      <th key={j} scope="row"><RichText text={c} /></th>
                    ) : (
                      <td key={j}><RichText text={c} /></td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "figure":
      return (
        <figure className="article-figure">
          <Image src={b.src} alt={b.alt} width={b.width} height={b.height} sizes="(max-width: 768px) 100vw, 720px" className="h-auto w-full rounded-xl" />
          <figcaption>{b.caption}</figcaption>
        </figure>
      );
    default:
      return (
        <p>
          <RichText text={b.text} />
        </p>
      );
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const svc = getService(p.serviceSlug);
  const sameService = posts.filter((x) => x.slug !== p.slug && x.serviceSlug === p.serviceSlug);
  const more = [...sameService, ...posts.filter((x) => x.slug !== p.slug && x.serviceSlug !== p.serviceSlug)].slice(0, 4);
  const toc = p.body.filter((b): b is { type: "h2"; text: string } => b.type === "h2");
  const words = p.body
    .map((b) => ("text" in b ? b.text : "items" in b ? b.items.join(" ") : "rows" in b ? b.rows.flat().join(" ") : ""))
    .join(" ")
    .split(/\s+/).length;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${abs(`/blog/${p.slug}`)}#article`,
    headline: p.title,
    description: p.metaDescription,
    datePublished: p.date,
    dateModified: p.updated ?? p.date,
    wordCount: words,
    image: [abs(`/og/blog-${p.slug}.jpg`), abs(`/results/${p.image}`)],
    articleSection: p.service,
    inLanguage: "en-US",
    author: { "@type": "Organization", "@id": BUSINESS_ID, name: site.name, url: site.url },
    publisher: { "@id": BUSINESS_ID },
    about: svc ? { "@type": "Service", name: svc.shortName, url: abs(`/services/${svc.slug}`) } : undefined,
    mainEntityOfPage: abs(`/blog/${p.slug}`),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      {p.faqs && p.faqs.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(p.faqs)) }} />
      )}
      <article className="relative isolate mx-auto max-w-3xl px-5 pb-20 pt-32 sm:px-6 sm:pt-36">
        <div aria-hidden="true" className="hero-scrim pointer-events-none absolute inset-0 -z-10" />
        <Breadcrumbs crumbs={[{ name: "Insights", path: "/blog" }, { name: p.title, path: `/blog/${p.slug}` }]} />
        <h1 className="font-hero on-slab mt-4 text-[clamp(2.4rem,6vw,4.25rem)] leading-[0.95] text-white text-balance">{p.title}</h1>
        <p className="font-mono-hud on-slab mt-5 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-chrome">
          {p.service} &middot; <time dateTime={p.date}>{p.dateLabel}</time>
          {p.updated && p.updated !== p.date && (
            <>
              {" "}&middot; Updated <time dateTime={p.updated}>{fmt(p.updated)}</time>
            </>
          )}{" "}
          &middot; {p.readTime}
        </p>
        <div className="glass relative mt-8 rounded-2xl p-2">
          <div className="relative z-[2] aspect-[16/9] overflow-hidden rounded-xl">
            <Image src={`/results/${p.image}`} alt={p.imageAlt} fill sizes="(max-width: 768px) 100vw, 768px" priority className="object-cover" />
          </div>
        </div>

        {toc.length >= 4 && (
          <nav aria-label="In this article" className="glass mt-8 rounded-2xl px-6 py-5">
            <p className="relative z-[2] font-mono-hud text-[0.7rem] font-bold uppercase tracking-[0.16em] text-signal-ink">In this article</p>
            <ol className="relative z-[2] mt-3 grid gap-1.5 text-[0.95rem] sm:grid-cols-2 sm:gap-x-6">
              {toc.map((h) => (
                <li key={h.text}>
                  <a href={`#${slugify(h.text)}`} className="text-chrome hover:text-white hover:underline">{h.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* long-form copy gets a deep glass sheet: never read paragraphs off a moving slab */}
        <div className="article-body glass-deep mt-8 rounded-2xl px-6 py-8 [--g-alpha:0.62] sm:px-10 sm:py-10">
          <div className="relative z-[2]">
            {p.body.map((b, i) => (
              <Block key={i} b={b} />
            ))}
            {p.faqs && p.faqs.length > 0 && (
              <>
                <h2 id="faq">Quick answers</h2>
                {p.faqs.map((f) => (
                  <div key={f.q} className="faq-item">
                    <h3>{f.q}</h3>
                    <p>
                      <RichText text={f.a} />
                    </p>
                  </div>
                ))}
              </>
            )}
          </div>
        </div>

        <div data-sc-in="" className="glass mt-8 flex items-center gap-4 rounded-2xl p-5">
          <Image src="/brand/nobs-logo.webp" alt="" width={56} height={56} className="relative z-[2] h-14 w-14 shrink-0" />
          <p className="relative z-[2] text-[0.95rem] leading-relaxed text-chrome">
            Written by <strong className="text-white">No BS Power Wash &amp; Soft Wash</strong>, the owner-operated exterior cleaning company run by {site.owner} in Bluffton, SC. Questions about your own property?{" "}
            <a href={site.smsHref} className="font-semibold text-electric underline underline-offset-4">Text Bob at {site.phone}</a>.
          </p>
        </div>

        {svc && (
          <div data-sc-in="" className="glass-blue mt-6 rounded-2xl p-7">
            <div className="relative z-[2]">
              <p className="font-display text-xl font-extrabold text-white">Dealing with this right now?</p>
              <p className="mt-2 text-chrome">
                Our <Link href={`/services/${svc.slug}`} className="font-semibold text-electric underline underline-offset-4">{svc.shortName.toLowerCase()}</Link> service handles exactly this, anywhere in {site.areasLine}. Call or text{" "}
                <a href={site.phoneHref} className="font-semibold text-electric underline underline-offset-4">{site.phone}</a> for a free quote, or{" "}
                <Link href="/tools/exterior-cleaning-planner" className="font-semibold text-electric underline underline-offset-4">build a cleaning plan</Link> for your home first.
              </p>
            </div>
          </div>
        )}
        <h2 className="on-slab mt-14 font-display text-2xl font-extrabold text-white">Keep reading</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {more.map((x, i) => (
            <Link
              key={x.slug}
              href={`/blog/${x.slug}`}
              data-sc-in=""
              style={{ "--sc-d": `${i * 70}ms` } as React.CSSProperties}
              className="glass lift cursor-pointer rounded-2xl p-5"
            >
              <p className="relative z-[2] font-mono-hud text-[0.7rem] font-bold uppercase tracking-[0.16em] text-mist">{x.service}</p>
              <p className="relative z-[2] mt-2 font-display text-lg font-extrabold leading-snug text-white">{x.title}</p>
            </Link>
          ))}
        </div>
      </article>
      <CTABand />
    </>
  );
}
