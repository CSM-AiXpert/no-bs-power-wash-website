import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { Award, Check, Gift, MapPin } from "lucide-react";
import CTABand from "@/components/layout/CTABand";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import DroneClip from "@/components/ui/DroneClip";
import { site } from "@/lib/data/site";
import { services } from "@/lib/data/services";
import { locations } from "@/lib/data/locations";
import { pageMeta, BUSINESS_ID, abs } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "About Bob Stella and No BS Power Wash",
  description:
    "No BS Power Wash & Soft Wash is owner Bob Stella's Bluffton exterior cleaning company: straight quotes, the right method for every surface, and a real guarantee.",
  path: "/about",
  image: "/og/page-about.jpg",
});

const d = (ms: number) => ({ "--sc-d": `${ms}ms` }) as CSSProperties;

const commitments = [
  { t: "One firm number", b: "You get the full price before any work starts. No hourly meter, no add-ons sprung at the end." },
  { t: "The owner answers", b: "Call or text and you reach Bob, the person who quotes the job and shows up to do it." },
  { t: "Method before muscle", b: "Soft wash on siding, roofs, screens, and stucco. Real pressure only on surfaces built for it, like concrete and pavers." },
  { t: "Your yard is protected", b: "Plants are soaked before, during, and after every soft wash, and runoff is managed the whole time." },
  { t: "We walk it with you", b: "Every job ends with a walkthrough. If you are not home, we will tell you how it went." },
  { t: "100% satisfaction guarantee", b: "If something is not right, we come back and make it right. That is the whole policy." },
];

