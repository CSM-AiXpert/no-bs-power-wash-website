import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import CTABand from "@/components/layout/CTABand";
import PageHero from "@/components/layout/PageHero";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import BeforeAfterSlider from "@/components/results/BeforeAfterSlider";
import GalleryGrid from "@/components/results/GalleryGrid";
import { pairs, gallery } from "@/lib/data/results";
import { services } from "@/lib/data/services";
import { pageMeta, abs, BUSINESS_ID } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Before & After Pressure Washing Photos in Bluffton SC",
  description:
    "Real before and after photos from No BS Power Wash jobs in Bluffton, Hilton Head Island, and Beaufort SC: siding, roofs, driveways, pavers, fences, and porches.",
  path: "/results",
  image: "/og/page-results.jpg",
});

const notes: Record<string, string> = {
  "house-washing": "Green and black streaks on siding are living algae and mildew. A soft wash kills them at the root, so the siding stays clean longer than a pressure rinse would.",
  "soft-washing": "Soft washing cleans with the solution, not the force, which is why it is safe on stucco, painted wood, and screens.",
  "driveway-concrete-cleaning": "A rotary surface cleaner gives concrete an even finish with no wand stripes. Pre-treating first lifts the dark growth that makes it slick.",
  "pressure-power-washing": "Pavers, brick, and walkways can take real pressure. The goal is clean surfaces and joints without blasting out the sand.",
  "fence-deck-cleaning": "Wood gets a pre-treat and reduced pressure along the grain, so the boards come back clean instead of fuzzy.",
  "screened-porch-cleaning": "Screens, frames, ceilings, and floors cleaned at low pressure, so pollen and mildew come off without tearing the mesh.",
  "roof-cleaning": "Roof streaks are a type of cyanobacteria. A low-pressure treatment removes them without stripping the granules that protect the shingles.",
};

export default function ResultsPage() {
  const groups = services
    .map((s) => ({ s, items: pairs.filter((p) => p.serviceSlug === s.slug) }))
    .filter((g) => g.items.length > 0);

  const gallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    url: abs("/results"),
    name: "No BS Power Wash before and after photos",
    author: { "@id": BUSINESS_ID },
    image: pairs.slice(0, 12).map((p) => ({
      "@type": "ImageObject",
      contentUrl: abs(`/results/${p.after}`),
      caption: p.afterAlt,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(gallerySchema) }} />
      <PageHero
        eyebrow="Results"
        title="Proof beats promises."
        accent="Every time."
        lede="Every photo below is a real No BS Power Wash job. The before and after pairs show the same surface from the same angle. Drag the divider and see exactly what a proper clean looks like."
      >
        <Breadcrumbs className="mt-6" crumbs={[{ name: "Results", path: "/results" }]} />
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 pb-10 sm:px-6">
        <div data-sc-in="" className="glass-deep rounded-2xl p-7 sm:p-9">
          <div className="relative z-[2] grid gap-8 lg:grid-cols-3">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">How to read these photos</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-chrome">
                We only pair photos that show the same surface from the same angle. If we do not have a matching after shot, the photo goes in the gallery instead of being passed off as a pair.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">Why the method shows</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-chrome">
                Siding, screens, and stucco are soft washed. Concrete and pavers get real pressure. That is why the afters look even, with no stripes, etched spots, or fuzzy wood. More in{" "}
                <Link href="/blog/soft-wash-vs-pressure-wash" className="font-semibold text-electric underline underline-offset-4">soft wash vs. pressure wash</Link>.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl font-extrabold text-white">See your own surface</h2>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-chrome">
                Jump to a service below, or text a photo of yours to 843-321-9345 and ask what it would take. You get a straight answer and one firm number.
              </p>
            </div>
          </div>
        </div>
        <nav aria-label="Results by service" className="mt-6 flex flex-wrap gap-2">
          {groups.map((g) => (
            <a key={g.s.slug} href={`#${g.s.slug}`} className="chip px-4 py-2.5">{g.s.shortName}</a>
          ))}
        </nav>
      </section>

      {groups.map((g) => (
        <section key={g.s.slug} id={g.s.slug} className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-16 sm:px-6">
          <div data-sc-in="" className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-3xl">
              <h2 className="on-slab font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                {g.s.shortName} <span className="text-signal-ink">before</span> / <span className="text-electric">after</span>
              </h2>
              {notes[g.s.slug] && <p className="on-slab mt-3 text-lg leading-relaxed text-chrome">{notes[g.s.slug]}</p>}
            </div>
            <Link href={`/services/${g.s.slug}`} className="btn-glass btn-sm">
              About {g.s.shortName.toLowerCase()} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {g.items.map((p) => (
              <BeforeAfterSlider key={p.id} before={p.before} after={p.after} beforeAlt={p.beforeAlt} afterAlt={p.afterAlt} title={p.title} />
            ))}
          </div>
        </section>
      ))}

      <section className="band glass-deep my-12 overflow-hidden">
        <div className="relative z-[2] mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
          <div data-sc-in="">
            <h2 className="font-display text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">Completed projects</h2>
            <p className="mt-2 text-lg text-chrome">Six of our favorites up front. Open the full catalog for the rest.</p>
          </div>
          <div className="mt-10">
            <GalleryGrid featured={gallery.slice(0, 6)} rest={gallery.slice(6)} />
          </div>
        </div>
      </section>

      <CTABand clip="clean-line" title="Your property could be the next before and after." sub="Send a couple photos or just describe what you are seeing. Free quote, straight answer." />
    </>
  );
}
