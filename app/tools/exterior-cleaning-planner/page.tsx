import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import CTABand from "@/components/layout/CTABand";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import CleaningPlanner from "@/components/tools/CleaningPlanner";
import { surfaceRules } from "@/lib/data/planner";
import { pageMeta, BUSINESS_ID, abs } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Exterior Cleaning Planner for Lowcountry Homes",
  description:
    "Free planner: pick your surfaces and conditions and get the right cleaning method, how often to clean, and the best months to book in Bluffton and Hilton Head.",
  path: "/tools/exterior-cleaning-planner",
  image: "/og/tool-exterior-cleaning-planner.jpg",
});

const appSchema = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Lowcountry Exterior Cleaning Planner",
  url: abs("/tools/exterior-cleaning-planner"),
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: "Recommends a cleaning method, frequency, and best season for each exterior surface of a South Carolina Lowcountry home.",
  provider: { "@id": BUSINESS_ID },
};

export default function PlannerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <PageHero
        title="Your exterior cleaning plan,"
        accent="in under a minute."
        lede="Pick your surfaces, tell us about shade, water, and trees, and get the right method, how often to clean it here, and the best months to book. Free, no email required."
      >
        <Breadcrumbs className="mt-6" crumbs={[{ name: "Exterior Cleaning Planner", path: "/tools/exterior-cleaning-planner" }]} />
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-6">
        <CleaningPlanner />
      </section>

      {/* crawlable reference version of the same rules */}
      <section className="mx-auto max-w-6xl px-5 pb-16 sm:px-6">
        <h2 data-sc-in="" className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">The schedule behind the planner</h2>
        <p className="on-slab mt-4 max-w-3xl text-lg leading-relaxed text-chrome">
          These are the baseline methods and intervals we use for Lowcountry homes. Shade, salt air, and marsh moisture push most surfaces toward the shorter end. For the reasoning, read the{" "}
          <Link href="/blog/lowcountry-exterior-cleaning-calendar" className="font-semibold text-electric underline underline-offset-4">Lowcountry exterior cleaning calendar</Link>.
        </p>
        <div className="glass-deep mt-8 overflow-x-auto rounded-2xl">
          <table className="data-table relative z-[2] min-w-[44rem]">
            <caption>Method and frequency by surface</caption>
            <thead>
              <tr>
                <th scope="col">Surface</th>
                <th scope="col">Method</th>
                <th scope="col">How often</th>
                <th scope="col">Best time</th>
              </tr>
            </thead>
            <tbody>
              {surfaceRules.map((r) => (
                <tr key={r.id}>
                  <th scope="row">
                    <Link href={`/services/${r.service}`} className="hover:text-electric">{r.label}</Link>
                  </th>
                  <td>{r.method}</td>
                  <td>{r.frequency}{r.frequencyHumid ? `. Shaded or waterfront: ${r.frequencyHumid.toLowerCase()}` : ""}</td>
                  <td>{r.bestMonths}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <figure className="glass mt-10 rounded-2xl p-2">
          <Image
            src="/insights/lowcountry-cleaning-calendar.webp"
            alt="Twelve-month Lowcountry exterior cleaning calendar showing the best months for house washing, roof cleaning, concrete, porches, and fences"
            width={1600}
            height={900}
            sizes="(max-width: 1024px) 100vw, 1100px"
            className="relative z-[2] h-auto w-full rounded-xl"
          />
          <figcaption className="relative z-[2] px-3 pb-2 pt-3 text-sm text-mist">The Lowcountry exterior cleaning calendar. Free to share with a link back to this page.</figcaption>
        </figure>
      </section>

      <CTABand title="Plan in hand? Get the straight quote." sub="Text the plan to Bob or call 843-321-9345. One firm number before any work starts." />
    </>
  );
}