const methods = [
  ["Vinyl and fiber cement siding", "Soft wash"],
  ["Stucco, tabby, painted wood", "Soft wash"],
  ["Shingle roofs", "Low-pressure soft wash, never a pressure washer"],
  ["Metal roofs", "Soft wash with a same-day rinse"],
  ["Concrete, pavers, pool decks", "Pre-treat, then a rotary surface cleaner"],
  ["Wood fences and decks", "Soft-wash pre-treat, then reduced pressure along the grain"],
  ["Screened porches and lanais", "Low pressure with a mild solution"],
];

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url: abs("/about"),
    name: "About No BS Power Wash & Soft Wash",
    mainEntity: {
      "@id": BUSINESS_ID,
      award: "Nextdoor Neighborhood Favorite 2025",
      founder: { "@type": "Person", name: site.owner, jobTitle: "Owner", worksFor: { "@id": BUSINESS_ID } },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }} />
      <PageHero eyebrow="About" title="The name is the" accent="whole business model.">
        <Breadcrumbs className="mt-6" crumbs={[{ name: "About", path: "/about" }]} />
      </PageHero>

      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div data-sc-in="" className="relative lg:sticky lg:top-24">
            <Image
              src="/brand/nobs-logo.webp"
              alt="No BS Power Wash emblem"
              width={1024}
              height={1024}
              sizes="(max-width: 1024px) 80vw, 380px"
              className="mx-auto w-full max-w-[16rem] drop-shadow-[0_28px_40px_rgba(2,6,12,0.75)] sm:max-w-xs lg:max-w-[15rem]"
            />
            <a
              href="https://nextdoor.com/pages/no-bs-power-washing-bluffton-sc/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass mx-auto mt-6 flex max-w-sm items-center gap-4 rounded-2xl p-5"
            >
              <Award className="relative z-[2] h-8 w-8 shrink-0 text-signal-ink" aria-hidden="true" />
              <span className="relative z-[2]">
                <span className="block font-display text-lg font-extrabold text-white">Nextdoor Neighborhood Favorite</span>
                <span className="block text-sm text-chrome">2025 Fave Award on Nextdoor</span>
              </span>
            </a>
            <div className="relative mx-auto mt-6 aspect-[4/3] max-w-sm overflow-hidden rounded-2xl ring-1 ring-white/10">
              <DroneClip name="crew-walk" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </div>
          <div data-sc-in="" className="glass-deep rounded-2xl p-7 sm:p-10">
            <div className="relative z-[2] space-y-5 text-lg leading-relaxed text-chrome">
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white">An owner-operated company with one rule</h2>
              <p>
                {site.name} is owned and operated by <strong className="text-white">{site.owner}</strong> and based in Bluffton, South Carolina. When you call or text{" "}
                <a href={site.phoneHref} className="font-semibold text-electric underline underline-offset-4">{site.phone}</a>, you talk to the person who will quote your job and show up to do the work. There is no call center and no sales rep handing you off to a crew you never met.
              </p>
              <p>
                The company exists because exterior cleaning has an honesty problem. Too many contractors blast every surface with the same high pressure, quote one number and charge another, or disappear when a spot needs a second pass.{" "}
                <span className="font-semibold text-signal-ink">The name is a promise:</span> no games with the price, no games with the method, no games with the schedule. Just clean.
              </p>
              <p>
                Lowcountry homes need that more than most. Humidity, shade, salt air, and the spring pollen dump mean algae and mildew grow faster here than almost anywhere in the country. The wrong cleaning method makes it worse: pressure on siding forces water behind the boards, pressure on shingles strips the granules that protect the roof, and pressure on tabby or old mortar pits the surface for good. So we soft wash what pressure would damage, and bring real pressure only where the surface can take it.
              </p>
              <p>
                We do not cut corners. <strong className="text-white">We clean them.</strong> Every job ends with a walkthrough and our 100% satisfaction guarantee: if something is not right, we make it right.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="band glass-deep my-10 overflow-hidden">
        <div className="relative z-[2] mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <h2 data-sc-in="" className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
            What &ldquo;No BS&rdquo; means <span className="text-electric">on the job</span>
          </h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {commitments.map((c, i) => (
              <div key={c.t} data-sc-in="" style={d(i * 60)} className="glass h-full rounded-2xl p-6">
                <Check className="relative z-[2] h-6 w-6 text-electric" aria-hidden="true" />
                <h3 className="relative z-[2] mt-4 font-display text-xl font-extrabold text-white">{c.t}</h3>
                <p className="relative z-[2] mt-2 text-[0.95rem] leading-relaxed text-chrome">{c.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-5 py-14 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div data-sc-in="">
          <h2 className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">How we clean, surface by surface</h2>
          <p className="on-slab mt-4 max-w-2xl text-lg leading-relaxed text-chrome">
            Pressure washing, power washing, and soft washing are not interchangeable. This is the method each surface gets, every time. The full reasoning is in{" "}
            <Link href="/blog/soft-wash-vs-pressure-wash" className="font-semibold text-electric underline underline-offset-4">soft wash vs. pressure wash</Link>.
          </p>
          <div className="glass-deep mt-6 overflow-x-auto rounded-2xl">
            <table className="data-table relative z-[2]">
              <caption>Our method by surface</caption>
              <thead>
                <tr>
                  <th scope="col">Surface</th>
                  <th scope="col">Method</th>
                </tr>
              </thead>
              <tbody>
                {methods.map(([s, m]) => (
                  <tr key={s}>
                    <th scope="row">{s}</th>
                    <td>{m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div data-sc-in="" style={d(80)} className="glass-blue rounded-2xl p-7">
            <div className="relative z-[2]">
              <Gift className="h-7 w-7 text-electric" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl font-extrabold text-white">The referral program</h2>
              <p className="mt-3 text-base leading-relaxed text-chrome">
                Send a neighbor our way. When they book, you get a <strong className="text-white">$25 credit</strong>. After four referrals, you can choose a <strong className="text-white">$100 Visa card</strong> instead. Have them mention your name when they call or text {site.phone}.
              </p>
            </div>
          </div>
          <div data-sc-in="" style={d(160)} className="glass rounded-2xl p-7">
            <div className="relative z-[2]">
              <MapPin className="h-7 w-7 text-signal-ink" aria-hidden="true" />
              <h2 className="mt-4 font-display text-2xl font-extrabold text-white">Where we work</h2>
              <p className="mt-3 text-base leading-relaxed text-chrome">
                {locations.map((l, i) => (
                  <span key={l.slug}>
                    <Link href={`/service-areas/${l.slug}`} className="font-semibold text-electric hover:underline">{l.shortName}</Link>
                    {i < locations.length - 1 ? ", " : ""}
                  </span>
                ))}
                , and the surrounding Lowcountry, including gated and HOA communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* entity facts: plain, consistent, quotable */}
      <section className="mx-auto max-w-4xl px-5 pb-14 sm:px-6">
        <div data-sc-in="" className="glass-deep rounded-2xl p-7 sm:p-9">
          <div className="relative z-[2]">
            <h2 className="font-display text-2xl font-extrabold text-white">Business facts</h2>
            <dl className="mt-5 grid gap-x-6 gap-y-3 text-base sm:grid-cols-[11rem_1fr]">
              <dt className="font-semibold text-mist">Business name</dt>
              <dd className="text-chrome">{site.name}</dd>
              <dt className="font-semibold text-mist">Legal name</dt>
              <dd className="text-chrome">{site.legalName}</dd>
              <dt className="font-semibold text-mist">Owner</dt>
              <dd className="text-chrome">{site.owner}</dd>
              <dt className="font-semibold text-mist">Based in</dt>
              <dd className="text-chrome">Bluffton, South Carolina</dd>
              <dt className="font-semibold text-mist">Service area</dt>
              <dd className="text-chrome">{site.areasLine}</dd>
              <dt className="font-semibold text-mist">Services</dt>
              <dd className="text-chrome">
                {services.map((s, i) => (
                  <span key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="text-electric hover:underline">{s.shortName}</Link>
                    {i < services.length - 1 ? ", " : ""}
                  </span>
                ))}
              </dd>
              <dt className="font-semibold text-mist">Phone and text</dt>
              <dd className="text-chrome"><a href={site.phoneHref} className="text-electric hover:underline">{site.phone}</a></dd>
              <dt className="font-semibold text-mist">Email</dt>
              <dd className="text-chrome"><a href={site.emailHref} className="text-electric hover:underline">{site.email}</a></dd>
              <dt className="font-semibold text-mist">Recognition</dt>
              <dd className="text-chrome">Nextdoor Neighborhood Favorite, 2025</dd>
            </dl>
          </div>
        </div>
      </section>

      <CTABand title="Get a straight answer on your clean." sub={`Call or text ${site.phone}, ask No BS, or send the quote form for a fast response.`} />
    </>
  );
}
